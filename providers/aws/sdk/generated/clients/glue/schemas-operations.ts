// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { Function as Fn } from "effect";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxLength,
  isMinLength,
  Json,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";
import {
  Action,
  AdditionalPlanOptionsMap,
  AnalysisType,
  AnnotationError,
  ApiVersion,
  ApplicationArn,
  ArnString,
  AssetDescription,
  AssetFormInputMap,
  AssetFormMap,
  AssetId,
  AssetName,
  AssetsExport,
  AssetsExportResult,
  AssetTypeFormOutputMap,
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
  CatalogDiscoveryError,
  CatalogDiscoveryMode,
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
  DataQualityEvaluationConfigAdditionalRunOptions,
  DataQualityEvaluationConfigDataSource,
  DataQualityEvaluationConfigLevel,
  DataQualityEvaluationConfigListDetails,
  DataQualityEvaluationConfigManagedRuleset,
  DataQualityEvaluationConfigScheduleExpression,
  DataQualityEvaluationConfigTrigger,
  DataQualityEvaluationRunAdditionalRunOptions,
  DataQualityEvaluationRunMode,
  DataQualityExport,
  DataQualityExportResult,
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
  GlossaryId,
  GlossaryItem,
  GlossaryName,
  GlossaryTermId,
  GlossaryTermItem,
  GlossaryTermLongDescription,
  GlossaryTermName,
  GlossaryTermShortDescription,
  GluePolicy,
  GlueResourceArn,
  GlueResourceType,
  GlueTable,
  GlueVersionString,
  HashString,
  Id,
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
  LineageEvent,
  LineageExport,
  LineageExportResult,
  LineageForm,
  LineageNodeId,
  LineageNodeIdentifier,
  LineageNodeName,
  LineageNodeReference,
  LineageNodeSourceIdentifier,
  LineageNodeTypeName,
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
  Name,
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
  S3TablesConfiguration,
  S3TablesConfigurationResult,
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
  Status,
  String128,
  String512,
  String2048,
  String4096,
  SupportedDialect,
  SystemTableEncryptionConfiguration,
  SystemTablesConfigurationMap,
  SystemTableType,
  Table,
  TableAction,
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
  UpdateGlossaryDescription,
  UpdateGlossaryTermLongDescription,
  UpdateGlossaryTermShortDescription,
  UpdateGrokClassifierRequest,
  UpdateJsonClassifierRequest,
  UpdateOpenTableFormatInput,
  UpdateXMLClassifierRequest,
  UpgradeConsent,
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
  Struct({
    Message: optionalKey(Schema_String),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConcurrentModificationException = AccessDeniedException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const EntityNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    FromFederationSource: optionalKey(Schema_Boolean),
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
    Struct({
      DevEndpointNames: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(25),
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
  Struct({
    PythonScript: optionalKey(Schema_String),
    ScalaCode: optionalKey(Schema_String),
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
  Struct({
    EndpointName: Schema_String,
  }),
);

export type DeleteDevEndpointRequest = typeof DeleteDevEndpointRequest.Type;

export const DeleteGlueIdentityCenterConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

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

export const GetCatalogDiscoveryInput =
  DeleteGlueIdentityCenterConfigurationRequest;

export type GetCatalogDiscoveryInput = typeof GetCatalogDiscoveryInput.Type;

export const GetClassifiersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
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
  Struct({
    PythonScript: optionalKey(Schema_String),
  }),
);

export type GetDataflowGraphRequest = typeof GetDataflowGraphRequest.Type;

export const GetDevEndpointRequest = DeleteDevEndpointRequest;

export type GetDevEndpointRequest = typeof GetDevEndpointRequest.Type;

export const GetDevEndpointsRequest = GetClassifiersRequest;

export type GetDevEndpointsRequest = typeof GetDevEndpointsRequest.Type;

export const GetGlueIdentityCenterConfigurationRequest =
  DeleteGlueIdentityCenterConfigurationRequest;

export type GetGlueIdentityCenterConfigurationRequest =
  typeof GetGlueIdentityCenterConfigurationRequest.Type;

export const GetJobBookmarkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: Schema_String,
    RunId: optionalKey(Schema_String),
  }),
);

export type GetJobBookmarkRequest = typeof GetJobBookmarkRequest.Type;

export const GetJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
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

export const ListAssetTypesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListAssetTypesRequest = typeof ListAssetTypesRequest.Type;

export const ListColumnStatisticsTaskRunsRequest = GetClassifiersRequest;

export type ListColumnStatisticsTaskRunsRequest =
  typeof ListColumnStatisticsTaskRunsRequest.Type;

export const ListFormTypesRequest = ListAssetTypesRequest;

export type ListFormTypesRequest = typeof ListFormTypesRequest.Type;

export const ListGlossariesRequest = ListAssetTypesRequest;

export type ListGlossariesRequest = typeof ListGlossariesRequest.Type;

export const ListRegistriesInput = ListAssetTypesRequest;

export type ListRegistriesInput = typeof ListRegistriesInput.Type;

export const ListWorkflowsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(25).annotate({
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
  Struct({
    Id: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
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
  Struct({
    Identifier: AssetId,
  }),
);

export type DeleteAssetRequest = typeof DeleteAssetRequest.Type;

export const GetAssetInput = DeleteAssetRequest;

export type GetAssetInput = typeof GetAssetInput.Type;

export const ListIterableFormsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssetIdentifier: AssetId,
    IterableFormName: IterableFormName,
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListIterableFormsRequest = typeof ListIterableFormsRequest.Type;

export const BatchGetIterableFormsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AssetIdentifier: AssetId,
      IterableFormName: IterableFormName,
      ItemIdentifiers: Schema_Array(ItemIdentifier).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
);

export type BatchGetIterableFormsRequest =
  typeof BatchGetIterableFormsRequest.Type;

export const AssociateGlossaryTermsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AssetId: optionalKey(AssetId),
      IterableFormName: optionalKey(IterableFormName),
      ItemId: optionalKey(Schema_String),
      GlossaryTerms: optionalKey(Schema_Array(GlossaryTermId)),
    }),
);

export type AssociateGlossaryTermsResponse =
  typeof AssociateGlossaryTermsResponse.Type;

export const DeleteGlossaryTermRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: GlossaryTermId,
  }),
);

export type DeleteGlossaryTermRequest = typeof DeleteGlossaryTermRequest.Type;

export const DisassociateGlossaryTermsResponse = AssociateGlossaryTermsResponse;

export type DisassociateGlossaryTermsResponse =
  typeof DisassociateGlossaryTermsResponse.Type;

export const GetGlossaryTermRequest = DeleteGlossaryTermRequest;

export type GetGlossaryTermRequest = typeof GetGlossaryTermRequest.Type;

export const AssociateGlossaryTermsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AssetIdentifier: AssetId,
      IterableFormName: optionalKey(IterableFormName),
      ItemIdentifier: optionalKey(ItemIdentifier),
      GlossaryTermIdentifiers: Schema_Array(GlossaryTermId).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      ClientToken: optionalKey(HashString),
    }),
);

export type AssociateGlossaryTermsRequest =
  typeof AssociateGlossaryTermsRequest.Type;

export const BatchGetDataQualityResultRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResultIds: Schema_Array(HashString).check(
        isMinLength(1),
        isMaxLength(100),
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
    Struct({
      RunIds: Schema_Array(HashString).check(isMinLength(1), isMaxLength(100)),
    }),
  );

export type BatchGetDataQualityRulesetEvaluationRunRequest =
  typeof BatchGetDataQualityRulesetEvaluationRunRequest.Type;

export const CancelDataQualityRuleRecommendationRunRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
  Struct({
    TransformId: HashString,
    TaskRunId: HashString,
  }),
);

export type CancelMLTaskRunRequest = typeof CancelMLTaskRunRequest.Type;

export const CreateMLTransformResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TransformId: optionalKey(HashString),
  }),
);

export type CreateMLTransformResponse = typeof CreateMLTransformResponse.Type;

export const DeleteMLTransformRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      ColumnStatisticsTaskRunId: HashString,
    }),
  );

export type GetColumnStatisticsTaskRunRequest =
  typeof GetColumnStatisticsTaskRunRequest.Type;

export const GetDataQualityModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StatisticId: optionalKey(HashString),
    ProfileId: HashString,
  }),
);

export type GetDataQualityModelRequest = typeof GetDataQualityModelRequest.Type;

export const GetDataQualityModelResultRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StatisticId: HashString,
      ProfileId: HashString,
    }),
  );

export type GetDataQualityModelResultRequest =
  typeof GetDataQualityModelResultRequest.Type;

export const GetDataQualityResultRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      ColumnStatisticsTaskRunIds: optionalKey(
        Schema_Array(HashString).check(isMinLength(0), isMaxLength(100)),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListColumnStatisticsTaskRunsResponse =
  typeof ListColumnStatisticsTaskRunsResponse.Type;

export const ListMLTransformsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TransformIds: Schema_Array(HashString),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListMLTransformsResponse = typeof ListMLTransformsResponse.Type;

export const PublishDataQualityResultV2Response = GetDataQualityResultRequest;

export type PublishDataQualityResultV2Response =
  typeof PublishDataQualityResultV2Response.Type;

export const PutResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyHash: optionalKey(HashString),
  }),
);

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponse.Type;

export const StartColumnStatisticsTaskRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ColumnStatisticsTaskRunId: optionalKey(HashString),
    }),
  );

export type StartColumnStatisticsTaskRunResponse =
  typeof StartColumnStatisticsTaskRunResponse.Type;

export const StartDataQualityRuleRecommendationRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RunId: optionalKey(HashString),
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
    Struct({
      TransformId: HashString,
      OutputS3Path: Schema_String,
    }),
);

export type StartExportLabelsTaskRunRequest =
  typeof StartExportLabelsTaskRunRequest.Type;

export const StartExportLabelsTaskRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TaskRunId: optionalKey(HashString),
    }),
  );

export type StartExportLabelsTaskRunResponse =
  typeof StartExportLabelsTaskRunResponse.Type;

export const StartImportLabelsTaskRunRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TransformId: HashString,
      InputS3Path: Schema_String,
      ReplaceAllLabels: optionalKey(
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

export const UpdateMLTransformResponse = CreateMLTransformResponse;

export type UpdateMLTransformResponse = typeof UpdateMLTransformResponse.Type;

export const DeleteCatalogRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: CatalogIdString,
  }),
);

export type DeleteCatalogRequest = typeof DeleteCatalogRequest.Type;

export const GetCatalogRequest = DeleteCatalogRequest;

export type GetCatalogRequest = typeof GetCatalogRequest.Type;

export const GetCatalogImportStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CatalogId: optionalKey(CatalogIdString),
    }),
);

export type GetCatalogImportStatusRequest =
  typeof GetCatalogImportStatusRequest.Type;

export const GetCatalogsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ParentCatalogId: optionalKey(CatalogIdString),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Recursive: optionalKey(Schema_Boolean.annotate({ default: false })),
    IncludeRoot: optionalKey(Schema_Boolean),
    HasDatabases: optionalKey(Schema_Boolean),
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
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      ConnectionNameList: Schema_Array(NameString).check(
        isMinLength(0),
        isMaxLength(25),
      ),
    }),
);

export type BatchDeleteConnectionRequest =
  typeof BatchDeleteConnectionRequest.Type;

export const BatchGetCrawlersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CrawlerNames: Schema_Array(NameString).check(
      isMinLength(0),
      isMaxLength(100),
    ),
  }),
);

export type BatchGetCrawlersRequest = typeof BatchGetCrawlersRequest.Type;

export const BatchGetCustomEntityTypesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Names: Schema_Array(NameString).check(isMinLength(1), isMaxLength(50)),
    }),
  );

export type BatchGetCustomEntityTypesRequest =
  typeof BatchGetCustomEntityTypesRequest.Type;

export const BatchGetJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobNames: Schema_Array(NameString),
  }),
);

export type BatchGetJobsRequest = typeof BatchGetJobsRequest.Type;

export const BatchGetTriggersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TriggerNames: Schema_Array(NameString),
  }),
);

export type BatchGetTriggersRequest = typeof BatchGetTriggersRequest.Type;

export const BatchGetWorkflowsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Names: Schema_Array(NameString).check(isMinLength(1), isMaxLength(25)),
    IncludeGraph: optionalKey(Schema_Boolean),
  }),
);

export type BatchGetWorkflowsRequest = typeof BatchGetWorkflowsRequest.Type;

export const CreateBlueprintResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(NameString),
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
    Struct({
      Name: optionalKey(NameString),
      CreatedTimestamp: optionalKey(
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
  Struct({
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
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      ColumnName: NameString,
    }),
  );

export type DeleteColumnStatisticsForTableRequest =
  typeof DeleteColumnStatisticsForTableRequest.Type;

export const DeleteColumnStatisticsTaskSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DatabaseName: NameString,
      TableName: NameString,
      CatalogID: optionalKey(CatalogIdString),
    }),
  );

export type DeleteColumnStatisticsTaskSettingsRequest =
  typeof DeleteColumnStatisticsTaskSettingsRequest.Type;

export const DeleteConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    ConnectionName: NameString,
  }),
);

export type DeleteConnectionRequest = typeof DeleteConnectionRequest.Type;

export const DeleteConnectionTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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

export const DeleteDataQualityEvaluationConfigRequest = DeleteBlueprintRequest;

export type DeleteDataQualityEvaluationConfigRequest =
  typeof DeleteDataQualityEvaluationConfigRequest.Type;

export const DeleteDataQualityRulesetRequest = DeleteBlueprintRequest;

export type DeleteDataQualityRulesetRequest =
  typeof DeleteDataQualityRulesetRequest.Type;

export const DeleteDatabaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    Name: NameString,
  }),
);

export type DeleteDatabaseRequest = typeof DeleteDatabaseRequest.Type;

export const DeleteJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: NameString,
  }),
);

export type DeleteJobRequest = typeof DeleteJobRequest.Type;

export const DeleteJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: optionalKey(NameString),
  }),
);

export type DeleteJobResponse = typeof DeleteJobResponse.Type;

export const DeletePartitionIndexRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CatalogId: optionalKey(CatalogIdString),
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
  Struct({
    Id: optionalKey(NameString),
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
    Struct({
      CatalogId: optionalKey(CatalogIdString),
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
  Struct({
    Name: NameString,
    IncludeBlueprint: optionalKey(Schema_Boolean),
    IncludeParameterSpec: optionalKey(Schema_Boolean),
  }),
);

export type GetBlueprintRequest = typeof GetBlueprintRequest.Type;

export const GetBlueprintRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BlueprintName: NameString,
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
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
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      ColumnNames: Schema_Array(NameString).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    }),
  );

export type GetColumnStatisticsForTableRequest =
  typeof GetColumnStatisticsForTableRequest.Type;

export const GetColumnStatisticsTaskRunsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DatabaseName: Schema_String,
      TableName: NameString,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      CatalogID: optionalKey(CatalogIdString),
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
  Struct({
    CrawlerNameList: optionalKey(
      Schema_Array(NameString).check(isMinLength(0), isMaxLength(100)),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetCrawlerMetricsRequest = typeof GetCrawlerMetricsRequest.Type;

export const GetCustomEntityTypeRequest = DeleteBlueprintRequest;

export type GetCustomEntityTypeRequest = typeof GetCustomEntityTypeRequest.Type;

export const GetCustomEntityTypeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: optionalKey(NameString),
      RegexString: optionalKey(NameString),
      ContextWords: optionalKey(
        Schema_Array(NameString).check(isMinLength(1), isMaxLength(20)),
      ),
    }),
);

export type GetCustomEntityTypeResponse =
  typeof GetCustomEntityTypeResponse.Type;

export const GetDataQualityEvaluationConfigRequest = DeleteBlueprintRequest;

export type GetDataQualityEvaluationConfigRequest =
  typeof GetDataQualityEvaluationConfigRequest.Type;

export const GetDataQualityRulesetRequest = DeleteBlueprintRequest;

export type GetDataQualityRulesetRequest =
  typeof GetDataQualityRulesetRequest.Type;

export const GetDatabaseRequest = DeleteDatabaseRequest;

export type GetDatabaseRequest = typeof GetDatabaseRequest.Type;

export const GetJobRequest = DeleteJobRequest;

export type GetJobRequest = typeof GetJobRequest.Type;

export const GetJobRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: NameString,
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
  }),
);

export type GetJobRunsRequest = typeof GetJobRunsRequest.Type;

export const GetPartitionIndexesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetPartitionIndexesRequest = typeof GetPartitionIndexesRequest.Type;

export const GetSecurityConfigurationRequest = DeleteBlueprintRequest;

export type GetSecurityConfigurationRequest =
  typeof GetSecurityConfigurationRequest.Type;

export const GetSessionEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SessionId: NameString,
  }),
);

export type GetSessionEndpointRequest = typeof GetSessionEndpointRequest.Type;

export const GetSystemLogsForSessionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: NameString,
    }),
);

export type GetSystemLogsForSessionRequest =
  typeof GetSystemLogsForSessionRequest.Type;

export const GetTriggerRequest = DeleteBlueprintRequest;

export type GetTriggerRequest = typeof GetTriggerRequest.Type;

export const GetTriggersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    DependentJobName: optionalKey(NameString),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(200).annotate({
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
  Struct({
    Name: NameString,
    IncludeGraph: optionalKey(Schema_Boolean),
  }),
);

export type GetWorkflowRequest = typeof GetWorkflowRequest.Type;

export const GetWorkflowRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NameString,
    IncludeGraph: optionalKey(Schema_Boolean),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type GetWorkflowRunsRequest = typeof GetWorkflowRunsRequest.Type;

export const ListCrawlersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CrawlerNames: optionalKey(
      Schema_Array(NameString).check(isMinLength(0), isMaxLength(100)),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListCrawlersResponse = typeof ListCrawlersResponse.Type;

export const ListDevEndpointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DevEndpointNames: optionalKey(Schema_Array(NameString)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListDevEndpointsResponse = typeof ListDevEndpointsResponse.Type;

export const ListJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobNames: optionalKey(Schema_Array(NameString)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListJobsResponse = typeof ListJobsResponse.Type;

export const ListMaterializedViewRefreshTaskRunsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CatalogId: CatalogIdString,
      DatabaseName: optionalKey(NameString),
      TableName: optionalKey(NameString),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListMaterializedViewRefreshTaskRunsRequest =
  typeof ListMaterializedViewRefreshTaskRunsRequest.Type;

export const ListTriggersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TriggerNames: optionalKey(Schema_Array(NameString)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListTriggersResponse = typeof ListTriggersResponse.Type;

export const ListWorkflowsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Workflows: optionalKey(
      Schema_Array(NameString).check(isMinLength(1), isMaxLength(25)),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListWorkflowsResponse = typeof ListWorkflowsResponse.Type;

export const StartColumnStatisticsTaskRunRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DatabaseName: NameString,
      TableName: NameString,
      ColumnNameList: optionalKey(Schema_Array(NameString)),
      Role: NameString,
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
      CatalogID: optionalKey(CatalogIdString),
      SecurityConfiguration: optionalKey(NameString),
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
    Struct({
      CrawlerName: NameString,
    }),
);

export type StartCrawlerScheduleRequest =
  typeof StartCrawlerScheduleRequest.Type;

export const StartMaterializedViewRefreshTaskRunRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CatalogId: CatalogIdString,
      DatabaseName: NameString,
      TableName: NameString,
      FullRefresh: optionalKey(Schema_Boolean),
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
    Struct({
      DatabaseName: Schema_String,
      TableName: NameString,
      CatalogID: optionalKey(CatalogIdString),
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
    Struct({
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
    Struct({
      DatabaseName: NameString,
      TableName: NameString,
      Role: optionalKey(NameString),
      Schedule: optionalKey(Schema_String),
      ColumnNameList: optionalKey(Schema_Array(NameString)),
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
      CatalogID: optionalKey(CatalogIdString),
      SecurityConfiguration: optionalKey(NameString),
    }),
  );

export type UpdateColumnStatisticsTaskSettingsRequest =
  typeof UpdateColumnStatisticsTaskSettingsRequest.Type;

export const UpdateCrawlerScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CrawlerName: NameString,
      Schedule: optionalKey(Schema_String),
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
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TablesToDelete: Schema_Array(NameString).check(
      isMinLength(0),
      isMaxLength(100),
    ),
    TransactionId: optionalKey(TransactionIdString),
  }),
);

export type BatchDeleteTableRequest = typeof BatchDeleteTableRequest.Type;

export const DeleteTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    DatabaseName: NameString,
    Name: NameString,
    TransactionId: optionalKey(TransactionIdString),
  }),
);

export type DeleteTableRequest = typeof DeleteTableRequest.Type;

export const BatchDeleteTableVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      VersionIds: Schema_Array(VersionString).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    }),
);

export type BatchDeleteTableVersionRequest =
  typeof BatchDeleteTableVersionRequest.Type;

export const DeleteTableVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    VersionId: VersionString,
  }),
);

export type DeleteTableVersionRequest = typeof DeleteTableVersionRequest.Type;

export const BatchGetBlueprintsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Names: Schema_Array(OrchestrationNameString).check(
      isMinLength(1),
      isMaxLength(25),
    ),
    IncludeBlueprint: optionalKey(Schema_Boolean),
    IncludeParameterSpec: optionalKey(Schema_Boolean),
  }),
);

export type BatchGetBlueprintsRequest = typeof BatchGetBlueprintsRequest.Type;

export const CancelStatementRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SessionId: NameString,
    Id: Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    RequestOrigin: optionalKey(OrchestrationNameString),
  }),
);

export type CancelStatementRequest = typeof CancelStatementRequest.Type;

export const DeleteSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: NameString,
    RequestOrigin: optionalKey(OrchestrationNameString),
  }),
);

export type DeleteSessionRequest = typeof DeleteSessionRequest.Type;

export const GetSessionRequest = DeleteSessionRequest;

export type GetSessionRequest = typeof GetSessionRequest.Type;

export const GetStatementRequest = CancelStatementRequest;

export type GetStatementRequest = typeof GetStatementRequest.Type;

export const ListBlueprintsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Blueprints: optionalKey(Schema_Array(OrchestrationNameString)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListBlueprintsResponse = typeof ListBlueprintsResponse.Type;

export const StopSessionRequest = DeleteSessionRequest;

export type StopSessionRequest = typeof StopSessionRequest.Type;

export const FederationSourceException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FederationSourceErrorCode: optionalKey(FederationSourceErrorCode),
    Message: optionalKey(Schema_String),
  }),
);

export type FederationSourceException = typeof FederationSourceException.Type;

export const BatchStopJobRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: NameString,
    JobRunIds: Schema_Array(IdString).check(isMinLength(1), isMaxLength(25)),
  }),
);

export type BatchStopJobRunRequest = typeof BatchStopJobRunRequest.Type;

export const GetBlueprintRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BlueprintName: OrchestrationNameString,
    RunId: IdString,
  }),
);

export type GetBlueprintRunRequest = typeof GetBlueprintRunRequest.Type;

export const GetJobRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: NameString,
    RunId: IdString,
    PredecessorsIncluded: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type GetJobRunRequest = typeof GetJobRunRequest.Type;

export const GetSystemLogsForJobRunRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobName: NameString,
      RunId: IdString,
    }),
);

export type GetSystemLogsForJobRunRequest =
  typeof GetSystemLogsForJobRunRequest.Type;

export const GetWorkflowRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NameString,
    RunId: IdString,
    IncludeGraph: optionalKey(Schema_Boolean),
  }),
);

export type GetWorkflowRunRequest = typeof GetWorkflowRunRequest.Type;

export const GetWorkflowRunPropertiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: NameString,
      RunId: IdString,
    }),
);

export type GetWorkflowRunPropertiesRequest =
  typeof GetWorkflowRunPropertiesRequest.Type;

export const ResumeWorkflowRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NameString,
    RunId: IdString,
    NodeIds: Schema_Array(NameString),
  }),
);

export type ResumeWorkflowRunRequest = typeof ResumeWorkflowRunRequest.Type;

export const ResumeWorkflowRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RunId: optionalKey(IdString),
    NodeIds: optionalKey(Schema_Array(NameString)),
  }),
);

export type ResumeWorkflowRunResponse = typeof ResumeWorkflowRunResponse.Type;

export const StartBlueprintRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RunId: optionalKey(IdString),
  }),
);

export type StartBlueprintRunResponse = typeof StartBlueprintRunResponse.Type;

export const StartJobRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobRunId: optionalKey(IdString),
  }),
);

export type StartJobRunResponse = typeof StartJobRunResponse.Type;

export const StartWorkflowRunResponse = StartBlueprintRunResponse;

export type StartWorkflowRunResponse = typeof StartWorkflowRunResponse.Type;

export const StopWorkflowRunRequest = GetWorkflowRunPropertiesRequest;

export type StopWorkflowRunRequest = typeof StopWorkflowRunRequest.Type;

export const CancelMLTaskRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TransformId: optionalKey(HashString),
    TaskRunId: optionalKey(HashString),
    Status: optionalKey(TaskStatusType),
  }),
);

export type CancelMLTaskRunResponse = typeof CancelMLTaskRunResponse.Type;

export const CheckSchemaVersionValidityInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DataFormat: DataFormat,
      SchemaDefinition: SchemaDefinitionString,
    }),
);

export type CheckSchemaVersionValidityInput =
  typeof CheckSchemaVersionValidityInput.Type;

export const CheckSchemaVersionValidityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Valid: optionalKey(Schema_Boolean.annotate({ default: false })),
      Error: optionalKey(SchemaValidationError),
    }),
  );

export type CheckSchemaVersionValidityResponse =
  typeof CheckSchemaVersionValidityResponse.Type;

export const UpdateBlueprintRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: OrchestrationNameString,
    Description: optionalKey(Generic512CharString),
    BlueprintLocation: OrchestrationS3Location,
  }),
);

export type UpdateBlueprintRequest = typeof UpdateBlueprintRequest.Type;

export const FederatedResourceAlreadyExistsException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Message: optionalKey(Schema_String),
      AssociatedGlueResource: optionalKey(GlueResourceArn),
    }),
  );

export type FederatedResourceAlreadyExistsException =
  typeof FederatedResourceAlreadyExistsException.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicyHashCondition: optionalKey(HashString),
      ResourceArn: optionalKey(GlueResourceArn),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const GetResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: optionalKey(GlueResourceArn),
  }),
);

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: GlueResourceArn,
  }),
);

export type GetTagsRequest = typeof GetTagsRequest.Type;

export const RegisterConnectionTypeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConnectionTypeArn: optionalKey(GlueResourceArn),
    }),
);

export type RegisterConnectionTypeResponse =
  typeof RegisterConnectionTypeResponse.Type;

export const CreateConnectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreateConnectionStatus: optionalKey(ConnectionStatus),
  }),
);

export type CreateConnectionResponse = typeof CreateConnectionResponse.Type;

export const ListDataQualityEvaluationConfigsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Level: optionalKey(DataQualityEvaluationConfigLevel),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListDataQualityEvaluationConfigsRequest =
  typeof ListDataQualityEvaluationConfigsRequest.Type;

export const CreateDataQualityEvaluationConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: optionalKey(NameString),
      EvaluationRunMode: optionalKey(DataQualityEvaluationRunMode),
    }),
  );

export type CreateDataQualityEvaluationConfigResponse =
  typeof CreateDataQualityEvaluationConfigResponse.Type;

export const UpdateDataQualityRulesetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: NameString,
      Description: optionalKey(DescriptionString),
      Ruleset: optionalKey(DataQualityRulesetString),
    }),
);

export type UpdateDataQualityRulesetRequest =
  typeof UpdateDataQualityRulesetRequest.Type;

export const UpdateDataQualityRulesetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: optionalKey(NameString),
      Description: optionalKey(DescriptionString),
      Ruleset: optionalKey(DataQualityRulesetString),
    }),
  );

export type UpdateDataQualityRulesetResponse =
  typeof UpdateDataQualityRulesetResponse.Type;

export const CreateDevEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointName: optionalKey(Schema_String),
    Status: optionalKey(Schema_String),
    SecurityGroupIds: optionalKey(Schema_Array(Schema_String)),
    SubnetId: optionalKey(Schema_String),
    RoleArn: optionalKey(RoleArn),
    YarnEndpointAddress: optionalKey(Schema_String),
    ZeppelinRemoteSparkInterpreterPort: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    NumberOfNodes: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    WorkerType: optionalKey(WorkerType),
    GlueVersion: optionalKey(GlueVersionString),
    NumberOfWorkers: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    AvailabilityZone: optionalKey(Schema_String),
    VpcId: optionalKey(Schema_String),
    ExtraPythonLibsS3Path: optionalKey(Schema_String),
    ExtraJarsS3Path: optionalKey(Schema_String),
    FailureReason: optionalKey(Schema_String),
    SecurityConfiguration: optionalKey(NameString),
    CreatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Arguments: optionalKey(MapValue),
  }),
);

export type CreateDevEndpointResponse = typeof CreateDevEndpointResponse.Type;

export const CreateGlossaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: GlossaryName,
    Description: optionalKey(MetadataDescription),
    ClientToken: optionalKey(HashString),
  }),
);

export type CreateGlossaryRequest = typeof CreateGlossaryRequest.Type;

export const CreateGlossaryResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(GlossaryId),
    Name: optionalKey(GlossaryName),
    Description: optionalKey(MetadataDescription),
  }),
);

export type CreateGlossaryResponse = typeof CreateGlossaryResponse.Type;

export const DeleteGlossaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: GlossaryId,
  }),
);

export type DeleteGlossaryRequest = typeof DeleteGlossaryRequest.Type;

export const GetGlossaryRequest = DeleteGlossaryRequest;

export type GetGlossaryRequest = typeof GetGlossaryRequest.Type;

export const GetGlossaryResponse = /* @__PURE__ */ initializeSchema(() =>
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
  }),
);

export type GetGlossaryResponse = typeof GetGlossaryResponse.Type;

export const ListGlossaryTermsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlossaryIdentifier: GlossaryId,
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListGlossaryTermsRequest = typeof ListGlossaryTermsRequest.Type;

export const UpdateGlossaryResponse = CreateGlossaryResponse;

export type UpdateGlossaryResponse = typeof UpdateGlossaryResponse.Type;

export const CreateGlossaryTermRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlossaryIdentifier: GlossaryId,
    Name: GlossaryTermName,
    ShortDescription: optionalKey(GlossaryTermShortDescription),
    LongDescription: optionalKey(GlossaryTermLongDescription),
    ClientToken: optionalKey(HashString),
  }),
);

export type CreateGlossaryTermRequest = typeof CreateGlossaryTermRequest.Type;

export const CreateGlossaryTermResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(GlossaryTermId),
    GlossaryId: optionalKey(GlossaryId),
    Name: optionalKey(GlossaryTermName),
    ShortDescription: optionalKey(GlossaryTermShortDescription),
    LongDescription: optionalKey(GlossaryTermLongDescription),
  }),
);

export type CreateGlossaryTermResponse = typeof CreateGlossaryTermResponse.Type;

export const GetGlossaryTermResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(GlossaryTermId),
    GlossaryId: optionalKey(GlossaryId),
    Name: optionalKey(GlossaryTermName),
    ShortDescription: optionalKey(GlossaryTermShortDescription),
    LongDescription: optionalKey(GlossaryTermLongDescription),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetGlossaryTermResponse = typeof GetGlossaryTermResponse.Type;

export const UpdateGlossaryTermResponse = CreateGlossaryTermResponse;

export type UpdateGlossaryTermResponse = typeof UpdateGlossaryTermResponse.Type;

export const CreateGlueIdentityCenterConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceArn: IdentityCenterInstanceArn,
      Scopes: optionalKey(
        Schema_Array(IdentityCenterScope).check(
          isMinLength(1),
          isMaxLength(50),
        ),
      ),
      UserBackgroundSessionsEnabled: optionalKey(Schema_Boolean),
    }),
  );

export type CreateGlueIdentityCenterConfigurationRequest =
  typeof CreateGlueIdentityCenterConfigurationRequest.Type;

export const UpdateGlueIdentityCenterConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Scopes: optionalKey(
        Schema_Array(IdentityCenterScope).check(
          isMinLength(1),
          isMaxLength(50),
        ),
      ),
      UserBackgroundSessionsEnabled: optionalKey(Schema_Boolean),
    }),
  );

export type UpdateGlueIdentityCenterConfigurationRequest =
  typeof UpdateGlueIdentityCenterConfigurationRequest.Type;

export const CreateGlueIdentityCenterConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationArn: optionalKey(ApplicationArn),
    }),
  );

export type CreateGlueIdentityCenterConfigurationResponse =
  typeof CreateGlueIdentityCenterConfigurationResponse.Type;

export const GetGlueIdentityCenterConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationArn: optionalKey(ApplicationArn),
      InstanceArn: optionalKey(IdentityCenterInstanceArn),
      Scopes: optionalKey(Schema_Array(Schema_String)),
      UserBackgroundSessionsEnabled: optionalKey(Schema_Boolean),
    }),
  );

export type GetGlueIdentityCenterConfigurationResponse =
  typeof GetGlueIdentityCenterConfigurationResponse.Type;

export const DeleteIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IntegrationIdentifier: String128,
  }),
);

export type DeleteIntegrationRequest = typeof DeleteIntegrationRequest.Type;

export const DeleteIntegrationResourcePropertyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: String512,
    }),
  );

export type DeleteIntegrationResourcePropertyRequest =
  typeof DeleteIntegrationResourcePropertyRequest.Type;

export const DeleteIntegrationTablePropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: String512,
      TableName: String128,
    }),
  );

export type DeleteIntegrationTablePropertiesRequest =
  typeof DeleteIntegrationTablePropertiesRequest.Type;

export const DescribeInboundIntegrationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IntegrationArn: optionalKey(String128),
      Marker: optionalKey(String128),
      MaxRecords: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      TargetArn: optionalKey(String512),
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
  Struct({
    RegistryName: optionalKey(SchemaRegistryNameString),
    RegistryArn: optionalKey(GlueResourceArn),
  }),
);

export type UpdateRegistryResponse = typeof UpdateRegistryResponse.Type;

export const UpdateSchemaResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SchemaArn: optionalKey(GlueResourceArn),
    SchemaName: optionalKey(SchemaRegistryNameString),
    RegistryName: optionalKey(SchemaRegistryNameString),
  }),
);

export type UpdateSchemaResponse = typeof UpdateSchemaResponse.Type;

export const DeleteSchemaResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SchemaArn: optionalKey(GlueResourceArn),
    SchemaName: optionalKey(SchemaRegistryNameString),
    Status: optionalKey(SchemaStatus),
  }),
);

export type DeleteSchemaResponse = typeof DeleteSchemaResponse.Type;

export const GetSchemaResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegistryName: optionalKey(SchemaRegistryNameString),
    RegistryArn: optionalKey(GlueResourceArn),
    SchemaName: optionalKey(SchemaRegistryNameString),
    SchemaArn: optionalKey(GlueResourceArn),
    Description: optionalKey(DescriptionString),
    DataFormat: optionalKey(DataFormat),
    Compatibility: optionalKey(Compatibility),
    SchemaCheckpoint: optionalKey(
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
    LatestSchemaVersion: optionalKey(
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
    NextSchemaVersion: optionalKey(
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
    SchemaStatus: optionalKey(SchemaStatus),
    CreatedTime: optionalKey(Schema_String),
    UpdatedTime: optionalKey(Schema_String),
  }),
);

export type GetSchemaResponse = typeof GetSchemaResponse.Type;

export const GetSchemaByDefinitionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SchemaVersionId: optionalKey(SchemaVersionIdString),
      SchemaArn: optionalKey(GlueResourceArn),
      DataFormat: optionalKey(DataFormat),
      Status: optionalKey(SchemaVersionStatus),
      CreatedTime: optionalKey(Schema_String),
    }),
);

export type GetSchemaByDefinitionResponse =
  typeof GetSchemaByDefinitionResponse.Type;

export const GetSchemaVersionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SchemaVersionId: optionalKey(SchemaVersionIdString),
    SchemaDefinition: optionalKey(SchemaDefinitionString),
    DataFormat: optionalKey(DataFormat),
    SchemaArn: optionalKey(GlueResourceArn),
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
  }),
);

export type GetSchemaVersionResponse = typeof GetSchemaVersionResponse.Type;

export const RegisterSchemaVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    }),
);

export type RegisterSchemaVersionResponse =
  typeof RegisterSchemaVersionResponse.Type;

export const DeleteTableOptimizerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      CatalogId: CatalogIdString,
      DatabaseName: NameString,
      TableName: NameString,
      Type: TableOptimizerType,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListTableOptimizerRunsRequest =
  typeof ListTableOptimizerRunsRequest.Type;

export const GetWorkflowRunPropertiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RunProperties: optionalKey(WorkflowRunProperties),
    }),
  );

export type GetWorkflowRunPropertiesResponse =
  typeof GetWorkflowRunPropertiesResponse.Type;

export const PutWorkflowRunPropertiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: NameString,
      RunId: IdString,
      RunProperties: WorkflowRunProperties,
    }),
);

export type PutWorkflowRunPropertiesRequest =
  typeof PutWorkflowRunPropertiesRequest.Type;

export const StartWorkflowRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NameString,
    RunProperties: optionalKey(WorkflowRunProperties),
  }),
);

export type StartWorkflowRunRequest = typeof StartWorkflowRunRequest.Type;

export const UpdateWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NameString,
    Description: optionalKey(WorkflowDescriptionString),
    DefaultRunProperties: optionalKey(WorkflowRunProperties),
    MaxConcurrentRuns: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type UpdateWorkflowRequest = typeof UpdateWorkflowRequest.Type;

export const DeleteAttachmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssetIdentifier: AssetId,
    IterableFormName: optionalKey(IterableFormName),
    ItemIdentifier: optionalKey(ItemIdentifier),
    AttachmentName: AttachmentName,
  }),
);

export type DeleteAttachmentRequest = typeof DeleteAttachmentRequest.Type;

export const DeleteAttachmentResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssetId: optionalKey(AssetId),
    IterableFormName: optionalKey(IterableFormName),
    ItemId: optionalKey(Schema_String),
    AttachmentName: optionalKey(AttachmentName),
  }),
);

export type DeleteAttachmentResponse = typeof DeleteAttachmentResponse.Type;

export const DeleteColumnStatisticsForPartitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      PartitionValues: Schema_Array(ValueString),
      ColumnName: NameString,
    }),
  );

export type DeleteColumnStatisticsForPartitionRequest =
  typeof DeleteColumnStatisticsForPartitionRequest.Type;

export const DeletePartitionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    PartitionValues: Schema_Array(ValueString),
  }),
);

export type DeletePartitionRequest = typeof DeletePartitionRequest.Type;

export const GetColumnStatisticsForPartitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      PartitionValues: Schema_Array(ValueString),
      ColumnNames: Schema_Array(NameString).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    }),
  );

export type GetColumnStatisticsForPartitionRequest =
  typeof GetColumnStatisticsForPartitionRequest.Type;

export const DeleteFormTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: FormTypeId,
  }),
);

export type DeleteFormTypeRequest = typeof DeleteFormTypeRequest.Type;

export const GetFormTypeRequest = DeleteFormTypeRequest;

export type GetFormTypeRequest = typeof GetFormTypeRequest.Type;

export const PutAttachmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssetIdentifier: AssetId,
    IterableFormName: optionalKey(IterableFormName),
    ItemIdentifier: optionalKey(ItemIdentifier),
    AttachmentName: AttachmentName,
    Content: Schema_String,
    FormTypeIdentifier: optionalKey(FormTypeId),
    ClientToken: optionalKey(HashString),
  }),
);

export type PutAttachmentRequest = typeof PutAttachmentRequest.Type;

export const PutAttachmentResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssetId: optionalKey(AssetId),
    IterableFormName: optionalKey(IterableFormName),
    ItemId: optionalKey(Schema_String),
    AttachmentName: optionalKey(AttachmentName),
    Content: optionalKey(Schema_String),
    FormTypeId: optionalKey(FormTypeId),
  }),
);

export type PutAttachmentResponse = typeof PutAttachmentResponse.Type;

export const DeleteRegistryResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegistryName: optionalKey(SchemaRegistryNameString),
    RegistryArn: optionalKey(GlueResourceArn),
    Status: optionalKey(RegistryStatus),
  }),
);

export type DeleteRegistryResponse = typeof DeleteRegistryResponse.Type;

export const GetRegistryResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegistryName: optionalKey(SchemaRegistryNameString),
    RegistryArn: optionalKey(GlueResourceArn),
    Description: optionalKey(DescriptionString),
    Status: optionalKey(RegistryStatus),
    CreatedTime: optionalKey(Schema_String),
    UpdatedTime: optionalKey(Schema_String),
  }),
);

export type GetRegistryResponse = typeof GetRegistryResponse.Type;

export const GetEntityRecordsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Records: optionalKey(
      Schema_Array(
        Json.annotate({ expected: "JSON value", format: "password" }),
      ).annotate({ format: "password" }),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type GetEntityRecordsResponse = typeof GetEntityRecordsResponse.Type;

export const ListConnectionTypesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListConnectionTypesRequest = typeof ListConnectionTypesRequest.Type;

export const DescribeEntityRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectionName: NameString,
    CatalogId: optionalKey(CatalogIdString),
    EntityName: Schema_String,
    NextToken: optionalKey(NextToken),
    DataStoreApiVersion: optionalKey(ApiVersion),
  }),
);

export type DescribeEntityRequest = typeof DescribeEntityRequest.Type;

export const ListEntitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectionName: optionalKey(NameString),
    CatalogId: optionalKey(CatalogIdString),
    ParentEntityName: optionalKey(Schema_String),
    NextToken: optionalKey(NextToken),
    DataStoreApiVersion: optionalKey(ApiVersion),
  }),
);

export type ListEntitiesRequest = typeof ListEntitiesRequest.Type;

export const UpdateAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: AssetId,
    Name: optionalKey(AssetName),
    Description: optionalKey(AssetDescription),
    ClientToken: optionalKey(HashString),
  }),
);

export type UpdateAssetRequest = typeof UpdateAssetRequest.Type;

export const UpdateAssetResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: AssetId,
    Name: optionalKey(AssetName),
    Description: optionalKey(AssetDescription),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type UpdateAssetResponse = typeof UpdateAssetResponse.Type;

export const GetAssetTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: AssetTypeId,
  }),
);

export type GetAssetTypeRequest = typeof GetAssetTypeRequest.Type;

export const PutCatalogDiscoveryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Mode: optionalKey(CatalogDiscoveryMode),
  }),
);

export type PutCatalogDiscoveryInput = typeof PutCatalogDiscoveryInput.Type;

export const GetConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    Name: NameString,
    HidePassword: optionalKey(Schema_Boolean.annotate({ default: false })),
    ApplyOverrideForComputeEnvironment: optionalKey(ComputeEnvironment),
  }),
);

export type GetConnectionRequest = typeof GetConnectionRequest.Type;

export const GetDashboardUrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: NameString,
    ResourceType: GlueResourceType,
    RequestOrigin: optionalKey(OrchestrationNameString),
  }),
);

export type GetDashboardUrlRequest = typeof GetDashboardUrlRequest.Type;

export const GetDashboardUrlResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Url: SensitiveUrl,
  }),
);

export type GetDashboardUrlResponse = typeof GetDashboardUrlResponse.Type;

export const GetDataQualityModelResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(DataQualityModelStatus),
      StartedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CompletedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      FailureReason: optionalKey(HashString),
    }),
);

export type GetDataQualityModelResponse =
  typeof GetDataQualityModelResponse.Type;

export const GetDatabasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    ResourceShareType: optionalKey(ResourceShareType),
    AttributesToGet: optionalKey(Schema_Array(DatabaseAttributes)),
  }),
);

export type GetDatabasesRequest = typeof GetDatabasesRequest.Type;

export const GetFormTypeResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(FormTypeId),
    Name: optionalKey(FormTypeName),
    Schema: optionalKey(FormTypeSchema),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetFormTypeResponse = typeof GetFormTypeResponse.Type;

export const PutFormTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: FormTypeName,
    Schema: FormTypeSchema,
    ClientToken: optionalKey(HashString),
  }),
);

export type PutFormTypeRequest = typeof PutFormTypeRequest.Type;

export const PutFormTypeResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(FormTypeId),
    Name: optionalKey(FormTypeName),
    Schema: optionalKey(FormTypeSchema),
  }),
);

export type PutFormTypeResponse = typeof PutFormTypeResponse.Type;

export const GetJobBookmarkResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobBookmarkEntry: optionalKey(JobBookmarkEntry),
  }),
);

export type GetJobBookmarkResponse = typeof GetJobBookmarkResponse.Type;

export const ResetJobBookmarkResponse = GetJobBookmarkResponse;

export type ResetJobBookmarkResponse = typeof ResetJobBookmarkResponse.Type;

export const GetJobUpgradeAnalysisRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      analysisId: Id,
      jobName: Name,
    }),
);

export type GetJobUpgradeAnalysisRequest =
  typeof GetJobUpgradeAnalysisRequest.Type;

export const StartJobUpgradeAnalysisResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      analysisId: optionalKey(Id),
      jobName: optionalKey(Name),
    }),
);

export type StartJobUpgradeAnalysisResponse =
  typeof StartJobUpgradeAnalysisResponse.Type;

export const StopJobUpgradeAnalysisRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobName: Name,
      analysisId: Id,
    }),
);

export type StopJobUpgradeAnalysisRequest =
  typeof StopJobUpgradeAnalysisRequest.Type;

export const GetJobUpgradeAnalysisResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobName: Name,
      analysisId: Id,
      status: Status,
      sourceVersion: optionalKey(Schema_String),
      targetVersion: Schema_String,
      analysisType: optionalKey(AnalysisType),
      autoUpgradeEvaluationSummary: optionalKey(Schema_String),
      errorMessage: optionalKey(Schema_String),
      autoUpgradeEligibilitySummary: optionalKey(Schema_String),
    }),
);

export type GetJobUpgradeAnalysisResponse =
  typeof GetJobUpgradeAnalysisResponse.Type;

export const GetLineageNodeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: LineageNodeIdentifier,
  }),
);

export type GetLineageNodeRequest = typeof GetLineageNodeRequest.Type;

export const GetMappingResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Mapping: Schema_Array(MappingEntry),
  }),
);

export type GetMappingResponse = typeof GetMappingResponse.Type;

export const GetMaterializedViewRefreshTaskRunRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CatalogId: CatalogIdString,
      MaterializedViewRefreshTaskRunId: UUIDv4,
    }),
  );

export type GetMaterializedViewRefreshTaskRunRequest =
  typeof GetMaterializedViewRefreshTaskRunRequest.Type;

export const StartMaterializedViewRefreshTaskRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaterializedViewRefreshTaskRunId: optionalKey(UUIDv4),
    }),
  );

export type StartMaterializedViewRefreshTaskRunResponse =
  typeof StartMaterializedViewRefreshTaskRunResponse.Type;

export const GetResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyInJson: optionalKey(PolicyJsonString),
    PolicyHash: optionalKey(HashString),
    CreateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponse.Type;

export const GetSchemaVersionsDiffResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Diff: optionalKey(SchemaDefinitionDiff),
    }),
);

export type GetSchemaVersionsDiffResponse =
  typeof GetSchemaVersionsDiffResponse.Type;

export const GetSystemLogsForJobRunResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SystemLogsUrl: optionalKey(Url),
    }),
);

export type GetSystemLogsForJobRunResponse =
  typeof GetSystemLogsForJobRunResponse.Type;

export const GetSystemLogsForSessionResponse = GetSystemLogsForJobRunResponse;

export type GetSystemLogsForSessionResponse =
  typeof GetSystemLogsForSessionResponse.Type;

export const GetSystemTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SystemTableType: SystemTableType,
  }),
);

export type GetSystemTableRequest = typeof GetSystemTableRequest.Type;

export const GetUserDefinedFunctionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      DatabaseName: optionalKey(NameString),
      Pattern: NameString,
      FunctionType: optionalKey(FunctionType),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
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

export type GetUserDefinedFunctionsRequest =
  typeof GetUserDefinedFunctionsRequest.Type;

export const ListDataQualityStatisticAnnotationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StatisticId: optionalKey(HashString),
      ProfileId: optionalKey(HashString),
      TimestampFilter: optionalKey(TimestampFilter),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListDataQualityStatisticAnnotationsRequest =
  typeof ListDataQualityStatisticAnnotationsRequest.Type;

export const ListDataQualityStatisticsRequest =
  ListDataQualityStatisticAnnotationsRequest;

export type ListDataQualityStatisticsRequest =
  typeof ListDataQualityStatisticsRequest.Type;

export const ListStatementsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SessionId: NameString,
    RequestOrigin: optionalKey(OrchestrationNameString),
    NextToken: optionalKey(OrchestrationToken),
  }),
);

export type ListStatementsRequest = typeof ListStatementsRequest.Type;

export const ListUsageProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(OrchestrationToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
  }),
);

export type ListUsageProfilesRequest = typeof ListUsageProfilesRequest.Type;

export const PostLineageEventRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Event: LineageEvent,
  }),
);

export type PostLineageEventRequest = typeof PostLineageEventRequest.Type;

export const PutDataQualityProfileAnnotationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProfileId: HashString,
      InclusionAnnotation: InclusionAnnotationValue,
    }),
  );

export type PutDataQualityProfileAnnotationRequest =
  typeof PutDataQualityProfileAnnotationRequest.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyInJson: PolicyJsonString,
    ResourceArn: optionalKey(GlueResourceArn),
    PolicyHashCondition: optionalKey(HashString),
    PolicyExistsCondition: optionalKey(ExistCondition),
    EnableHybrid: optionalKey(EnableHybridValues),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const PutSchemaVersionMetadataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SchemaArn: optionalKey(GlueResourceArn),
      SchemaName: optionalKey(SchemaRegistryNameString),
      RegistryName: optionalKey(SchemaRegistryNameString),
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
      SchemaVersionId: optionalKey(SchemaVersionIdString),
      MetadataKey: optionalKey(MetadataKeyString),
      MetadataValue: optionalKey(MetadataValueString),
    }),
  );

export type PutSchemaVersionMetadataResponse =
  typeof PutSchemaVersionMetadataResponse.Type;

export const RemoveSchemaVersionMetadataResponse =
  PutSchemaVersionMetadataResponse;

export type RemoveSchemaVersionMetadataResponse =
  typeof RemoveSchemaVersionMetadataResponse.Type;

export const RunStatementRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SessionId: NameString,
    Code: OrchestrationStatementCodeString,
    RequestOrigin: optionalKey(OrchestrationNameString),
  }),
);

export type RunStatementRequest = typeof RunStatementRequest.Type;

export const SessionBusyException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(OrchestrationMessageString),
  }),
);

export type SessionBusyException = typeof SessionBusyException.Type;

export const StartBlueprintRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BlueprintName: OrchestrationNameString,
    Parameters: optionalKey(BlueprintParameters),
    RoleArn: OrchestrationIAMRoleArn,
  }),
);

export type StartBlueprintRunRequest = typeof StartBlueprintRunRequest.Type;

export const StartJobRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: NameString,
    JobRunQueuingEnabled: optionalKey(Schema_Boolean),
    JobRunId: optionalKey(IdString),
    Arguments: optionalKey(GenericMap),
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
    SecurityConfiguration: optionalKey(NameString),
    NotificationProperty: optionalKey(NotificationProperty),
    WorkerType: optionalKey(WorkerType),
    NumberOfWorkers: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ExecutionClass: optionalKey(ExecutionClass),
    ExecutionRoleSessionPolicy: optionalKey(OrchestrationPolicyJsonString),
  }),
);

export type StartJobRunRequest = typeof StartJobRunRequest.Type;

export const StartJobUpgradeAnalysisRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobName: Name,
      analysisId: optionalKey(Id),
      upgradeConsent: optionalKey(UpgradeConsent),
    }),
);

export type StartJobUpgradeAnalysisRequest =
  typeof StartJobUpgradeAnalysisRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: GlueResourceArn,
    TagsToRemove: Schema_Array(TagKey).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateDevEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointName: Schema_String,
    PublicKey: optionalKey(Schema_String),
    AddPublicKeys: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(5)),
    ),
    DeletePublicKeys: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(5)),
    ),
    CustomLibraries: optionalKey(DevEndpointCustomLibraries),
    UpdateEtlLibraries: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DeleteArguments: optionalKey(Schema_Array(Schema_String)),
    AddArguments: optionalKey(MapValue),
  }),
);

export type UpdateDevEndpointRequest = typeof UpdateDevEndpointRequest.Type;

export const UpdateGlossaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: GlossaryId,
    Name: optionalKey(GlossaryName),
    Description: optionalKey(UpdateGlossaryDescription),
    ClientToken: optionalKey(HashString),
  }),
);

export type UpdateGlossaryRequest = typeof UpdateGlossaryRequest.Type;

export const UpdateGlossaryTermRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: GlossaryTermId,
    Name: optionalKey(GlossaryTermName),
    ShortDescription: optionalKey(UpdateGlossaryTermShortDescription),
    LongDescription: optionalKey(UpdateGlossaryTermLongDescription),
    ClientToken: optionalKey(HashString),
  }),
);

export type UpdateGlossaryTermRequest = typeof UpdateGlossaryTermRequest.Type;

export const UpdateJobFromSourceControlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobName: optionalKey(NameString),
      Provider: optionalKey(SourceControlProvider),
      RepositoryName: optionalKey(NameString),
      RepositoryOwner: optionalKey(NameString),
      BranchName: optionalKey(NameString),
      Folder: optionalKey(NameString),
      CommitId: optionalKey(CommitIdString),
      AuthStrategy: optionalKey(SourceControlAuthStrategy),
      AuthToken: optionalKey(AuthTokenString),
    }),
  );

export type UpdateJobFromSourceControlRequest =
  typeof UpdateJobFromSourceControlRequest.Type;

export const UpdateSourceControlFromJobRequest =
  UpdateJobFromSourceControlRequest;

export type UpdateSourceControlFromJobRequest =
  typeof UpdateSourceControlFromJobRequest.Type;

export const ListIterableFormsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Items: optionalKey(Schema_Array(IterableFormListItem)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListIterableFormsResponse = typeof ListIterableFormsResponse.Type;

export const BatchGetCustomEntityTypesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CustomEntityTypes: optionalKey(Schema_Array(CustomEntityType)),
      CustomEntityTypesNotFound: optionalKey(
        Schema_Array(NameString).check(isMinLength(1), isMaxLength(50)),
      ),
    }),
  );

export type BatchGetCustomEntityTypesResponse =
  typeof BatchGetCustomEntityTypesResponse.Type;

export const ListCustomEntityTypesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CustomEntityTypes: optionalKey(Schema_Array(CustomEntityType)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListCustomEntityTypesResponse =
  typeof ListCustomEntityTypesResponse.Type;

export const GetDataQualityRulesetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: optionalKey(NameString),
      Description: optionalKey(DescriptionString),
      Ruleset: optionalKey(DataQualityRulesetString),
      TargetTable: optionalKey(DataQualityTargetTable),
      CreatedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RecommendationRunId: optionalKey(HashString),
      DataQualitySecurityConfiguration: optionalKey(NameString),
    }),
);

export type GetDataQualityRulesetResponse =
  typeof GetDataQualityRulesetResponse.Type;

export const CreatePartitionIndexRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      PartitionIndex: PartitionIndex,
    }),
);

export type CreatePartitionIndexRequest =
  typeof CreatePartitionIndexRequest.Type;

export const GetCatalogImportStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ImportStatus: optionalKey(CatalogImportStatus),
    }),
);

export type GetCatalogImportStatusResponse =
  typeof GetCatalogImportStatusResponse.Type;

export const GetCrawlerMetricsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CrawlerMetricsList: optionalKey(Schema_Array(CrawlerMetrics)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetCrawlerMetricsResponse = typeof GetCrawlerMetricsResponse.Type;

export const BatchPutDataQualityStatisticAnnotationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FailedInclusionAnnotations: optionalKey(Schema_Array(AnnotationError)),
    }),
  );

export type BatchPutDataQualityStatisticAnnotationResponse =
  typeof BatchPutDataQualityStatisticAnnotationResponse.Type;

export const ListUsageProfilesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Profiles: optionalKey(Schema_Array(UsageProfileDefinition)),
    NextToken: optionalKey(OrchestrationToken),
  }),
);

export type ListUsageProfilesResponse = typeof ListUsageProfilesResponse.Type;

export const BatchGetDevEndpointsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DevEndpoints: optionalKey(Schema_Array(DevEndpoint)),
      DevEndpointsNotFound: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(25)),
      ),
    }),
);

export type BatchGetDevEndpointsResponse =
  typeof BatchGetDevEndpointsResponse.Type;

export const GetDevEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DevEndpoint: optionalKey(DevEndpoint),
  }),
);

export type GetDevEndpointResponse = typeof GetDevEndpointResponse.Type;

export const GetDevEndpointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DevEndpoints: optionalKey(Schema_Array(DevEndpoint)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetDevEndpointsResponse = typeof GetDevEndpointsResponse.Type;

export const ListGlossariesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Items: optionalKey(Schema_Array(GlossaryItem)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListGlossariesResponse = typeof ListGlossariesResponse.Type;

export const ListGlossaryTermsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Items: optionalKey(Schema_Array(GlossaryTermItem)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListGlossaryTermsResponse = typeof ListGlossaryTermsResponse.Type;

export const DescribeIntegrationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IntegrationIdentifier: optionalKey(String128),
      Marker: optionalKey(String128),
      MaxRecords: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      Filters: optionalKey(Schema_Array(IntegrationFilter)),
    }),
);

export type DescribeIntegrationsRequest =
  typeof DescribeIntegrationsRequest.Type;

export const ListIntegrationResourcePropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Marker: optionalKey(String4096),
      Filters: optionalKey(Schema_Array(IntegrationResourcePropertyFilter)),
      MaxRecords: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
  );

export type ListIntegrationResourcePropertiesRequest =
  typeof ListIntegrationResourcePropertiesRequest.Type;

export const ListIntegrationTablePropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Marker: optionalKey(String4096),
      Filters: optionalKey(Schema_Array(IntegrationTablePropertiesFilter)),
      MaxRecords: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
  );

export type ListIntegrationTablePropertiesRequest =
  typeof ListIntegrationTablePropertiesRequest.Type;

export const CreateIntegrationResourcePropertyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: String512,
      ResourcePropertyArn: optionalKey(String512),
      SourceProcessingProperties: optionalKey(SourceProcessingProperties),
      TargetProcessingProperties: optionalKey(TargetProcessingProperties),
    }),
  );

export type CreateIntegrationResourcePropertyResponse =
  typeof CreateIntegrationResourcePropertyResponse.Type;

export const GetIntegrationResourcePropertyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: optionalKey(String512),
      ResourcePropertyArn: optionalKey(String512),
      SourceProcessingProperties: optionalKey(SourceProcessingProperties),
      TargetProcessingProperties: optionalKey(TargetProcessingProperties),
    }),
  );

export type GetIntegrationResourcePropertyResponse =
  typeof GetIntegrationResourcePropertyResponse.Type;

export const UpdateIntegrationResourcePropertyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: String512,
      SourceProcessingProperties: optionalKey(SourceProcessingProperties),
      TargetProcessingProperties: optionalKey(TargetProcessingProperties),
    }),
  );

export type UpdateIntegrationResourcePropertyRequest =
  typeof UpdateIntegrationResourcePropertyRequest.Type;

export const UpdateIntegrationResourcePropertyResponse =
  GetIntegrationResourcePropertyResponse;

export type UpdateIntegrationResourcePropertyResponse =
  typeof UpdateIntegrationResourcePropertyResponse.Type;

export const DeleteRegistryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegistryId: RegistryId,
  }),
);

export type DeleteRegistryInput = typeof DeleteRegistryInput.Type;

export const GetRegistryInput = DeleteRegistryInput;

export type GetRegistryInput = typeof GetRegistryInput.Type;

export const ListSchemasInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegistryId: optionalKey(RegistryId),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListSchemasInput = typeof ListSchemasInput.Type;

export const UpdateRegistryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegistryId: RegistryId,
    Description: DescriptionString,
  }),
);

export type UpdateRegistryInput = typeof UpdateRegistryInput.Type;

export const DeleteSchemaInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SchemaId: SchemaId,
  }),
);

export type DeleteSchemaInput = typeof DeleteSchemaInput.Type;

export const DeleteSchemaVersionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SchemaId: SchemaId,
    Versions: VersionsString,
  }),
);

export type DeleteSchemaVersionsInput = typeof DeleteSchemaVersionsInput.Type;

export const GetSchemaInput = DeleteSchemaInput;

export type GetSchemaInput = typeof GetSchemaInput.Type;

export const GetSchemaByDefinitionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SchemaId: SchemaId,
    SchemaDefinition: SchemaDefinitionString,
  }),
);

export type GetSchemaByDefinitionInput = typeof GetSchemaByDefinitionInput.Type;

export const GetSchemaVersionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SchemaId: optionalKey(SchemaId),
    SchemaVersionId: optionalKey(SchemaVersionIdString),
    SchemaVersionNumber: optionalKey(SchemaVersionNumber),
  }),
);

export type GetSchemaVersionInput = typeof GetSchemaVersionInput.Type;

export const GetSchemaVersionsDiffInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SchemaId: SchemaId,
    FirstSchemaVersionNumber: SchemaVersionNumber,
    SecondSchemaVersionNumber: SchemaVersionNumber,
    SchemaDiffType: SchemaDiffType,
  }),
);

export type GetSchemaVersionsDiffInput = typeof GetSchemaVersionsDiffInput.Type;

export const ListSchemaVersionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SchemaId: SchemaId,
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListSchemaVersionsInput = typeof ListSchemaVersionsInput.Type;

export const RegisterSchemaVersionInput = GetSchemaByDefinitionInput;

export type RegisterSchemaVersionInput = typeof RegisterSchemaVersionInput.Type;

export const UpdateSchemaInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SchemaId: SchemaId,
    SchemaVersionNumber: optionalKey(SchemaVersionNumber),
    Compatibility: optionalKey(Compatibility),
    Description: optionalKey(DescriptionString),
  }),
);

export type UpdateSchemaInput = typeof UpdateSchemaInput.Type;

export const ListSchemasResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Schemas: optionalKey(Schema_Array(SchemaListItem)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListSchemasResponse = typeof ListSchemasResponse.Type;

export const ListSchemaVersionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Schemas: optionalKey(Schema_Array(SchemaVersionListItem)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListSchemaVersionsResponse = typeof ListSchemaVersionsResponse.Type;

export const BatchDeletePartitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      PartitionsToDelete: Schema_Array(PartitionValueList).check(
        isMinLength(0),
        isMaxLength(25),
      ),
    }),
);

export type BatchDeletePartitionRequest =
  typeof BatchDeletePartitionRequest.Type;

export const ListRegistriesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Registries: optionalKey(Schema_Array(RegistryListItem)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListRegistriesResponse = typeof ListRegistriesResponse.Type;

export const SearchAssetsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Items: optionalKey(Schema_Array(SearchResultItem)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type SearchAssetsOutput = typeof SearchAssetsOutput.Type;

export const ListAssetTypesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Items: optionalKey(Schema_Array(AssetTypeItem)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListAssetTypesResponse = typeof ListAssetTypesResponse.Type;

export const ListFormTypesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Items: Schema_Array(FormTypeItem),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListFormTypesResponse = typeof ListFormTypesResponse.Type;

export const GetLineageNodeResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: LineageNodeId,
    TypeName: LineageNodeTypeName,
    SourceIdentifier: optionalKey(LineageNodeSourceIdentifier),
    EventTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Name: optionalKey(LineageNodeName),
    Description: optionalKey(MetadataDescription),
    UpstreamNodes: optionalKey(
      Schema_Array(LineageNodeReference).check(
        isMinLength(0),
        isMaxLength(250),
      ),
    ),
    DownstreamNodes: optionalKey(
      Schema_Array(LineageNodeReference).check(
        isMinLength(0),
        isMaxLength(250),
      ),
    ),
    FormsOutput: optionalKey(Schema_Array(LineageForm)),
  }),
);

export type GetLineageNodeResponse = typeof GetLineageNodeResponse.Type;

export const GetResourcePoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GetResourcePoliciesResponseList: optionalKey(Schema_Array(GluePolicy)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type GetResourcePoliciesResponse =
  typeof GetResourcePoliciesResponse.Type;

export const BatchPutDataQualityStatisticAnnotationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InclusionAnnotations: Schema_Array(DatapointInclusionAnnotation),
      ClientToken: optionalKey(HashString),
    }),
  );

export type BatchPutDataQualityStatisticAnnotationRequest =
  typeof BatchPutDataQualityStatisticAnnotationRequest.Type;

export const GetDataQualityModelResultResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CompletedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Model: optionalKey(Schema_Array(StatisticModelResult)),
    }),
  );

export type GetDataQualityModelResultResponse =
  typeof GetDataQualityModelResultResponse.Type;

export const PutSchemaVersionMetadataInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SchemaId: optionalKey(SchemaId),
      SchemaVersionNumber: optionalKey(SchemaVersionNumber),
      SchemaVersionId: optionalKey(SchemaVersionIdString),
      MetadataKeyValue: MetadataKeyValuePair,
    }),
);

export type PutSchemaVersionMetadataInput =
  typeof PutSchemaVersionMetadataInput.Type;

export const QuerySchemaVersionMetadataInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SchemaId: optionalKey(SchemaId),
      SchemaVersionNumber: optionalKey(SchemaVersionNumber),
      SchemaVersionId: optionalKey(SchemaVersionIdString),
      MetadataList: optionalKey(Schema_Array(MetadataKeyValuePair)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
);

export type QuerySchemaVersionMetadataInput =
  typeof QuerySchemaVersionMetadataInput.Type;

export const RemoveSchemaVersionMetadataInput = PutSchemaVersionMetadataInput;

export type RemoveSchemaVersionMetadataInput =
  typeof RemoveSchemaVersionMetadataInput.Type;

export const GetPartitionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    PartitionValues: Schema_Array(ValueString),
    AuditContext: optionalKey(AuditContext),
  }),
);

export type GetPartitionRequest = typeof GetPartitionRequest.Type;

export const GetPartitionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    Expression: optionalKey(PredicateString),
    NextToken: optionalKey(Schema_String),
    Segment: optionalKey(Segment),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    ExcludeColumnSchema: optionalKey(Schema_Boolean),
    TransactionId: optionalKey(TransactionIdString),
    QueryAsOfTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AuditContext: optionalKey(AuditContext),
  }),
);

export type GetPartitionsRequest = typeof GetPartitionsRequest.Type;

export const GetTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    DatabaseName: NameString,
    Name: NameString,
    TransactionId: optionalKey(TransactionIdString),
    QueryAsOfTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AuditContext: optionalKey(AuditContext),
    IncludeStatusDetails: optionalKey(Schema_Boolean),
    AttributesToGet: optionalKey(Schema_Array(TableAttributes)),
  }),
);

export type GetTableRequest = typeof GetTableRequest.Type;

export const GetTableVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    VersionId: optionalKey(VersionString),
    AuditContext: optionalKey(AuditContext),
  }),
);

export type GetTableVersionRequest = typeof GetTableVersionRequest.Type;

export const GetTableVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    AuditContext: optionalKey(AuditContext),
  }),
);

export type GetTableVersionsRequest = typeof GetTableVersionsRequest.Type;

export const GetTablesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    DatabaseName: NameString,
    Expression: optionalKey(FilterString),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    TransactionId: optionalKey(TransactionIdString),
    QueryAsOfTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AuditContext: optionalKey(AuditContext),
    ResourceShareType: optionalKey(TableResourceShareType),
    IncludeStatusDetails: optionalKey(Schema_Boolean),
    AttributesToGet: optionalKey(Schema_Array(TableAttributes)),
  }),
);

export type GetTablesRequest = typeof GetTablesRequest.Type;

export const BatchGetTableOptimizerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Entries: Schema_Array(BatchGetTableOptimizerEntry),
    }),
);

export type BatchGetTableOptimizerRequest =
  typeof BatchGetTableOptimizerRequest.Type;

export const CreateBlueprintRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: OrchestrationNameString,
    Description: optionalKey(Generic512CharString),
    BlueprintLocation: OrchestrationS3Location,
    Tags: optionalKey(TagsMap),
  }),
);

export type CreateBlueprintRequest = typeof CreateBlueprintRequest.Type;

export const CreateColumnStatisticsTaskSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DatabaseName: NameString,
      TableName: NameString,
      Role: NameString,
      Schedule: optionalKey(Schema_String),
      ColumnNameList: optionalKey(Schema_Array(NameString)),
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
      CatalogID: optionalKey(CatalogIdString),
      SecurityConfiguration: optionalKey(NameString),
      Tags: optionalKey(TagsMap),
    }),
  );

export type CreateColumnStatisticsTaskSettingsRequest =
  typeof CreateColumnStatisticsTaskSettingsRequest.Type;

export const CreateCustomEntityTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: NameString,
      RegexString: NameString,
      ContextWords: optionalKey(
        Schema_Array(NameString).check(isMinLength(1), isMaxLength(20)),
      ),
      Tags: optionalKey(TagsMap),
    }),
);

export type CreateCustomEntityTypeRequest =
  typeof CreateCustomEntityTypeRequest.Type;

export const CreateDataQualityRulesetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: NameString,
      Description: optionalKey(DescriptionString),
      Ruleset: DataQualityRulesetString,
      Tags: optionalKey(TagsMap),
      TargetTable: optionalKey(DataQualityTargetTable),
      DataQualitySecurityConfiguration: optionalKey(NameString),
      ClientToken: optionalKey(HashString),
    }),
);

export type CreateDataQualityRulesetRequest =
  typeof CreateDataQualityRulesetRequest.Type;

export const CreateDevEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointName: Schema_String,
    RoleArn: RoleArn,
    SecurityGroupIds: optionalKey(Schema_Array(Schema_String)),
    SubnetId: optionalKey(Schema_String),
    PublicKey: optionalKey(Schema_String),
    PublicKeys: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(5)),
    ),
    NumberOfNodes: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    WorkerType: optionalKey(WorkerType),
    GlueVersion: optionalKey(GlueVersionString),
    NumberOfWorkers: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ExtraPythonLibsS3Path: optionalKey(Schema_String),
    ExtraJarsS3Path: optionalKey(Schema_String),
    SecurityConfiguration: optionalKey(NameString),
    Tags: optionalKey(TagsMap),
    Arguments: optionalKey(MapValue),
  }),
);

export type CreateDevEndpointRequest = typeof CreateDevEndpointRequest.Type;

export const CreateRegistryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegistryName: SchemaRegistryNameString,
    Description: optionalKey(DescriptionString),
    Tags: optionalKey(TagsMap),
  }),
);

export type CreateRegistryInput = typeof CreateRegistryInput.Type;

export const CreateRegistryResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegistryArn: optionalKey(GlueResourceArn),
    RegistryName: optionalKey(SchemaRegistryNameString),
    Description: optionalKey(DescriptionString),
    Tags: optionalKey(TagsMap),
  }),
);

export type CreateRegistryResponse = typeof CreateRegistryResponse.Type;

export const CreateSchemaInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegistryId: optionalKey(RegistryId),
    SchemaName: SchemaRegistryNameString,
    DataFormat: DataFormat,
    Compatibility: optionalKey(Compatibility),
    Description: optionalKey(DescriptionString),
    Tags: optionalKey(TagsMap),
    SchemaDefinition: optionalKey(SchemaDefinitionString),
  }),
);

export type CreateSchemaInput = typeof CreateSchemaInput.Type;

export const CreateSchemaResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegistryName: optionalKey(SchemaRegistryNameString),
    RegistryArn: optionalKey(GlueResourceArn),
    SchemaName: optionalKey(SchemaRegistryNameString),
    SchemaArn: optionalKey(GlueResourceArn),
    Description: optionalKey(DescriptionString),
    DataFormat: optionalKey(DataFormat),
    Compatibility: optionalKey(Compatibility),
    SchemaCheckpoint: optionalKey(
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
    LatestSchemaVersion: optionalKey(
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
    NextSchemaVersion: optionalKey(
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
    SchemaStatus: optionalKey(SchemaStatus),
    Tags: optionalKey(TagsMap),
    SchemaVersionId: optionalKey(SchemaVersionIdString),
    SchemaVersionStatus: optionalKey(SchemaVersionStatus),
  }),
);

export type CreateSchemaResponse = typeof CreateSchemaResponse.Type;

export const CreateWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NameString,
    Description: optionalKey(WorkflowDescriptionString),
    DefaultRunProperties: optionalKey(WorkflowRunProperties),
    Tags: optionalKey(TagsMap),
    MaxConcurrentRuns: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type CreateWorkflowRequest = typeof CreateWorkflowRequest.Type;

export const GetTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: optionalKey(TagsMap),
  }),
);

export type GetTagsResponse = typeof GetTagsResponse.Type;

export const ListBlueprintsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
    Tags: optionalKey(TagsMap),
  }),
);

export type ListBlueprintsRequest = typeof ListBlueprintsRequest.Type;

export const ListCrawlersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
    Tags: optionalKey(TagsMap),
  }),
);

export type ListCrawlersRequest = typeof ListCrawlersRequest.Type;

export const ListCustomEntityTypesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Tags: optionalKey(TagsMap),
    }),
);

export type ListCustomEntityTypesRequest =
  typeof ListCustomEntityTypesRequest.Type;

export const ListDevEndpointsRequest = ListCustomEntityTypesRequest;

export type ListDevEndpointsRequest = typeof ListDevEndpointsRequest.Type;

export const ListJobsRequest = ListCustomEntityTypesRequest;

export type ListJobsRequest = typeof ListJobsRequest.Type;

export const ListSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(OrchestrationToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Tags: optionalKey(TagsMap),
    RequestOrigin: optionalKey(OrchestrationNameString),
  }),
);

export type ListSessionsRequest = typeof ListSessionsRequest.Type;

export const ListTriggersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    DependentJobName: optionalKey(NameString),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
    Tags: optionalKey(TagsMap),
  }),
);

export type ListTriggersRequest = typeof ListTriggersRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: GlueResourceArn,
    TagsToAdd: TagsMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateIntegrationResourcePropertyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: String512,
      SourceProcessingProperties: optionalKey(SourceProcessingProperties),
      TargetProcessingProperties: optionalKey(TargetProcessingProperties),
      Tags: optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateIntegrationResourcePropertyRequest =
  typeof CreateIntegrationResourcePropertyRequest.Type;

export const DeleteIntegrationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceArn: String512,
    TargetArn: String512,
    IntegrationName: String128,
    Description: optionalKey(IntegrationDescription),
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
    Errors: optionalKey(Schema_Array(IntegrationError)),
    DataFilter: optionalKey(String2048),
  }),
);

export type DeleteIntegrationResponse = typeof DeleteIntegrationResponse.Type;

export const CreateClassifierRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GrokClassifier: optionalKey(CreateGrokClassifierRequest),
    XMLClassifier: optionalKey(CreateXMLClassifierRequest),
    JsonClassifier: optionalKey(CreateJsonClassifierRequest),
    CsvClassifier: optionalKey(CreateCsvClassifierRequest),
  }),
);

export type CreateClassifierRequest = typeof CreateClassifierRequest.Type;

export const UpdateClassifierRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GrokClassifier: optionalKey(UpdateGrokClassifierRequest),
    XMLClassifier: optionalKey(UpdateXMLClassifierRequest),
    JsonClassifier: optionalKey(UpdateJsonClassifierRequest),
    CsvClassifier: optionalKey(UpdateCsvClassifierRequest),
  }),
);

export type UpdateClassifierRequest = typeof UpdateClassifierRequest.Type;

export const GetConnectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    Filter: optionalKey(GetConnectionsFilter),
    HidePassword: optionalKey(Schema_Boolean.annotate({ default: false })),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type GetConnectionsRequest = typeof GetConnectionsRequest.Type;

export const CreateIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IntegrationName: String128,
    SourceArn: String512,
    TargetArn: String512,
    Description: optionalKey(IntegrationDescription),
    DataFilter: optionalKey(String2048),
    KmsKeyId: optionalKey(String2048),
    AdditionalEncryptionContext: optionalKey(
      IntegrationAdditionalEncryptionContextMap,
    ),
    Tags: optionalKey(Schema_Array(Tag)),
    IntegrationConfig: optionalKey(IntegrationConfig),
  }),
);

export type CreateIntegrationRequest = typeof CreateIntegrationRequest.Type;

export const CreateIntegrationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceArn: String512,
    TargetArn: String512,
    IntegrationName: String128,
    Description: optionalKey(IntegrationDescription),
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
    Errors: optionalKey(Schema_Array(IntegrationError)),
    DataFilter: optionalKey(String2048),
    IntegrationConfig: optionalKey(IntegrationConfig),
  }),
);

export type CreateIntegrationResponse = typeof CreateIntegrationResponse.Type;

export const ModifyIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IntegrationIdentifier: String128,
    Description: optionalKey(IntegrationDescription),
    DataFilter: optionalKey(String2048),
    IntegrationConfig: optionalKey(IntegrationConfig),
    IntegrationName: optionalKey(String128),
  }),
);

export type ModifyIntegrationRequest = typeof ModifyIntegrationRequest.Type;

export const ModifyIntegrationResponse = CreateIntegrationResponse;

export type ModifyIntegrationResponse = typeof ModifyIntegrationResponse.Type;

export const CreateScriptRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DagNodes: optionalKey(Schema_Array(CodeGenNode)),
    DagEdges: optionalKey(Schema_Array(CodeGenEdge)),
    Language: optionalKey(Language),
  }),
);

export type CreateScriptRequest = typeof CreateScriptRequest.Type;

export const GetDataflowGraphResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DagNodes: optionalKey(Schema_Array(CodeGenNode)),
    DagEdges: optionalKey(Schema_Array(CodeGenEdge)),
  }),
);

export type GetDataflowGraphResponse = typeof GetDataflowGraphResponse.Type;

export const GetMappingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Source: CatalogEntry,
    Sinks: optionalKey(Schema_Array(CatalogEntry)),
    Location: optionalKey(Location),
  }),
);

export type GetMappingRequest = typeof GetMappingRequest.Type;

export const GetPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Mapping: Schema_Array(MappingEntry),
    Source: CatalogEntry,
    Sinks: optionalKey(Schema_Array(CatalogEntry)),
    Location: optionalKey(Location),
    Language: optionalKey(Language),
    AdditionalPlanOptionsMap: optionalKey(AdditionalPlanOptionsMap),
  }),
);

export type GetPlanRequest = typeof GetPlanRequest.Type;

export const CreateSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: NameString,
    Description: optionalKey(DescriptionString),
    Role: OrchestrationRoleArn,
    Command: SessionCommand,
    Timeout: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    IdleTimeout: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    DefaultArguments: optionalKey(OrchestrationArgumentsMap),
    Connections: optionalKey(ConnectionsList),
    MaxCapacity: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NumberOfWorkers: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    WorkerType: optionalKey(WorkerType),
    SecurityConfiguration: optionalKey(NameString),
    GlueVersion: optionalKey(GlueVersionString),
    Tags: optionalKey(TagsMap),
    RequestOrigin: optionalKey(OrchestrationNameString),
    SessionType: optionalKey(SessionType),
  }),
);

export type CreateSessionRequest = typeof CreateSessionRequest.Type;

export const DeleteSchemaVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SchemaVersionErrors: optionalKey(Schema_Array(SchemaVersionErrorItem)),
    }),
);

export type DeleteSchemaVersionsResponse =
  typeof DeleteSchemaVersionsResponse.Type;

export const DescribeEntityResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Fields: optionalKey(Schema_Array(Field)),
    NextToken: optionalKey(NextToken),
  }),
);

export type DescribeEntityResponse = typeof DescribeEntityResponse.Type;

export const ListEntitiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Entities: optionalKey(Schema_Array(Entity)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListEntitiesResponse = typeof ListEntitiesResponse.Type;

export const GetBlueprintRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BlueprintRun: optionalKey(BlueprintRun),
  }),
);

export type GetBlueprintRunResponse = typeof GetBlueprintRunResponse.Type;

export const GetBlueprintRunsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BlueprintRuns: optionalKey(Schema_Array(BlueprintRun)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetBlueprintRunsResponse = typeof GetBlueprintRunsResponse.Type;

export const GetCatalogDiscoveryOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Mode: optionalKey(CatalogDiscoveryMode),
    Errors: optionalKey(
      Schema_Array(CatalogDiscoveryError).check(
        isMinLength(0),
        isMaxLength(25),
      ),
    ),
  }),
);

export type GetCatalogDiscoveryOutput = typeof GetCatalogDiscoveryOutput.Type;

export const PutCatalogDiscoveryOutput = GetCatalogDiscoveryOutput;

export type PutCatalogDiscoveryOutput = typeof PutCatalogDiscoveryOutput.Type;

export const GetColumnStatisticsTaskRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ColumnStatisticsTaskRun: optionalKey(ColumnStatisticsTaskRun),
    }),
  );

export type GetColumnStatisticsTaskRunResponse =
  typeof GetColumnStatisticsTaskRunResponse.Type;

export const GetColumnStatisticsTaskRunsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ColumnStatisticsTaskRuns: optionalKey(
        Schema_Array(ColumnStatisticsTaskRun),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetColumnStatisticsTaskRunsResponse =
  typeof GetColumnStatisticsTaskRunsResponse.Type;

export const GetEntityRecordsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectionName: optionalKey(NameString),
    CatalogId: optionalKey(CatalogIdString),
    EntityName: Schema_String,
    NextToken: optionalKey(NextToken),
    DataStoreApiVersion: optionalKey(ApiVersion),
    ConnectionOptions: optionalKey(ConnectionOptions),
    FilterPredicate: optionalKey(FilterPredicate),
    Limit: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
    OrderBy: optionalKey(Schema_String),
    SelectedFields: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1000)),
    ),
  }),
);

export type GetEntityRecordsRequest = typeof GetEntityRecordsRequest.Type;

export const GetMLTaskRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TransformId: HashString,
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Filter: optionalKey(TaskRunFilterCriteria),
    Sort: optionalKey(TaskRunSortCriteria),
  }),
);

export type GetMLTaskRunsRequest = typeof GetMLTaskRunsRequest.Type;

export const GetMaterializedViewRefreshTaskRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaterializedViewRefreshTaskRun: optionalKey(
        MaterializedViewRefreshTaskRun,
      ),
    }),
  );

export type GetMaterializedViewRefreshTaskRunResponse =
  typeof GetMaterializedViewRefreshTaskRunResponse.Type;

export const ListMaterializedViewRefreshTaskRunsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaterializedViewRefreshTaskRuns: optionalKey(
        Schema_Array(MaterializedViewRefreshTaskRun),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListMaterializedViewRefreshTaskRunsResponse =
  typeof ListMaterializedViewRefreshTaskRunsResponse.Type;

export const GetSessionEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SparkConnect: SessionEndpoint,
  }),
);

export type GetSessionEndpointResponse = typeof GetSessionEndpointResponse.Type;

export const GetSystemTableResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SystemTableType: optionalKey(SystemTableType),
    Status: optionalKey(Schema_String),
    TableArn: optionalKey(ArnString),
    StatusDetails: optionalKey(Schema_String),
    EncryptionConfiguration: optionalKey(SystemTableEncryptionConfiguration),
    AdditionalConfiguration: optionalKey(SystemTablesConfigurationMap),
  }),
);

export type GetSystemTableResponse = typeof GetSystemTableResponse.Type;

export const UpdateSystemTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SystemTableType: SystemTableType,
    Action: TableAction,
    EncryptionConfiguration: optionalKey(SystemTableEncryptionConfiguration),
    AdditionalConfiguration: optionalKey(SystemTablesConfigurationMap),
  }),
);

export type UpdateSystemTableRequest = typeof UpdateSystemTableRequest.Type;

export const ListCrawlsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CrawlerName: NameString,
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Filters: optionalKey(Schema_Array(CrawlsFilter)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListCrawlsRequest = typeof ListCrawlsRequest.Type;

export const ListCrawlsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Crawls: optionalKey(Schema_Array(CrawlerHistory)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListCrawlsResponse = typeof ListCrawlsResponse.Type;

export const SearchTablesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    NextToken: optionalKey(Schema_String),
    Filters: optionalKey(Schema_Array(PropertyPredicate)),
    SearchText: optionalKey(ValueString),
    SortCriteria: optionalKey(
      Schema_Array(SortCriterion).check(isMinLength(0), isMaxLength(1)),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    ResourceShareType: optionalKey(ResourceShareType),
    IncludeStatusDetails: optionalKey(Schema_Boolean),
  }),
);

export type SearchTablesRequest = typeof SearchTablesRequest.Type;

export const ListDataQualityRulesetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filter: optionalKey(DataQualityRulesetFilterCriteria),
      Tags: optionalKey(TagsMap),
    }),
);

export type ListDataQualityRulesetsRequest =
  typeof ListDataQualityRulesetsRequest.Type;

export const ListDataQualityRulesetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Rulesets: optionalKey(Schema_Array(DataQualityRulesetListDetails)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListDataQualityRulesetsResponse =
  typeof ListDataQualityRulesetsResponse.Type;

export const GetMLTaskRunResponse = /* @__PURE__ */ initializeSchema(() =>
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
  }),
);

export type GetMLTaskRunResponse = typeof GetMLTaskRunResponse.Type;

export const GetJobRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobRun: optionalKey(JobRun),
  }),
);

export type GetJobRunResponse = typeof GetJobRunResponse.Type;

export const GetJobRunsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobRuns: optionalKey(Schema_Array(JobRun)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetJobRunsResponse = typeof GetJobRunsResponse.Type;

export const BatchCreatePartitionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Errors: optionalKey(Schema_Array(PartitionError)),
    }),
);

export type BatchCreatePartitionResponse =
  typeof BatchCreatePartitionResponse.Type;

export const BatchDeletePartitionResponse = BatchCreatePartitionResponse;

export type BatchDeletePartitionResponse =
  typeof BatchDeletePartitionResponse.Type;

export const BatchDeleteConnectionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Succeeded: optionalKey(Schema_Array(NameString)),
      Errors: optionalKey(ErrorByName),
    }),
);

export type BatchDeleteConnectionResponse =
  typeof BatchDeleteConnectionResponse.Type;

export const BatchDeleteTableResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Errors: optionalKey(Schema_Array(TableError)),
  }),
);

export type BatchDeleteTableResponse = typeof BatchDeleteTableResponse.Type;

export const BatchDeleteTableVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Errors: optionalKey(Schema_Array(TableVersionError)),
    }),
);

export type BatchDeleteTableVersionResponse =
  typeof BatchDeleteTableVersionResponse.Type;

export const BatchStopJobRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SuccessfulSubmissions: optionalKey(
      Schema_Array(BatchStopJobRunSuccessfulSubmission),
    ),
    Errors: optionalKey(Schema_Array(BatchStopJobRunError)),
  }),
);

export type BatchStopJobRunResponse = typeof BatchStopJobRunResponse.Type;

export const BatchUpdatePartitionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Errors: optionalKey(Schema_Array(BatchUpdatePartitionFailureEntry)),
    }),
);

export type BatchUpdatePartitionResponse =
  typeof BatchUpdatePartitionResponse.Type;

export const CreateIntegrationTablePropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: String512,
      TableName: String128,
      SourceTableConfig: optionalKey(SourceTableConfig),
      TargetTableConfig: optionalKey(TargetTableConfig),
    }),
  );

export type CreateIntegrationTablePropertiesRequest =
  typeof CreateIntegrationTablePropertiesRequest.Type;

export const GetIntegrationTablePropertiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: optionalKey(String512),
      TableName: optionalKey(String128),
      SourceTableConfig: optionalKey(SourceTableConfig),
      TargetTableConfig: optionalKey(TargetTableConfig),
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
    Struct({
      IntegrationResourcePropertyList: optionalKey(
        Schema_Array(IntegrationResourceProperty),
      ),
      Marker: optionalKey(String4096),
    }),
  );

export type ListIntegrationResourcePropertiesResponse =
  typeof ListIntegrationResourcePropertiesResponse.Type;

export const PutAssetResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: AssetId,
    Name: AssetName,
    Description: optionalKey(AssetDescription),
    AssetTypeId: AssetTypeId,
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Forms: optionalKey(AssetFormMap),
  }),
);

export type PutAssetResponse = typeof PutAssetResponse.Type;

export const GetAssetTypeResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(AssetTypeId),
    Name: optionalKey(AssetTypeName),
    Forms: optionalKey(AssetTypeFormOutputMap),
  }),
);

export type GetAssetTypeResponse = typeof GetAssetTypeResponse.Type;

export const PutAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssetTypeIdentifier: optionalKey(AssetTypeId),
    Identifier: AssetId,
    Name: AssetName,
    Description: optionalKey(AssetDescription),
    Forms: AssetFormInputMap,
    ClientToken: optionalKey(HashString),
  }),
);

export type PutAssetRequest = typeof PutAssetRequest.Type;

export const ListDataQualityStatisticAnnotationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Annotations: optionalKey(Schema_Array(StatisticAnnotation)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListDataQualityStatisticAnnotationsResponse =
  typeof ListDataQualityStatisticAnnotationsResponse.Type;

export const ListDataQualityStatisticsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Statistics: optionalKey(Schema_Array(StatisticSummary)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListDataQualityStatisticsResponse =
  typeof ListDataQualityStatisticsResponse.Type;

export const BatchGetBlueprintsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Blueprints: optionalKey(Schema_Array(Blueprint)),
    MissingBlueprints: optionalKey(Schema_Array(OrchestrationNameString)),
  }),
);

export type BatchGetBlueprintsResponse = typeof BatchGetBlueprintsResponse.Type;

export const GetBlueprintResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Blueprint: optionalKey(Blueprint),
  }),
);

export type GetBlueprintResponse = typeof GetBlueprintResponse.Type;

export const UpdateMLTransformRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TransformId: HashString,
    Name: optionalKey(NameString),
    Description: optionalKey(DescriptionString),
    Parameters: optionalKey(TransformParameters),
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
  }),
);

export type UpdateMLTransformRequest = typeof UpdateMLTransformRequest.Type;

export const GetClassifierResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Classifier: optionalKey(Classifier),
  }),
);

export type GetClassifierResponse = typeof GetClassifierResponse.Type;

export const GetClassifiersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Classifiers: optionalKey(Schema_Array(Classifier)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetClassifiersResponse = typeof GetClassifiersResponse.Type;

export const DescribeInboundIntegrationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InboundIntegrations: optionalKey(Schema_Array(InboundIntegration)),
      Marker: optionalKey(String128),
    }),
  );

export type DescribeInboundIntegrationsResponse =
  typeof DescribeInboundIntegrationsResponse.Type;

export const DescribeIntegrationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Integrations: optionalKey(Schema_Array(Integration)),
      Marker: optionalKey(String128),
    }),
);

export type DescribeIntegrationsResponse =
  typeof DescribeIntegrationsResponse.Type;

export const CreateSessionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Session: optionalKey(Session),
  }),
);

export type CreateSessionResponse = typeof CreateSessionResponse.Type;

export const GetSessionResponse = CreateSessionResponse;

export type GetSessionResponse = typeof GetSessionResponse.Type;

export const ListSessionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Ids: optionalKey(Schema_Array(NameString)),
    Sessions: optionalKey(Schema_Array(Session)),
    NextToken: optionalKey(OrchestrationToken),
  }),
);

export type ListSessionsResponse = typeof ListSessionsResponse.Type;

export const GetMLTransformsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Filter: optionalKey(TransformFilterCriteria),
    Sort: optionalKey(TransformSortCriteria),
  }),
);

export type GetMLTransformsRequest = typeof GetMLTransformsRequest.Type;

export const ListMLTransformsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Filter: optionalKey(TransformFilterCriteria),
    Sort: optionalKey(TransformSortCriteria),
    Tags: optionalKey(TagsMap),
  }),
);

export type ListMLTransformsRequest = typeof ListMLTransformsRequest.Type;

export const ListConnectionTypesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConnectionTypes: optionalKey(Schema_Array(ConnectionTypeBrief)),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListConnectionTypesResponse =
  typeof ListConnectionTypesResponse.Type;

export const BatchGetPartitionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    PartitionsToGet: Schema_Array(PartitionValueList).check(
      isMinLength(0),
      isMaxLength(1000),
    ),
    AuditContext: optionalKey(AuditContext),
    QuerySessionContext: optionalKey(QuerySessionContext),
  }),
);

export type BatchGetPartitionRequest = typeof BatchGetPartitionRequest.Type;

export const GetUnfilteredPartitionMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Region: optionalKey(ValueString),
      CatalogId: CatalogIdString,
      DatabaseName: NameString,
      TableName: NameString,
      PartitionValues: Schema_Array(ValueString),
      AuditContext: optionalKey(AuditContext),
      SupportedPermissionTypes: Schema_Array(PermissionType).check(
        isMinLength(1),
        isMaxLength(255),
      ),
      QuerySessionContext: optionalKey(QuerySessionContext),
    }),
  );

export type GetUnfilteredPartitionMetadataRequest =
  typeof GetUnfilteredPartitionMetadataRequest.Type;

export const GetUnfilteredPartitionsMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Region: optionalKey(ValueString),
      CatalogId: CatalogIdString,
      DatabaseName: NameString,
      TableName: NameString,
      Expression: optionalKey(PredicateString),
      AuditContext: optionalKey(AuditContext),
      SupportedPermissionTypes: Schema_Array(PermissionType).check(
        isMinLength(1),
        isMaxLength(255),
      ),
      NextToken: optionalKey(Schema_String),
      Segment: optionalKey(Segment),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      QuerySessionContext: optionalKey(QuerySessionContext),
    }),
  );

export type GetUnfilteredPartitionsMetadataRequest =
  typeof GetUnfilteredPartitionsMetadataRequest.Type;

export const GetUnfilteredTableMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Region: optionalKey(ValueString),
      CatalogId: CatalogIdString,
      DatabaseName: NameString,
      Name: NameString,
      AuditContext: optionalKey(AuditContext),
      SupportedPermissionTypes: Schema_Array(PermissionType).check(
        isMinLength(1),
        isMaxLength(255),
      ),
      ParentResourceArn: optionalKey(ArnString),
      RootResourceArn: optionalKey(ArnString),
      SupportedDialect: optionalKey(SupportedDialect),
      Permissions: optionalKey(Schema_Array(Permission)),
      QuerySessionContext: optionalKey(QuerySessionContext),
    }),
  );

export type GetUnfilteredTableMetadataRequest =
  typeof GetUnfilteredTableMetadataRequest.Type;

export const CreateCrawlerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NameString,
    Role: Schema_String,
    DatabaseName: optionalKey(Schema_String),
    Description: optionalKey(DescriptionString),
    Targets: CrawlerTargets,
    Schedule: optionalKey(Schema_String),
    Classifiers: optionalKey(Schema_Array(NameString)),
    TablePrefix: optionalKey(TablePrefix),
    SchemaChangePolicy: optionalKey(SchemaChangePolicy),
    RecrawlPolicy: optionalKey(RecrawlPolicy),
    LineageConfiguration: optionalKey(LineageConfiguration),
    LakeFormationConfiguration: optionalKey(LakeFormationConfiguration),
    Configuration: optionalKey(Schema_String),
    CrawlerSecurityConfiguration: optionalKey(CrawlerSecurityConfiguration),
    Tags: optionalKey(TagsMap),
    CatalogId: optionalKey(CatalogIdString),
  }),
);

export type CreateCrawlerRequest = typeof CreateCrawlerRequest.Type;

export const UpdateCrawlerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NameString,
    Role: optionalKey(Schema_String),
    DatabaseName: optionalKey(Schema_String),
    Description: optionalKey(DescriptionStringRemovable),
    Targets: optionalKey(CrawlerTargets),
    Schedule: optionalKey(Schema_String),
    Classifiers: optionalKey(Schema_Array(NameString)),
    TablePrefix: optionalKey(TablePrefix),
    SchemaChangePolicy: optionalKey(SchemaChangePolicy),
    RecrawlPolicy: optionalKey(RecrawlPolicy),
    LineageConfiguration: optionalKey(LineageConfiguration),
    LakeFormationConfiguration: optionalKey(LakeFormationConfiguration),
    Configuration: optionalKey(Schema_String),
    CrawlerSecurityConfiguration: optionalKey(CrawlerSecurityConfiguration),
    CatalogId: optionalKey(CatalogIdString),
  }),
);

export type UpdateCrawlerRequest = typeof UpdateCrawlerRequest.Type;

export const CreateMLTransformRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NameString,
    Description: optionalKey(DescriptionString),
    InputRecordTables: Schema_Array(GlueTable).check(
      isMinLength(0),
      isMaxLength(10),
    ),
    Parameters: TransformParameters,
    Role: Schema_String,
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
    Tags: optionalKey(TagsMap),
    TransformEncryption: optionalKey(TransformEncryption),
  }),
);

export type CreateMLTransformRequest = typeof CreateMLTransformRequest.Type;

export const CreateSecurityConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: NameString,
      EncryptionConfiguration: EncryptionConfiguration,
    }),
  );

export type CreateSecurityConfigurationRequest =
  typeof CreateSecurityConfigurationRequest.Type;

export const CreateTriggerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NameString,
    WorkflowName: optionalKey(NameString),
    Type: TriggerType,
    Schedule: optionalKey(Schema_String),
    Predicate: optionalKey(Predicate),
    Actions: Schema_Array(Action),
    Description: optionalKey(DescriptionString),
    StartOnCreation: optionalKey(Schema_Boolean.annotate({ default: false })),
    Tags: optionalKey(TagsMap),
    EventBatchingCondition: optionalKey(EventBatchingCondition),
  }),
);

export type CreateTriggerRequest = typeof CreateTriggerRequest.Type;

export const CreateUserDefinedFunctionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      DatabaseName: NameString,
      FunctionInput: UserDefinedFunctionInput,
    }),
  );

export type CreateUserDefinedFunctionRequest =
  typeof CreateUserDefinedFunctionRequest.Type;

export const UpdateUserDefinedFunctionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      DatabaseName: NameString,
      FunctionName: NameString,
      FunctionInput: UserDefinedFunctionInput,
    }),
  );

export type UpdateUserDefinedFunctionRequest =
  typeof UpdateUserDefinedFunctionRequest.Type;

export const GetUserDefinedFunctionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserDefinedFunction: optionalKey(UserDefinedFunction),
    }),
);

export type GetUserDefinedFunctionResponse =
  typeof GetUserDefinedFunctionResponse.Type;

export const GetUserDefinedFunctionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserDefinedFunctions: optionalKey(Schema_Array(UserDefinedFunction)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type GetUserDefinedFunctionsResponse =
  typeof GetUserDefinedFunctionsResponse.Type;

export const GetAssetOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: AssetId,
    Name: optionalKey(AssetName),
    Description: optionalKey(AssetDescription),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AssetTypeId: AssetTypeId,
    GlossaryTerms: optionalKey(Schema_Array(GlossaryTermId)),
    Forms: optionalKey(AssetFormMap),
    Attachments: optionalKey(AssetFormMap),
    IterableForms: optionalKey(IterableFormMap),
  }),
);

export type GetAssetOutput = typeof GetAssetOutput.Type;

export const GetColumnStatisticsTaskSettingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ColumnStatisticsTaskSettings: optionalKey(ColumnStatisticsTaskSettings),
    }),
  );

export type GetColumnStatisticsTaskSettingsResponse =
  typeof GetColumnStatisticsTaskSettingsResponse.Type;

export const GetDataCatalogEncryptionSettingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataCatalogEncryptionSettings: optionalKey(DataCatalogEncryptionSettings),
    }),
  );

export type GetDataCatalogEncryptionSettingsResponse =
  typeof GetDataCatalogEncryptionSettingsResponse.Type;

export const PutDataCatalogEncryptionSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      DataCatalogEncryptionSettings: DataCatalogEncryptionSettings,
    }),
  );

export type PutDataCatalogEncryptionSettingsRequest =
  typeof PutDataCatalogEncryptionSettingsRequest.Type;

export const PutDataCatalogExportConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(HashString),
      S3TablesConfiguration: optionalKey(S3TablesConfiguration),
      Assets: optionalKey(AssetsExport),
      Lineage: optionalKey(LineageExport),
      DataQuality: optionalKey(DataQualityExport),
    }),
  );

export type PutDataCatalogExportConfigurationInput =
  typeof PutDataCatalogExportConfigurationInput.Type;

export const PutDataCatalogExportConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      S3TablesConfiguration: optionalKey(S3TablesConfiguration),
      Assets: optionalKey(AssetsExport),
      Lineage: optionalKey(LineageExport),
      DataQuality: optionalKey(DataQualityExport),
    }),
  );

export type PutDataCatalogExportConfigurationOutput =
  typeof PutDataCatalogExportConfigurationOutput.Type;

export const GetDataCatalogExportConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CreatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      S3TablesConfiguration: optionalKey(S3TablesConfigurationResult),
      Assets: optionalKey(AssetsExportResult),
      Lineage: optionalKey(LineageExportResult),
      DataQuality: optionalKey(DataQualityExportResult),
    }),
  );

export type GetDataCatalogExportConfigurationOutput =
  typeof GetDataCatalogExportConfigurationOutput.Type;

export const GetStatementResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Statement: optionalKey(Statement),
  }),
);

export type GetStatementResponse = typeof GetStatementResponse.Type;

export const ListStatementsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Statements: optionalKey(Schema_Array(Statement)),
    NextToken: optionalKey(OrchestrationToken),
  }),
);

export type ListStatementsResponse = typeof ListStatementsResponse.Type;

export const ListTableOptimizerRunsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      DatabaseName: optionalKey(NameString),
      TableName: optionalKey(NameString),
      NextToken: optionalKey(Schema_String),
      TableOptimizerRuns: optionalKey(Schema_Array(TableOptimizerRun)),
    }),
);

export type ListTableOptimizerRunsResponse =
  typeof ListTableOptimizerRunsResponse.Type;

export const GetMLTaskRunsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskRuns: optionalKey(Schema_Array(TaskRun)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetMLTaskRunsResponse = typeof GetMLTaskRunsResponse.Type;

export const PublishDataQualityResultV2Request =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Dimensions: PublishDataQualityResultDimensions,
      Tags: optionalKey(PublishDataQualityResultTags),
      ExecutionStartedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ExecutionCompletedOn: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Score: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
      RuleResults: Schema_Array(DataQualityRuleResult).check(
        isMinLength(0),
        isMaxLength(2000),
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
      Statistics: optionalKey(Schema_Array(StatisticSummary)),
      RunConfiguration: optionalKey(DataQualityConfigurationV2),
      ClientToken: optionalKey(ClientTokenString),
      EvaluationContext: NameString,
      Descriptors: optionalKey(PublishDataQualityResultDescriptors),
      RulesetName: optionalKey(HashString),
      DataQualitySecurityConfiguration: optionalKey(NameString),
      Telemetry: optionalKey(DataQualityTelemetry),
    }),
  );

export type PublishDataQualityResultV2Request =
  typeof PublishDataQualityResultV2Request.Type;

export const GetMLTransformResponse = /* @__PURE__ */ initializeSchema(() =>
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
  }),
);

export type GetMLTransformResponse = typeof GetMLTransformResponse.Type;

export const ListDataQualityEvaluationConfigsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataQualityEvaluationConfigs: optionalKey(
        Schema_Array(DataQualityEvaluationConfigListDetails),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListDataQualityEvaluationConfigsResponse =
  typeof ListDataQualityEvaluationConfigsResponse.Type;

export const GetDataQualityResultResponse = /* @__PURE__ */ initializeSchema(
  () =>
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
    }),
);

export type GetDataQualityResultResponse =
  typeof GetDataQualityResultResponse.Type;

export const GetDataQualityResultV2Response = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResultId: optionalKey(HashString),
      EvaluationRunMode: optionalKey(DataQualityEvaluationRunMode),
      DataQualityEvaluationConfig: optionalKey(NameString),
      DataSource: optionalKey(DataSource),
      ProfileId: optionalKey(HashString),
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
    }),
);

export type GetDataQualityResultV2Response =
  typeof GetDataQualityResultV2Response.Type;

export const GetDataQualityRuleRecommendationRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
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
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      RecommendedRuleset: optionalKey(DataQualityRulesetString),
      CreatedRulesetName: optionalKey(NameString),
      DataQualitySecurityConfiguration: optionalKey(NameString),
      AdditionalRunOptions: optionalKey(
        DataQualityRuleRecommendationRunAdditionalRunOptions,
      ),
      RecommendationMode: optionalKey(RecommendationMode),
    }),
  );

export type GetDataQualityRuleRecommendationRunResponse =
  typeof GetDataQualityRuleRecommendationRunResponse.Type;

export const StartDataQualityRuleRecommendationRunRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataSource: DataSource,
      Role: Schema_String,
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
      CreatedRulesetName: optionalKey(NameString),
      DataQualitySecurityConfiguration: optionalKey(NameString),
      ClientToken: optionalKey(HashString),
      AdditionalRunOptions: optionalKey(
        DataQualityRuleRecommendationRunAdditionalRunOptions,
      ),
      RecommendationMode: optionalKey(RecommendationMode),
    }),
  );

export type StartDataQualityRuleRecommendationRunRequest =
  typeof StartDataQualityRuleRecommendationRunRequest.Type;

export const ListIntegrationTablePropertiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IntegrationTablePropertiesList: optionalKey(
        Schema_Array(IntegrationTableProperties),
      ),
      Marker: optionalKey(String4096),
    }),
  );

export type ListIntegrationTablePropertiesResponse =
  typeof ListIntegrationTablePropertiesResponse.Type;

export const GetPartitionIndexesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PartitionIndexDescriptorList: optionalKey(
        Schema_Array(PartitionIndexDescriptor),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type GetPartitionIndexesResponse =
  typeof GetPartitionIndexesResponse.Type;

export const BatchGetIterableFormsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Items: optionalKey(Schema_Array(IterableFormItem)),
      Errors: optionalKey(Schema_Array(ItemError)),
    }),
);

export type BatchGetIterableFormsResponse =
  typeof BatchGetIterableFormsResponse.Type;

export const QuerySchemaVersionMetadataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MetadataInfoMap: optionalKey(MetadataInfoMap),
      SchemaVersionId: optionalKey(SchemaVersionIdString),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type QuerySchemaVersionMetadataResponse =
  typeof QuerySchemaVersionMetadataResponse.Type;

export const CreateTableOptimizerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
  Struct({
    Crawlers: optionalKey(Schema_Array(Crawler)),
    CrawlersNotFound: optionalKey(
      Schema_Array(NameString).check(isMinLength(0), isMaxLength(100)),
    ),
  }),
);

export type BatchGetCrawlersResponse = typeof BatchGetCrawlersResponse.Type;

export const GetCrawlerResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Crawler: optionalKey(Crawler),
  }),
);

export type GetCrawlerResponse = typeof GetCrawlerResponse.Type;

export const GetCrawlersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Crawlers: optionalKey(Schema_Array(Crawler)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetCrawlersResponse = typeof GetCrawlersResponse.Type;

export const GetSecurityConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecurityConfiguration: optionalKey(SecurityConfiguration),
    }),
  );

export type GetSecurityConfigurationResponse =
  typeof GetSecurityConfigurationResponse.Type;

export const GetSecurityConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecurityConfigurations: optionalKey(Schema_Array(SecurityConfiguration)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetSecurityConfigurationsResponse =
  typeof GetSecurityConfigurationsResponse.Type;

export const BatchGetTriggersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Triggers: optionalKey(Schema_Array(Trigger)),
    TriggersNotFound: optionalKey(Schema_Array(NameString)),
  }),
);

export type BatchGetTriggersResponse = typeof BatchGetTriggersResponse.Type;

export const GetTriggerResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Trigger: optionalKey(Trigger),
  }),
);

export type GetTriggerResponse = typeof GetTriggerResponse.Type;

export const GetTriggersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Triggers: optionalKey(Schema_Array(Trigger)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetTriggersResponse = typeof GetTriggersResponse.Type;

export const UpdateTriggerResponse = GetTriggerResponse;

export type UpdateTriggerResponse = typeof UpdateTriggerResponse.Type;

export const UpdateTriggerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NameString,
    TriggerUpdate: TriggerUpdate,
  }),
);

export type UpdateTriggerRequest = typeof UpdateTriggerRequest.Type;

export const CreateDatabaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    DatabaseInput: DatabaseInput,
    Tags: optionalKey(TagsMap),
  }),
);

export type CreateDatabaseRequest = typeof CreateDatabaseRequest.Type;

export const UpdateDatabaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    Name: NameString,
    DatabaseInput: DatabaseInput,
  }),
);

export type UpdateDatabaseRequest = typeof UpdateDatabaseRequest.Type;

export const GetDatabaseResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Database: optionalKey(Database),
  }),
);

export type GetDatabaseResponse = typeof GetDatabaseResponse.Type;

export const GetDatabasesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DatabaseList: Schema_Array(Database),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetDatabasesResponse = typeof GetDatabasesResponse.Type;

export const CreateUsageProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NameString,
    Description: optionalKey(DescriptionString),
    Configuration: ProfileConfiguration,
    Tags: optionalKey(TagsMap),
  }),
);

export type CreateUsageProfileRequest = typeof CreateUsageProfileRequest.Type;

export const GetUsageProfileResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(NameString),
    Description: optionalKey(DescriptionString),
    Configuration: optionalKey(ProfileConfiguration),
    CreatedOn: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedOn: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetUsageProfileResponse = typeof GetUsageProfileResponse.Type;

export const UpdateUsageProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NameString,
    Description: optionalKey(DescriptionString),
    Configuration: ProfileConfiguration,
  }),
);

export type UpdateUsageProfileRequest = typeof UpdateUsageProfileRequest.Type;

export const GetColumnStatisticsForPartitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ColumnStatisticsList: optionalKey(Schema_Array(ColumnStatistics)),
      Errors: optionalKey(Schema_Array(ColumnError)),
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
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      PartitionValues: Schema_Array(ValueString),
      ColumnStatisticsList: Schema_Array(ColumnStatistics).check(
        isMinLength(0),
        isMaxLength(25),
      ),
    }),
  );

export type UpdateColumnStatisticsForPartitionRequest =
  typeof UpdateColumnStatisticsForPartitionRequest.Type;

export const UpdateColumnStatisticsForTableRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      ColumnStatisticsList: Schema_Array(ColumnStatistics).check(
        isMinLength(0),
        isMaxLength(25),
      ),
    }),
  );

export type UpdateColumnStatisticsForTableRequest =
  typeof UpdateColumnStatisticsForTableRequest.Type;

export const SearchAssetsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SearchText: optionalKey(SearchText),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
    Sort: optionalKey(SearchSort),
    FilterClause: optionalKey(SearchFilterClause),
  }),
);

export type SearchAssetsInput = typeof SearchAssetsInput.Type;

export const GetMLTransformsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Transforms: Schema_Array(MLTransform),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetMLTransformsResponse = typeof GetMLTransformsResponse.Type;

export const BatchGetDataQualityResultResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Results: Schema_Array(DataQualityResult),
      ResultsNotFound: optionalKey(
        Schema_Array(HashString).check(isMinLength(1), isMaxLength(100)),
      ),
    }),
  );

export type BatchGetDataQualityResultResponse =
  typeof BatchGetDataQualityResultResponse.Type;

export const BatchGetDataQualityResultV2Response =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Results: Schema_Array(DataQualityResultV2Item).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      ResultsNotFound: optionalKey(
        Schema_Array(HashString).check(isMinLength(1), isMaxLength(100)),
      ),
    }),
  );

export type BatchGetDataQualityResultV2Response =
  typeof BatchGetDataQualityResultV2Response.Type;

export const CreateDataQualityEvaluationConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: NameString,
      Level: DataQualityEvaluationConfigLevel,
      DataSource: DataQualityEvaluationConfigDataSource,
      RulesetName: optionalKey(NameString),
      ManagedRulesetName: optionalKey(
        DataQualityEvaluationConfigManagedRuleset,
      ),
      Triggers: optionalKey(
        Schema_Array(DataQualityEvaluationConfigTrigger).check(
          isMinLength(1),
          isMaxLength(3),
        ),
      ),
      ScheduleExpression: optionalKey(
        DataQualityEvaluationConfigScheduleExpression,
      ),
      StartAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Role: Schema_String,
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
        DataQualityEvaluationConfigAdditionalRunOptions,
      ),
      AdditionalDataSources: optionalKey(DataSourceMap),
      Tags: optionalKey(TagsMap),
      ClientToken: optionalKey(ClientTokenString),
    }),
  );

export type CreateDataQualityEvaluationConfigRequest =
  typeof CreateDataQualityEvaluationConfigRequest.Type;

export const GetDataQualityEvaluationConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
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
      DataSource: optionalKey(DataQualityEvaluationConfigDataSource),
      RulesetName: optionalKey(NameString),
      ManagedRulesetName: optionalKey(
        DataQualityEvaluationConfigManagedRuleset,
      ),
      Triggers: optionalKey(
        Schema_Array(DataQualityEvaluationConfigTrigger).check(
          isMinLength(1),
          isMaxLength(3),
        ),
      ),
      ScheduleExpression: optionalKey(
        DataQualityEvaluationConfigScheduleExpression,
      ),
      StartAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      PauseRuns: optionalKey(Schema_Boolean),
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
        DataQualityEvaluationConfigAdditionalRunOptions,
      ),
      AdditionalDataSources: optionalKey(DataSourceMap),
    }),
  );

export type GetDataQualityEvaluationConfigResponse =
  typeof GetDataQualityEvaluationConfigResponse.Type;

export const GetDataQualityRulesetEvaluationRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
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
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      RulesetNames: optionalKey(
        Schema_Array(NameString).check(isMinLength(1), isMaxLength(10)),
      ),
      ResultIds: optionalKey(
        Schema_Array(HashString).check(isMinLength(1), isMaxLength(10)),
      ),
      AdditionalDataSources: optionalKey(DataSourceMap),
    }),
  );

export type GetDataQualityRulesetEvaluationRunResponse =
  typeof GetDataQualityRulesetEvaluationRunResponse.Type;

export const StartDataQualityRulesetEvaluationRunRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataSource: DataSource,
      Role: Schema_String,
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
      ClientToken: optionalKey(HashString),
      AdditionalRunOptions: optionalKey(
        DataQualityEvaluationRunAdditionalRunOptions,
      ),
      RulesetNames: Schema_Array(NameString).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      AdditionalDataSources: optionalKey(DataSourceMap),
    }),
  );

export type StartDataQualityRulesetEvaluationRunRequest =
  typeof StartDataQualityRulesetEvaluationRunRequest.Type;

export const UpdateDataQualityEvaluationConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: NameString,
      DataSource: optionalKey(DataQualityEvaluationConfigDataSource),
      RulesetName: optionalKey(NameString),
      ManagedRulesetName: optionalKey(
        DataQualityEvaluationConfigManagedRuleset,
      ),
      Triggers: optionalKey(
        Schema_Array(DataQualityEvaluationConfigTrigger).check(
          isMinLength(1),
          isMaxLength(3),
        ),
      ),
      ScheduleExpression: optionalKey(
        DataQualityEvaluationConfigScheduleExpression,
      ),
      StartAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      PauseRuns: optionalKey(Schema_Boolean),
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
        DataQualityEvaluationConfigAdditionalRunOptions,
      ),
      AdditionalDataSources: optionalKey(DataSourceMap),
    }),
  );

export type UpdateDataQualityEvaluationConfigRequest =
  typeof UpdateDataQualityEvaluationConfigRequest.Type;

export const UpdateDataQualityEvaluationConfigResponse =
  GetDataQualityEvaluationConfigResponse;

export type UpdateDataQualityEvaluationConfigResponse =
  typeof UpdateDataQualityEvaluationConfigResponse.Type;

export const ListDataQualityResultsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Filter: optionalKey(DataQualityResultFilterCriteria),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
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
    Struct({
      Results: Schema_Array(DataQualityResultDescription),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListDataQualityResultsResponse =
  typeof ListDataQualityResultsResponse.Type;

export const ListDataQualityResultsV2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Filter: optionalKey(DataQualityResultsV2FilterCriteria),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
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
    Struct({
      Results: Schema_Array(DataQualityResultsV2Description).check(
        isMinLength(0),
        isMaxLength(1000),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListDataQualityResultsV2Response =
  typeof ListDataQualityResultsV2Response.Type;

export const ListDataQualityRuleRecommendationRunsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Filter: optionalKey(DataQualityRuleRecommendationRunFilter),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Tags: optionalKey(TagsMap),
    }),
  );

export type ListDataQualityRuleRecommendationRunsRequest =
  typeof ListDataQualityRuleRecommendationRunsRequest.Type;

export const ListDataQualityRuleRecommendationRunsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Runs: optionalKey(
        Schema_Array(DataQualityRuleRecommendationRunDescription),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListDataQualityRuleRecommendationRunsResponse =
  typeof ListDataQualityRuleRecommendationRunsResponse.Type;

export const ListDataQualityRulesetEvaluationRunsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Filter: optionalKey(DataQualityRulesetEvaluationRunFilter),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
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
    Struct({
      Runs: optionalKey(
        Schema_Array(DataQualityRulesetEvaluationRunDescription),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListDataQualityRulesetEvaluationRunsResponse =
  typeof ListDataQualityRulesetEvaluationRunsResponse.Type;

export const GetTableOptimizerResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    DatabaseName: optionalKey(NameString),
    TableName: optionalKey(NameString),
    TableOptimizer: optionalKey(TableOptimizer),
  }),
);

export type GetTableOptimizerResponse = typeof GetTableOptimizerResponse.Type;

export const BatchCreatePartitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      PartitionInputList: Schema_Array(PartitionInput).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    }),
);

export type BatchCreatePartitionRequest =
  typeof BatchCreatePartitionRequest.Type;

export const CreatePartitionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    PartitionInput: PartitionInput,
  }),
);

export type CreatePartitionRequest = typeof CreatePartitionRequest.Type;

export const UpdatePartitionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    DatabaseName: NameString,
    TableName: NameString,
    PartitionValueList: Schema_Array(ValueString).check(
      isMinLength(0),
      isMaxLength(100),
    ),
    PartitionInput: PartitionInput,
  }),
);

export type UpdatePartitionRequest = typeof UpdatePartitionRequest.Type;

export const BatchGetPartitionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Partitions: optionalKey(Schema_Array(Partition)),
    UnprocessedKeys: optionalKey(
      Schema_Array(PartitionValueList).check(isMinLength(0), isMaxLength(1000)),
    ),
  }),
);

export type BatchGetPartitionResponse = typeof BatchGetPartitionResponse.Type;

export const GetPartitionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Partition: optionalKey(Partition),
  }),
);

export type GetPartitionResponse = typeof GetPartitionResponse.Type;

export const GetPartitionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Partitions: optionalKey(Schema_Array(Partition)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetPartitionsResponse = typeof GetPartitionsResponse.Type;

export const GetUnfilteredPartitionMetadataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Partition: optionalKey(Partition),
      AuthorizedColumns: optionalKey(Schema_Array(NameString)),
      IsRegisteredWithLakeFormation: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type GetUnfilteredPartitionMetadataResponse =
  typeof GetUnfilteredPartitionMetadataResponse.Type;

export const UpdateColumnStatisticsForPartitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Errors: optionalKey(Schema_Array(ColumnStatisticsError)),
    }),
  );

export type UpdateColumnStatisticsForPartitionResponse =
  typeof UpdateColumnStatisticsForPartitionResponse.Type;

export const UpdateColumnStatisticsForTableResponse =
  UpdateColumnStatisticsForPartitionResponse;

export type UpdateColumnStatisticsForTableResponse =
  typeof UpdateColumnStatisticsForTableResponse.Type;

export const GetConnectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Connection: optionalKey(Connection),
  }),
);

export type GetConnectionResponse = typeof GetConnectionResponse.Type;

export const GetConnectionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectionList: optionalKey(Schema_Array(Connection)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetConnectionsResponse = typeof GetConnectionsResponse.Type;

export const CreateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    ConnectionInput: ConnectionInput,
    Tags: optionalKey(TagsMap),
  }),
);

export type CreateConnectionRequest = typeof CreateConnectionRequest.Type;

export const UpdateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    Name: NameString,
    ConnectionInput: ConnectionInput,
  }),
);

export type UpdateConnectionRequest = typeof UpdateConnectionRequest.Type;

export const TestConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectionName: optionalKey(NameString),
    CatalogId: optionalKey(CatalogIdString),
    TestConnectionInput: optionalKey(TestConnectionInput),
  }),
);

export type TestConnectionRequest = typeof TestConnectionRequest.Type;

export const GetTableResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Table: optionalKey(Table),
  }),
);

export type GetTableResponse = typeof GetTableResponse.Type;

export const GetTablesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableList: optionalKey(Schema_Array(Table)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetTablesResponse = typeof GetTablesResponse.Type;

export const GetUnfilteredTableMetadataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Table: optionalKey(Table),
      AuthorizedColumns: optionalKey(Schema_Array(NameString)),
      IsRegisteredWithLakeFormation: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      CellFilters: optionalKey(Schema_Array(ColumnRowFilter)),
      QueryAuthorizationId: optionalKey(HashString),
      IsMultiDialectView: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      IsMaterializedView: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      ResourceArn: optionalKey(ArnString),
      IsProtected: optionalKey(Schema_Boolean.annotate({ default: false })),
      Permissions: optionalKey(Schema_Array(Permission)),
      RowFilter: optionalKey(PredicateString),
    }),
  );

export type GetUnfilteredTableMetadataResponse =
  typeof GetUnfilteredTableMetadataResponse.Type;

export const SearchTablesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    TableList: optionalKey(Schema_Array(Table)),
  }),
);

export type SearchTablesResponse = typeof SearchTablesResponse.Type;

export const BatchGetDataQualityRulesetEvaluationRunResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Runs: optionalKey(Schema_Array(DataQualityRulesetEvaluationRun)),
      RunsNotFound: optionalKey(
        Schema_Array(HashString).check(isMinLength(1), isMaxLength(100)),
      ),
    }),
  );

export type BatchGetDataQualityRulesetEvaluationRunResponse =
  typeof BatchGetDataQualityRulesetEvaluationRunResponse.Type;

export const BatchGetTableOptimizerResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TableOptimizers: optionalKey(Schema_Array(BatchTableOptimizer)),
      Failures: optionalKey(Schema_Array(BatchGetTableOptimizerError)),
    }),
);

export type BatchGetTableOptimizerResponse =
  typeof BatchGetTableOptimizerResponse.Type;

export const BatchUpdatePartitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CatalogId: optionalKey(CatalogIdString),
      DatabaseName: NameString,
      TableName: NameString,
      Entries: Schema_Array(BatchUpdatePartitionRequestEntry).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
);

export type BatchUpdatePartitionRequest =
  typeof BatchUpdatePartitionRequest.Type;

export const GetUnfilteredPartitionsMetadataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UnfilteredPartitions: optionalKey(Schema_Array(UnfilteredPartition)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetUnfilteredPartitionsMetadataResponse =
  typeof GetUnfilteredPartitionsMetadataResponse.Type;

export const CreateTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    DatabaseName: NameString,
    Name: optionalKey(NameString),
    TableInput: optionalKey(TableInput),
    PartitionIndexes: optionalKey(Schema_Array(PartitionIndex)),
    TransactionId: optionalKey(TransactionIdString),
    OpenTableFormatInput: optionalKey(OpenTableFormatInput),
  }),
);

export type CreateTableRequest = typeof CreateTableRequest.Type;

export const GetTableVersionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableVersion: optionalKey(TableVersion),
  }),
);

export type GetTableVersionResponse = typeof GetTableVersionResponse.Type;

export const GetTableVersionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableVersions: optionalKey(Schema_Array(TableVersion)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetTableVersionsResponse = typeof GetTableVersionsResponse.Type;

export const CreateCatalogRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: CatalogNameString,
    CatalogInput: CatalogInput,
    Tags: optionalKey(TagsMap),
  }),
);

export type CreateCatalogRequest = typeof CreateCatalogRequest.Type;

export const UpdateCatalogRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: CatalogIdString,
    CatalogInput: CatalogInput,
  }),
);

export type UpdateCatalogRequest = typeof UpdateCatalogRequest.Type;

export const GetCatalogResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: optionalKey(Catalog),
  }),
);

export type GetCatalogResponse = typeof GetCatalogResponse.Type;

export const GetCatalogsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogList: Schema_Array(Catalog),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetCatalogsResponse = typeof GetCatalogsResponse.Type;

export const UpdateTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(CatalogIdString),
    DatabaseName: NameString,
    Name: optionalKey(NameString),
    TableInput: optionalKey(TableInput),
    SkipArchive: optionalKey(Schema_Boolean),
    TransactionId: optionalKey(TransactionIdString),
    VersionId: optionalKey(VersionString),
    ViewUpdateAction: optionalKey(ViewUpdateAction),
    Force: optionalKey(Schema_Boolean.annotate({ default: false })),
    UpdateOpenTableFormatInput: optionalKey(UpdateOpenTableFormatInput),
  }),
);

export type UpdateTableRequest = typeof UpdateTableRequest.Type;

export const CreateJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: NameString,
    JobMode: optionalKey(JobMode),
    JobRunQueuingEnabled: optionalKey(Schema_Boolean),
    Description: optionalKey(DescriptionString),
    LogUri: optionalKey(Schema_String),
    Role: Schema_String,
    ExecutionProperty: optionalKey(ExecutionProperty),
    Command: JobCommand,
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
    SecurityConfiguration: optionalKey(NameString),
    Tags: optionalKey(TagsMap),
    NotificationProperty: optionalKey(NotificationProperty),
    GlueVersion: optionalKey(GlueVersionString),
    NumberOfWorkers: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    WorkerType: optionalKey(WorkerType),
    CodeGenConfigurationNodes: optionalKey(CodeGenConfigurationNodes),
    ExecutionClass: optionalKey(ExecutionClass),
    SourceControlDetails: optionalKey(SourceControlDetails),
    MaintenanceWindow: optionalKey(MaintenanceWindow),
  }),
);

export type CreateJobRequest = typeof CreateJobRequest.Type;

export const GetWorkflowRunResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Run: optionalKey(WorkflowRun),
  }),
);

export type GetWorkflowRunResponse = typeof GetWorkflowRunResponse.Type;

export const GetWorkflowRunsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Runs: optionalKey(
      Schema_Array(WorkflowRun).check(isMinLength(1), isMaxLength(1000)),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetWorkflowRunsResponse = typeof GetWorkflowRunsResponse.Type;

export const BatchGetJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Jobs: optionalKey(Schema_Array(Job)),
    JobsNotFound: optionalKey(Schema_Array(NameString)),
  }),
);

export type BatchGetJobsResponse = typeof BatchGetJobsResponse.Type;

export const GetJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Job: optionalKey(Job),
  }),
);

export type GetJobResponse = typeof GetJobResponse.Type;

export const GetJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Jobs: optionalKey(Schema_Array(Job)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetJobsResponse = typeof GetJobsResponse.Type;

export const UpdateJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: NameString,
    JobUpdate: JobUpdate,
  }),
);

export type UpdateJobRequest = typeof UpdateJobRequest.Type;

export const BatchGetWorkflowsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Workflows: optionalKey(
      Schema_Array(Workflow).check(isMinLength(1), isMaxLength(25)),
    ),
    MissingWorkflows: optionalKey(
      Schema_Array(NameString).check(isMinLength(1), isMaxLength(25)),
    ),
  }),
);

export type BatchGetWorkflowsResponse = typeof BatchGetWorkflowsResponse.Type;

export const GetWorkflowResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Workflow: optionalKey(Workflow),
  }),
);

export type GetWorkflowResponse = typeof GetWorkflowResponse.Type;

export const DescribeConnectionTypeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConnectionType: optionalKey(NameString),
      Description: optionalKey(Description),
      Capabilities: optionalKey(Capabilities),
      ConnectionProperties: optionalKey(PropertiesMap),
      ConnectionOptions: optionalKey(PropertiesMap),
      AuthenticationConfiguration: optionalKey(AuthConfiguration),
      ComputeEnvironmentConfigurations: optionalKey(
        ComputeEnvironmentConfigurationMap,
      ),
      PhysicalConnectionRequirements: optionalKey(PropertiesMap),
      AthenaConnectionProperties: optionalKey(PropertiesMap),
      PythonConnectionProperties: optionalKey(PropertiesMap),
      SparkConnectionProperties: optionalKey(PropertiesMap),
      RestConfiguration: optionalKey(RestConfiguration),
    }),
);

export type DescribeConnectionTypeResponse =
  typeof DescribeConnectionTypeResponse.Type;

export const RegisterConnectionTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConnectionType: NameString,
      IntegrationType: IntegrationType,
      Description: optionalKey(Description),
      ConnectionProperties: ConnectionPropertiesConfiguration,
      ConnectorAuthenticationConfiguration:
        ConnectorAuthenticationConfiguration,
      RestConfiguration: RestConfiguration,
      Tags: optionalKey(TagsMap),
    }),
);

export type RegisterConnectionTypeRequest =
  typeof RegisterConnectionTypeRequest.Type;
