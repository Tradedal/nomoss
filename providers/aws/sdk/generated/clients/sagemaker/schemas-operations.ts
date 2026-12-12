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
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";
import { schemaPattern, schemaPattern_2 } from "./schemaPatterns.js";
import {
  AccountDefaultStatus,
  AccountId,
  ActionArn,
  ActionSource,
  ActionStatus,
  ActionSummary,
  ActivationState,
  AddClusterNodeSpecification,
  AdditionalInferenceSpecificationDefinition,
  AgentVersion,
  AIAdapterSource,
  AIBenchmarkJobArn,
  AIBenchmarkJobStatus,
  AIBenchmarkJobSummary,
  AIBenchmarkNetworkConfig,
  AIBenchmarkOutputConfig,
  AIBenchmarkOutputResult,
  AIBenchmarkTarget,
  AIDatasetConfig,
  AIEntityName,
  AIModelSource,
  AIRecommendation,
  AIRecommendationComputeSpec,
  AIRecommendationInferenceSpecification,
  AIRecommendationJobArn,
  AIRecommendationJobStatus,
  AIRecommendationJobSummary,
  AIRecommendationOutputConfig,
  AIRecommendationOutputResult,
  AIRecommendationPerformanceTarget,
  AIResourceIdentifier,
  AIWorkloadConfigArn,
  AIWorkloadConfigSummary,
  AIWorkloadConfigs,
  AlgorithmArn,
  AlgorithmSortBy,
  AlgorithmSpecification,
  AlgorithmStatus,
  AlgorithmStatusDetails,
  AlgorithmSummary,
  AlgorithmValidationSpecification,
  AppArn,
  AppDetails,
  AppImageConfigArn,
  AppImageConfigDetails,
  AppImageConfigName,
  AppImageConfigSortKey,
  AppName,
  AppNetworkAccessType,
  ApprovalDescription,
  AppSecurityGroupManagement,
  AppSortKey,
  AppSpecification,
  AppStatus,
  AppType,
  ArnOrName,
  ArtifactArn,
  ArtifactProperties,
  ArtifactSource,
  ArtifactSummary,
  AssociationEdgeType,
  AssociationEntityArn,
  AssociationSummary,
  AsyncInferenceConfig,
  AuthMode,
  AuthorizedUrl,
  AutoMLCandidate,
  AutoMLChannel,
  AutoMLComputeConfig,
  AutoMLDataSplitConfig,
  AutoMLFailureReason,
  AutoMLJobArn,
  AutoMLJobArtifacts,
  AutoMLJobChannel,
  AutoMLJobConfig,
  AutoMLJobName,
  AutoMLJobObjective,
  AutoMLJobSecondaryStatus,
  AutoMLJobStatus,
  AutoMLJobSummary,
  AutoMLNameContains,
  AutoMLOutputDataConfig,
  AutoMLPartialFailureReason,
  AutoMLProblemTypeConfig,
  AutoMLProblemTypeConfigName,
  AutoMLResolvedAttributes,
  AutoMLSecurityConfig,
  AutoMLSortBy,
  AutoMLSortOrder,
  Autotune,
  AvailabilityZone,
  AvailableUpgrade,
  BatchAddClusterNodesError,
  BatchDataCaptureConfig,
  BatchDeleteClusterNodeLogicalIdsError,
  BatchDeleteClusterNodesError,
  BatchDescribeModelPackageErrorMap,
  BatchRebootClusterNodeLogicalIdsError,
  BatchRebootClusterNodesError,
  BatchReplaceClusterNodeLogicalIdsError,
  BatchReplaceClusterNodesError,
  BatchStrategy,
  CallbackToken,
  CandidateName,
  CandidateSortBy,
  CandidateStatus,
  Channel,
  CheckpointConfig,
  ClientToken,
  ClusterArn,
  ClusterAutoScalingConfig,
  ClusterAutoScalingConfigOutput,
  ClusterEventDetail,
  ClusterEventResourceType,
  ClusterEventSummary,
  ClusterInstanceGroupDetails,
  ClusterInstanceGroupName,
  ClusterInstanceGroupSpecification,
  ClusterName,
  ClusterNameOrArn,
  ClusterNetworkInterfaceAttachmentId,
  ClusterNetworkInterfaceId,
  ClusterNodeDetails,
  ClusterNodeId,
  ClusterNodeLogicalId,
  ClusterNodeProvisioningMode,
  ClusterNodeRecovery,
  ClusterNodeSummary,
  ClusterOrchestrator,
  ClusterRestrictedInstanceGroupDetails,
  ClusterRestrictedInstanceGroupSpecification,
  ClusterRestrictedInstanceGroupsConfig,
  ClusterRestrictedInstanceGroupsConfigOutput,
  ClusterSchedulerConfigArn,
  ClusterSchedulerConfigId,
  ClusterSchedulerConfigSummary,
  ClusterSortBy,
  ClusterStatus,
  ClusterSummary,
  ClusterTieredStorageConfig,
  CodeEditorAppImageConfig,
  CodeRepositoryArn,
  CodeRepositoryContains,
  CodeRepositoryNameContains,
  CodeRepositoryNameOrUrl,
  CodeRepositorySortBy,
  CodeRepositorySortOrder,
  CodeRepositorySummary,
  CognitoConfig,
  CompilationJobArn,
  CompilationJobStatus,
  CompilationJobSummary,
  ComputeQuotaArn,
  ComputeQuotaConfig,
  ComputeQuotaId,
  ComputeQuotaSummary,
  ComputeQuotaTarget,
  ContainerDefinition,
  ContextArn,
  ContextName,
  ContextNameOrArn,
  ContextSource,
  ContextSummary,
  CreateTemplateProvider,
  CrossAccountFilterOption,
  CustomerMetadataKey,
  CustomerMetadataMap,
  DataCaptureConfig,
  DataCaptureConfigSummary,
  DataProcessing,
  DataQualityAppSpecification,
  DataQualityBaselineConfig,
  DataQualityJobInput,
  DebugHookConfig,
  DebugRuleConfiguration,
  DebugRuleEvaluationStatus,
  DefaultSpaceSettings,
  DeploymentConfig,
  DeploymentConfiguration,
  DeploymentRecommendation,
  DeploymentStage,
  DeploymentStageStatusSummary,
  DerivedInformation,
  Description,
  DesiredWeightAndCapacity,
  Device,
  DeviceArn,
  DeviceDeploymentSummary,
  DeviceDescription,
  DeviceFleetArn,
  DeviceFleetDescription,
  DeviceFleetSummary,
  DeviceName,
  DeviceStats,
  DeviceSummary,
  DirectInternetAccess,
  Direction,
  DocumentSchemaVersion,
  DomainArn,
  DomainDetails,
  DomainId,
  DomainName,
  DomainSettings,
  DomainSettingsForUpdate,
  DomainStatus,
  DriftCheckBaselines,
  DynamicScalingConfiguration,
  Edge,
  EdgeDeploymentModelConfig,
  EdgeDeploymentPlanArn,
  EdgeDeploymentPlanSummary,
  EdgeModel,
  EdgeModelStat,
  EdgeOutputConfig,
  EdgePackagingJobArn,
  EdgePackagingJobStatus,
  EdgePackagingJobSummary,
  EdgePresetDeploymentOutput,
  EdgeVersion,
  EfsUid,
  EndpointArn,
  EndpointConfigArn,
  EndpointConfigName,
  EndpointConfigNameContains,
  EndpointConfigSortKey,
  EndpointConfigSummary,
  EndpointMetadata,
  EndpointName,
  EndpointNameContains,
  EndpointPerformance,
  EndpointSortKey,
  EndpointStatus,
  EndpointSummary,
  EntityDescription,
  EntityName,
  ErrorInfo,
  EventId,
  EventSortBy,
  ExecutionStatus,
  ExitMessage,
  ExperimentArn,
  ExperimentConfig,
  ExperimentDescription,
  ExperimentEntityName,
  ExperimentEntityNameOrArn,
  ExperimentSource,
  ExperimentSummary,
  ExplainerConfig,
  FailureReason,
  FeatureDefinition,
  FeatureDescription,
  FeatureGroupArn,
  FeatureGroupName,
  FeatureGroupNameContains,
  FeatureGroupNameOrArn,
  FeatureGroupSortBy,
  FeatureGroupSortOrder,
  FeatureGroupStatus,
  FeatureGroupSummary,
  FeatureName,
  FeatureParameter,
  FeatureParameterKey,
  FeatureStatus,
  FeatureType,
  FlowDefinitionArn,
  FlowDefinitionName,
  FlowDefinitionOutputConfig,
  FlowDefinitionStatus,
  FlowDefinitionSummary,
  GitConfig,
  GitConfigForUpdate,
  HomeEfsFileSystemCreation,
  HubArn,
  HubContentArn,
  HubContentDependency,
  HubContentDescription,
  HubContentDisplayName,
  HubContentDocument,
  HubContentInfo,
  HubContentMarkdown,
  HubContentName,
  HubContentSearchKeyword,
  HubContentSortBy,
  HubContentStatus,
  HubContentSupportStatus,
  HubContentType,
  HubContentVersion,
  HubDescription,
  HubDisplayName,
  HubInfo,
  HubName,
  HubNameOrArn,
  HubS3StorageConfig,
  HubSearchKeyword,
  HubSortBy,
  HubStatus,
  HumanLoopActivationConfig,
  HumanLoopConfig,
  HumanLoopRequestSource,
  HumanTaskConfig,
  HumanTaskUiArn,
  HumanTaskUiName,
  HumanTaskUiStatus,
  HumanTaskUiSummary,
  HyperParameters,
  HyperParameterTrainingJobDefinition,
  HyperParameterTrainingJobSummary,
  HyperParameterTuningJobArn,
  HyperParameterTuningJobCompletionDetails,
  HyperParameterTuningJobConfig,
  HyperParameterTuningJobConsumedResources,
  HyperParameterTuningJobName,
  HyperParameterTuningJobSortByOptions,
  HyperParameterTuningJobStatus,
  HyperParameterTuningJobSummary,
  HyperParameterTuningJobWarmStartConfig,
  IdcConfigInput,
  IdcConfigOutput,
  IdempotencyToken,
  Image,
  ImageArn,
  ImageBaseImage,
  ImageContainerImage,
  ImageDeleteProperty,
  ImageDescription,
  ImageDisplayName,
  ImageId,
  ImageName,
  ImageNameContains,
  ImageSortBy,
  ImageSortOrder,
  ImageStatus,
  ImageVersion,
  ImageVersionArn,
  ImageVersionSortBy,
  ImageVersionSortOrder,
  ImageVersionStatus,
  IncludedData,
  InferenceComponentArn,
  InferenceComponentDeploymentConfig,
  InferenceComponentName,
  InferenceComponentNameContains,
  InferenceComponentRuntimeConfig,
  InferenceComponentRuntimeConfigSummary,
  InferenceComponentSortKey,
  InferenceComponentSpecification,
  InferenceComponentSpecificationSummary,
  InferenceComponentStatus,
  InferenceComponentSummary,
  InferenceExecutionConfig,
  InferenceExperimentArn,
  InferenceExperimentDataStorageConfig,
  InferenceExperimentDescription,
  InferenceExperimentName,
  InferenceExperimentSchedule,
  InferenceExperimentStatus,
  InferenceExperimentStatusReason,
  InferenceExperimentStopDesiredState,
  InferenceExperimentSummary,
  InferenceExperimentType,
  InferenceImage,
  InferenceRecommendation,
  InferenceRecommendationsJob,
  InferenceRecommendationsJobStep,
  InferenceSpecification,
  InfraCheckConfig,
  InputConfig,
  InstanceGroupHealthCheckConfiguration,
  InstanceMetadataServiceConfiguration,
  InstanceType,
  IotRoleAlias,
  IPAddressType,
  IsTrackingServerActive,
  JobArn,
  JobCategory,
  JobConfigDocument,
  JobConfigSchemaVersionSummary,
  JobName,
  JobReferenceCode,
  JobReferenceCodeContains,
  JobSchemaVersion,
  JobSecondaryStatus,
  JobSecondaryStatusTransition,
  JobStatus,
  JobSummary,
  JobType,
  JupyterLabAppImageConfig,
  KernelGatewayImageConfig,
  KmsKeyId,
  LabelAttributeName,
  LabelCounters,
  LabelingJobAlgorithmsConfig,
  LabelingJobArn,
  LabelingJobForWorkteamSummary,
  LabelingJobInputConfig,
  LabelingJobName,
  LabelingJobOutput,
  LabelingJobOutputConfig,
  LabelingJobStatus,
  LabelingJobStoppingConditions,
  LabelingJobSummary,
  LandingUri,
  LastUpdateStatus,
  LineageEntityParameters,
  LineageGroupArn,
  LineageGroupNameOrArn,
  LineageGroupSummary,
  ListAIBenchmarkJobsSortBy,
  ListAIRecommendationJobsSortBy,
  ListAIWorkloadConfigsSortBy,
  ListCompilationJobsSortBy,
  ListDeviceFleetsSortBy,
  ListEdgeDeploymentPlansSortBy,
  ListEdgePackagingJobsSortBy,
  ListInferenceRecommendationsJobsSortBy,
  ListLabelingJobsForWorkteamSortByOptions,
  ListOptimizationJobsSortBy,
  ListWorkforcesSortByOptions,
  ListWorkteamsSortByOptions,
  LoraConfig,
  MaintenanceStatus,
  MajorMinorVersion,
  ManagedConfiguration,
  ManagedStorageType,
  MemberDefinition,
  MetadataProperties,
  MetricData,
  MetricsConfig,
  MLFramework,
  MLflowConfiguration,
  MlflowAppArn,
  MlflowAppName,
  MlflowAppStatus,
  MlflowAppSummary,
  MlflowAppUrl,
  MlflowConfig,
  MlflowDetails,
  MlflowExperimentEntityName,
  MlflowVersion,
  ModelApprovalStatus,
  ModelArn,
  ModelArtifacts,
  ModelBiasAppSpecification,
  ModelBiasBaselineConfig,
  ModelBiasJobInput,
  ModelCardArn,
  ModelCardContent,
  ModelCardExportArtifacts,
  ModelCardExportJobArn,
  ModelCardExportJobSortBy,
  ModelCardExportJobSortOrder,
  ModelCardExportJobStatus,
  ModelCardExportJobSummary,
  ModelCardExportOutputConfig,
  ModelCardNameOrArn,
  ModelCardProcessingStatus,
  ModelCardSecurityConfig,
  ModelCardSortBy,
  ModelCardSortOrder,
  ModelCardStatus,
  ModelCardSummary,
  ModelCardVersionSortBy,
  ModelCardVersionSummary,
  ModelClientConfig,
  ModelDeployConfig,
  ModelDeployResult,
  ModelDigests,
  ModelExplainabilityAppSpecification,
  ModelExplainabilityBaselineConfig,
  ModelExplainabilityJobInput,
  ModelLifeCycle,
  ModelMetadataSearchExpression,
  ModelMetadataSummary,
  ModelMetrics,
  ModelName,
  ModelNameContains,
  ModelPackageArn,
  ModelPackageConfig,
  ModelPackageGroupArn,
  ModelPackageGroupSortBy,
  ModelPackageGroupStatus,
  ModelPackageGroupSummary,
  ModelPackageModelCard,
  ModelPackageRegistrationType,
  ModelPackageSecurityConfig,
  ModelPackageSortBy,
  ModelPackageSourceUri,
  ModelPackageStatus,
  ModelPackageStatusDetails,
  ModelPackageSummaries,
  ModelPackageSummary,
  ModelPackageType,
  ModelPackageValidationSpecification,
  ModelQualityAppSpecification,
  ModelQualityBaselineConfig,
  ModelQualityJobInput,
  ModelRegistrationMode,
  ModelSortKey,
  ModelSummary,
  ModelVariantActionMap,
  ModelVariantConfig,
  ModelVariantConfigSummary,
  MonitoringAlertHistorySortKey,
  MonitoringAlertHistorySummary,
  MonitoringAlertName,
  MonitoringAlertStatus,
  MonitoringAlertSummary,
  MonitoringExecutionSortKey,
  MonitoringExecutionSummary,
  MonitoringJobDefinitionArn,
  MonitoringJobDefinitionName,
  MonitoringJobDefinitionSortKey,
  MonitoringJobDefinitionSummary,
  MonitoringNetworkConfig,
  MonitoringOutputConfig,
  MonitoringResources,
  MonitoringScheduleArn,
  MonitoringScheduleConfig,
  MonitoringScheduleName,
  MonitoringScheduleSortKey,
  MonitoringScheduleSummary,
  MonitoringStoppingCondition,
  MonitoringType,
  NameContains,
  NeoVpcConfig,
  NetworkConfig,
  NextToken,
  NodeAdditionResult,
  NonEmptyString64,
  NotebookInstanceAcceleratorType,
  NotebookInstanceArn,
  NotebookInstanceLifecycleConfigArn,
  NotebookInstanceLifecycleConfigName,
  NotebookInstanceLifecycleConfigNameContains,
  NotebookInstanceLifecycleConfigSortKey,
  NotebookInstanceLifecycleConfigSortOrder,
  NotebookInstanceLifecycleConfigSummary,
  NotebookInstanceLifecycleHook,
  NotebookInstanceName,
  NotebookInstanceNameContains,
  NotebookInstanceSortKey,
  NotebookInstanceSortOrder,
  NotebookInstanceStatus,
  NotebookInstanceSummary,
  NotificationConfiguration,
  ObjectiveStatusCounters,
  OfflineStoreConfig,
  OfflineStoreStatus,
  OfflineStoreStatusValue,
  OidcConfig,
  OnlineStoreConfig,
  OnlineStoreConfigUpdate,
  OptimizationConfig,
  OptimizationJobArn,
  OptimizationJobDeploymentInstanceType,
  OptimizationJobEnvironmentVariables,
  OptimizationJobModelSource,
  OptimizationJobOutputConfig,
  OptimizationJobStatus,
  OptimizationJobSummary,
  OptimizationOutput,
  OptimizationVpcConfig,
  OrderKey,
  OutputConfig,
  OutputDataConfig,
  OutputParameter,
  OwnershipSettings,
  PaginationToken,
  ParallelismConfiguration,
  Parameter,
  PartnerAppArn,
  PartnerAppAuthType,
  PartnerAppConfig,
  PartnerAppMaintenanceConfig,
  PartnerAppName,
  PartnerAppStatus,
  PartnerAppSummary,
  PartnerAppType,
  PendingDeploymentSummary,
  PipelineArn,
  PipelineDefinition,
  PipelineDefinitionS3Location,
  PipelineDescription,
  PipelineExecutionArn,
  PipelineExecutionDescription,
  PipelineExecutionFailureReason,
  PipelineExecutionName,
  PipelineExecutionStatus,
  PipelineExecutionStep,
  PipelineExecutionSummary,
  PipelineExperimentConfig,
  PipelineName,
  PipelineNameOrArn,
  PipelineStatus,
  PipelineSummary,
  PipelineVersionDescription,
  PipelineVersionName,
  PipelineVersionSummary,
  PlatformIdentifier,
  PolicyString,
  PresignedUrlAccessConfig,
  ProblemType,
  ProcessingEnvironmentMap,
  ProcessingInput,
  ProcessingJobArn,
  ProcessingJobName,
  ProcessingJobStatus,
  ProcessingJobSummary,
  ProcessingOutputConfig,
  ProcessingResources,
  ProcessingStoppingCondition,
  Processor,
  ProductId,
  ProductionVariant,
  ProductionVariantSummary,
  ProfilerConfig,
  ProfilerConfigForUpdate,
  ProfilerRuleConfiguration,
  ProfilerRuleEvaluationStatus,
  ProfilingStatus,
  ProgrammingLang,
  ProjectArn,
  ProjectEntityName,
  ProjectId,
  ProjectSortBy,
  ProjectSortOrder,
  ProjectStatus,
  ProjectSummary,
  PropertyNameSuggestion,
  QueryFilters,
  RecommendationJobArn,
  RecommendationJobDescription,
  RecommendationJobInputConfig,
  RecommendationJobName,
  RecommendationJobOutputConfig,
  RecommendationJobStatus,
  RecommendationJobStoppingConditions,
  RecommendationJobType,
  RecommendationStepType,
  ReferenceMinVersion,
  ReleaseNotes,
  RemoteDebugConfig,
  RemoteDebugConfigForUpdate,
  RenderableTask,
  RenderingError,
  ReservedCapacityArn,
  ReservedCapacityInstanceType,
  ReservedCapacityStatus,
  ReservedCapacitySummary,
  ReservedCapacityType,
  ResolvedAttributes,
  ResourceArn,
  ResourceCatalog,
  ResourceCatalogName,
  ResourceCatalogSortBy,
  ResourceCatalogSortOrder,
  ResourceConfig,
  ResourceConfigForUpdate,
  ResourceId,
  ResourceIdentifier,
  ResourcePolicyString,
  ResourcePropertyName,
  ResourceSpec,
  ResourceType,
  RetentionPolicy,
  RetryStrategy,
  RoleArn,
  RootAccess,
  S3Uri,
  SageMakerImageVersionAlias,
  SageMakerPublicHubContentArn,
  SageMakerResourceName,
  SagemakerServicecatalogStatus,
  ScalingPolicyMetric,
  ScalingPolicyObjective,
  SchedulerConfig,
  SchedulerResourceStatus,
  ScheduleStatus,
  SearchExpression,
  SearchRecord,
  SearchSortOrder,
  SecondaryStatus,
  SecondaryStatusTransition,
  SecurityGroupId,
  SelectiveExecutionConfig,
  ServerlessJobConfig,
  ServiceCatalogProvisionedProductDetails,
  ServiceCatalogProvisioningDetails,
  ServiceCatalogProvisioningUpdateDetails,
  SessionChainingConfig,
  SessionId,
  ShadowModeConfig,
  SingleSignOnApplicationArn,
  SingleSignOnUserIdentifier,
  SkipModelValidation,
  SortActionsBy,
  SortArtifactsBy,
  SortAssociationsBy,
  SortBy,
  SortClusterSchedulerConfigBy,
  SortContextsBy,
  SortExperimentsBy,
  SortInferenceExperimentsBy,
  SortLineageGroupsBy,
  SortMlflowAppBy,
  SortOrder,
  SortPipelineExecutionsBy,
  SortPipelinesBy,
  SortQuotaBy,
  SortTrackingServerBy,
  SortTrialComponentsBy,
  SortTrialsBy,
  SourceAlgorithmSpecification,
  SourceIpConfig,
  SourceUri,
  SpaceArn,
  SpaceDetails,
  SpaceName,
  SpaceSettings,
  SpaceSharingSettings,
  SpaceSortKey,
  SpaceStatus,
  StatusDetailsMap,
  StoppingCondition,
  String200,
  String256,
  String1024,
  String2048,
  String8192,
  StringParameterValue,
  StudioLifecycleConfigAppType,
  StudioLifecycleConfigArn,
  StudioLifecycleConfigContent,
  StudioLifecycleConfigDetails,
  StudioLifecycleConfigName,
  StudioLifecycleConfigSortKey,
  SubnetId,
  SubscribedWorkteam,
  SuggestionQuery,
  Tag,
  TagKey,
  TagPropagation,
  TemplateProviderDetail,
  TensorBoardOutputConfig,
  ThingName,
  ThroughputConfig,
  ThroughputConfigDescription,
  ThroughputConfigUpdate,
  TokenValue,
  TotalHits,
  TrackingServerArn,
  TrackingServerMaintenanceStatus,
  TrackingServerName,
  TrackingServerSize,
  TrackingServerStatus,
  TrackingServerSummary,
  TrackingServerUrl,
  TrainingEnvironmentMap,
  TrainingJobArn,
  TrainingJobName,
  TrainingJobSortByOptions,
  TrainingJobStatus,
  TrainingJobStatusCounters,
  TrainingJobSummary,
  TrainingPlanArn,
  TrainingPlanExtension,
  TrainingPlanExtensionOffering,
  TrainingPlanFilter,
  TrainingPlanName,
  TrainingPlanNameOrArn,
  TrainingPlanOffering,
  TrainingPlanOfferingId,
  TrainingPlanSortBy,
  TrainingPlanSortOrder,
  TrainingPlanStatus,
  TrainingPlanStatusMessage,
  TrainingPlanSummary,
  TrainingProgressInfo,
  TrainingSessionArn,
  TrainingSessionDetail,
  TrainingSessionModelConfig,
  TrainingSessionName,
  TrainingSessionOutputConfig,
  TrainingSessionStatus,
  TrainingSessionSummary,
  TrainingSpecification,
  TransformEnvironmentMap,
  TransformInput,
  TransformJobArn,
  TransformJobName,
  TransformJobStatus,
  TransformJobSummary,
  TransformOutput,
  TransformResources,
  TrialArn,
  TrialComponentArn,
  TrialComponentArtifacts,
  TrialComponentKey256,
  TrialComponentMetricSummary,
  TrialComponentParameters,
  TrialComponentSource,
  TrialComponentStatus,
  TrialComponentSummary,
  TrialSource,
  TrialSummary,
  UiTemplate,
  UiTemplateInfo,
  UltraServer,
  UltraServerSummary,
  UltraServerType,
  UpdateClusterSoftwareInstanceGroupSpecification,
  UpdateTemplateProvider,
  UserContext,
  UserProfileArn,
  UserProfileDetails,
  UserProfileName,
  UserProfileSortKey,
  UserProfileStatus,
  UserSettings,
  VariantName,
  VariantProperty,
  VendorGuidance,
  VersionedArnOrName,
  Vertex,
  VisibilityConditions,
  VolumeAttachmentStatus,
  VolumeDeviceName,
  VolumeId,
  VpcConfig,
  VpcId,
  WarmPoolResourceStatus,
  WarmPoolStatus,
  WeeklyMaintenanceWindowStart,
  WorkerAccessConfiguration,
  Workforce,
  WorkforceArn,
  WorkforceIpAddressType,
  WorkforceName,
  WorkforceVpcConfigRequest,
  Workteam,
  WorkteamArn,
  WorkteamName,
} from "./schemas-models.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const CreatePresignedDomainUrlResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthorizedUrl: Schema_optionalKey(Schema_String),
    }),
  );

export type CreatePresignedDomainUrlResponse =
  typeof CreatePresignedDomainUrlResponse.Type;

export const CreatePresignedNotebookInstanceUrlOutput =
  CreatePresignedDomainUrlResponse;

export type CreatePresignedNotebookInstanceUrlOutput =
  typeof CreatePresignedNotebookInstanceUrlOutput.Type;

export const DeleteWorkteamResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Success: Schema_Boolean,
  }),
);

export type DeleteWorkteamResponse = typeof DeleteWorkteamResponse.Type;

export const DisableSagemakerServicecatalogPortfolioInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type DisableSagemakerServicecatalogPortfolioInput =
  typeof DisableSagemakerServicecatalogPortfolioInput.Type;

export const EnableSagemakerServicecatalogPortfolioInput =
  DisableSagemakerServicecatalogPortfolioInput;

export type EnableSagemakerServicecatalogPortfolioInput =
  typeof EnableSagemakerServicecatalogPortfolioInput.Type;

export const ExtendTrainingPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrainingPlanExtensionOfferingId: Schema_String,
  }),
);

export type ExtendTrainingPlanRequest = typeof ExtendTrainingPlanRequest.Type;

export const GetSagemakerServicecatalogPortfolioStatusInput =
  DisableSagemakerServicecatalogPortfolioInput;

export type GetSagemakerServicecatalogPortfolioStatusInput =
  typeof GetSagemakerServicecatalogPortfolioStatusInput.Type;

export const AddAssociationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceArn: Schema_optionalKey(AssociationEntityArn),
    DestinationArn: Schema_optionalKey(AssociationEntityArn),
  }),
);

export type AddAssociationResponse = typeof AddAssociationResponse.Type;

export const DeleteAssociationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceArn: AssociationEntityArn,
    DestinationArn: AssociationEntityArn,
  }),
);

export type DeleteAssociationRequest = typeof DeleteAssociationRequest.Type;

export const DeleteAssociationResponse = AddAssociationResponse;

export type DeleteAssociationResponse = typeof DeleteAssociationResponse.Type;

export const AddAssociationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceArn: AssociationEntityArn,
    DestinationArn: AssociationEntityArn,
    AssociationType: Schema_optionalKey(AssociationEdgeType),
  }),
);

export type AddAssociationRequest = typeof AddAssociationRequest.Type;

export const ResourceLimitExceeded = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(FailureReason),
  }),
);

export type ResourceLimitExceeded = typeof ResourceLimitExceeded.Type;

export const ResourceNotFound = ResourceLimitExceeded;

export type ResourceNotFound = typeof ResourceNotFound.Type;

export const ResourceInUse = ResourceLimitExceeded;

export type ResourceInUse = typeof ResourceInUse.Type;

export const ConflictException = ResourceLimitExceeded;

export type ConflictException = typeof ConflictException.Type;

export const AssociateTrialComponentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrialComponentName: ExperimentEntityName,
      TrialName: ExperimentEntityName,
    }),
);

export type AssociateTrialComponentRequest =
  typeof AssociateTrialComponentRequest.Type;

export const DeleteActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionName: ExperimentEntityName,
  }),
);

export type DeleteActionRequest = typeof DeleteActionRequest.Type;

export const DeleteExperimentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExperimentName: ExperimentEntityName,
  }),
);

export type DeleteExperimentRequest = typeof DeleteExperimentRequest.Type;

export const DeleteTrialRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrialName: ExperimentEntityName,
  }),
);

export type DeleteTrialRequest = typeof DeleteTrialRequest.Type;

export const DeleteTrialComponentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrialComponentName: ExperimentEntityName,
    }),
);

export type DeleteTrialComponentRequest =
  typeof DeleteTrialComponentRequest.Type;

export const DescribeExperimentRequest = DeleteExperimentRequest;

export type DescribeExperimentRequest = typeof DescribeExperimentRequest.Type;

export const DescribeLineageGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LineageGroupName: ExperimentEntityName,
    }),
);

export type DescribeLineageGroupRequest =
  typeof DescribeLineageGroupRequest.Type;

export const DescribeTrialRequest = DeleteTrialRequest;

export type DescribeTrialRequest = typeof DescribeTrialRequest.Type;

export const DisassociateTrialComponentRequest = AssociateTrialComponentRequest;

export type DisassociateTrialComponentRequest =
  typeof DisassociateTrialComponentRequest.Type;

export const UpdateTrialRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrialName: ExperimentEntityName,
    DisplayName: Schema_optionalKey(ExperimentEntityName),
  }),
);

export type UpdateTrialRequest = typeof UpdateTrialRequest.Type;

export const CreateTrialComponentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrialComponentArn: Schema_optionalKey(TrialComponentArn),
    }),
);

export type CreateTrialComponentResponse =
  typeof CreateTrialComponentResponse.Type;

export const DeleteTrialComponentResponse = CreateTrialComponentResponse;

export type DeleteTrialComponentResponse =
  typeof DeleteTrialComponentResponse.Type;

export const UpdateTrialComponentResponse = CreateTrialComponentResponse;

export type UpdateTrialComponentResponse =
  typeof UpdateTrialComponentResponse.Type;

export const AssociateTrialComponentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrialComponentArn: Schema_optionalKey(TrialComponentArn),
      TrialArn: Schema_optionalKey(TrialArn),
    }),
);

export type AssociateTrialComponentResponse =
  typeof AssociateTrialComponentResponse.Type;

export const CreateTrialResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrialArn: Schema_optionalKey(TrialArn),
  }),
);

export type CreateTrialResponse = typeof CreateTrialResponse.Type;

export const DeleteTrialResponse = CreateTrialResponse;

export type DeleteTrialResponse = typeof DeleteTrialResponse.Type;

export const DisassociateTrialComponentResponse =
  AssociateTrialComponentResponse;

export type DisassociateTrialComponentResponse =
  typeof DisassociateTrialComponentResponse.Type;

export const UpdateTrialResponse = CreateTrialResponse;

export type UpdateTrialResponse = typeof UpdateTrialResponse.Type;

export const DeleteClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: ClusterNameOrArn,
  }),
);

export type DeleteClusterRequest = typeof DeleteClusterRequest.Type;

export const DescribeClusterRequest = DeleteClusterRequest;

export type DescribeClusterRequest = typeof DescribeClusterRequest.Type;

export const AttachClusterNodeNetworkInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterName: ClusterNameOrArn,
      NodeId: ClusterNodeId,
      NetworkInterfaceId: ClusterNetworkInterfaceId,
    }),
  );

export type AttachClusterNodeNetworkInterfaceRequest =
  typeof AttachClusterNodeNetworkInterfaceRequest.Type;

export const CreateClusterResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: ClusterArn,
  }),
);

export type CreateClusterResponse = typeof CreateClusterResponse.Type;

export const DeleteClusterResponse = CreateClusterResponse;

export type DeleteClusterResponse = typeof DeleteClusterResponse.Type;

export const StartClusterHealthCheckResponse = CreateClusterResponse;

export type StartClusterHealthCheckResponse =
  typeof StartClusterHealthCheckResponse.Type;

export const UpdateClusterResponse = CreateClusterResponse;

export type UpdateClusterResponse = typeof UpdateClusterResponse.Type;

export const UpdateClusterSoftwareResponse = CreateClusterResponse;

export type UpdateClusterSoftwareResponse =
  typeof UpdateClusterSoftwareResponse.Type;

export const AttachClusterNodeNetworkInterfaceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterArn: ClusterArn,
      NodeId: ClusterNodeId,
      NetworkInterfaceId: ClusterNetworkInterfaceId,
      AttachmentId: ClusterNetworkInterfaceAttachmentId,
    }),
  );

export type AttachClusterNodeNetworkInterfaceResponse =
  typeof AttachClusterNodeNetworkInterfaceResponse.Type;

export const AttachClusterNodeVolumeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterArn: ClusterArn,
      NodeId: ClusterNodeId,
      VolumeId: VolumeId,
    }),
);

export type AttachClusterNodeVolumeRequest =
  typeof AttachClusterNodeVolumeRequest.Type;

export const DetachClusterNodeVolumeRequest = AttachClusterNodeVolumeRequest;

export type DetachClusterNodeVolumeRequest =
  typeof DetachClusterNodeVolumeRequest.Type;

export const AttachClusterNodeVolumeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterArn: ClusterArn,
      NodeId: ClusterNodeId,
      VolumeId: VolumeId,
      AttachTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Status: VolumeAttachmentStatus,
      DeviceName: VolumeDeviceName,
    }),
);

export type AttachClusterNodeVolumeResponse =
  typeof AttachClusterNodeVolumeResponse.Type;

export const DetachClusterNodeVolumeResponse = AttachClusterNodeVolumeResponse;

export type DetachClusterNodeVolumeResponse =
  typeof DetachClusterNodeVolumeResponse.Type;

export const BatchDeleteClusterNodesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterName: ClusterNameOrArn,
      NodeIds: Schema_optionalKey(
        Schema_Array(ClusterNodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3000),
        ),
      ),
      NodeLogicalIds: Schema_optionalKey(
        Schema_Array(ClusterNodeLogicalId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(99),
        ),
      ),
    }),
);

export type BatchDeleteClusterNodesRequest =
  typeof BatchDeleteClusterNodesRequest.Type;

export const BatchRebootClusterNodesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterName: ClusterNameOrArn,
      NodeIds: Schema_optionalKey(
        Schema_Array(ClusterNodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
      NodeLogicalIds: Schema_optionalKey(
        Schema_Array(ClusterNodeLogicalId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
    }),
);

export type BatchRebootClusterNodesRequest =
  typeof BatchRebootClusterNodesRequest.Type;

export const BatchReplaceClusterNodesRequest = BatchRebootClusterNodesRequest;

export type BatchReplaceClusterNodesRequest =
  typeof BatchReplaceClusterNodesRequest.Type;

export const DescribeClusterNodeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: ClusterNameOrArn,
    NodeId: Schema_optionalKey(ClusterNodeId),
    NodeLogicalId: Schema_optionalKey(ClusterNodeLogicalId),
  }),
);

export type DescribeClusterNodeRequest = typeof DescribeClusterNodeRequest.Type;

export const BatchDescribeModelPackageInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModelPackageArnList: Schema_Array(ModelPackageArn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    }),
);

export type BatchDescribeModelPackageInput =
  typeof BatchDescribeModelPackageInput.Type;

export const CreateModelPackageOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelPackageArn: ModelPackageArn,
  }),
);

export type CreateModelPackageOutput = typeof CreateModelPackageOutput.Type;

export const UpdateModelPackageOutput = CreateModelPackageOutput;

export type UpdateModelPackageOutput = typeof UpdateModelPackageOutput.Type;

export const DeleteAIBenchmarkJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AIBenchmarkJobName: AIEntityName,
    }),
);

export type DeleteAIBenchmarkJobRequest =
  typeof DeleteAIBenchmarkJobRequest.Type;

export const DeleteAIRecommendationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AIRecommendationJobName: AIEntityName,
    }),
  );

export type DeleteAIRecommendationJobRequest =
  typeof DeleteAIRecommendationJobRequest.Type;

export const DeleteAIWorkloadConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AIWorkloadConfigName: AIEntityName,
    }),
);

export type DeleteAIWorkloadConfigRequest =
  typeof DeleteAIWorkloadConfigRequest.Type;

export const DescribeAIBenchmarkJobRequest = DeleteAIBenchmarkJobRequest;

export type DescribeAIBenchmarkJobRequest =
  typeof DescribeAIBenchmarkJobRequest.Type;

export const DescribeAIRecommendationJobRequest =
  DeleteAIRecommendationJobRequest;

export type DescribeAIRecommendationJobRequest =
  typeof DescribeAIRecommendationJobRequest.Type;

export const DescribeAIWorkloadConfigRequest = DeleteAIWorkloadConfigRequest;

export type DescribeAIWorkloadConfigRequest =
  typeof DescribeAIWorkloadConfigRequest.Type;

export const StopAIBenchmarkJobRequest = DeleteAIBenchmarkJobRequest;

export type StopAIBenchmarkJobRequest = typeof StopAIBenchmarkJobRequest.Type;

export const StopAIRecommendationJobRequest = DeleteAIRecommendationJobRequest;

export type StopAIRecommendationJobRequest =
  typeof StopAIRecommendationJobRequest.Type;

export const CreateAIBenchmarkJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AIBenchmarkJobArn: AIBenchmarkJobArn,
    }),
);

export type CreateAIBenchmarkJobResponse =
  typeof CreateAIBenchmarkJobResponse.Type;

export const DeleteAIBenchmarkJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AIBenchmarkJobArn: Schema_optionalKey(AIBenchmarkJobArn),
    }),
);

export type DeleteAIBenchmarkJobResponse =
  typeof DeleteAIBenchmarkJobResponse.Type;

export const StopAIBenchmarkJobResponse = CreateAIBenchmarkJobResponse;

export type StopAIBenchmarkJobResponse = typeof StopAIBenchmarkJobResponse.Type;

export const CreateAIRecommendationJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AIRecommendationJobArn: AIRecommendationJobArn,
    }),
  );

export type CreateAIRecommendationJobResponse =
  typeof CreateAIRecommendationJobResponse.Type;

export const DeleteAIRecommendationJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AIRecommendationJobArn: Schema_optionalKey(AIRecommendationJobArn),
    }),
  );

export type DeleteAIRecommendationJobResponse =
  typeof DeleteAIRecommendationJobResponse.Type;

export const StopAIRecommendationJobResponse =
  CreateAIRecommendationJobResponse;

export type StopAIRecommendationJobResponse =
  typeof StopAIRecommendationJobResponse.Type;

export const CreateAIWorkloadConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AIWorkloadConfigArn: AIWorkloadConfigArn,
    }),
);

export type CreateAIWorkloadConfigResponse =
  typeof CreateAIWorkloadConfigResponse.Type;

export const DeleteAIWorkloadConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AIWorkloadConfigArn: Schema_optionalKey(AIWorkloadConfigArn),
    }),
);

export type DeleteAIWorkloadConfigResponse =
  typeof DeleteAIWorkloadConfigResponse.Type;

export const UpdateExperimentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExperimentName: ExperimentEntityName,
    DisplayName: Schema_optionalKey(ExperimentEntityName),
    Description: Schema_optionalKey(ExperimentDescription),
  }),
);

export type UpdateExperimentRequest = typeof UpdateExperimentRequest.Type;

export const CreateActionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionArn: Schema_optionalKey(ActionArn),
  }),
);

export type CreateActionResponse = typeof CreateActionResponse.Type;

export const DeleteActionResponse = CreateActionResponse;

export type DeleteActionResponse = typeof DeleteActionResponse.Type;

export const UpdateActionResponse = CreateActionResponse;

export type UpdateActionResponse = typeof UpdateActionResponse.Type;

export const DeleteAlgorithmInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AlgorithmName: EntityName,
  }),
);

export type DeleteAlgorithmInput = typeof DeleteAlgorithmInput.Type;

export const DeleteCodeRepositoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CodeRepositoryName: EntityName,
  }),
);

export type DeleteCodeRepositoryInput = typeof DeleteCodeRepositoryInput.Type;

export const DeleteCompilationJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CompilationJobName: EntityName,
    }),
);

export type DeleteCompilationJobRequest =
  typeof DeleteCompilationJobRequest.Type;

export const DeleteDeviceFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceFleetName: EntityName,
  }),
);

export type DeleteDeviceFleetRequest = typeof DeleteDeviceFleetRequest.Type;

export const DeleteEdgeDeploymentPlanRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EdgeDeploymentPlanName: EntityName,
    }),
);

export type DeleteEdgeDeploymentPlanRequest =
  typeof DeleteEdgeDeploymentPlanRequest.Type;

export const DeleteEdgeDeploymentStageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EdgeDeploymentPlanName: EntityName,
      StageName: EntityName,
    }),
  );

export type DeleteEdgeDeploymentStageRequest =
  typeof DeleteEdgeDeploymentStageRequest.Type;

export const DeleteModelCardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelCardName: EntityName,
  }),
);

export type DeleteModelCardRequest = typeof DeleteModelCardRequest.Type;

export const DeleteModelPackageGroupPolicyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ModelPackageGroupName: EntityName,
    }),
  );

export type DeleteModelPackageGroupPolicyInput =
  typeof DeleteModelPackageGroupPolicyInput.Type;

export const DeleteOptimizationJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OptimizationJobName: EntityName,
    }),
);

export type DeleteOptimizationJobRequest =
  typeof DeleteOptimizationJobRequest.Type;

export const DescribeCodeRepositoryInput = DeleteCodeRepositoryInput;

export type DescribeCodeRepositoryInput =
  typeof DescribeCodeRepositoryInput.Type;

export const DescribeCompilationJobRequest = DeleteCompilationJobRequest;

export type DescribeCompilationJobRequest =
  typeof DescribeCompilationJobRequest.Type;

export const DescribeDeviceFleetRequest = DeleteDeviceFleetRequest;

export type DescribeDeviceFleetRequest = typeof DescribeDeviceFleetRequest.Type;

export const DescribeEdgePackagingJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EdgePackagingJobName: EntityName,
    }),
);

export type DescribeEdgePackagingJobRequest =
  typeof DescribeEdgePackagingJobRequest.Type;

export const DescribeOptimizationJobRequest = DeleteOptimizationJobRequest;

export type DescribeOptimizationJobRequest =
  typeof DescribeOptimizationJobRequest.Type;

export const GetDeviceFleetReportRequest = DeleteDeviceFleetRequest;

export type GetDeviceFleetReportRequest =
  typeof GetDeviceFleetReportRequest.Type;

export const GetModelPackageGroupPolicyInput =
  DeleteModelPackageGroupPolicyInput;

export type GetModelPackageGroupPolicyInput =
  typeof GetModelPackageGroupPolicyInput.Type;

export const StartEdgeDeploymentStageRequest = DeleteEdgeDeploymentStageRequest;

export type StartEdgeDeploymentStageRequest =
  typeof StartEdgeDeploymentStageRequest.Type;

export const StopCompilationJobRequest = DeleteCompilationJobRequest;

export type StopCompilationJobRequest = typeof StopCompilationJobRequest.Type;

export const StopEdgeDeploymentStageRequest = DeleteEdgeDeploymentStageRequest;

export type StopEdgeDeploymentStageRequest =
  typeof StopEdgeDeploymentStageRequest.Type;

export const StopEdgePackagingJobRequest = DescribeEdgePackagingJobRequest;

export type StopEdgePackagingJobRequest =
  typeof StopEdgePackagingJobRequest.Type;

export const StopOptimizationJobRequest = DeleteOptimizationJobRequest;

export type StopOptimizationJobRequest = typeof StopOptimizationJobRequest.Type;

export const CreateAlgorithmOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AlgorithmArn: AlgorithmArn,
  }),
);

export type CreateAlgorithmOutput = typeof CreateAlgorithmOutput.Type;

export const DescribeDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
  }),
);

export type DescribeDomainRequest = typeof DescribeDomainRequest.Type;

export const DeleteUserProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    UserProfileName: UserProfileName,
  }),
);

export type DeleteUserProfileRequest = typeof DeleteUserProfileRequest.Type;

export const DescribeUserProfileRequest = DeleteUserProfileRequest;

export type DescribeUserProfileRequest = typeof DescribeUserProfileRequest.Type;

export const DeleteSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    SpaceName: SpaceName,
  }),
);

export type DeleteSpaceRequest = typeof DeleteSpaceRequest.Type;

export const DescribeSpaceRequest = DeleteSpaceRequest;

export type DescribeSpaceRequest = typeof DescribeSpaceRequest.Type;

export const DeleteAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    UserProfileName: Schema_optionalKey(UserProfileName),
    SpaceName: Schema_optionalKey(SpaceName),
    AppType: AppType,
    AppName: AppName,
  }),
);

export type DeleteAppRequest = typeof DeleteAppRequest.Type;

export const DescribeAppRequest = DeleteAppRequest;

export type DescribeAppRequest = typeof DescribeAppRequest.Type;

export const CreateAppResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppArn: Schema_optionalKey(AppArn),
  }),
);

export type CreateAppResponse = typeof CreateAppResponse.Type;

export const DeleteAppImageConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppImageConfigName: AppImageConfigName,
    }),
);

export type DeleteAppImageConfigRequest =
  typeof DeleteAppImageConfigRequest.Type;

export const DescribeAppImageConfigRequest = DeleteAppImageConfigRequest;

export type DescribeAppImageConfigRequest =
  typeof DescribeAppImageConfigRequest.Type;

export const CreateAppImageConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppImageConfigArn: Schema_optionalKey(AppImageConfigArn),
    }),
);

export type CreateAppImageConfigResponse =
  typeof CreateAppImageConfigResponse.Type;

export const UpdateAppImageConfigResponse = CreateAppImageConfigResponse;

export type UpdateAppImageConfigResponse =
  typeof UpdateAppImageConfigResponse.Type;

export const CreateArtifactResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ArtifactArn: Schema_optionalKey(ArtifactArn),
  }),
);

export type CreateArtifactResponse = typeof CreateArtifactResponse.Type;

export const DeleteArtifactResponse = CreateArtifactResponse;

export type DeleteArtifactResponse = typeof DeleteArtifactResponse.Type;

export const DescribeArtifactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ArtifactArn: ArtifactArn,
  }),
);

export type DescribeArtifactRequest = typeof DescribeArtifactRequest.Type;

export const UpdateArtifactResponse = CreateArtifactResponse;

export type UpdateArtifactResponse = typeof UpdateArtifactResponse.Type;

export const DescribeAutoMLJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AutoMLJobName: AutoMLJobName,
  }),
);

export type DescribeAutoMLJobRequest = typeof DescribeAutoMLJobRequest.Type;

export const DescribeAutoMLJobV2Request = DescribeAutoMLJobRequest;

export type DescribeAutoMLJobV2Request = typeof DescribeAutoMLJobV2Request.Type;

export const StopAutoMLJobRequest = DescribeAutoMLJobRequest;

export type StopAutoMLJobRequest = typeof StopAutoMLJobRequest.Type;

export const CreateAutoMLJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AutoMLJobArn: AutoMLJobArn,
  }),
);

export type CreateAutoMLJobResponse = typeof CreateAutoMLJobResponse.Type;

export const CreateAutoMLJobV2Response = CreateAutoMLJobResponse;

export type CreateAutoMLJobV2Response = typeof CreateAutoMLJobV2Response.Type;

export const UpdateClusterSchedulerConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterSchedulerConfigArn: ClusterSchedulerConfigArn,
      ClusterSchedulerConfigVersion: Schema_Number.annotate({
        format: "int32",
      }).check(Schema_isInt()),
    }),
  );

export type UpdateClusterSchedulerConfigResponse =
  typeof UpdateClusterSchedulerConfigResponse.Type;

export const CreateClusterSchedulerConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterSchedulerConfigArn: ClusterSchedulerConfigArn,
      ClusterSchedulerConfigId: ClusterSchedulerConfigId,
    }),
  );

export type CreateClusterSchedulerConfigResponse =
  typeof CreateClusterSchedulerConfigResponse.Type;

export const DeleteClusterSchedulerConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterSchedulerConfigId: ClusterSchedulerConfigId,
    }),
  );

export type DeleteClusterSchedulerConfigRequest =
  typeof DeleteClusterSchedulerConfigRequest.Type;

export const DescribeClusterSchedulerConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterSchedulerConfigId: ClusterSchedulerConfigId,
      ClusterSchedulerConfigVersion: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
  );

export type DescribeClusterSchedulerConfigRequest =
  typeof DescribeClusterSchedulerConfigRequest.Type;

export const CreateCodeRepositoryOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CodeRepositoryArn: CodeRepositoryArn,
  }),
);

export type CreateCodeRepositoryOutput = typeof CreateCodeRepositoryOutput.Type;

export const UpdateCodeRepositoryOutput = CreateCodeRepositoryOutput;

export type UpdateCodeRepositoryOutput = typeof UpdateCodeRepositoryOutput.Type;

export const CreateCompilationJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CompilationJobArn: CompilationJobArn,
    }),
);

export type CreateCompilationJobResponse =
  typeof CreateCompilationJobResponse.Type;

export const UpdateComputeQuotaResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComputeQuotaArn: ComputeQuotaArn,
    ComputeQuotaVersion: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
  }),
);

export type UpdateComputeQuotaResponse = typeof UpdateComputeQuotaResponse.Type;

export const CreateComputeQuotaResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComputeQuotaArn: ComputeQuotaArn,
    ComputeQuotaId: ComputeQuotaId,
  }),
);

export type CreateComputeQuotaResponse = typeof CreateComputeQuotaResponse.Type;

export const DeleteComputeQuotaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComputeQuotaId: ComputeQuotaId,
  }),
);

export type DeleteComputeQuotaRequest = typeof DeleteComputeQuotaRequest.Type;

export const DescribeComputeQuotaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ComputeQuotaId: ComputeQuotaId,
      ComputeQuotaVersion: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
);

export type DescribeComputeQuotaRequest =
  typeof DescribeComputeQuotaRequest.Type;

export const DeleteContextRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContextName: ContextName,
  }),
);

export type DeleteContextRequest = typeof DeleteContextRequest.Type;

export const CreateContextResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContextArn: Schema_optionalKey(ContextArn),
  }),
);

export type CreateContextResponse = typeof CreateContextResponse.Type;

export const DeleteContextResponse = CreateContextResponse;

export type DeleteContextResponse = typeof DeleteContextResponse.Type;

export const UpdateContextResponse = CreateContextResponse;

export type UpdateContextResponse = typeof UpdateContextResponse.Type;

export const DeleteDataQualityJobDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobDefinitionName: MonitoringJobDefinitionName,
    }),
  );

export type DeleteDataQualityJobDefinitionRequest =
  typeof DeleteDataQualityJobDefinitionRequest.Type;

export const DeleteModelBiasJobDefinitionRequest =
  DeleteDataQualityJobDefinitionRequest;

export type DeleteModelBiasJobDefinitionRequest =
  typeof DeleteModelBiasJobDefinitionRequest.Type;

export const DeleteModelExplainabilityJobDefinitionRequest =
  DeleteDataQualityJobDefinitionRequest;

export type DeleteModelExplainabilityJobDefinitionRequest =
  typeof DeleteModelExplainabilityJobDefinitionRequest.Type;

export const DeleteModelQualityJobDefinitionRequest =
  DeleteDataQualityJobDefinitionRequest;

export type DeleteModelQualityJobDefinitionRequest =
  typeof DeleteModelQualityJobDefinitionRequest.Type;

export const DescribeDataQualityJobDefinitionRequest =
  DeleteDataQualityJobDefinitionRequest;

export type DescribeDataQualityJobDefinitionRequest =
  typeof DescribeDataQualityJobDefinitionRequest.Type;

export const DescribeModelBiasJobDefinitionRequest =
  DeleteDataQualityJobDefinitionRequest;

export type DescribeModelBiasJobDefinitionRequest =
  typeof DescribeModelBiasJobDefinitionRequest.Type;

export const DescribeModelExplainabilityJobDefinitionRequest =
  DeleteDataQualityJobDefinitionRequest;

export type DescribeModelExplainabilityJobDefinitionRequest =
  typeof DescribeModelExplainabilityJobDefinitionRequest.Type;

export const DescribeModelQualityJobDefinitionRequest =
  DeleteDataQualityJobDefinitionRequest;

export type DescribeModelQualityJobDefinitionRequest =
  typeof DescribeModelQualityJobDefinitionRequest.Type;

export const CreateDataQualityJobDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobDefinitionArn: MonitoringJobDefinitionArn,
    }),
  );

export type CreateDataQualityJobDefinitionResponse =
  typeof CreateDataQualityJobDefinitionResponse.Type;

export const CreateModelBiasJobDefinitionResponse =
  CreateDataQualityJobDefinitionResponse;

export type CreateModelBiasJobDefinitionResponse =
  typeof CreateModelBiasJobDefinitionResponse.Type;

export const CreateModelExplainabilityJobDefinitionResponse =
  CreateDataQualityJobDefinitionResponse;

export type CreateModelExplainabilityJobDefinitionResponse =
  typeof CreateModelExplainabilityJobDefinitionResponse.Type;

export const CreateModelQualityJobDefinitionResponse =
  CreateDataQualityJobDefinitionResponse;

export type CreateModelQualityJobDefinitionResponse =
  typeof CreateModelQualityJobDefinitionResponse.Type;

export const UpdateDomainResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainArn: Schema_optionalKey(DomainArn),
  }),
);

export type UpdateDomainResponse = typeof UpdateDomainResponse.Type;

export const CreateDomainResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainArn: Schema_optionalKey(DomainArn),
    DomainId: Schema_optionalKey(DomainId),
    Url: Schema_optionalKey(String1024),
  }),
);

export type CreateDomainResponse = typeof CreateDomainResponse.Type;

export const CreateEdgeDeploymentPlanResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EdgeDeploymentPlanArn: EdgeDeploymentPlanArn,
    }),
  );

export type CreateEdgeDeploymentPlanResponse =
  typeof CreateEdgeDeploymentPlanResponse.Type;

export const DeleteEndpointInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointName: EndpointName,
  }),
);

export type DeleteEndpointInput = typeof DeleteEndpointInput.Type;

export const DescribeEndpointInput = DeleteEndpointInput;

export type DescribeEndpointInput = typeof DescribeEndpointInput.Type;

export const DeleteEndpointConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointConfigName: EndpointConfigName,
  }),
);

export type DeleteEndpointConfigInput = typeof DeleteEndpointConfigInput.Type;

export const DescribeEndpointConfigInput = DeleteEndpointConfigInput;

export type DescribeEndpointConfigInput =
  typeof DescribeEndpointConfigInput.Type;

export const CreateEndpointOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointArn: EndpointArn,
  }),
);

export type CreateEndpointOutput = typeof CreateEndpointOutput.Type;

export const UpdateEndpointOutput = CreateEndpointOutput;

export type UpdateEndpointOutput = typeof UpdateEndpointOutput.Type;

export const UpdateEndpointWeightsAndCapacitiesOutput = CreateEndpointOutput;

export type UpdateEndpointWeightsAndCapacitiesOutput =
  typeof UpdateEndpointWeightsAndCapacitiesOutput.Type;

export const CreateEndpointConfigOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointConfigArn: EndpointConfigArn,
  }),
);

export type CreateEndpointConfigOutput = typeof CreateEndpointConfigOutput.Type;

export const CreateExperimentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExperimentArn: Schema_optionalKey(ExperimentArn),
  }),
);

export type CreateExperimentResponse = typeof CreateExperimentResponse.Type;

export const DeleteExperimentResponse = CreateExperimentResponse;

export type DeleteExperimentResponse = typeof DeleteExperimentResponse.Type;

export const UpdateExperimentResponse = CreateExperimentResponse;

export type UpdateExperimentResponse = typeof UpdateExperimentResponse.Type;

export const DeleteFeatureGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FeatureGroupName: FeatureGroupName,
  }),
);

export type DeleteFeatureGroupRequest = typeof DeleteFeatureGroupRequest.Type;

export const CreateFeatureGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FeatureGroupArn: FeatureGroupArn,
  }),
);

export type CreateFeatureGroupResponse = typeof CreateFeatureGroupResponse.Type;

export const UpdateFeatureGroupResponse = CreateFeatureGroupResponse;

export type UpdateFeatureGroupResponse = typeof UpdateFeatureGroupResponse.Type;

export const DeleteFlowDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FlowDefinitionName: FlowDefinitionName,
    }),
);

export type DeleteFlowDefinitionRequest =
  typeof DeleteFlowDefinitionRequest.Type;

export const DescribeFlowDefinitionRequest = DeleteFlowDefinitionRequest;

export type DescribeFlowDefinitionRequest =
  typeof DescribeFlowDefinitionRequest.Type;

export const CreateFlowDefinitionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FlowDefinitionArn: FlowDefinitionArn,
    }),
);

export type CreateFlowDefinitionResponse =
  typeof CreateFlowDefinitionResponse.Type;

export const CreateHubResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HubArn: HubArn,
  }),
);

export type CreateHubResponse = typeof CreateHubResponse.Type;

export const UpdateHubResponse = CreateHubResponse;

export type UpdateHubResponse = typeof UpdateHubResponse.Type;

export const DeleteHubRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HubName: HubNameOrArn,
  }),
);

export type DeleteHubRequest = typeof DeleteHubRequest.Type;

export const DescribeHubRequest = DeleteHubRequest;

export type DescribeHubRequest = typeof DescribeHubRequest.Type;

export const UpdateHubRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HubName: HubNameOrArn,
    HubDescription: Schema_optionalKey(HubDescription),
    HubDisplayName: Schema_optionalKey(HubDisplayName),
    HubSearchKeywords: Schema_optionalKey(
      Schema_Array(HubSearchKeyword).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
  }),
);

export type UpdateHubRequest = typeof UpdateHubRequest.Type;

export const DeleteHubContentReferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HubName: HubNameOrArn,
      HubContentType: HubContentType,
      HubContentName: HubContentName,
    }),
  );

export type DeleteHubContentReferenceRequest =
  typeof DeleteHubContentReferenceRequest.Type;

export const DeleteHubContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HubName: HubNameOrArn,
    HubContentType: HubContentType,
    HubContentName: HubContentName,
    HubContentVersion: HubContentVersion,
  }),
);

export type DeleteHubContentRequest = typeof DeleteHubContentRequest.Type;

export const DescribeHubContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HubName: HubNameOrArn,
    HubContentType: HubContentType,
    HubContentName: HubContentName,
    HubContentVersion: Schema_optionalKey(HubContentVersion),
  }),
);

export type DescribeHubContentRequest = typeof DescribeHubContentRequest.Type;

export const UpdateHubContentReferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HubName: HubNameOrArn,
      HubContentName: HubContentName,
      HubContentType: HubContentType,
      MinVersion: Schema_optionalKey(HubContentVersion),
    }),
  );

export type UpdateHubContentReferenceRequest =
  typeof UpdateHubContentReferenceRequest.Type;

export const DescribeDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    DeviceName: EntityName,
    DeviceFleetName: EntityName,
  }),
);

export type DescribeDeviceRequest = typeof DescribeDeviceRequest.Type;

export const DescribeEdgeDeploymentPlanRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EdgeDeploymentPlanName: EntityName,
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    }),
  );

export type DescribeEdgeDeploymentPlanRequest =
  typeof DescribeEdgeDeploymentPlanRequest.Type;

export const ListDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    LatestHeartbeatAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ModelName: Schema_optionalKey(EntityName),
    DeviceFleetName: Schema_optionalKey(EntityName),
  }),
);

export type ListDevicesRequest = typeof ListDevicesRequest.Type;

export const ListDomainsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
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

export type ListDomainsRequest = typeof ListDomainsRequest.Type;

export const ListPartnerAppsRequest = /* @__PURE__ */ initializeSchema(() =>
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

export type ListPartnerAppsRequest = typeof ListPartnerAppsRequest.Type;

export const ListStageDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    EdgeDeploymentPlanName: EntityName,
    ExcludeDevicesDeployedInOtherStage: Schema_optionalKey(Schema_Boolean),
    StageName: EntityName,
  }),
);

export type ListStageDevicesRequest = typeof ListStageDevicesRequest.Type;

export const ListTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
      ),
    ),
  }),
);

export type ListTagsInput = typeof ListTagsInput.Type;

export const CreateHubContentReferenceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HubArn: HubArn,
      HubContentArn: HubContentArn,
    }),
  );

export type CreateHubContentReferenceResponse =
  typeof CreateHubContentReferenceResponse.Type;

export const ImportHubContentResponse = CreateHubContentReferenceResponse;

export type ImportHubContentResponse = typeof ImportHubContentResponse.Type;

export const UpdateHubContentResponse = CreateHubContentReferenceResponse;

export type UpdateHubContentResponse = typeof UpdateHubContentResponse.Type;

export const UpdateHubContentReferenceResponse =
  CreateHubContentReferenceResponse;

export type UpdateHubContentReferenceResponse =
  typeof UpdateHubContentReferenceResponse.Type;

export const DeleteHumanTaskUiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HumanTaskUiName: HumanTaskUiName,
  }),
);

export type DeleteHumanTaskUiRequest = typeof DeleteHumanTaskUiRequest.Type;

export const DescribeHumanTaskUiRequest = DeleteHumanTaskUiRequest;

export type DescribeHumanTaskUiRequest = typeof DescribeHumanTaskUiRequest.Type;

export const CreateHumanTaskUiResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HumanTaskUiArn: HumanTaskUiArn,
  }),
);

export type CreateHumanTaskUiResponse = typeof CreateHumanTaskUiResponse.Type;

export const DeleteHyperParameterTuningJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HyperParameterTuningJobName: HyperParameterTuningJobName,
    }),
  );

export type DeleteHyperParameterTuningJobRequest =
  typeof DeleteHyperParameterTuningJobRequest.Type;

export const DescribeHyperParameterTuningJobRequest =
  DeleteHyperParameterTuningJobRequest;

export type DescribeHyperParameterTuningJobRequest =
  typeof DescribeHyperParameterTuningJobRequest.Type;

export const StopHyperParameterTuningJobRequest =
  DeleteHyperParameterTuningJobRequest;

export type StopHyperParameterTuningJobRequest =
  typeof StopHyperParameterTuningJobRequest.Type;

export const CreateHyperParameterTuningJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HyperParameterTuningJobArn: HyperParameterTuningJobArn,
    }),
  );

export type CreateHyperParameterTuningJobResponse =
  typeof CreateHyperParameterTuningJobResponse.Type;

export const DeleteImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImageName: ImageName,
  }),
);

export type DeleteImageRequest = typeof DeleteImageRequest.Type;

export const DescribeImageRequest = DeleteImageRequest;

export type DescribeImageRequest = typeof DescribeImageRequest.Type;

export const CreateImageResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImageArn: Schema_optionalKey(ImageArn),
  }),
);

export type CreateImageResponse = typeof CreateImageResponse.Type;

export const UpdateImageResponse = CreateImageResponse;

export type UpdateImageResponse = typeof UpdateImageResponse.Type;

export const DeleteImageVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImageName: ImageName,
    Version: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Alias: Schema_optionalKey(SageMakerImageVersionAlias),
  }),
);

export type DeleteImageVersionRequest = typeof DeleteImageVersionRequest.Type;

export const DescribeImageVersionRequest = DeleteImageVersionRequest;

export type DescribeImageVersionRequest =
  typeof DescribeImageVersionRequest.Type;

export const ListAliasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImageName: ImageName,
    Alias: Schema_optionalKey(SageMakerImageVersionAlias),
    Version: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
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

export type ListAliasesRequest = typeof ListAliasesRequest.Type;

export const ListAliasesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SageMakerImageVersionAliases: Schema_optionalKey(
      Schema_Array(SageMakerImageVersionAlias),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListAliasesResponse = typeof ListAliasesResponse.Type;

export const CreateImageVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BaseImage: ImageBaseImage,
    ClientToken: ClientToken,
    ImageName: ImageName,
    Aliases: Schema_optionalKey(Schema_Array(SageMakerImageVersionAlias)),
    VendorGuidance: Schema_optionalKey(VendorGuidance),
    JobType: Schema_optionalKey(JobType),
    MLFramework: Schema_optionalKey(MLFramework),
    ProgrammingLang: Schema_optionalKey(ProgrammingLang),
    Processor: Schema_optionalKey(Processor),
    Horovod: Schema_optionalKey(Schema_Boolean),
    ReleaseNotes: Schema_optionalKey(ReleaseNotes),
  }),
);

export type CreateImageVersionRequest = typeof CreateImageVersionRequest.Type;

export const UpdateImageVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImageName: ImageName,
    Alias: Schema_optionalKey(SageMakerImageVersionAlias),
    Version: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    AliasesToAdd: Schema_optionalKey(Schema_Array(SageMakerImageVersionAlias)),
    AliasesToDelete: Schema_optionalKey(
      Schema_Array(SageMakerImageVersionAlias),
    ),
    VendorGuidance: Schema_optionalKey(VendorGuidance),
    JobType: Schema_optionalKey(JobType),
    MLFramework: Schema_optionalKey(MLFramework),
    ProgrammingLang: Schema_optionalKey(ProgrammingLang),
    Processor: Schema_optionalKey(Processor),
    Horovod: Schema_optionalKey(Schema_Boolean),
    ReleaseNotes: Schema_optionalKey(ReleaseNotes),
  }),
);

export type UpdateImageVersionRequest = typeof UpdateImageVersionRequest.Type;

export const CreateImageVersionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImageVersionArn: Schema_optionalKey(ImageVersionArn),
  }),
);

export type CreateImageVersionResponse = typeof CreateImageVersionResponse.Type;

export const UpdateImageVersionResponse = CreateImageVersionResponse;

export type UpdateImageVersionResponse = typeof UpdateImageVersionResponse.Type;

export const DeleteInferenceComponentInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InferenceComponentName: InferenceComponentName,
    }),
);

export type DeleteInferenceComponentInput =
  typeof DeleteInferenceComponentInput.Type;

export const DescribeInferenceComponentInput = DeleteInferenceComponentInput;

export type DescribeInferenceComponentInput =
  typeof DescribeInferenceComponentInput.Type;

export const UpdateInferenceComponentRuntimeConfigInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InferenceComponentName: InferenceComponentName,
      DesiredRuntimeConfig: InferenceComponentRuntimeConfig,
    }),
  );

export type UpdateInferenceComponentRuntimeConfigInput =
  typeof UpdateInferenceComponentRuntimeConfigInput.Type;

export const CreateInferenceComponentOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InferenceComponentArn: InferenceComponentArn,
    }),
);

export type CreateInferenceComponentOutput =
  typeof CreateInferenceComponentOutput.Type;

export const UpdateInferenceComponentOutput = CreateInferenceComponentOutput;

export type UpdateInferenceComponentOutput =
  typeof UpdateInferenceComponentOutput.Type;

export const UpdateInferenceComponentRuntimeConfigOutput =
  CreateInferenceComponentOutput;

export type UpdateInferenceComponentRuntimeConfigOutput =
  typeof UpdateInferenceComponentRuntimeConfigOutput.Type;

export const DeleteInferenceExperimentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: InferenceExperimentName,
    }),
  );

export type DeleteInferenceExperimentRequest =
  typeof DeleteInferenceExperimentRequest.Type;

export const DescribeInferenceExperimentRequest =
  DeleteInferenceExperimentRequest;

export type DescribeInferenceExperimentRequest =
  typeof DescribeInferenceExperimentRequest.Type;

export const StartInferenceExperimentRequest = DeleteInferenceExperimentRequest;

export type StartInferenceExperimentRequest =
  typeof StartInferenceExperimentRequest.Type;

export const CreateInferenceExperimentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InferenceExperimentArn: InferenceExperimentArn,
    }),
  );

export type CreateInferenceExperimentResponse =
  typeof CreateInferenceExperimentResponse.Type;

export const DeleteInferenceExperimentResponse =
  CreateInferenceExperimentResponse;

export type DeleteInferenceExperimentResponse =
  typeof DeleteInferenceExperimentResponse.Type;

export const StartInferenceExperimentResponse =
  CreateInferenceExperimentResponse;

export type StartInferenceExperimentResponse =
  typeof StartInferenceExperimentResponse.Type;

export const StopInferenceExperimentResponse =
  CreateInferenceExperimentResponse;

export type StopInferenceExperimentResponse =
  typeof StopInferenceExperimentResponse.Type;

export const UpdateInferenceExperimentResponse =
  CreateInferenceExperimentResponse;

export type UpdateInferenceExperimentResponse =
  typeof UpdateInferenceExperimentResponse.Type;

export const DescribeInferenceRecommendationsJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobName: RecommendationJobName,
    }),
  );

export type DescribeInferenceRecommendationsJobRequest =
  typeof DescribeInferenceRecommendationsJobRequest.Type;

export const StopInferenceRecommendationsJobRequest =
  DescribeInferenceRecommendationsJobRequest;

export type StopInferenceRecommendationsJobRequest =
  typeof StopInferenceRecommendationsJobRequest.Type;

export const CreateInferenceRecommendationsJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobArn: RecommendationJobArn,
    }),
  );

export type CreateInferenceRecommendationsJobResponse =
  typeof CreateInferenceRecommendationsJobResponse.Type;

export const DeleteJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: JobName,
    JobCategory: JobCategory,
  }),
);

export type DeleteJobRequest = typeof DeleteJobRequest.Type;

export const DescribeJobRequest = DeleteJobRequest;

export type DescribeJobRequest = typeof DescribeJobRequest.Type;

export const ListJobSchemaVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobCategory: JobCategory,
      NextToken: Schema_optionalKey(NextToken),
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

export type ListJobSchemaVersionsRequest =
  typeof ListJobSchemaVersionsRequest.Type;

export const StopJobRequest = DeleteJobRequest;

export type StopJobRequest = typeof StopJobRequest.Type;

export const DescribeJobSchemaVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobCategory: JobCategory,
      JobConfigSchemaVersion: Schema_optionalKey(JobSchemaVersion),
    }),
);

export type DescribeJobSchemaVersionRequest =
  typeof DescribeJobSchemaVersionRequest.Type;

export const DescribeJobSchemaVersionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobCategory: JobCategory,
      JobConfigSchemaVersion: JobSchemaVersion,
      JobConfigSchema: JobConfigDocument,
    }),
  );

export type DescribeJobSchemaVersionResponse =
  typeof DescribeJobSchemaVersionResponse.Type;

export const CreateJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobArn: JobArn,
  }),
);

export type CreateJobResponse = typeof CreateJobResponse.Type;

export const DescribeLabelingJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelingJobName: LabelingJobName,
  }),
);

export type DescribeLabelingJobRequest = typeof DescribeLabelingJobRequest.Type;

export const StopLabelingJobRequest = DescribeLabelingJobRequest;

export type StopLabelingJobRequest = typeof StopLabelingJobRequest.Type;

export const CreateLabelingJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelingJobArn: LabelingJobArn,
  }),
);

export type CreateLabelingJobResponse = typeof CreateLabelingJobResponse.Type;

export const CreateMlflowAppResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(MlflowAppArn),
  }),
);

export type CreateMlflowAppResponse = typeof CreateMlflowAppResponse.Type;

export const CreatePresignedMlflowAppUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: MlflowAppArn,
      ExpiresInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
      SessionExpirationDurationInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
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

export type CreatePresignedMlflowAppUrlRequest =
  typeof CreatePresignedMlflowAppUrlRequest.Type;

export const DeleteMlflowAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: MlflowAppArn,
  }),
);

export type DeleteMlflowAppRequest = typeof DeleteMlflowAppRequest.Type;

export const DeleteMlflowAppResponse = CreateMlflowAppResponse;

export type DeleteMlflowAppResponse = typeof DeleteMlflowAppResponse.Type;

export const DescribeMlflowAppRequest = DeleteMlflowAppRequest;

export type DescribeMlflowAppRequest = typeof DescribeMlflowAppRequest.Type;

export const UpdateMlflowAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: MlflowAppArn,
    Name: Schema_optionalKey(MlflowAppName),
    ArtifactStoreUri: Schema_optionalKey(S3Uri),
    ModelRegistrationMode: Schema_optionalKey(ModelRegistrationMode),
    WeeklyMaintenanceWindowStart: Schema_optionalKey(
      WeeklyMaintenanceWindowStart,
    ),
    DefaultDomainIdList: Schema_optionalKey(Schema_Array(DomainId)),
    AccountDefaultStatus: Schema_optionalKey(AccountDefaultStatus),
  }),
);

export type UpdateMlflowAppRequest = typeof UpdateMlflowAppRequest.Type;

export const UpdateMlflowAppResponse = CreateMlflowAppResponse;

export type UpdateMlflowAppResponse = typeof UpdateMlflowAppResponse.Type;

export const CreatePresignedMlflowTrackingServerUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TrackingServerName: TrackingServerName,
      ExpiresInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
      SessionExpirationDurationInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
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

export type CreatePresignedMlflowTrackingServerUrlRequest =
  typeof CreatePresignedMlflowTrackingServerUrlRequest.Type;

export const DeleteMlflowTrackingServerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TrackingServerName: TrackingServerName,
    }),
  );

export type DeleteMlflowTrackingServerRequest =
  typeof DeleteMlflowTrackingServerRequest.Type;

export const DescribeMlflowTrackingServerRequest =
  DeleteMlflowTrackingServerRequest;

export type DescribeMlflowTrackingServerRequest =
  typeof DescribeMlflowTrackingServerRequest.Type;

export const StartMlflowTrackingServerRequest =
  DeleteMlflowTrackingServerRequest;

export type StartMlflowTrackingServerRequest =
  typeof StartMlflowTrackingServerRequest.Type;

export const StopMlflowTrackingServerRequest =
  DeleteMlflowTrackingServerRequest;

export type StopMlflowTrackingServerRequest =
  typeof StopMlflowTrackingServerRequest.Type;

export const UpdateMlflowTrackingServerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TrackingServerName: TrackingServerName,
      ArtifactStoreUri: Schema_optionalKey(S3Uri),
      TrackingServerSize: Schema_optionalKey(TrackingServerSize),
      AutomaticModelRegistration: Schema_optionalKey(Schema_Boolean),
      WeeklyMaintenanceWindowStart: Schema_optionalKey(
        WeeklyMaintenanceWindowStart,
      ),
      S3BucketOwnerAccountId: Schema_optionalKey(AccountId),
      S3BucketOwnerVerification: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type UpdateMlflowTrackingServerRequest =
  typeof UpdateMlflowTrackingServerRequest.Type;

export const CreateMlflowTrackingServerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TrackingServerArn: Schema_optionalKey(TrackingServerArn),
    }),
  );

export type CreateMlflowTrackingServerResponse =
  typeof CreateMlflowTrackingServerResponse.Type;

export const DeleteMlflowTrackingServerResponse =
  CreateMlflowTrackingServerResponse;

export type DeleteMlflowTrackingServerResponse =
  typeof DeleteMlflowTrackingServerResponse.Type;

export const StartMlflowTrackingServerResponse =
  CreateMlflowTrackingServerResponse;

export type StartMlflowTrackingServerResponse =
  typeof StartMlflowTrackingServerResponse.Type;

export const StopMlflowTrackingServerResponse =
  CreateMlflowTrackingServerResponse;

export type StopMlflowTrackingServerResponse =
  typeof StopMlflowTrackingServerResponse.Type;

export const UpdateMlflowTrackingServerResponse =
  CreateMlflowTrackingServerResponse;

export type UpdateMlflowTrackingServerResponse =
  typeof UpdateMlflowTrackingServerResponse.Type;

export const DeleteModelInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelName: ModelName,
  }),
);

export type DeleteModelInput = typeof DeleteModelInput.Type;

export const DescribeModelInput = DeleteModelInput;

export type DescribeModelInput = typeof DescribeModelInput.Type;

export const CreateModelOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelArn: ModelArn,
  }),
);

export type CreateModelOutput = typeof CreateModelOutput.Type;

export const CreateModelCardResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelCardArn: ModelCardArn,
  }),
);

export type CreateModelCardResponse = typeof CreateModelCardResponse.Type;

export const UpdateModelCardResponse = CreateModelCardResponse;

export type UpdateModelCardResponse = typeof UpdateModelCardResponse.Type;

export const UpdateModelCardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelCardName: ModelCardNameOrArn,
    Content: Schema_optionalKey(ModelCardContent),
    ModelCardStatus: Schema_optionalKey(ModelCardStatus),
  }),
);

export type UpdateModelCardRequest = typeof UpdateModelCardRequest.Type;

export const CreateModelCardExportJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ModelCardExportJobArn: ModelCardExportJobArn,
    }),
  );

export type CreateModelCardExportJobResponse =
  typeof CreateModelCardExportJobResponse.Type;

export const DescribeModelCardExportJobRequest =
  CreateModelCardExportJobResponse;

export type DescribeModelCardExportJobRequest =
  typeof DescribeModelCardExportJobRequest.Type;

export const DeleteModelPackageGroupInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModelPackageGroupName: ArnOrName,
    }),
);

export type DeleteModelPackageGroupInput =
  typeof DeleteModelPackageGroupInput.Type;

export const DescribeAlgorithmInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AlgorithmName: ArnOrName,
  }),
);

export type DescribeAlgorithmInput = typeof DescribeAlgorithmInput.Type;

export const DescribeModelPackageGroupInput = DeleteModelPackageGroupInput;

export type DescribeModelPackageGroupInput =
  typeof DescribeModelPackageGroupInput.Type;

export const CreateModelPackageGroupOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModelPackageGroupArn: ModelPackageGroupArn,
    }),
);

export type CreateModelPackageGroupOutput =
  typeof CreateModelPackageGroupOutput.Type;

export const PutModelPackageGroupPolicyOutput = CreateModelPackageGroupOutput;

export type PutModelPackageGroupPolicyOutput =
  typeof PutModelPackageGroupPolicyOutput.Type;

export const DeleteMonitoringScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MonitoringScheduleName: MonitoringScheduleName,
    }),
);

export type DeleteMonitoringScheduleRequest =
  typeof DeleteMonitoringScheduleRequest.Type;

export const DescribeMonitoringScheduleRequest =
  DeleteMonitoringScheduleRequest;

export type DescribeMonitoringScheduleRequest =
  typeof DescribeMonitoringScheduleRequest.Type;

export const ListMonitoringAlertsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MonitoringScheduleName: MonitoringScheduleName,
      NextToken: Schema_optionalKey(NextToken),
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

export type ListMonitoringAlertsRequest =
  typeof ListMonitoringAlertsRequest.Type;

export const StartMonitoringScheduleRequest = DeleteMonitoringScheduleRequest;

export type StartMonitoringScheduleRequest =
  typeof StartMonitoringScheduleRequest.Type;

export const StopMonitoringScheduleRequest = DeleteMonitoringScheduleRequest;

export type StopMonitoringScheduleRequest =
  typeof StopMonitoringScheduleRequest.Type;

export const CreateMonitoringScheduleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MonitoringScheduleArn: MonitoringScheduleArn,
    }),
  );

export type CreateMonitoringScheduleResponse =
  typeof CreateMonitoringScheduleResponse.Type;

export const UpdateMonitoringScheduleResponse =
  CreateMonitoringScheduleResponse;

export type UpdateMonitoringScheduleResponse =
  typeof UpdateMonitoringScheduleResponse.Type;

export const CreatePresignedNotebookInstanceUrlInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NotebookInstanceName: NotebookInstanceName,
      SessionExpirationDurationInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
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

export type CreatePresignedNotebookInstanceUrlInput =
  typeof CreatePresignedNotebookInstanceUrlInput.Type;

export const DeleteNotebookInstanceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NotebookInstanceName: NotebookInstanceName,
    }),
);

export type DeleteNotebookInstanceInput =
  typeof DeleteNotebookInstanceInput.Type;

export const DescribeNotebookInstanceInput = DeleteNotebookInstanceInput;

export type DescribeNotebookInstanceInput =
  typeof DescribeNotebookInstanceInput.Type;

export const StartNotebookInstanceInput = DeleteNotebookInstanceInput;

export type StartNotebookInstanceInput = typeof StartNotebookInstanceInput.Type;

export const StopNotebookInstanceInput = DeleteNotebookInstanceInput;

export type StopNotebookInstanceInput = typeof StopNotebookInstanceInput.Type;

export const DeleteNotebookInstanceLifecycleConfigInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NotebookInstanceLifecycleConfigName: NotebookInstanceLifecycleConfigName,
    }),
  );

export type DeleteNotebookInstanceLifecycleConfigInput =
  typeof DeleteNotebookInstanceLifecycleConfigInput.Type;

export const DescribeNotebookInstanceLifecycleConfigInput =
  DeleteNotebookInstanceLifecycleConfigInput;

export type DescribeNotebookInstanceLifecycleConfigInput =
  typeof DescribeNotebookInstanceLifecycleConfigInput.Type;

export const CreateNotebookInstanceOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NotebookInstanceArn: Schema_optionalKey(NotebookInstanceArn),
    }),
);

export type CreateNotebookInstanceOutput =
  typeof CreateNotebookInstanceOutput.Type;

export const CreateNotebookInstanceLifecycleConfigOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NotebookInstanceLifecycleConfigArn: Schema_optionalKey(
        NotebookInstanceLifecycleConfigArn,
      ),
    }),
  );

export type CreateNotebookInstanceLifecycleConfigOutput =
  typeof CreateNotebookInstanceLifecycleConfigOutput.Type;

export const CreateTrainingPlanResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrainingPlanArn: TrainingPlanArn,
  }),
);

export type CreateTrainingPlanResponse = typeof CreateTrainingPlanResponse.Type;

export const DescribeTrainingPlanExtensionHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TrainingPlanArn: TrainingPlanArn,
      NextToken: Schema_optionalKey(NextToken),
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

export type DescribeTrainingPlanExtensionHistoryRequest =
  typeof DescribeTrainingPlanExtensionHistoryRequest.Type;

export const CreateOptimizationJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OptimizationJobArn: OptimizationJobArn,
    }),
);

export type CreateOptimizationJobResponse =
  typeof CreateOptimizationJobResponse.Type;

export const CreatePartnerAppResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(PartnerAppArn),
  }),
);

export type CreatePartnerAppResponse = typeof CreatePartnerAppResponse.Type;

export const CreatePartnerAppPresignedUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: PartnerAppArn,
      ExpiresInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
      SessionExpirationDurationInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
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

export type CreatePartnerAppPresignedUrlRequest =
  typeof CreatePartnerAppPresignedUrlRequest.Type;

export const DeletePartnerAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: PartnerAppArn,
    ClientToken: Schema_optionalKey(ClientToken),
  }),
);

export type DeletePartnerAppRequest = typeof DeletePartnerAppRequest.Type;

export const DeletePartnerAppResponse = CreatePartnerAppResponse;

export type DeletePartnerAppResponse = typeof DeletePartnerAppResponse.Type;

export const DescribePartnerAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: PartnerAppArn,
    IncludeAvailableUpgrade: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DescribePartnerAppRequest = typeof DescribePartnerAppRequest.Type;

export const UpdatePartnerAppResponse = CreatePartnerAppResponse;

export type UpdatePartnerAppResponse = typeof UpdatePartnerAppResponse.Type;

export const CreatePartnerAppPresignedUrlResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Url: Schema_optionalKey(String2048),
    }),
  );

export type CreatePartnerAppPresignedUrlResponse =
  typeof CreatePartnerAppPresignedUrlResponse.Type;

export const DescribePipelineDefinitionForExecutionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PipelineDefinition: Schema_optionalKey(PipelineDefinition),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type DescribePipelineDefinitionForExecutionResponse =
  typeof DescribePipelineDefinitionForExecutionResponse.Type;

export const DeletePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PipelineName: PipelineName,
    ClientRequestToken: IdempotencyToken,
  }),
);

export type DeletePipelineRequest = typeof DeletePipelineRequest.Type;

export const CreatePipelineResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PipelineArn: Schema_optionalKey(PipelineArn),
  }),
);

export type CreatePipelineResponse = typeof CreatePipelineResponse.Type;

export const DeletePipelineResponse = CreatePipelineResponse;

export type DeletePipelineResponse = typeof DeletePipelineResponse.Type;

export const UpdatePipelineResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PipelineArn: Schema_optionalKey(PipelineArn),
    PipelineVersionId: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type UpdatePipelineResponse = typeof UpdatePipelineResponse.Type;

export const UpdatePipelineVersionResponse = UpdatePipelineResponse;

export type UpdatePipelineVersionResponse =
  typeof UpdatePipelineVersionResponse.Type;

export const CreatePresignedDomainUrlRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DomainId: DomainId,
      UserProfileName: UserProfileName,
      SessionExpirationDurationInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1800).annotate({
            expected: "a value greater than or equal to 1800",
          }),
          Schema_isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
      ExpiresInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
      SpaceName: Schema_optionalKey(SpaceName),
      LandingUri: Schema_optionalKey(LandingUri),
    }),
);

export type CreatePresignedDomainUrlRequest =
  typeof CreatePresignedDomainUrlRequest.Type;

export const CreatePresignedMlflowAppUrlResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthorizedUrl: Schema_optionalKey(MlflowAppUrl),
    }),
  );

export type CreatePresignedMlflowAppUrlResponse =
  typeof CreatePresignedMlflowAppUrlResponse.Type;

export const CreatePresignedMlflowTrackingServerUrlResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthorizedUrl: Schema_optionalKey(TrackingServerUrl),
    }),
  );

export type CreatePresignedMlflowTrackingServerUrlResponse =
  typeof CreatePresignedMlflowTrackingServerUrlResponse.Type;

export const DeleteProcessingJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProcessingJobName: ProcessingJobName,
  }),
);

export type DeleteProcessingJobRequest = typeof DeleteProcessingJobRequest.Type;

export const DescribeProcessingJobRequest = DeleteProcessingJobRequest;

export type DescribeProcessingJobRequest =
  typeof DescribeProcessingJobRequest.Type;

export const StopProcessingJobRequest = DeleteProcessingJobRequest;

export type StopProcessingJobRequest = typeof StopProcessingJobRequest.Type;

export const CreateProcessingJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProcessingJobArn: ProcessingJobArn,
    }),
);

export type CreateProcessingJobResponse =
  typeof CreateProcessingJobResponse.Type;

export const DeleteProjectInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectName: ProjectEntityName,
  }),
);

export type DeleteProjectInput = typeof DeleteProjectInput.Type;

export const DescribeProjectInput = DeleteProjectInput;

export type DescribeProjectInput = typeof DescribeProjectInput.Type;

export const UpdateProjectOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectArn: ProjectArn,
  }),
);

export type UpdateProjectOutput = typeof UpdateProjectOutput.Type;

export const CreateProjectOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectArn: ProjectArn,
    ProjectId: ProjectId,
  }),
);

export type CreateProjectOutput = typeof CreateProjectOutput.Type;

export const CreateSpaceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SpaceArn: Schema_optionalKey(SpaceArn),
  }),
);

export type CreateSpaceResponse = typeof CreateSpaceResponse.Type;

export const UpdateSpaceResponse = CreateSpaceResponse;

export type UpdateSpaceResponse = typeof UpdateSpaceResponse.Type;

export const DeleteStudioLifecycleConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StudioLifecycleConfigName: StudioLifecycleConfigName,
    }),
  );

export type DeleteStudioLifecycleConfigRequest =
  typeof DeleteStudioLifecycleConfigRequest.Type;

export const DescribeStudioLifecycleConfigRequest =
  DeleteStudioLifecycleConfigRequest;

export type DescribeStudioLifecycleConfigRequest =
  typeof DescribeStudioLifecycleConfigRequest.Type;

export const CreateStudioLifecycleConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StudioLifecycleConfigArn: Schema_optionalKey(StudioLifecycleConfigArn),
    }),
  );

export type CreateStudioLifecycleConfigResponse =
  typeof CreateStudioLifecycleConfigResponse.Type;

export const DescribeStudioLifecycleConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StudioLifecycleConfigArn: Schema_optionalKey(StudioLifecycleConfigArn),
      StudioLifecycleConfigName: Schema_optionalKey(StudioLifecycleConfigName),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StudioLifecycleConfigContent: Schema_optionalKey(
        StudioLifecycleConfigContent,
      ),
      StudioLifecycleConfigAppType: Schema_optionalKey(
        StudioLifecycleConfigAppType,
      ),
    }),
  );

export type DescribeStudioLifecycleConfigResponse =
  typeof DescribeStudioLifecycleConfigResponse.Type;

export const DeleteTrainingJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrainingJobName: TrainingJobName,
  }),
);

export type DeleteTrainingJobRequest = typeof DeleteTrainingJobRequest.Type;

export const DescribeTrainingJobRequest = DeleteTrainingJobRequest;

export type DescribeTrainingJobRequest = typeof DescribeTrainingJobRequest.Type;

export const StopTrainingJobRequest = DeleteTrainingJobRequest;

export type StopTrainingJobRequest = typeof StopTrainingJobRequest.Type;

export const CreateTrainingJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrainingJobArn: TrainingJobArn,
  }),
);

export type CreateTrainingJobResponse = typeof CreateTrainingJobResponse.Type;

export const UpdateTrainingJobResponse = CreateTrainingJobResponse;

export type UpdateTrainingJobResponse = typeof UpdateTrainingJobResponse.Type;

export const DeleteTrainingSessionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrainingSessionName: TrainingSessionName,
    }),
);

export type DeleteTrainingSessionRequest =
  typeof DeleteTrainingSessionRequest.Type;

export const DescribeTrainingSessionRequest = DeleteTrainingSessionRequest;

export type DescribeTrainingSessionRequest =
  typeof DescribeTrainingSessionRequest.Type;

export const StopTrainingSessionRequest = DeleteTrainingSessionRequest;

export type StopTrainingSessionRequest = typeof StopTrainingSessionRequest.Type;

export const CreateTrainingSessionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrainingSessionArn: TrainingSessionArn,
    }),
);

export type CreateTrainingSessionResponse =
  typeof CreateTrainingSessionResponse.Type;

export const DescribeTransformJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TransformJobName: TransformJobName,
    }),
);

export type DescribeTransformJobRequest =
  typeof DescribeTransformJobRequest.Type;

export const StopTransformJobRequest = DescribeTransformJobRequest;

export type StopTransformJobRequest = typeof StopTransformJobRequest.Type;

export const CreateTransformJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TransformJobArn: TransformJobArn,
  }),
);

export type CreateTransformJobResponse = typeof CreateTransformJobResponse.Type;

export const CreateUserProfileResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserProfileArn: Schema_optionalKey(UserProfileArn),
  }),
);

export type CreateUserProfileResponse = typeof CreateUserProfileResponse.Type;

export const UpdateUserProfileResponse = CreateUserProfileResponse;

export type UpdateUserProfileResponse = typeof UpdateUserProfileResponse.Type;

export const DeleteWorkforceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkforceName: WorkforceName,
  }),
);

export type DeleteWorkforceRequest = typeof DeleteWorkforceRequest.Type;

export const DescribeWorkforceRequest = DeleteWorkforceRequest;

export type DescribeWorkforceRequest = typeof DescribeWorkforceRequest.Type;

export const CreateWorkforceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkforceArn: WorkforceArn,
  }),
);

export type CreateWorkforceResponse = typeof CreateWorkforceResponse.Type;

export const DeleteWorkteamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkteamName: WorkteamName,
  }),
);

export type DeleteWorkteamRequest = typeof DeleteWorkteamRequest.Type;

export const DescribeWorkteamRequest = DeleteWorkteamRequest;

export type DescribeWorkteamRequest = typeof DescribeWorkteamRequest.Type;

export const ListSubscribedWorkteamsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NameContains: Schema_optionalKey(WorkteamName),
      NextToken: Schema_optionalKey(NextToken),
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

export type ListSubscribedWorkteamsRequest =
  typeof ListSubscribedWorkteamsRequest.Type;

export const CreateWorkteamResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkteamArn: Schema_optionalKey(WorkteamArn),
  }),
);

export type CreateWorkteamResponse = typeof CreateWorkteamResponse.Type;

export const DescribeSubscribedWorkteamRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WorkteamArn: WorkteamArn,
    }),
  );

export type DescribeSubscribedWorkteamRequest =
  typeof DescribeSubscribedWorkteamRequest.Type;

export const DeleteModelPackageInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelPackageName: VersionedArnOrName,
  }),
);

export type DeleteModelPackageInput = typeof DeleteModelPackageInput.Type;

export const DeleteTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type DeleteTagsInput = typeof DeleteTagsInput.Type;

export const DeregisterDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceFleetName: EntityName,
    DeviceNames: Schema_Array(DeviceName),
  }),
);

export type DeregisterDevicesRequest = typeof DeregisterDevicesRequest.Type;

export const DescribeActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionName: ExperimentEntityNameOrArn,
  }),
);

export type DescribeActionRequest = typeof DescribeActionRequest.Type;

export const DescribeTrialComponentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrialComponentName: ExperimentEntityNameOrArn,
    }),
);

export type DescribeTrialComponentRequest =
  typeof DescribeTrialComponentRequest.Type;

export const DescribeClusterEventRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EventId: EventId,
      ClusterName: ClusterNameOrArn,
    }),
);

export type DescribeClusterEventRequest =
  typeof DescribeClusterEventRequest.Type;

export const DescribeContextRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContextName: ContextNameOrArn,
  }),
);

export type DescribeContextRequest = typeof DescribeContextRequest.Type;

export const DescribeFeatureGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FeatureGroupName: FeatureGroupNameOrArn,
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type DescribeFeatureGroupRequest =
  typeof DescribeFeatureGroupRequest.Type;

export const DescribeFeatureMetadataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FeatureGroupName: FeatureGroupNameOrArn,
      FeatureName: FeatureName,
    }),
);

export type DescribeFeatureMetadataRequest =
  typeof DescribeFeatureMetadataRequest.Type;

export const UpdateHubContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HubName: HubNameOrArn,
    HubContentName: HubContentName,
    HubContentType: HubContentType,
    HubContentVersion: HubContentVersion,
    HubContentDisplayName: Schema_optionalKey(HubContentDisplayName),
    HubContentDescription: Schema_optionalKey(HubContentDescription),
    HubContentMarkdown: Schema_optionalKey(HubContentMarkdown),
    HubContentSearchKeywords: Schema_optionalKey(
      Schema_Array(HubContentSearchKeyword).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    SupportStatus: Schema_optionalKey(HubContentSupportStatus),
  }),
);

export type UpdateHubContentRequest = typeof UpdateHubContentRequest.Type;

export const DescribeImageResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: Schema_optionalKey(ImageDescription),
    DisplayName: Schema_optionalKey(ImageDisplayName),
    FailureReason: Schema_optionalKey(FailureReason),
    ImageArn: Schema_optionalKey(ImageArn),
    ImageName: Schema_optionalKey(ImageName),
    ImageStatus: Schema_optionalKey(ImageStatus),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RoleArn: Schema_optionalKey(RoleArn),
  }),
);

export type DescribeImageResponse = typeof DescribeImageResponse.Type;

export const DescribeImageVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BaseImage: Schema_optionalKey(ImageBaseImage),
      ContainerImage: Schema_optionalKey(ImageContainerImage),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      FailureReason: Schema_optionalKey(FailureReason),
      ImageArn: Schema_optionalKey(ImageArn),
      ImageVersionArn: Schema_optionalKey(ImageVersionArn),
      ImageVersionStatus: Schema_optionalKey(ImageVersionStatus),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Version: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      VendorGuidance: Schema_optionalKey(VendorGuidance),
      JobType: Schema_optionalKey(JobType),
      MLFramework: Schema_optionalKey(MLFramework),
      ProgrammingLang: Schema_optionalKey(ProgrammingLang),
      Processor: Schema_optionalKey(Processor),
      Horovod: Schema_optionalKey(Schema_Boolean),
      ReleaseNotes: Schema_optionalKey(ReleaseNotes),
    }),
);

export type DescribeImageVersionResponse =
  typeof DescribeImageVersionResponse.Type;

export const DescribeModelCardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelCardName: ModelCardNameOrArn,
    ModelCardVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    IncludedData: Schema_optionalKey(IncludedData),
  }),
);

export type DescribeModelCardRequest = typeof DescribeModelCardRequest.Type;

export const DescribeModelPackageInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelPackageName: VersionedArnOrName,
    IncludedData: Schema_optionalKey(IncludedData),
  }),
);

export type DescribeModelPackageInput = typeof DescribeModelPackageInput.Type;

export const DescribePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PipelineName: PipelineNameOrArn,
    PipelineVersionId: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type DescribePipelineRequest = typeof DescribePipelineRequest.Type;

export const UpdatePipelineVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PipelineArn: PipelineArn,
      PipelineVersionId: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      PipelineVersionDisplayName: Schema_optionalKey(PipelineVersionName),
      PipelineVersionDescription: Schema_optionalKey(
        PipelineVersionDescription,
      ),
    }),
);

export type UpdatePipelineVersionRequest =
  typeof UpdatePipelineVersionRequest.Type;

export const DescribePipelineDefinitionForExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PipelineExecutionArn: PipelineExecutionArn,
    }),
  );

export type DescribePipelineDefinitionForExecutionRequest =
  typeof DescribePipelineDefinitionForExecutionRequest.Type;

export const DescribePipelineExecutionRequest =
  DescribePipelineDefinitionForExecutionRequest;

export type DescribePipelineExecutionRequest =
  typeof DescribePipelineExecutionRequest.Type;

export const ListPipelineParametersForExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PipelineExecutionArn: PipelineExecutionArn,
      NextToken: Schema_optionalKey(NextToken),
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

export type ListPipelineParametersForExecutionRequest =
  typeof ListPipelineParametersForExecutionRequest.Type;

export const RetryPipelineExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PipelineExecutionArn: PipelineExecutionArn,
      ClientRequestToken: IdempotencyToken,
      ParallelismConfiguration: Schema_optionalKey(ParallelismConfiguration),
    }),
);

export type RetryPipelineExecutionRequest =
  typeof RetryPipelineExecutionRequest.Type;

export const RetryPipelineExecutionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PipelineExecutionArn: Schema_optionalKey(PipelineExecutionArn),
    }),
);

export type RetryPipelineExecutionResponse =
  typeof RetryPipelineExecutionResponse.Type;

export const SendPipelineExecutionStepFailureResponse =
  RetryPipelineExecutionResponse;

export type SendPipelineExecutionStepFailureResponse =
  typeof SendPipelineExecutionStepFailureResponse.Type;

export const SendPipelineExecutionStepSuccessResponse =
  RetryPipelineExecutionResponse;

export type SendPipelineExecutionStepSuccessResponse =
  typeof SendPipelineExecutionStepSuccessResponse.Type;

export const StartPipelineExecutionResponse = RetryPipelineExecutionResponse;

export type StartPipelineExecutionResponse =
  typeof StartPipelineExecutionResponse.Type;

export const StopPipelineExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PipelineExecutionArn: PipelineExecutionArn,
      ClientRequestToken: IdempotencyToken,
    }),
);

export type StopPipelineExecutionRequest =
  typeof StopPipelineExecutionRequest.Type;

export const StopPipelineExecutionResponse = RetryPipelineExecutionResponse;

export type StopPipelineExecutionResponse =
  typeof StopPipelineExecutionResponse.Type;

export const UpdatePipelineExecutionResponse = RetryPipelineExecutionResponse;

export type UpdatePipelineExecutionResponse =
  typeof UpdatePipelineExecutionResponse.Type;

export const UpdatePipelineExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PipelineExecutionArn: PipelineExecutionArn,
      PipelineExecutionDescription: Schema_optionalKey(
        PipelineExecutionDescription,
      ),
      PipelineExecutionDisplayName: Schema_optionalKey(PipelineExecutionName),
      ParallelismConfiguration: Schema_optionalKey(ParallelismConfiguration),
    }),
);

export type UpdatePipelineExecutionRequest =
  typeof UpdatePipelineExecutionRequest.Type;

export const DescribeReservedCapacityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReservedCapacityArn: ReservedCapacityArn,
    }),
);

export type DescribeReservedCapacityRequest =
  typeof DescribeReservedCapacityRequest.Type;

export const ListUltraServersByReservedCapacityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReservedCapacityArn: ReservedCapacityArn,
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

export type ListUltraServersByReservedCapacityRequest =
  typeof ListUltraServersByReservedCapacityRequest.Type;

export const DescribeTrainingPlanRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrainingPlanName: TrainingPlanNameOrArn,
    }),
);

export type DescribeTrainingPlanRequest =
  typeof DescribeTrainingPlanRequest.Type;

export const GetLineageGroupPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LineageGroupName: LineageGroupNameOrArn,
    }),
);

export type GetLineageGroupPolicyRequest =
  typeof GetLineageGroupPolicyRequest.Type;

export const GetLineageGroupPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LineageGroupArn: Schema_optionalKey(LineageGroupArn),
      ResourcePolicy: Schema_optionalKey(ResourcePolicyString),
    }),
);

export type GetLineageGroupPolicyResponse =
  typeof GetLineageGroupPolicyResponse.Type;

export const GetModelPackageGroupPolicyOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourcePolicy: PolicyString,
    }),
  );

export type GetModelPackageGroupPolicyOutput =
  typeof GetModelPackageGroupPolicyOutput.Type;

export const PutModelPackageGroupPolicyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModelPackageGroupName: EntityName,
      ResourcePolicy: PolicyString,
    }),
);

export type PutModelPackageGroupPolicyInput =
  typeof PutModelPackageGroupPolicyInput.Type;

export const GetSagemakerServicecatalogPortfolioStatusOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(SagemakerServicecatalogStatus),
    }),
  );

export type GetSagemakerServicecatalogPortfolioStatusOutput =
  typeof GetSagemakerServicecatalogPortfolioStatusOutput.Type;

export const GetScalingConfigurationRecommendationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InferenceRecommendationsJobName: RecommendationJobName,
      RecommendationId: Schema_optionalKey(Schema_String),
      EndpointName: Schema_optionalKey(EndpointName),
      TargetCpuUtilizationPerCore: Schema_optionalKey(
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
      ScalingPolicyObjective: Schema_optionalKey(ScalingPolicyObjective),
    }),
  );

export type GetScalingConfigurationRecommendationRequest =
  typeof GetScalingConfigurationRecommendationRequest.Type;

export const ListAIBenchmarkJobsRequest = /* @__PURE__ */ initializeSchema(() =>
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
    NameContains: Schema_optionalKey(NameContains),
    StatusEquals: Schema_optionalKey(AIBenchmarkJobStatus),
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: Schema_optionalKey(ListAIBenchmarkJobsSortBy),
    SortOrder: Schema_optionalKey(SortOrder),
  }),
);

export type ListAIBenchmarkJobsRequest = typeof ListAIBenchmarkJobsRequest.Type;

export const ListFlowDefinitionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortOrder: Schema_optionalKey(SortOrder),
    NextToken: Schema_optionalKey(NextToken),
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

export type ListFlowDefinitionsRequest = typeof ListFlowDefinitionsRequest.Type;

export const ListHumanTaskUisRequest = ListFlowDefinitionsRequest;

export type ListHumanTaskUisRequest = typeof ListHumanTaskUisRequest.Type;

export const ListPipelineExecutionStepsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PipelineExecutionArn: Schema_optionalKey(PipelineExecutionArn),
      NextToken: Schema_optionalKey(NextToken),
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
      SortOrder: Schema_optionalKey(SortOrder),
    }),
  );

export type ListPipelineExecutionStepsRequest =
  typeof ListPipelineExecutionStepsRequest.Type;

export const ListPipelineVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PipelineName: PipelineNameOrArn,
      CreatedAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SortOrder: Schema_optionalKey(SortOrder),
      NextToken: Schema_optionalKey(NextToken),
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

export type ListPipelineVersionsRequest =
  typeof ListPipelineVersionsRequest.Type;

export const ListAIRecommendationJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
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
      NameContains: Schema_optionalKey(NameContains),
      StatusEquals: Schema_optionalKey(AIRecommendationJobStatus),
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SortBy: Schema_optionalKey(ListAIRecommendationJobsSortBy),
      SortOrder: Schema_optionalKey(SortOrder),
    }),
);

export type ListAIRecommendationJobsRequest =
  typeof ListAIRecommendationJobsRequest.Type;

export const ListAIWorkloadConfigsRequest = /* @__PURE__ */ initializeSchema(
  () =>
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
      NameContains: Schema_optionalKey(NameContains),
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SortBy: Schema_optionalKey(ListAIWorkloadConfigsSortBy),
      SortOrder: Schema_optionalKey(SortOrder),
    }),
);

export type ListAIWorkloadConfigsRequest =
  typeof ListAIWorkloadConfigsRequest.Type;

export const ListActionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceUri: Schema_optionalKey(SourceUri),
    ActionType: Schema_optionalKey(String256),
    CreatedAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: Schema_optionalKey(SortActionsBy),
    SortOrder: Schema_optionalKey(SortOrder),
    NextToken: Schema_optionalKey(NextToken),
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

export type ListActionsRequest = typeof ListActionsRequest.Type;

export const ListAlgorithmsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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
    NameContains: Schema_optionalKey(NameContains),
    NextToken: Schema_optionalKey(NextToken),
    SortBy: Schema_optionalKey(AlgorithmSortBy),
    SortOrder: Schema_optionalKey(SortOrder),
  }),
);

export type ListAlgorithmsInput = typeof ListAlgorithmsInput.Type;

export const ListAppImageConfigsRequest = /* @__PURE__ */ initializeSchema(() =>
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
    NameContains: Schema_optionalKey(AppImageConfigName),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ModifiedTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ModifiedTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: Schema_optionalKey(AppImageConfigSortKey),
    SortOrder: Schema_optionalKey(SortOrder),
  }),
);

export type ListAppImageConfigsRequest = typeof ListAppImageConfigsRequest.Type;

export const ListAppsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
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
    SortOrder: Schema_optionalKey(SortOrder),
    SortBy: Schema_optionalKey(AppSortKey),
    DomainIdEquals: Schema_optionalKey(DomainId),
    UserProfileNameEquals: Schema_optionalKey(UserProfileName),
    SpaceNameEquals: Schema_optionalKey(SpaceName),
  }),
);

export type ListAppsRequest = typeof ListAppsRequest.Type;

export const ListArtifactsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceUri: Schema_optionalKey(SourceUri),
    ArtifactType: Schema_optionalKey(String256),
    CreatedAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: Schema_optionalKey(SortArtifactsBy),
    SortOrder: Schema_optionalKey(SortOrder),
    NextToken: Schema_optionalKey(NextToken),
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

export type ListArtifactsRequest = typeof ListArtifactsRequest.Type;

export const ListAssociationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceArn: Schema_optionalKey(AssociationEntityArn),
    DestinationArn: Schema_optionalKey(AssociationEntityArn),
    SourceType: Schema_optionalKey(String256),
    DestinationType: Schema_optionalKey(String256),
    AssociationType: Schema_optionalKey(AssociationEdgeType),
    CreatedAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: Schema_optionalKey(SortAssociationsBy),
    SortOrder: Schema_optionalKey(SortOrder),
    NextToken: Schema_optionalKey(NextToken),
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

export type ListAssociationsRequest = typeof ListAssociationsRequest.Type;

export const ListAutoMLJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NameContains: Schema_optionalKey(AutoMLNameContains),
    StatusEquals: Schema_optionalKey(AutoMLJobStatus),
    SortOrder: Schema_optionalKey(AutoMLSortOrder),
    SortBy: Schema_optionalKey(AutoMLSortBy),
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

export type ListAutoMLJobsRequest = typeof ListAutoMLJobsRequest.Type;

export const ListCandidatesForAutoMLJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoMLJobName: AutoMLJobName,
      StatusEquals: Schema_optionalKey(CandidateStatus),
      CandidateNameEquals: Schema_optionalKey(CandidateName),
      SortOrder: Schema_optionalKey(AutoMLSortOrder),
      SortBy: Schema_optionalKey(CandidateSortBy),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListCandidatesForAutoMLJobRequest =
  typeof ListCandidatesForAutoMLJobRequest.Type;

export const ListClusterEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: ClusterNameOrArn,
    InstanceGroupName: Schema_optionalKey(ClusterInstanceGroupName),
    NodeId: Schema_optionalKey(ClusterNodeId),
    EventTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EventTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: Schema_optionalKey(EventSortBy),
    SortOrder: Schema_optionalKey(SortOrder),
    ResourceType: Schema_optionalKey(ClusterEventResourceType),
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

export type ListClusterEventsRequest = typeof ListClusterEventsRequest.Type;

export const ListClusterNodesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: ClusterNameOrArn,
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    InstanceGroupNameContains: Schema_optionalKey(ClusterInstanceGroupName),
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
    SortBy: Schema_optionalKey(ClusterSortBy),
    SortOrder: Schema_optionalKey(SortOrder),
    IncludeNodeLogicalIds: Schema_optionalKey(Schema_Boolean),
  }),
);

export type ListClusterNodesRequest = typeof ListClusterNodesRequest.Type;

export const ListClustersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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
    NameContains: Schema_optionalKey(NameContains),
    NextToken: Schema_optionalKey(NextToken),
    SortBy: Schema_optionalKey(ClusterSortBy),
    SortOrder: Schema_optionalKey(SortOrder),
    TrainingPlanArn: Schema_optionalKey(TrainingPlanArn),
  }),
);

export type ListClustersRequest = typeof ListClustersRequest.Type;

export const ListClusterSchedulerConfigsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CreatedAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NameContains: Schema_optionalKey(EntityName),
      ClusterArn: Schema_optionalKey(ClusterArn),
      Status: Schema_optionalKey(SchedulerResourceStatus),
      SortBy: Schema_optionalKey(SortClusterSchedulerConfigBy),
      SortOrder: Schema_optionalKey(SortOrder),
      NextToken: Schema_optionalKey(NextToken),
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

export type ListClusterSchedulerConfigsRequest =
  typeof ListClusterSchedulerConfigsRequest.Type;

export const ListCodeRepositoriesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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
    NameContains: Schema_optionalKey(CodeRepositoryNameContains),
    NextToken: Schema_optionalKey(NextToken),
    SortBy: Schema_optionalKey(CodeRepositorySortBy),
    SortOrder: Schema_optionalKey(CodeRepositorySortOrder),
  }),
);

export type ListCodeRepositoriesInput = typeof ListCodeRepositoriesInput.Type;

export const ListCompilationJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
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
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NameContains: Schema_optionalKey(NameContains),
    StatusEquals: Schema_optionalKey(CompilationJobStatus),
    SortBy: Schema_optionalKey(ListCompilationJobsSortBy),
    SortOrder: Schema_optionalKey(SortOrder),
  }),
);

export type ListCompilationJobsRequest = typeof ListCompilationJobsRequest.Type;

export const ListComputeQuotasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreatedAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NameContains: Schema_optionalKey(EntityName),
    Status: Schema_optionalKey(SchedulerResourceStatus),
    ClusterArn: Schema_optionalKey(ClusterArn),
    SortBy: Schema_optionalKey(SortQuotaBy),
    SortOrder: Schema_optionalKey(SortOrder),
    NextToken: Schema_optionalKey(NextToken),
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

export type ListComputeQuotasRequest = typeof ListComputeQuotasRequest.Type;

export const ListContextsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceUri: Schema_optionalKey(SourceUri),
    ContextType: Schema_optionalKey(String256),
    CreatedAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: Schema_optionalKey(SortContextsBy),
    SortOrder: Schema_optionalKey(SortOrder),
    NextToken: Schema_optionalKey(NextToken),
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

export type ListContextsRequest = typeof ListContextsRequest.Type;

export const ListDataQualityJobDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointName: Schema_optionalKey(EndpointName),
      SortBy: Schema_optionalKey(MonitoringJobDefinitionSortKey),
      SortOrder: Schema_optionalKey(SortOrder),
      NextToken: Schema_optionalKey(NextToken),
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
      NameContains: Schema_optionalKey(NameContains),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type ListDataQualityJobDefinitionsRequest =
  typeof ListDataQualityJobDefinitionsRequest.Type;

export const ListModelBiasJobDefinitionsRequest =
  ListDataQualityJobDefinitionsRequest;

export type ListModelBiasJobDefinitionsRequest =
  typeof ListModelBiasJobDefinitionsRequest.Type;

export const ListModelExplainabilityJobDefinitionsRequest =
  ListDataQualityJobDefinitionsRequest;

export type ListModelExplainabilityJobDefinitionsRequest =
  typeof ListModelExplainabilityJobDefinitionsRequest.Type;

export const ListModelQualityJobDefinitionsRequest =
  ListDataQualityJobDefinitionsRequest;

export type ListModelQualityJobDefinitionsRequest =
  typeof ListModelQualityJobDefinitionsRequest.Type;

export const ListDeviceFleetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NameContains: Schema_optionalKey(NameContains),
    SortBy: Schema_optionalKey(ListDeviceFleetsSortBy),
    SortOrder: Schema_optionalKey(SortOrder),
  }),
);

export type ListDeviceFleetsRequest = typeof ListDeviceFleetsRequest.Type;

export const ListEdgeDeploymentPlansRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NameContains: Schema_optionalKey(NameContains),
      DeviceFleetNameContains: Schema_optionalKey(NameContains),
      SortBy: Schema_optionalKey(ListEdgeDeploymentPlansSortBy),
      SortOrder: Schema_optionalKey(SortOrder),
    }),
);

export type ListEdgeDeploymentPlansRequest =
  typeof ListEdgeDeploymentPlansRequest.Type;

export const ListEdgePackagingJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NameContains: Schema_optionalKey(NameContains),
      ModelNameContains: Schema_optionalKey(NameContains),
      StatusEquals: Schema_optionalKey(EdgePackagingJobStatus),
      SortBy: Schema_optionalKey(ListEdgePackagingJobsSortBy),
      SortOrder: Schema_optionalKey(SortOrder),
    }),
);

export type ListEdgePackagingJobsRequest =
  typeof ListEdgePackagingJobsRequest.Type;

export const ListEndpointConfigsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortBy: Schema_optionalKey(EndpointConfigSortKey),
    SortOrder: Schema_optionalKey(OrderKey),
    NextToken: Schema_optionalKey(PaginationToken),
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
    NameContains: Schema_optionalKey(EndpointConfigNameContains),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type ListEndpointConfigsInput = typeof ListEndpointConfigsInput.Type;

export const ListEndpointsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortBy: Schema_optionalKey(EndpointSortKey),
    SortOrder: Schema_optionalKey(OrderKey),
    NextToken: Schema_optionalKey(PaginationToken),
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
    NameContains: Schema_optionalKey(EndpointNameContains),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StatusEquals: Schema_optionalKey(EndpointStatus),
  }),
);

export type ListEndpointsInput = typeof ListEndpointsInput.Type;

export const ListExperimentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreatedAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: Schema_optionalKey(SortExperimentsBy),
    SortOrder: Schema_optionalKey(SortOrder),
    NextToken: Schema_optionalKey(NextToken),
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

export type ListExperimentsRequest = typeof ListExperimentsRequest.Type;

export const ListFeatureGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NameContains: Schema_optionalKey(FeatureGroupNameContains),
    FeatureGroupStatusEquals: Schema_optionalKey(FeatureGroupStatus),
    OfflineStoreStatusEquals: Schema_optionalKey(OfflineStoreStatusValue),
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortOrder: Schema_optionalKey(FeatureGroupSortOrder),
    SortBy: Schema_optionalKey(FeatureGroupSortBy),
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

export type ListFeatureGroupsRequest = typeof ListFeatureGroupsRequest.Type;

export const ListHubContentVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HubName: HubNameOrArn,
      HubContentType: HubContentType,
      HubContentName: HubContentName,
      MinVersion: Schema_optionalKey(HubContentVersion),
      MaxSchemaVersion: Schema_optionalKey(DocumentSchemaVersion),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SortBy: Schema_optionalKey(HubContentSortBy),
      SortOrder: Schema_optionalKey(SortOrder),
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

export type ListHubContentVersionsRequest =
  typeof ListHubContentVersionsRequest.Type;

export const ListHubContentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HubName: HubNameOrArn,
    HubContentType: HubContentType,
    NameContains: Schema_optionalKey(NameContains),
    MaxSchemaVersion: Schema_optionalKey(DocumentSchemaVersion),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: Schema_optionalKey(HubContentSortBy),
    SortOrder: Schema_optionalKey(SortOrder),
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

export type ListHubContentsRequest = typeof ListHubContentsRequest.Type;

export const ListHubsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NameContains: Schema_optionalKey(NameContains),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: Schema_optionalKey(HubSortBy),
    SortOrder: Schema_optionalKey(SortOrder),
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

export type ListHubsRequest = typeof ListHubsRequest.Type;

export const ListHyperParameterTuningJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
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
      SortBy: Schema_optionalKey(HyperParameterTuningJobSortByOptions),
      SortOrder: Schema_optionalKey(SortOrder),
      NameContains: Schema_optionalKey(NameContains),
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StatusEquals: Schema_optionalKey(HyperParameterTuningJobStatus),
    }),
  );

export type ListHyperParameterTuningJobsRequest =
  typeof ListHyperParameterTuningJobsRequest.Type;

export const ListImageVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ImageName: ImageName,
    LastModifiedTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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
    SortBy: Schema_optionalKey(ImageVersionSortBy),
    SortOrder: Schema_optionalKey(ImageVersionSortOrder),
  }),
);

export type ListImageVersionsRequest = typeof ListImageVersionsRequest.Type;

export const ListImagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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
    NameContains: Schema_optionalKey(ImageNameContains),
    NextToken: Schema_optionalKey(NextToken),
    SortBy: Schema_optionalKey(ImageSortBy),
    SortOrder: Schema_optionalKey(ImageSortOrder),
  }),
);

export type ListImagesRequest = typeof ListImagesRequest.Type;

export const ListInferenceComponentsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SortBy: Schema_optionalKey(InferenceComponentSortKey),
      SortOrder: Schema_optionalKey(OrderKey),
      NextToken: Schema_optionalKey(PaginationToken),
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
      NameContains: Schema_optionalKey(InferenceComponentNameContains),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StatusEquals: Schema_optionalKey(InferenceComponentStatus),
      EndpointNameEquals: Schema_optionalKey(EndpointName),
      VariantNameEquals: Schema_optionalKey(VariantName),
    }),
);

export type ListInferenceComponentsInput =
  typeof ListInferenceComponentsInput.Type;

export const ListInferenceExperimentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NameContains: Schema_optionalKey(NameContains),
      Type: Schema_optionalKey(InferenceExperimentType),
      StatusEquals: Schema_optionalKey(InferenceExperimentStatus),
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SortBy: Schema_optionalKey(SortInferenceExperimentsBy),
      SortOrder: Schema_optionalKey(SortOrder),
      NextToken: Schema_optionalKey(NextToken),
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

export type ListInferenceExperimentsRequest =
  typeof ListInferenceExperimentsRequest.Type;

export const ListInferenceRecommendationsJobStepsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobName: RecommendationJobName,
      Status: Schema_optionalKey(RecommendationJobStatus),
      StepType: Schema_optionalKey(RecommendationStepType),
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

export type ListInferenceRecommendationsJobStepsRequest =
  typeof ListInferenceRecommendationsJobStepsRequest.Type;

export const ListInferenceRecommendationsJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NameContains: Schema_optionalKey(NameContains),
      StatusEquals: Schema_optionalKey(RecommendationJobStatus),
      SortBy: Schema_optionalKey(ListInferenceRecommendationsJobsSortBy),
      SortOrder: Schema_optionalKey(SortOrder),
      NextToken: Schema_optionalKey(NextToken),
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
      ModelNameEquals: Schema_optionalKey(ModelName),
      ModelPackageVersionArnEquals: Schema_optionalKey(ModelPackageArn),
    }),
  );

export type ListInferenceRecommendationsJobsRequest =
  typeof ListInferenceRecommendationsJobsRequest.Type;

export const ListJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobCategory: JobCategory,
    NextToken: Schema_optionalKey(NextToken),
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
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NameContains: Schema_optionalKey(NameContains),
    SortBy: Schema_optionalKey(SortBy),
    SortOrder: Schema_optionalKey(SortOrder),
    StatusEquals: Schema_optionalKey(JobStatus),
  }),
);

export type ListJobsRequest = typeof ListJobsRequest.Type;

export const ListLabelingJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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
    NameContains: Schema_optionalKey(NameContains),
    SortBy: Schema_optionalKey(SortBy),
    SortOrder: Schema_optionalKey(SortOrder),
    StatusEquals: Schema_optionalKey(LabelingJobStatus),
  }),
);

export type ListLabelingJobsRequest = typeof ListLabelingJobsRequest.Type;

export const ListProcessingJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NameContains: Schema_optionalKey(Schema_String),
    StatusEquals: Schema_optionalKey(ProcessingJobStatus),
    SortBy: Schema_optionalKey(SortBy),
    SortOrder: Schema_optionalKey(SortOrder),
    NextToken: Schema_optionalKey(NextToken),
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

export type ListProcessingJobsRequest = typeof ListProcessingJobsRequest.Type;

export const ListTransformJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NameContains: Schema_optionalKey(NameContains),
    StatusEquals: Schema_optionalKey(TransformJobStatus),
    SortBy: Schema_optionalKey(SortBy),
    SortOrder: Schema_optionalKey(SortOrder),
    NextToken: Schema_optionalKey(NextToken),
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

export type ListTransformJobsRequest = typeof ListTransformJobsRequest.Type;

export const ListLabelingJobsForWorkteamRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WorkteamArn: WorkteamArn,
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
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      JobReferenceCodeContains: Schema_optionalKey(JobReferenceCodeContains),
      SortBy: Schema_optionalKey(ListLabelingJobsForWorkteamSortByOptions),
      SortOrder: Schema_optionalKey(SortOrder),
    }),
  );

export type ListLabelingJobsForWorkteamRequest =
  typeof ListLabelingJobsForWorkteamRequest.Type;

export const ListLineageGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreatedAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: Schema_optionalKey(SortLineageGroupsBy),
    SortOrder: Schema_optionalKey(SortOrder),
    NextToken: Schema_optionalKey(NextToken),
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

export type ListLineageGroupsRequest = typeof ListLineageGroupsRequest.Type;

export const ListMlflowAppsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreatedAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: Schema_optionalKey(MlflowAppStatus),
    MlflowVersion: Schema_optionalKey(MlflowVersion),
    DefaultForDomainId: Schema_optionalKey(Schema_String),
    AccountDefaultStatus: Schema_optionalKey(AccountDefaultStatus),
    SortBy: Schema_optionalKey(SortMlflowAppBy),
    SortOrder: Schema_optionalKey(SortOrder),
    NextToken: Schema_optionalKey(NextToken),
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

export type ListMlflowAppsRequest = typeof ListMlflowAppsRequest.Type;

export const ListMlflowTrackingServersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CreatedAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TrackingServerStatus: Schema_optionalKey(TrackingServerStatus),
      MlflowVersion: Schema_optionalKey(MlflowVersion),
      SortBy: Schema_optionalKey(SortTrackingServerBy),
      SortOrder: Schema_optionalKey(SortOrder),
      NextToken: Schema_optionalKey(NextToken),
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

export type ListMlflowTrackingServersRequest =
  typeof ListMlflowTrackingServersRequest.Type;

export const ListModelCardExportJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModelCardName: EntityName,
      ModelCardVersion: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ModelCardExportJobNameContains: Schema_optionalKey(EntityName),
      StatusEquals: Schema_optionalKey(ModelCardExportJobStatus),
      SortBy: Schema_optionalKey(ModelCardExportJobSortBy),
      SortOrder: Schema_optionalKey(ModelCardExportJobSortOrder),
      NextToken: Schema_optionalKey(NextToken),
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

export type ListModelCardExportJobsRequest =
  typeof ListModelCardExportJobsRequest.Type;

export const ListModelCardVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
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
      ModelCardName: ModelCardNameOrArn,
      ModelCardStatus: Schema_optionalKey(ModelCardStatus),
      NextToken: Schema_optionalKey(NextToken),
      SortBy: Schema_optionalKey(ModelCardVersionSortBy),
      SortOrder: Schema_optionalKey(ModelCardSortOrder),
    }),
);

export type ListModelCardVersionsRequest =
  typeof ListModelCardVersionsRequest.Type;

export const ListModelCardsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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
    NameContains: Schema_optionalKey(EntityName),
    ModelCardStatus: Schema_optionalKey(ModelCardStatus),
    NextToken: Schema_optionalKey(NextToken),
    SortBy: Schema_optionalKey(ModelCardSortBy),
    SortOrder: Schema_optionalKey(ModelCardSortOrder),
  }),
);

export type ListModelCardsRequest = typeof ListModelCardsRequest.Type;

export const ListModelMetadataResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelMetadataSummaries: Schema_Array(ModelMetadataSummary),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListModelMetadataResponse = typeof ListModelMetadataResponse.Type;

export const ListModelPackageGroupsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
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
      NameContains: Schema_optionalKey(NameContains),
      NextToken: Schema_optionalKey(NextToken),
      SortBy: Schema_optionalKey(ModelPackageGroupSortBy),
      SortOrder: Schema_optionalKey(SortOrder),
      CrossAccountFilterOption: Schema_optionalKey(CrossAccountFilterOption),
    }),
);

export type ListModelPackageGroupsInput =
  typeof ListModelPackageGroupsInput.Type;

export const ListModelPackagesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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
    NameContains: Schema_optionalKey(NameContains),
    ModelApprovalStatus: Schema_optionalKey(ModelApprovalStatus),
    ModelPackageGroupName: Schema_optionalKey(ArnOrName),
    ModelPackageType: Schema_optionalKey(ModelPackageType),
    NextToken: Schema_optionalKey(NextToken),
    SortBy: Schema_optionalKey(ModelPackageSortBy),
    SortOrder: Schema_optionalKey(SortOrder),
  }),
);

export type ListModelPackagesInput = typeof ListModelPackagesInput.Type;

export const ListModelsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortBy: Schema_optionalKey(ModelSortKey),
    SortOrder: Schema_optionalKey(OrderKey),
    NextToken: Schema_optionalKey(PaginationToken),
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
    NameContains: Schema_optionalKey(ModelNameContains),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type ListModelsInput = typeof ListModelsInput.Type;

export const UpdateMonitoringAlertRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MonitoringScheduleName: MonitoringScheduleName,
      MonitoringAlertName: MonitoringAlertName,
      DatapointsToAlert: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
      EvaluationPeriod: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    }),
);

export type UpdateMonitoringAlertRequest =
  typeof UpdateMonitoringAlertRequest.Type;

export const UpdateMonitoringAlertResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MonitoringScheduleArn: MonitoringScheduleArn,
      MonitoringAlertName: Schema_optionalKey(MonitoringAlertName),
    }),
);

export type UpdateMonitoringAlertResponse =
  typeof UpdateMonitoringAlertResponse.Type;

export const ListMonitoringAlertHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MonitoringScheduleName: Schema_optionalKey(MonitoringScheduleName),
      MonitoringAlertName: Schema_optionalKey(MonitoringAlertName),
      SortBy: Schema_optionalKey(MonitoringAlertHistorySortKey),
      SortOrder: Schema_optionalKey(SortOrder),
      NextToken: Schema_optionalKey(NextToken),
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
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StatusEquals: Schema_optionalKey(MonitoringAlertStatus),
    }),
  );

export type ListMonitoringAlertHistoryRequest =
  typeof ListMonitoringAlertHistoryRequest.Type;

export const ListMonitoringExecutionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MonitoringScheduleName: Schema_optionalKey(MonitoringScheduleName),
      EndpointName: Schema_optionalKey(EndpointName),
      SortBy: Schema_optionalKey(MonitoringExecutionSortKey),
      SortOrder: Schema_optionalKey(SortOrder),
      NextToken: Schema_optionalKey(NextToken),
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
      ScheduledTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ScheduledTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StatusEquals: Schema_optionalKey(ExecutionStatus),
      MonitoringJobDefinitionName: Schema_optionalKey(
        MonitoringJobDefinitionName,
      ),
      MonitoringTypeEquals: Schema_optionalKey(MonitoringType),
    }),
);

export type ListMonitoringExecutionsRequest =
  typeof ListMonitoringExecutionsRequest.Type;

export const ListMonitoringSchedulesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EndpointName: Schema_optionalKey(EndpointName),
      SortBy: Schema_optionalKey(MonitoringScheduleSortKey),
      SortOrder: Schema_optionalKey(SortOrder),
      NextToken: Schema_optionalKey(NextToken),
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
      NameContains: Schema_optionalKey(NameContains),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StatusEquals: Schema_optionalKey(ScheduleStatus),
      MonitoringJobDefinitionName: Schema_optionalKey(
        MonitoringJobDefinitionName,
      ),
      MonitoringTypeEquals: Schema_optionalKey(MonitoringType),
    }),
);

export type ListMonitoringSchedulesRequest =
  typeof ListMonitoringSchedulesRequest.Type;

export const ListNotebookInstanceLifecycleConfigsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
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
      SortBy: Schema_optionalKey(NotebookInstanceLifecycleConfigSortKey),
      SortOrder: Schema_optionalKey(NotebookInstanceLifecycleConfigSortOrder),
      NameContains: Schema_optionalKey(
        NotebookInstanceLifecycleConfigNameContains,
      ),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type ListNotebookInstanceLifecycleConfigsInput =
  typeof ListNotebookInstanceLifecycleConfigsInput.Type;

export const ListNotebookInstancesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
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
    SortBy: Schema_optionalKey(NotebookInstanceSortKey),
    SortOrder: Schema_optionalKey(NotebookInstanceSortOrder),
    NameContains: Schema_optionalKey(NotebookInstanceNameContains),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StatusEquals: Schema_optionalKey(NotebookInstanceStatus),
    NotebookInstanceLifecycleConfigNameContains: Schema_optionalKey(
      NotebookInstanceLifecycleConfigName,
    ),
    DefaultCodeRepositoryContains: Schema_optionalKey(CodeRepositoryContains),
    AdditionalCodeRepositoryEquals: Schema_optionalKey(CodeRepositoryNameOrUrl),
  }),
);

export type ListNotebookInstancesInput = typeof ListNotebookInstancesInput.Type;

export const ListOptimizationJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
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
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      OptimizationContains: Schema_optionalKey(NameContains),
      NameContains: Schema_optionalKey(NameContains),
      StatusEquals: Schema_optionalKey(OptimizationJobStatus),
      SortBy: Schema_optionalKey(ListOptimizationJobsSortBy),
      SortOrder: Schema_optionalKey(SortOrder),
    }),
);

export type ListOptimizationJobsRequest =
  typeof ListOptimizationJobsRequest.Type;

export const ListPipelineExecutionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PipelineName: PipelineNameOrArn,
      CreatedAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SortBy: Schema_optionalKey(SortPipelineExecutionsBy),
      SortOrder: Schema_optionalKey(SortOrder),
      NextToken: Schema_optionalKey(NextToken),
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

export type ListPipelineExecutionsRequest =
  typeof ListPipelineExecutionsRequest.Type;

export const ListPipelinesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PipelineNamePrefix: Schema_optionalKey(PipelineName),
    CreatedAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: Schema_optionalKey(SortPipelinesBy),
    SortOrder: Schema_optionalKey(SortOrder),
    NextToken: Schema_optionalKey(NextToken),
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

export type ListPipelinesRequest = typeof ListPipelinesRequest.Type;

export const ListProjectsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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
    NameContains: Schema_optionalKey(ProjectEntityName),
    NextToken: Schema_optionalKey(NextToken),
    SortBy: Schema_optionalKey(ProjectSortBy),
    SortOrder: Schema_optionalKey(ProjectSortOrder),
  }),
);

export type ListProjectsInput = typeof ListProjectsInput.Type;

export const ListResourceCatalogsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NameContains: Schema_optionalKey(ResourceCatalogName),
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SortOrder: Schema_optionalKey(ResourceCatalogSortOrder),
      SortBy: Schema_optionalKey(ResourceCatalogSortBy),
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

export type ListResourceCatalogsRequest =
  typeof ListResourceCatalogsRequest.Type;

export const ListSpacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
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
    SortOrder: Schema_optionalKey(SortOrder),
    SortBy: Schema_optionalKey(SpaceSortKey),
    DomainIdEquals: Schema_optionalKey(DomainId),
    SpaceNameContains: Schema_optionalKey(SpaceName),
  }),
);

export type ListSpacesRequest = typeof ListSpacesRequest.Type;

export const ListStudioLifecycleConfigsRequest =
  /* @__PURE__ */ initializeSchema(() =>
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
      NameContains: Schema_optionalKey(StudioLifecycleConfigName),
      AppTypeEquals: Schema_optionalKey(StudioLifecycleConfigAppType),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ModifiedTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ModifiedTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SortBy: Schema_optionalKey(StudioLifecycleConfigSortKey),
      SortOrder: Schema_optionalKey(SortOrder),
    }),
  );

export type ListStudioLifecycleConfigsRequest =
  typeof ListStudioLifecycleConfigsRequest.Type;

export const ListTrainingJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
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
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NameContains: Schema_optionalKey(NameContains),
    StatusEquals: Schema_optionalKey(TrainingJobStatus),
    SortBy: Schema_optionalKey(SortBy),
    SortOrder: Schema_optionalKey(SortOrder),
    WarmPoolStatusEquals: Schema_optionalKey(WarmPoolResourceStatus),
    TrainingPlanArnEquals: Schema_optionalKey(TrainingPlanArn),
  }),
);

export type ListTrainingJobsRequest = typeof ListTrainingJobsRequest.Type;

export const ListTrainingJobsForHyperParameterTuningJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HyperParameterTuningJobName: HyperParameterTuningJobName,
      NextToken: Schema_optionalKey(NextToken),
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
      StatusEquals: Schema_optionalKey(TrainingJobStatus),
      SortBy: Schema_optionalKey(TrainingJobSortByOptions),
      SortOrder: Schema_optionalKey(SortOrder),
    }),
  );

export type ListTrainingJobsForHyperParameterTuningJobRequest =
  typeof ListTrainingJobsForHyperParameterTuningJobRequest.Type;

export const ListTrainingSessionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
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
      CreationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NameContains: Schema_optionalKey(NameContains),
      StatusEquals: Schema_optionalKey(TrainingSessionStatus),
    }),
);

export type ListTrainingSessionsRequest =
  typeof ListTrainingSessionsRequest.Type;

export const ListTrialComponentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExperimentName: Schema_optionalKey(ExperimentEntityName),
    TrialName: Schema_optionalKey(ExperimentEntityName),
    SourceArn: Schema_optionalKey(String256),
    CreatedAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: Schema_optionalKey(SortTrialComponentsBy),
    SortOrder: Schema_optionalKey(SortOrder),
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

export type ListTrialComponentsRequest = typeof ListTrialComponentsRequest.Type;

export const ListTrialsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExperimentName: Schema_optionalKey(ExperimentEntityName),
    TrialComponentName: Schema_optionalKey(ExperimentEntityName),
    CreatedAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: Schema_optionalKey(SortTrialsBy),
    SortOrder: Schema_optionalKey(SortOrder),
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

export type ListTrialsRequest = typeof ListTrialsRequest.Type;

export const ListUserProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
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
    SortOrder: Schema_optionalKey(SortOrder),
    SortBy: Schema_optionalKey(UserProfileSortKey),
    DomainIdEquals: Schema_optionalKey(DomainId),
    UserProfileNameContains: Schema_optionalKey(UserProfileName),
  }),
);

export type ListUserProfilesRequest = typeof ListUserProfilesRequest.Type;

export const ListWorkforcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortBy: Schema_optionalKey(ListWorkforcesSortByOptions),
    SortOrder: Schema_optionalKey(SortOrder),
    NameContains: Schema_optionalKey(WorkforceName),
    NextToken: Schema_optionalKey(NextToken),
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

export type ListWorkforcesRequest = typeof ListWorkforcesRequest.Type;

export const ListWorkteamsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortBy: Schema_optionalKey(ListWorkteamsSortByOptions),
    SortOrder: Schema_optionalKey(SortOrder),
    NameContains: Schema_optionalKey(WorkteamName),
    NextToken: Schema_optionalKey(NextToken),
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

export type ListWorkteamsRequest = typeof ListWorkteamsRequest.Type;

export const RenderUiTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RenderedContent: Schema_String,
    Errors: Schema_Array(RenderingError),
  }),
);

export type RenderUiTemplateResponse = typeof RenderUiTemplateResponse.Type;

export const SearchTrainingPlanOfferingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceType: Schema_optionalKey(ReservedCapacityInstanceType),
      InstanceCount: Schema_optionalKey(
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
      UltraServerType: Schema_optionalKey(UltraServerType),
      UltraServerCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      StartTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DurationHours: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(87600).annotate({
            expected: "a value less than or equal to 87600",
          }),
        ),
      ),
      TargetResources: Schema_optionalKey(
        Schema_Array(SageMakerResourceName).check(Schema_isMinLength(1)),
      ),
      TrainingPlanArn: Schema_optionalKey(Schema_String),
    }),
  );

export type SearchTrainingPlanOfferingsRequest =
  typeof SearchTrainingPlanOfferingsRequest.Type;

export const SendPipelineExecutionStepFailureRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CallbackToken: CallbackToken,
      FailureReason: Schema_optionalKey(String256),
      ClientRequestToken: Schema_optionalKey(IdempotencyToken),
    }),
  );

export type SendPipelineExecutionStepFailureRequest =
  typeof SendPipelineExecutionStepFailureRequest.Type;

export const StartSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceIdentifier: ResourceIdentifier,
  }),
);

export type StartSessionRequest = typeof StartSessionRequest.Type;

export const StartSessionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SessionId: Schema_optionalKey(SessionId),
    StreamUrl: Schema_optionalKey(Schema_String),
    TokenValue: Schema_optionalKey(TokenValue),
  }),
);

export type StartSessionResponse = typeof StartSessionResponse.Type;

export const UpdateImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeleteProperties: Schema_optionalKey(
      Schema_Array(ImageDeleteProperty).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(2),
      ),
    ),
    Description: Schema_optionalKey(ImageDescription),
    DisplayName: Schema_optionalKey(ImageDisplayName),
    ImageName: ImageName,
    RoleArn: Schema_optionalKey(RoleArn),
  }),
);

export type UpdateImageRequest = typeof UpdateImageRequest.Type;

export const ListAIWorkloadConfigsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AIWorkloadConfigs: Schema_Array(AIWorkloadConfigSummary),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListAIWorkloadConfigsResponse =
  typeof ListAIWorkloadConfigsResponse.Type;

export const SendPipelineExecutionStepSuccessRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CallbackToken: CallbackToken,
      OutputParameters: Schema_optionalKey(
        Schema_Array(OutputParameter).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
      ClientRequestToken: Schema_optionalKey(IdempotencyToken),
    }),
  );

export type SendPipelineExecutionStepSuccessRequest =
  typeof SendPipelineExecutionStepSuccessRequest.Type;

export const ListEdgeDeploymentPlansResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EdgeDeploymentPlanSummaries: Schema_Array(EdgeDeploymentPlanSummary),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListEdgeDeploymentPlansResponse =
  typeof ListEdgeDeploymentPlansResponse.Type;

export const DescribeDeviceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceArn: Schema_optionalKey(DeviceArn),
    DeviceName: EntityName,
    Description: Schema_optionalKey(DeviceDescription),
    DeviceFleetName: EntityName,
    IotThingName: Schema_optionalKey(ThingName),
    RegistrationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LatestHeartbeat: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Models: Schema_optionalKey(Schema_Array(EdgeModel)),
    MaxModels: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NextToken: Schema_optionalKey(NextToken),
    AgentVersion: Schema_optionalKey(EdgeVersion),
  }),
);

export type DescribeDeviceResponse = typeof DescribeDeviceResponse.Type;

export const ListDataQualityJobDefinitionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobDefinitionSummaries: Schema_Array(MonitoringJobDefinitionSummary),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListDataQualityJobDefinitionsResponse =
  typeof ListDataQualityJobDefinitionsResponse.Type;

export const ListModelBiasJobDefinitionsResponse =
  ListDataQualityJobDefinitionsResponse;

export type ListModelBiasJobDefinitionsResponse =
  typeof ListModelBiasJobDefinitionsResponse.Type;

export const ListModelExplainabilityJobDefinitionsResponse =
  ListDataQualityJobDefinitionsResponse;

export type ListModelExplainabilityJobDefinitionsResponse =
  typeof ListModelExplainabilityJobDefinitionsResponse.Type;

export const ListModelQualityJobDefinitionsResponse =
  ListDataQualityJobDefinitionsResponse;

export type ListModelQualityJobDefinitionsResponse =
  typeof ListModelQualityJobDefinitionsResponse.Type;

export const ListEndpointConfigsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointConfigs: Schema_Array(EndpointConfigSummary),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListEndpointConfigsOutput = typeof ListEndpointConfigsOutput.Type;

export const ListHumanTaskUisResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HumanTaskUiSummaries: Schema_Array(HumanTaskUiSummary),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListHumanTaskUisResponse = typeof ListHumanTaskUisResponse.Type;

export const ListJobSchemaVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      JobConfigSchemas: Schema_Array(JobConfigSchemaVersionSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    }),
);

export type ListJobSchemaVersionsResponse =
  typeof ListJobSchemaVersionsResponse.Type;

export const CreateModelCardExportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModelCardName: ModelCardNameOrArn,
      ModelCardVersion: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      ModelCardExportJobName: EntityName,
      OutputConfig: ModelCardExportOutputConfig,
    }),
);

export type CreateModelCardExportJobRequest =
  typeof CreateModelCardExportJobRequest.Type;

export const DescribeModelCardExportJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ModelCardExportJobName: EntityName,
      ModelCardExportJobArn: ModelCardExportJobArn,
      Status: ModelCardExportJobStatus,
      ModelCardName: EntityName,
      ModelCardVersion: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
      ),
      OutputConfig: ModelCardExportOutputConfig,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      FailureReason: Schema_optionalKey(FailureReason),
      ExportArtifacts: Schema_optionalKey(ModelCardExportArtifacts),
    }),
  );

export type DescribeModelCardExportJobResponse =
  typeof DescribeModelCardExportJobResponse.Type;

export const ListModelsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Models: Schema_Array(ModelSummary),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListModelsOutput = typeof ListModelsOutput.Type;

export const ListModelCardVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModelCardVersionSummaryList: Schema_Array(ModelCardVersionSummary),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListModelCardVersionsResponse =
  typeof ListModelCardVersionsResponse.Type;

export const ListModelCardsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelCardSummaries: Schema_Array(ModelCardSummary),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListModelCardsResponse = typeof ListModelCardsResponse.Type;

export const ListNotebookInstanceLifecycleConfigsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      NotebookInstanceLifecycleConfigs: Schema_optionalKey(
        Schema_Array(NotebookInstanceLifecycleConfigSummary),
      ),
    }),
  );

export type ListNotebookInstanceLifecycleConfigsOutput =
  typeof ListNotebookInstanceLifecycleConfigsOutput.Type;

export const ListPipelinesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PipelineSummaries: Schema_optionalKey(
      Schema_Array(PipelineSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListPipelinesResponse = typeof ListPipelinesResponse.Type;

export const ListStudioLifecycleConfigsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      StudioLifecycleConfigs: Schema_optionalKey(
        Schema_Array(StudioLifecycleConfigDetails),
      ),
    }),
  );

export type ListStudioLifecycleConfigsResponse =
  typeof ListStudioLifecycleConfigsResponse.Type;

export const DescribeSubscribedWorkteamResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SubscribedWorkteam: SubscribedWorkteam,
    }),
  );

export type DescribeSubscribedWorkteamResponse =
  typeof DescribeSubscribedWorkteamResponse.Type;

export const ListSubscribedWorkteamsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SubscribedWorkteams: Schema_Array(SubscribedWorkteam),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListSubscribedWorkteamsResponse =
  typeof ListSubscribedWorkteamsResponse.Type;

export const ListAIBenchmarkJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AIBenchmarkJobs: Schema_Array(AIBenchmarkJobSummary),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListAIBenchmarkJobsResponse =
  typeof ListAIBenchmarkJobsResponse.Type;

export const ListAIRecommendationJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AIRecommendationJobs: Schema_Array(AIRecommendationJobSummary),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListAIRecommendationJobsResponse =
  typeof ListAIRecommendationJobsResponse.Type;

export const ListLineageGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LineageGroupSummaries: Schema_optionalKey(
      Schema_Array(LineageGroupSummary),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListLineageGroupsResponse = typeof ListLineageGroupsResponse.Type;

export const ListAlgorithmsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AlgorithmSummaryList: Schema_Array(AlgorithmSummary),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListAlgorithmsOutput = typeof ListAlgorithmsOutput.Type;

export const ListClusterSchedulerConfigsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterSchedulerConfigSummaries: Schema_optionalKey(
        Schema_Array(ClusterSchedulerConfigSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListClusterSchedulerConfigsResponse =
  typeof ListClusterSchedulerConfigsResponse.Type;

export const UpdateDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceFleetName: EntityName,
    Devices: Schema_Array(Device),
  }),
);

export type UpdateDevicesRequest = typeof UpdateDevicesRequest.Type;

export const ListDeviceFleetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceFleetSummaries: Schema_Array(DeviceFleetSummary),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListDeviceFleetsResponse = typeof ListDeviceFleetsResponse.Type;

export const ListDomainsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Domains: Schema_optionalKey(Schema_Array(DomainDetails)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListDomainsResponse = typeof ListDomainsResponse.Type;

export const ListEdgePackagingJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EdgePackagingJobSummaries: Schema_Array(EdgePackagingJobSummary),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListEdgePackagingJobsResponse =
  typeof ListEdgePackagingJobsResponse.Type;

export const ListEndpointsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Endpoints: Schema_Array(EndpointSummary),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListEndpointsOutput = typeof ListEndpointsOutput.Type;

export const ListFlowDefinitionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FlowDefinitionSummaries: Schema_Array(FlowDefinitionSummary),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListFlowDefinitionsResponse =
  typeof ListFlowDefinitionsResponse.Type;

export const ListHubsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HubSummaries: Schema_Array(HubInfo),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListHubsResponse = typeof ListHubsResponse.Type;

export const ListHubContentVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HubContentSummaries: Schema_Array(HubContentInfo),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListHubContentVersionsResponse =
  typeof ListHubContentVersionsResponse.Type;

export const ListHubContentsResponse = ListHubContentVersionsResponse;

export type ListHubContentsResponse = typeof ListHubContentsResponse.Type;

export const ListImagesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Images: Schema_optionalKey(Schema_Array(Image)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListImagesResponse = typeof ListImagesResponse.Type;

export const ListImageVersionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImageVersions: Schema_optionalKey(Schema_Array(ImageVersion)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListImageVersionsResponse = typeof ListImageVersionsResponse.Type;

export const ListInferenceComponentsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InferenceComponents: Schema_Array(InferenceComponentSummary),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListInferenceComponentsOutput =
  typeof ListInferenceComponentsOutput.Type;

export const ListInferenceExperimentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InferenceExperiments: Schema_optionalKey(
        Schema_Array(InferenceExperimentSummary),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListInferenceExperimentsResponse =
  typeof ListInferenceExperimentsResponse.Type;

export const ListInferenceRecommendationsJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InferenceRecommendationsJobs: Schema_Array(InferenceRecommendationsJob),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListInferenceRecommendationsJobsResponse =
  typeof ListInferenceRecommendationsJobsResponse.Type;

export const ListJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    JobSummaries: Schema_Array(JobSummary).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
    ),
  }),
);

export type ListJobsResponse = typeof ListJobsResponse.Type;

export const ListMlflowAppsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Summaries: Schema_optionalKey(
      Schema_Array(MlflowAppSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListMlflowAppsResponse = typeof ListMlflowAppsResponse.Type;

export const ListMlflowTrackingServersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TrackingServerSummaries: Schema_optionalKey(
        Schema_Array(TrackingServerSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListMlflowTrackingServersResponse =
  typeof ListMlflowTrackingServersResponse.Type;

export const ListModelCardExportJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModelCardExportJobSummaries: Schema_Array(ModelCardExportJobSummary),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListModelCardExportJobsResponse =
  typeof ListModelCardExportJobsResponse.Type;

export const ListMonitoringSchedulesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MonitoringScheduleSummaries: Schema_Array(MonitoringScheduleSummary),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListMonitoringSchedulesResponse =
  typeof ListMonitoringSchedulesResponse.Type;

export const ListNotebookInstancesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      NotebookInstances: Schema_optionalKey(
        Schema_Array(NotebookInstanceSummary),
      ),
    }),
);

export type ListNotebookInstancesOutput =
  typeof ListNotebookInstancesOutput.Type;

export const ListOptimizationJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OptimizationJobSummaries: Schema_Array(OptimizationJobSummary),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListOptimizationJobsResponse =
  typeof ListOptimizationJobsResponse.Type;

export const ListPartnerAppsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Summaries: Schema_optionalKey(Schema_Array(PartnerAppSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListPartnerAppsResponse = typeof ListPartnerAppsResponse.Type;

export const ListPipelineVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PipelineVersionSummaries: Schema_optionalKey(
        Schema_Array(PipelineVersionSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListPipelineVersionsResponse =
  typeof ListPipelineVersionsResponse.Type;

export const ListProcessingJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProcessingJobSummaries: Schema_Array(ProcessingJobSummary),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListProcessingJobsResponse = typeof ListProcessingJobsResponse.Type;

export const ListProjectsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectSummaryList: Schema_Array(ProjectSummary),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListProjectsOutput = typeof ListProjectsOutput.Type;

export const ListTransformJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TransformJobSummaries: Schema_Array(TransformJobSummary),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListTransformJobsResponse = typeof ListTransformJobsResponse.Type;

export const ListUserProfilesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserProfiles: Schema_optionalKey(Schema_Array(UserProfileDetails)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListUserProfilesResponse = typeof ListUserProfilesResponse.Type;

export const ListMonitoringAlertHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MonitoringAlertHistory: Schema_optionalKey(
        Schema_Array(MonitoringAlertHistorySummary),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListMonitoringAlertHistoryResponse =
  typeof ListMonitoringAlertHistoryResponse.Type;

export const ListMonitoringExecutionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MonitoringExecutionSummaries: Schema_Array(MonitoringExecutionSummary),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListMonitoringExecutionsResponse =
  typeof ListMonitoringExecutionsResponse.Type;

export const ListTrainingSessionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      TrainingSessionSummaries: Schema_optionalKey(
        Schema_Array(TrainingSessionSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    }),
);

export type ListTrainingSessionsResponse =
  typeof ListTrainingSessionsResponse.Type;

export const GetSearchSuggestionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PropertyNameSuggestions: Schema_optionalKey(
        Schema_Array(PropertyNameSuggestion),
      ),
    }),
);

export type GetSearchSuggestionsResponse =
  typeof GetSearchSuggestionsResponse.Type;

export const DescribeReservedCapacityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReservedCapacityArn: ReservedCapacityArn,
      ReservedCapacityType: Schema_optionalKey(ReservedCapacityType),
      Status: Schema_optionalKey(ReservedCapacityStatus),
      AvailabilityZone: Schema_optionalKey(AvailabilityZone),
      DurationHours: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(87600).annotate({
            expected: "a value less than or equal to 87600",
          }),
        ),
      ),
      DurationMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(59).annotate({
            expected: "a value less than or equal to 59",
          }),
        ),
      ),
      StartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InstanceType: ReservedCapacityInstanceType,
      TotalInstanceCount: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      AvailableInstanceCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      InUseInstanceCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      UltraServerSummary: Schema_optionalKey(UltraServerSummary),
    }),
  );

export type DescribeReservedCapacityResponse =
  typeof DescribeReservedCapacityResponse.Type;

export const UpdateActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionName: ExperimentEntityName,
    Description: Schema_optionalKey(ExperimentDescription),
    Status: Schema_optionalKey(ActionStatus),
    Properties: Schema_optionalKey(LineageEntityParameters),
    PropertiesToRemove: Schema_optionalKey(Schema_Array(StringParameterValue)),
  }),
);

export type UpdateActionRequest = typeof UpdateActionRequest.Type;

export const UpdateContextRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContextName: ContextName,
    Description: Schema_optionalKey(ExperimentDescription),
    Properties: Schema_optionalKey(LineageEntityParameters),
    PropertiesToRemove: Schema_optionalKey(Schema_Array(StringParameterValue)),
  }),
);

export type UpdateContextRequest = typeof UpdateContextRequest.Type;

export const AddTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type AddTagsInput = typeof AddTagsInput.Type;

export const AddTagsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type AddTagsOutput = typeof AddTagsOutput.Type;

export const CreateContextRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContextName: ContextName,
    Source: ContextSource,
    ContextType: String256,
    Description: Schema_optionalKey(ExperimentDescription),
    Properties: Schema_optionalKey(LineageEntityParameters),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateContextRequest = typeof CreateContextRequest.Type;

export const CreateExperimentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExperimentName: ExperimentEntityName,
    DisplayName: Schema_optionalKey(ExperimentEntityName),
    Description: Schema_optionalKey(ExperimentDescription),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateExperimentRequest = typeof CreateExperimentRequest.Type;

export const CreateHubContentReferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HubName: HubNameOrArn,
      SageMakerPublicHubContentArn: SageMakerPublicHubContentArn,
      HubContentName: Schema_optionalKey(HubContentName),
      MinVersion: Schema_optionalKey(HubContentVersion),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
  );

export type CreateHubContentReferenceRequest =
  typeof CreateHubContentReferenceRequest.Type;

export const CreateImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(ImageDescription),
    DisplayName: Schema_optionalKey(ImageDisplayName),
    ImageName: ImageName,
    RoleArn: RoleArn,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateImageRequest = typeof CreateImageRequest.Type;

export const CreateJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: JobName,
    RoleArn: RoleArn,
    JobCategory: JobCategory,
    JobConfigSchemaVersion: JobSchemaVersion,
    JobConfigDocument: JobConfigDocument,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateJobRequest = typeof CreateJobRequest.Type;

export const CreateMlflowAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: MlflowAppName,
    ArtifactStoreUri: S3Uri,
    RoleArn: RoleArn,
    KmsKeyId: Schema_optionalKey(KmsKeyId),
    ModelRegistrationMode: Schema_optionalKey(ModelRegistrationMode),
    WeeklyMaintenanceWindowStart: Schema_optionalKey(
      WeeklyMaintenanceWindowStart,
    ),
    AccountDefaultStatus: Schema_optionalKey(AccountDefaultStatus),
    DefaultDomainIdList: Schema_optionalKey(Schema_Array(DomainId)),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateMlflowAppRequest = typeof CreateMlflowAppRequest.Type;

export const CreateMlflowTrackingServerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TrackingServerName: TrackingServerName,
      ArtifactStoreUri: S3Uri,
      TrackingServerSize: Schema_optionalKey(TrackingServerSize),
      MlflowVersion: Schema_optionalKey(MlflowVersion),
      RoleArn: RoleArn,
      AutomaticModelRegistration: Schema_optionalKey(Schema_Boolean),
      WeeklyMaintenanceWindowStart: Schema_optionalKey(
        WeeklyMaintenanceWindowStart,
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      S3BucketOwnerAccountId: Schema_optionalKey(AccountId),
      S3BucketOwnerVerification: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type CreateMlflowTrackingServerRequest =
  typeof CreateMlflowTrackingServerRequest.Type;

export const CreateModelCardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelCardName: EntityName,
    SecurityConfig: Schema_optionalKey(ModelCardSecurityConfig),
    Content: ModelCardContent,
    ModelCardStatus: ModelCardStatus,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateModelCardRequest = typeof CreateModelCardRequest.Type;

export const CreateModelPackageGroupInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModelPackageGroupName: EntityName,
      ModelPackageGroupDescription: Schema_optionalKey(EntityDescription),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      ManagedConfiguration: Schema_optionalKey(ManagedConfiguration),
    }),
);

export type CreateModelPackageGroupInput =
  typeof CreateModelPackageGroupInput.Type;

export const CreateStudioLifecycleConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StudioLifecycleConfigName: StudioLifecycleConfigName,
      StudioLifecycleConfigContent: StudioLifecycleConfigContent,
      StudioLifecycleConfigAppType: StudioLifecycleConfigAppType,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
  );

export type CreateStudioLifecycleConfigRequest =
  typeof CreateStudioLifecycleConfigRequest.Type;

export const CreateTrainingPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrainingPlanName: TrainingPlanName,
    TrainingPlanOfferingId: TrainingPlanOfferingId,
    SpareInstanceCountPerUltraServer: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateTrainingPlanRequest = typeof CreateTrainingPlanRequest.Type;

export const DescribeJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: JobName,
    JobArn: JobArn,
    RoleArn: RoleArn,
    JobCategory: JobCategory,
    JobConfigSchemaVersion: JobSchemaVersion,
    JobConfigDocument: Schema_optionalKey(JobConfigDocument),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    JobStatus: JobStatus,
    SecondaryStatus: JobSecondaryStatus,
    SecondaryStatusTransitions: Schema_Array(
      JobSecondaryStatusTransition,
    ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
    FailureReason: Schema_optionalKey(FailureReason),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type DescribeJobResponse = typeof DescribeJobResponse.Type;

export const ImportHubContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HubContentName: HubContentName,
    HubContentVersion: Schema_optionalKey(HubContentVersion),
    HubContentType: HubContentType,
    DocumentSchemaVersion: DocumentSchemaVersion,
    HubName: HubNameOrArn,
    HubContentDisplayName: Schema_optionalKey(HubContentDisplayName),
    HubContentDescription: Schema_optionalKey(HubContentDescription),
    HubContentMarkdown: Schema_optionalKey(HubContentMarkdown),
    HubContentDocument: HubContentDocument,
    SupportStatus: Schema_optionalKey(HubContentSupportStatus),
    HubContentSearchKeywords: Schema_optionalKey(
      Schema_Array(HubContentSearchKeyword).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type ImportHubContentRequest = typeof ImportHubContentRequest.Type;

export const ListTagsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListTagsOutput = typeof ListTagsOutput.Type;

export const RegisterDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceFleetName: EntityName,
    Devices: Schema_Array(Device),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type RegisterDevicesRequest = typeof RegisterDevicesRequest.Type;

export const BatchAddClusterNodesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterName: ClusterNameOrArn,
      ClientToken: Schema_optionalKey(
        Schema_String.check(Schema_isMaxCodePoints(64), schemaPattern),
      ),
      NodesToAdd: Schema_Array(AddClusterNodeSpecification).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    }),
);

export type BatchAddClusterNodesRequest =
  typeof BatchAddClusterNodesRequest.Type;

export const BatchAddClusterNodesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Successful: Schema_Array(NodeAdditionResult),
      Failed: Schema_Array(BatchAddClusterNodesError),
    }),
);

export type BatchAddClusterNodesResponse =
  typeof BatchAddClusterNodesResponse.Type;

export const BatchDeleteClusterNodesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Failed: Schema_optionalKey(
        Schema_Array(BatchDeleteClusterNodesError).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3000),
        ),
      ),
      Successful: Schema_optionalKey(
        Schema_Array(ClusterNodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3000),
        ),
      ),
      FailedNodeLogicalIds: Schema_optionalKey(
        Schema_Array(BatchDeleteClusterNodeLogicalIdsError).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(99),
        ),
      ),
      SuccessfulNodeLogicalIds: Schema_optionalKey(
        Schema_Array(ClusterNodeLogicalId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(99),
        ),
      ),
    }),
);

export type BatchDeleteClusterNodesResponse =
  typeof BatchDeleteClusterNodesResponse.Type;

export const BatchRebootClusterNodesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Successful: Schema_optionalKey(
        Schema_Array(ClusterNodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3000),
        ),
      ),
      Failed: Schema_optionalKey(
        Schema_Array(BatchRebootClusterNodesError).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(25),
        ),
      ),
      FailedNodeLogicalIds: Schema_optionalKey(
        Schema_Array(BatchRebootClusterNodeLogicalIdsError).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(25),
        ),
      ),
      SuccessfulNodeLogicalIds: Schema_optionalKey(
        Schema_Array(ClusterNodeLogicalId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(99),
        ),
      ),
    }),
);

export type BatchRebootClusterNodesResponse =
  typeof BatchRebootClusterNodesResponse.Type;

export const BatchReplaceClusterNodesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Successful: Schema_optionalKey(
        Schema_Array(ClusterNodeId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3000),
        ),
      ),
      Failed: Schema_optionalKey(
        Schema_Array(BatchReplaceClusterNodesError).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(25),
        ),
      ),
      FailedNodeLogicalIds: Schema_optionalKey(
        Schema_Array(BatchReplaceClusterNodeLogicalIdsError).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(25),
        ),
      ),
      SuccessfulNodeLogicalIds: Schema_optionalKey(
        Schema_Array(ClusterNodeLogicalId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(99),
        ),
      ),
    }),
  );

export type BatchReplaceClusterNodesResponse =
  typeof BatchReplaceClusterNodesResponse.Type;

export const CreateActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionName: ExperimentEntityName,
    Source: ActionSource,
    ActionType: String256,
    Description: Schema_optionalKey(ExperimentDescription),
    Status: Schema_optionalKey(ActionStatus),
    Properties: Schema_optionalKey(LineageEntityParameters),
    MetadataProperties: Schema_optionalKey(MetadataProperties),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateActionRequest = typeof CreateActionRequest.Type;

export const CreateTrialRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrialName: ExperimentEntityName,
    DisplayName: Schema_optionalKey(ExperimentEntityName),
    ExperimentName: ExperimentEntityName,
    MetadataProperties: Schema_optionalKey(MetadataProperties),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateTrialRequest = typeof CreateTrialRequest.Type;

export const CreateAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    UserProfileName: Schema_optionalKey(UserProfileName),
    SpaceName: Schema_optionalKey(SpaceName),
    AppType: AppType,
    AppName: AppName,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    ResourceSpec: Schema_optionalKey(ResourceSpec),
    RecoveryMode: Schema_optionalKey(Schema_Boolean),
  }),
);

export type CreateAppRequest = typeof CreateAppRequest.Type;

export const DescribeAppResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppArn: Schema_optionalKey(AppArn),
    AppType: Schema_optionalKey(AppType),
    AppName: Schema_optionalKey(AppName),
    DomainId: Schema_optionalKey(DomainId),
    UserProfileName: Schema_optionalKey(UserProfileName),
    SpaceName: Schema_optionalKey(SpaceName),
    Status: Schema_optionalKey(AppStatus),
    EffectiveTrustedIdentityPropagationStatus:
      Schema_optionalKey(FeatureStatus),
    RecoveryMode: Schema_optionalKey(Schema_Boolean),
    LastHealthCheckTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUserActivityTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureReason: Schema_optionalKey(FailureReason),
    ResourceSpec: Schema_optionalKey(ResourceSpec),
    BuiltInLifecycleConfigArn: Schema_optionalKey(StudioLifecycleConfigArn),
  }),
);

export type DescribeAppResponse = typeof DescribeAppResponse.Type;

export const UpdateArtifactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ArtifactArn: ArtifactArn,
    ArtifactName: Schema_optionalKey(ExperimentEntityName),
    Properties: Schema_optionalKey(ArtifactProperties),
    PropertiesToRemove: Schema_optionalKey(Schema_Array(StringParameterValue)),
  }),
);

export type UpdateArtifactRequest = typeof UpdateArtifactRequest.Type;

export const StartClusterHealthCheckRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterName: ClusterNameOrArn,
      DeepHealthCheckConfigurations: Schema_Array(
        InstanceGroupHealthCheckConfiguration,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(99)),
    }),
);

export type StartClusterHealthCheckRequest =
  typeof StartClusterHealthCheckRequest.Type;

export const CreateCodeRepositoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CodeRepositoryName: EntityName,
    GitConfig: GitConfig,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateCodeRepositoryInput = typeof CreateCodeRepositoryInput.Type;

export const DescribeCodeRepositoryOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CodeRepositoryName: EntityName,
      CodeRepositoryArn: CodeRepositoryArn,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      GitConfig: Schema_optionalKey(GitConfig),
    }),
);

export type DescribeCodeRepositoryOutput =
  typeof DescribeCodeRepositoryOutput.Type;

export const UpdateCodeRepositoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CodeRepositoryName: EntityName,
    GitConfig: Schema_optionalKey(GitConfigForUpdate),
  }),
);

export type UpdateCodeRepositoryInput = typeof UpdateCodeRepositoryInput.Type;

export const CreateDeviceFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceFleetName: EntityName,
    RoleArn: Schema_optionalKey(RoleArn),
    Description: Schema_optionalKey(DeviceFleetDescription),
    OutputConfig: EdgeOutputConfig,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    EnableIotRoleAlias: Schema_optionalKey(Schema_Boolean),
  }),
);

export type CreateDeviceFleetRequest = typeof CreateDeviceFleetRequest.Type;

export const CreateEdgePackagingJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EdgePackagingJobName: EntityName,
      CompilationJobName: EntityName,
      ModelName: EntityName,
      ModelVersion: EdgeVersion,
      RoleArn: RoleArn,
      OutputConfig: EdgeOutputConfig,
      ResourceKey: Schema_optionalKey(KmsKeyId),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
);

export type CreateEdgePackagingJobRequest =
  typeof CreateEdgePackagingJobRequest.Type;

export const DescribeDeviceFleetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DeviceFleetName: EntityName,
      DeviceFleetArn: DeviceFleetArn,
      OutputConfig: EdgeOutputConfig,
      Description: Schema_optionalKey(DeviceFleetDescription),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      RoleArn: Schema_optionalKey(RoleArn),
      IotRoleAlias: Schema_optionalKey(IotRoleAlias),
    }),
);

export type DescribeDeviceFleetResponse =
  typeof DescribeDeviceFleetResponse.Type;

export const GetDeviceFleetReportResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DeviceFleetArn: DeviceFleetArn,
      DeviceFleetName: EntityName,
      OutputConfig: Schema_optionalKey(EdgeOutputConfig),
      Description: Schema_optionalKey(DeviceFleetDescription),
      ReportGenerated: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DeviceStats: Schema_optionalKey(DeviceStats),
      AgentVersions: Schema_optionalKey(Schema_Array(AgentVersion)),
      ModelStats: Schema_optionalKey(Schema_Array(EdgeModelStat)),
    }),
);

export type GetDeviceFleetReportResponse =
  typeof GetDeviceFleetReportResponse.Type;

export const UpdateDeviceFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceFleetName: EntityName,
    RoleArn: Schema_optionalKey(RoleArn),
    Description: Schema_optionalKey(DeviceFleetDescription),
    OutputConfig: EdgeOutputConfig,
    EnableIotRoleAlias: Schema_optionalKey(Schema_Boolean),
  }),
);

export type UpdateDeviceFleetRequest = typeof UpdateDeviceFleetRequest.Type;

export const CreateHubRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HubName: HubName,
    HubDescription: HubDescription,
    HubDisplayName: Schema_optionalKey(HubDisplayName),
    HubSearchKeywords: Schema_optionalKey(
      Schema_Array(HubSearchKeyword).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    S3StorageConfig: Schema_optionalKey(HubS3StorageConfig),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateHubRequest = typeof CreateHubRequest.Type;

export const DescribeHubResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HubName: HubName,
    HubArn: HubArn,
    HubDisplayName: Schema_optionalKey(HubDisplayName),
    HubDescription: Schema_optionalKey(HubDescription),
    HubSearchKeywords: Schema_optionalKey(
      Schema_Array(HubSearchKeyword).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    S3StorageConfig: Schema_optionalKey(HubS3StorageConfig),
    HubStatus: HubStatus,
    FailureReason: Schema_optionalKey(FailureReason),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type DescribeHubResponse = typeof DescribeHubResponse.Type;

export const CreateHubContentPresignedUrlsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HubName: HubNameOrArn,
      HubContentType: HubContentType,
      HubContentName: HubContentName,
      HubContentVersion: Schema_optionalKey(HubContentVersion),
      AccessConfig: Schema_optionalKey(PresignedUrlAccessConfig),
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

export type CreateHubContentPresignedUrlsRequest =
  typeof CreateHubContentPresignedUrlsRequest.Type;

export const CreateHubContentPresignedUrlsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthorizedUrlConfigs: Schema_Array(AuthorizedUrl),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type CreateHubContentPresignedUrlsResponse =
  typeof CreateHubContentPresignedUrlsResponse.Type;

export const CreateHumanTaskUiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HumanTaskUiName: HumanTaskUiName,
    UiTemplate: UiTemplate,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateHumanTaskUiRequest = typeof CreateHumanTaskUiRequest.Type;

export const ListHyperParameterTuningJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HyperParameterTuningJobSummaries: Schema_Array(
        HyperParameterTuningJobSummary,
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListHyperParameterTuningJobsResponse =
  typeof ListHyperParameterTuningJobsResponse.Type;

export const CreateNotebookInstanceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NotebookInstanceName: NotebookInstanceName,
      InstanceType: InstanceType,
      SubnetId: Schema_optionalKey(SubnetId),
      SecurityGroupIds: Schema_optionalKey(
        Schema_Array(SecurityGroupId).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
      IpAddressType: Schema_optionalKey(IPAddressType),
      RoleArn: RoleArn,
      KmsKeyId: Schema_optionalKey(KmsKeyId),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      LifecycleConfigName: Schema_optionalKey(
        NotebookInstanceLifecycleConfigName,
      ),
      DirectInternetAccess: Schema_optionalKey(DirectInternetAccess),
      VolumeSizeInGB: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(16384).annotate({
            expected: "a value less than or equal to 16384",
          }),
        ),
      ),
      AcceleratorTypes: Schema_optionalKey(
        Schema_Array(NotebookInstanceAcceleratorType),
      ),
      DefaultCodeRepository: Schema_optionalKey(CodeRepositoryNameOrUrl),
      AdditionalCodeRepositories: Schema_optionalKey(
        Schema_Array(CodeRepositoryNameOrUrl).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
      RootAccess: Schema_optionalKey(RootAccess),
      PlatformIdentifier: Schema_optionalKey(PlatformIdentifier),
      InstanceMetadataServiceConfiguration: Schema_optionalKey(
        InstanceMetadataServiceConfiguration,
      ),
    }),
);

export type CreateNotebookInstanceInput =
  typeof CreateNotebookInstanceInput.Type;

export const DescribeNotebookInstanceOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NotebookInstanceArn: Schema_optionalKey(NotebookInstanceArn),
      NotebookInstanceName: Schema_optionalKey(NotebookInstanceName),
      NotebookInstanceStatus: Schema_optionalKey(NotebookInstanceStatus),
      FailureReason: Schema_optionalKey(FailureReason),
      Url: Schema_optionalKey(Schema_String),
      InstanceType: Schema_optionalKey(InstanceType),
      IpAddressType: Schema_optionalKey(IPAddressType),
      SubnetId: Schema_optionalKey(SubnetId),
      SecurityGroups: Schema_optionalKey(
        Schema_Array(SecurityGroupId).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
      RoleArn: Schema_optionalKey(RoleArn),
      KmsKeyId: Schema_optionalKey(KmsKeyId),
      NetworkInterfaceId: Schema_optionalKey(Schema_String),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NotebookInstanceLifecycleConfigName: Schema_optionalKey(
        NotebookInstanceLifecycleConfigName,
      ),
      DirectInternetAccess: Schema_optionalKey(DirectInternetAccess),
      VolumeSizeInGB: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(16384).annotate({
            expected: "a value less than or equal to 16384",
          }),
        ),
      ),
      AcceleratorTypes: Schema_optionalKey(
        Schema_Array(NotebookInstanceAcceleratorType),
      ),
      DefaultCodeRepository: Schema_optionalKey(CodeRepositoryNameOrUrl),
      AdditionalCodeRepositories: Schema_optionalKey(
        Schema_Array(CodeRepositoryNameOrUrl).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
      RootAccess: Schema_optionalKey(RootAccess),
      PlatformIdentifier: Schema_optionalKey(PlatformIdentifier),
      InstanceMetadataServiceConfiguration: Schema_optionalKey(
        InstanceMetadataServiceConfiguration,
      ),
    }),
);

export type DescribeNotebookInstanceOutput =
  typeof DescribeNotebookInstanceOutput.Type;

export const UpdateNotebookInstanceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NotebookInstanceName: NotebookInstanceName,
      InstanceType: Schema_optionalKey(InstanceType),
      IpAddressType: Schema_optionalKey(IPAddressType),
      PlatformIdentifier: Schema_optionalKey(PlatformIdentifier),
      RoleArn: Schema_optionalKey(RoleArn),
      LifecycleConfigName: Schema_optionalKey(
        NotebookInstanceLifecycleConfigName,
      ),
      DisassociateLifecycleConfig: Schema_optionalKey(Schema_Boolean),
      VolumeSizeInGB: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(16384).annotate({
            expected: "a value less than or equal to 16384",
          }),
        ),
      ),
      DefaultCodeRepository: Schema_optionalKey(CodeRepositoryNameOrUrl),
      AdditionalCodeRepositories: Schema_optionalKey(
        Schema_Array(CodeRepositoryNameOrUrl).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
      AcceleratorTypes: Schema_optionalKey(
        Schema_Array(NotebookInstanceAcceleratorType),
      ),
      DisassociateAcceleratorTypes: Schema_optionalKey(Schema_Boolean),
      DisassociateDefaultCodeRepository: Schema_optionalKey(Schema_Boolean),
      DisassociateAdditionalCodeRepositories:
        Schema_optionalKey(Schema_Boolean),
      RootAccess: Schema_optionalKey(RootAccess),
      InstanceMetadataServiceConfiguration: Schema_optionalKey(
        InstanceMetadataServiceConfiguration,
      ),
    }),
);

export type UpdateNotebookInstanceInput =
  typeof UpdateNotebookInstanceInput.Type;

export const CreateNotebookInstanceLifecycleConfigInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NotebookInstanceLifecycleConfigName: NotebookInstanceLifecycleConfigName,
      OnCreate: Schema_optionalKey(
        Schema_Array(NotebookInstanceLifecycleHook).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
      OnStart: Schema_optionalKey(
        Schema_Array(NotebookInstanceLifecycleHook).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
  );

export type CreateNotebookInstanceLifecycleConfigInput =
  typeof CreateNotebookInstanceLifecycleConfigInput.Type;

export const DescribeNotebookInstanceLifecycleConfigOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NotebookInstanceLifecycleConfigArn: Schema_optionalKey(
        NotebookInstanceLifecycleConfigArn,
      ),
      NotebookInstanceLifecycleConfigName: Schema_optionalKey(
        NotebookInstanceLifecycleConfigName,
      ),
      OnCreate: Schema_optionalKey(
        Schema_Array(NotebookInstanceLifecycleHook).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
      OnStart: Schema_optionalKey(
        Schema_Array(NotebookInstanceLifecycleHook).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type DescribeNotebookInstanceLifecycleConfigOutput =
  typeof DescribeNotebookInstanceLifecycleConfigOutput.Type;

export const UpdateNotebookInstanceLifecycleConfigInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NotebookInstanceLifecycleConfigName: NotebookInstanceLifecycleConfigName,
      OnCreate: Schema_optionalKey(
        Schema_Array(NotebookInstanceLifecycleHook).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
      OnStart: Schema_optionalKey(
        Schema_Array(NotebookInstanceLifecycleHook).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    }),
  );

export type UpdateNotebookInstanceLifecycleConfigInput =
  typeof UpdateNotebookInstanceLifecycleConfigInput.Type;

export const CreatePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PipelineName: PipelineName,
    PipelineDisplayName: Schema_optionalKey(PipelineName),
    PipelineDefinition: Schema_optionalKey(PipelineDefinition),
    PipelineDefinitionS3Location: Schema_optionalKey(
      PipelineDefinitionS3Location,
    ),
    PipelineDescription: Schema_optionalKey(PipelineDescription),
    ClientRequestToken: IdempotencyToken,
    RoleArn: RoleArn,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    ParallelismConfiguration: Schema_optionalKey(ParallelismConfiguration),
  }),
);

export type CreatePipelineRequest = typeof CreatePipelineRequest.Type;

export const UpdatePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PipelineName: PipelineName,
    PipelineDisplayName: Schema_optionalKey(PipelineName),
    PipelineDefinition: Schema_optionalKey(PipelineDefinition),
    PipelineDefinitionS3Location: Schema_optionalKey(
      PipelineDefinitionS3Location,
    ),
    PipelineDescription: Schema_optionalKey(PipelineDescription),
    RoleArn: Schema_optionalKey(RoleArn),
    ParallelismConfiguration: Schema_optionalKey(ParallelismConfiguration),
  }),
);

export type UpdatePipelineRequest = typeof UpdatePipelineRequest.Type;

export const DeleteDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    RetentionPolicy: Schema_optionalKey(RetentionPolicy),
  }),
);

export type DeleteDomainRequest = typeof DeleteDomainRequest.Type;

export const DescribeActionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionName: Schema_optionalKey(ExperimentEntityNameOrArn),
    ActionArn: Schema_optionalKey(ActionArn),
    Source: Schema_optionalKey(ActionSource),
    ActionType: Schema_optionalKey(String256),
    Description: Schema_optionalKey(ExperimentDescription),
    Status: Schema_optionalKey(ActionStatus),
    Properties: Schema_optionalKey(LineageEntityParameters),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: Schema_optionalKey(UserContext),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: Schema_optionalKey(UserContext),
    MetadataProperties: Schema_optionalKey(MetadataProperties),
    LineageGroupArn: Schema_optionalKey(LineageGroupArn),
  }),
);

export type DescribeActionResponse = typeof DescribeActionResponse.Type;

export const DescribeContextResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContextName: Schema_optionalKey(ContextName),
    ContextArn: Schema_optionalKey(ContextArn),
    Source: Schema_optionalKey(ContextSource),
    ContextType: Schema_optionalKey(String256),
    Description: Schema_optionalKey(ExperimentDescription),
    Properties: Schema_optionalKey(LineageEntityParameters),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: Schema_optionalKey(UserContext),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: Schema_optionalKey(UserContext),
    LineageGroupArn: Schema_optionalKey(LineageGroupArn),
  }),
);

export type DescribeContextResponse = typeof DescribeContextResponse.Type;

export const DescribeLineageGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LineageGroupName: Schema_optionalKey(ExperimentEntityName),
      LineageGroupArn: Schema_optionalKey(LineageGroupArn),
      DisplayName: Schema_optionalKey(ExperimentEntityName),
      Description: Schema_optionalKey(ExperimentDescription),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedBy: Schema_optionalKey(UserContext),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedBy: Schema_optionalKey(UserContext),
    }),
);

export type DescribeLineageGroupResponse =
  typeof DescribeLineageGroupResponse.Type;

export const DescribeMlflowAppResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(MlflowAppArn),
    Name: Schema_optionalKey(MlflowAppName),
    ArtifactStoreUri: Schema_optionalKey(S3Uri),
    MlflowVersion: Schema_optionalKey(MlflowVersion),
    RoleArn: Schema_optionalKey(RoleArn),
    KmsKeyId: Schema_optionalKey(KmsKeyId),
    Status: Schema_optionalKey(MlflowAppStatus),
    ModelRegistrationMode: Schema_optionalKey(ModelRegistrationMode),
    AccountDefaultStatus: Schema_optionalKey(AccountDefaultStatus),
    DefaultDomainIdList: Schema_optionalKey(Schema_Array(DomainId)),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: Schema_optionalKey(UserContext),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: Schema_optionalKey(UserContext),
    WeeklyMaintenanceWindowStart: Schema_optionalKey(
      WeeklyMaintenanceWindowStart,
    ),
    MaintenanceStatus: Schema_optionalKey(MaintenanceStatus),
  }),
);

export type DescribeMlflowAppResponse = typeof DescribeMlflowAppResponse.Type;

export const DescribeMlflowTrackingServerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TrackingServerArn: Schema_optionalKey(TrackingServerArn),
      TrackingServerName: Schema_optionalKey(TrackingServerName),
      ArtifactStoreUri: Schema_optionalKey(S3Uri),
      TrackingServerSize: Schema_optionalKey(TrackingServerSize),
      MlflowVersion: Schema_optionalKey(MlflowVersion),
      RoleArn: Schema_optionalKey(RoleArn),
      TrackingServerStatus: Schema_optionalKey(TrackingServerStatus),
      TrackingServerMaintenanceStatus: Schema_optionalKey(
        TrackingServerMaintenanceStatus,
      ),
      IsActive: Schema_optionalKey(IsTrackingServerActive),
      TrackingServerUrl: Schema_optionalKey(TrackingServerUrl),
      WeeklyMaintenanceWindowStart: Schema_optionalKey(
        WeeklyMaintenanceWindowStart,
      ),
      AutomaticModelRegistration: Schema_optionalKey(Schema_Boolean),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedBy: Schema_optionalKey(UserContext),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedBy: Schema_optionalKey(UserContext),
      S3BucketOwnerAccountId: Schema_optionalKey(AccountId),
      S3BucketOwnerVerification: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type DescribeMlflowTrackingServerResponse =
  typeof DescribeMlflowTrackingServerResponse.Type;

export const DescribeModelCardResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelCardArn: ModelCardArn,
    ModelCardName: EntityName,
    ModelCardVersion: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    Content: ModelCardContent,
    ModelCardStatus: ModelCardStatus,
    SecurityConfig: Schema_optionalKey(ModelCardSecurityConfig),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    CreatedBy: UserContext,
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: Schema_optionalKey(UserContext),
    ModelCardProcessingStatus: Schema_optionalKey(ModelCardProcessingStatus),
  }),
);

export type DescribeModelCardResponse = typeof DescribeModelCardResponse.Type;

export const DescribeModelPackageGroupOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModelPackageGroupName: EntityName,
      ModelPackageGroupArn: ModelPackageGroupArn,
      ModelPackageGroupDescription: Schema_optionalKey(EntityDescription),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      CreatedBy: UserContext,
      ModelPackageGroupStatus: ModelPackageGroupStatus,
      ManagedConfiguration: Schema_optionalKey(ManagedConfiguration),
    }),
);

export type DescribeModelPackageGroupOutput =
  typeof DescribeModelPackageGroupOutput.Type;

export const DescribePipelineResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PipelineArn: Schema_optionalKey(PipelineArn),
    PipelineName: Schema_optionalKey(PipelineName),
    PipelineDisplayName: Schema_optionalKey(PipelineName),
    PipelineDefinition: Schema_optionalKey(PipelineDefinition),
    PipelineDescription: Schema_optionalKey(PipelineDescription),
    RoleArn: Schema_optionalKey(RoleArn),
    PipelineStatus: Schema_optionalKey(PipelineStatus),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastRunTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: Schema_optionalKey(UserContext),
    LastModifiedBy: Schema_optionalKey(UserContext),
    ParallelismConfiguration: Schema_optionalKey(ParallelismConfiguration),
    PipelineVersionDisplayName: Schema_optionalKey(PipelineVersionName),
    PipelineVersionDescription: Schema_optionalKey(PipelineVersionDescription),
  }),
);

export type DescribePipelineResponse = typeof DescribePipelineResponse.Type;

export const ListClustersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    ClusterSummaries: Schema_Array(ClusterSummary),
  }),
);

export type ListClustersResponse = typeof ListClustersResponse.Type;

export const ListClusterEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    Events: Schema_optionalKey(
      Schema_Array(ClusterEventSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
  }),
);

export type ListClusterEventsResponse = typeof ListClusterEventsResponse.Type;

export const DescribeEdgePackagingJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EdgePackagingJobArn: EdgePackagingJobArn,
      EdgePackagingJobName: EntityName,
      CompilationJobName: Schema_optionalKey(EntityName),
      ModelName: Schema_optionalKey(EntityName),
      ModelVersion: Schema_optionalKey(EdgeVersion),
      RoleArn: Schema_optionalKey(RoleArn),
      OutputConfig: Schema_optionalKey(EdgeOutputConfig),
      ResourceKey: Schema_optionalKey(KmsKeyId),
      EdgePackagingJobStatus: EdgePackagingJobStatus,
      EdgePackagingJobStatusMessage: Schema_optionalKey(Schema_String),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ModelArtifact: Schema_optionalKey(S3Uri),
      ModelSignature: Schema_optionalKey(Schema_String),
      PresetDeploymentOutput: Schema_optionalKey(EdgePresetDeploymentOutput),
    }),
  );

export type DescribeEdgePackagingJobResponse =
  typeof DescribeEdgePackagingJobResponse.Type;

export const DescribeExperimentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExperimentName: Schema_optionalKey(ExperimentEntityName),
    ExperimentArn: Schema_optionalKey(ExperimentArn),
    DisplayName: Schema_optionalKey(ExperimentEntityName),
    Source: Schema_optionalKey(ExperimentSource),
    Description: Schema_optionalKey(ExperimentDescription),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: Schema_optionalKey(UserContext),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: Schema_optionalKey(UserContext),
  }),
);

export type DescribeExperimentResponse = typeof DescribeExperimentResponse.Type;

export const DescribeFeatureMetadataResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FeatureGroupArn: FeatureGroupArn,
      FeatureGroupName: FeatureGroupName,
      FeatureName: FeatureName,
      FeatureType: FeatureType,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Description: Schema_optionalKey(FeatureDescription),
      Parameters: Schema_optionalKey(
        Schema_Array(FeatureParameter).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(25),
        ),
      ),
    }),
);

export type DescribeFeatureMetadataResponse =
  typeof DescribeFeatureMetadataResponse.Type;

export const UpdateFeatureMetadataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FeatureGroupName: FeatureGroupNameOrArn,
      FeatureName: FeatureName,
      Description: Schema_optionalKey(FeatureDescription),
      ParameterAdditions: Schema_optionalKey(
        Schema_Array(FeatureParameter).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(25),
        ),
      ),
      ParameterRemovals: Schema_optionalKey(
        Schema_Array(FeatureParameterKey).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(25),
        ),
      ),
    }),
);

export type UpdateFeatureMetadataRequest =
  typeof UpdateFeatureMetadataRequest.Type;

export const DescribeHubContentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HubContentName: HubContentName,
    HubContentArn: HubContentArn,
    HubContentVersion: HubContentVersion,
    HubContentType: HubContentType,
    DocumentSchemaVersion: DocumentSchemaVersion,
    HubName: HubName,
    HubArn: HubArn,
    HubContentDisplayName: Schema_optionalKey(HubContentDisplayName),
    HubContentDescription: Schema_optionalKey(HubContentDescription),
    HubContentMarkdown: Schema_optionalKey(HubContentMarkdown),
    HubContentDocument: HubContentDocument,
    SageMakerPublicHubContentArn: Schema_optionalKey(
      SageMakerPublicHubContentArn,
    ),
    ReferenceMinVersion: Schema_optionalKey(ReferenceMinVersion),
    SupportStatus: Schema_optionalKey(HubContentSupportStatus),
    HubContentSearchKeywords: Schema_optionalKey(
      Schema_Array(HubContentSearchKeyword).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    HubContentDependencies: Schema_optionalKey(
      Schema_Array(HubContentDependency).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    HubContentStatus: HubContentStatus,
    FailureReason: Schema_optionalKey(FailureReason),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type DescribeHubContentResponse = typeof DescribeHubContentResponse.Type;

export const DescribeHumanTaskUiResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HumanTaskUiArn: HumanTaskUiArn,
      HumanTaskUiName: HumanTaskUiName,
      HumanTaskUiStatus: Schema_optionalKey(HumanTaskUiStatus),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      UiTemplate: UiTemplateInfo,
    }),
);

export type DescribeHumanTaskUiResponse =
  typeof DescribeHumanTaskUiResponse.Type;

export const DescribeTrainingPlanResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrainingPlanArn: TrainingPlanArn,
      TrainingPlanName: TrainingPlanName,
      Status: TrainingPlanStatus,
      StatusMessage: Schema_optionalKey(TrainingPlanStatusMessage),
      DurationHours: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(87600).annotate({
            expected: "a value less than or equal to 87600",
          }),
        ),
      ),
      DurationMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(59).annotate({
            expected: "a value less than or equal to 59",
          }),
        ),
      ),
      StartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpfrontFee: Schema_optionalKey(String256),
      CurrencyCode: Schema_optionalKey(Schema_String),
      TotalInstanceCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      AvailableInstanceCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      InUseInstanceCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      UnhealthyInstanceCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      AvailableSpareInstanceCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      TotalUltraServerCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      TargetResources: Schema_optionalKey(
        Schema_Array(SageMakerResourceName).check(Schema_isMinLength(1)),
      ),
      ReservedCapacitySummaries: Schema_optionalKey(
        Schema_Array(ReservedCapacitySummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    }),
);

export type DescribeTrainingPlanResponse =
  typeof DescribeTrainingPlanResponse.Type;

export const DescribeTrainingPlanExtensionHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TrainingPlanExtensions: Schema_Array(TrainingPlanExtension).check(
        Schema_isMinLength(0),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type DescribeTrainingPlanExtensionHistoryResponse =
  typeof DescribeTrainingPlanExtensionHistoryResponse.Type;

export const ExtendTrainingPlanResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrainingPlanExtensions: Schema_Array(TrainingPlanExtension).check(
      Schema_isMinLength(0),
    ),
  }),
);

export type ExtendTrainingPlanResponse = typeof ExtendTrainingPlanResponse.Type;

export const DescribeTrialResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrialName: Schema_optionalKey(ExperimentEntityName),
    TrialArn: Schema_optionalKey(TrialArn),
    DisplayName: Schema_optionalKey(ExperimentEntityName),
    ExperimentName: Schema_optionalKey(ExperimentEntityName),
    Source: Schema_optionalKey(TrialSource),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: Schema_optionalKey(UserContext),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: Schema_optionalKey(UserContext),
    MetadataProperties: Schema_optionalKey(MetadataProperties),
  }),
);

export type DescribeTrialResponse = typeof DescribeTrialResponse.Type;

export const ListCompilationJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CompilationJobSummaries: Schema_Array(CompilationJobSummary),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListCompilationJobsResponse =
  typeof ListCompilationJobsResponse.Type;

export const ListLabelingJobsForWorkteamResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LabelingJobSummaryList: Schema_Array(LabelingJobForWorkteamSummary),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListLabelingJobsForWorkteamResponse =
  typeof ListLabelingJobsForWorkteamResponse.Type;

export const ListPipelineExecutionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PipelineExecutionSummaries: Schema_optionalKey(
        Schema_Array(PipelineExecutionSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListPipelineExecutionsResponse =
  typeof ListPipelineExecutionsResponse.Type;

export const ListPipelineParametersForExecutionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PipelineParameters: Schema_optionalKey(
        Schema_Array(Parameter).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListPipelineParametersForExecutionResponse =
  typeof ListPipelineParametersForExecutionResponse.Type;

export const ListResourceCatalogsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceCatalogs: Schema_optionalKey(Schema_Array(ResourceCatalog)),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListResourceCatalogsResponse =
  typeof ListResourceCatalogsResponse.Type;

export const ListStageDevicesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceDeploymentSummaries: Schema_Array(DeviceDeploymentSummary),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListStageDevicesResponse = typeof ListStageDevicesResponse.Type;

export const ListTrainingPlansRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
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
    StartTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: Schema_optionalKey(TrainingPlanSortBy),
    SortOrder: Schema_optionalKey(TrainingPlanSortOrder),
    Filters: Schema_optionalKey(
      Schema_Array(TrainingPlanFilter).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
  }),
);

export type ListTrainingPlansRequest = typeof ListTrainingPlansRequest.Type;

export const ListUltraServersByReservedCapacityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      UltraServers: Schema_Array(UltraServer).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    }),
  );

export type ListUltraServersByReservedCapacityResponse =
  typeof ListUltraServersByReservedCapacityResponse.Type;

export const QueryLineageResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Vertices: Schema_optionalKey(Schema_Array(Vertex)),
    Edges: Schema_optionalKey(Schema_Array(Edge)),
    NextToken: Schema_optionalKey(String8192),
  }),
);

export type QueryLineageResponse = typeof QueryLineageResponse.Type;

export const RenderUiTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UiTemplate: Schema_optionalKey(UiTemplate),
    Task: RenderableTask,
    RoleArn: RoleArn,
    HumanTaskUiArn: Schema_optionalKey(HumanTaskUiArn),
  }),
);

export type RenderUiTemplateRequest = typeof RenderUiTemplateRequest.Type;

export const UpdateEndpointWeightsAndCapacitiesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointName: EndpointName,
      DesiredWeightsAndCapacities: Schema_Array(DesiredWeightAndCapacity).check(
        Schema_isMinLength(1),
      ),
    }),
  );

export type UpdateEndpointWeightsAndCapacitiesInput =
  typeof UpdateEndpointWeightsAndCapacitiesInput.Type;

export const DescribePipelineExecutionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PipelineArn: Schema_optionalKey(PipelineArn),
      PipelineExecutionArn: Schema_optionalKey(PipelineExecutionArn),
      PipelineExecutionDisplayName: Schema_optionalKey(PipelineExecutionName),
      PipelineExecutionStatus: Schema_optionalKey(PipelineExecutionStatus),
      PipelineExecutionDescription: Schema_optionalKey(
        PipelineExecutionDescription,
      ),
      PipelineExperimentConfig: Schema_optionalKey(PipelineExperimentConfig),
      FailureReason: Schema_optionalKey(PipelineExecutionFailureReason),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedBy: Schema_optionalKey(UserContext),
      LastModifiedBy: Schema_optionalKey(UserContext),
      ParallelismConfiguration: Schema_optionalKey(ParallelismConfiguration),
      SelectiveExecutionConfig: Schema_optionalKey(SelectiveExecutionConfig),
      PipelineVersionId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      MLflowConfig: Schema_optionalKey(MLflowConfiguration),
    }),
  );

export type DescribePipelineExecutionResponse =
  typeof DescribePipelineExecutionResponse.Type;

export const StartPipelineExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PipelineName: PipelineNameOrArn,
      PipelineExecutionDisplayName: Schema_optionalKey(PipelineExecutionName),
      PipelineParameters: Schema_optionalKey(
        Schema_Array(Parameter).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
      PipelineExecutionDescription: Schema_optionalKey(
        PipelineExecutionDescription,
      ),
      ClientRequestToken: IdempotencyToken,
      ParallelismConfiguration: Schema_optionalKey(ParallelismConfiguration),
      SelectiveExecutionConfig: Schema_optionalKey(SelectiveExecutionConfig),
      PipelineVersionId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      MlflowExperimentName: Schema_optionalKey(MlflowExperimentEntityName),
    }),
);

export type StartPipelineExecutionRequest =
  typeof StartPipelineExecutionRequest.Type;

export const QueryLineageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartArns: Schema_optionalKey(
      Schema_Array(AssociationEntityArn).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    ),
    Direction: Schema_optionalKey(Direction),
    IncludeEdges: Schema_optionalKey(Schema_Boolean),
    Filters: Schema_optionalKey(QueryFilters),
    MaxDepth: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(String8192),
  }),
);

export type QueryLineageRequest = typeof QueryLineageRequest.Type;

export const ListDevicesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceSummaries: Schema_Array(DeviceSummary),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListDevicesResponse = typeof ListDevicesResponse.Type;

export const ListModelPackageGroupsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModelPackageGroupSummaryList: Schema_Array(ModelPackageGroupSummary),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListModelPackageGroupsOutput =
  typeof ListModelPackageGroupsOutput.Type;

export const ListAutoMLJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AutoMLJobSummaries: Schema_Array(AutoMLJobSummary),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListAutoMLJobsResponse = typeof ListAutoMLJobsResponse.Type;

export const ListActionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionSummaries: Schema_optionalKey(Schema_Array(ActionSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListActionsResponse = typeof ListActionsResponse.Type;

export const ListContextsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContextSummaries: Schema_optionalKey(Schema_Array(ContextSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListContextsResponse = typeof ListContextsResponse.Type;

export const ListTrainingJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrainingJobSummaries: Schema_Array(TrainingJobSummary),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListTrainingJobsResponse = typeof ListTrainingJobsResponse.Type;

export const SearchTrainingPlanOfferingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TrainingPlanOfferings: Schema_Array(TrainingPlanOffering).check(
        Schema_isMinLength(0),
      ),
      TrainingPlanExtensionOfferings: Schema_optionalKey(
        Schema_Array(TrainingPlanExtensionOffering).check(
          Schema_isMinLength(0),
        ),
      ),
    }),
  );

export type SearchTrainingPlanOfferingsResponse =
  typeof SearchTrainingPlanOfferingsResponse.Type;

export const ListClusterNodesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    ClusterNodeSummaries: Schema_Array(ClusterNodeSummary),
  }),
);

export type ListClusterNodesResponse = typeof ListClusterNodesResponse.Type;

export const ListAppsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Apps: Schema_optionalKey(Schema_Array(AppDetails)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListAppsResponse = typeof ListAppsResponse.Type;

export const ListCodeRepositoriesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CodeRepositorySummaryList: Schema_Array(CodeRepositorySummary),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListCodeRepositoriesOutput = typeof ListCodeRepositoriesOutput.Type;

export const ListModelPackagesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelPackageSummaryList: Schema_Array(ModelPackageSummary),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListModelPackagesOutput = typeof ListModelPackagesOutput.Type;

export const CreatePartnerAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: PartnerAppName,
    Type: PartnerAppType,
    ExecutionRoleArn: RoleArn,
    KmsKeyId: Schema_optionalKey(KmsKeyId),
    MaintenanceConfig: Schema_optionalKey(PartnerAppMaintenanceConfig),
    Tier: NonEmptyString64,
    ApplicationConfig: Schema_optionalKey(PartnerAppConfig),
    IdcConfig: Schema_optionalKey(IdcConfigInput),
    AuthType: PartnerAppAuthType,
    EnableIamSessionBasedIdentity: Schema_optionalKey(Schema_Boolean),
    EnableAutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
    ClientToken: Schema_optionalKey(ClientToken),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreatePartnerAppRequest = typeof CreatePartnerAppRequest.Type;

export const DescribePartnerAppResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(PartnerAppArn),
    Name: Schema_optionalKey(PartnerAppName),
    Type: Schema_optionalKey(PartnerAppType),
    Status: Schema_optionalKey(PartnerAppStatus),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExecutionRoleArn: Schema_optionalKey(RoleArn),
    KmsKeyId: Schema_optionalKey(KmsKeyId),
    BaseUrl: Schema_optionalKey(String2048),
    MaintenanceConfig: Schema_optionalKey(PartnerAppMaintenanceConfig),
    Tier: Schema_optionalKey(NonEmptyString64),
    Version: Schema_optionalKey(NonEmptyString64),
    ApplicationConfig: Schema_optionalKey(PartnerAppConfig),
    AuthType: Schema_optionalKey(PartnerAppAuthType),
    EnableIamSessionBasedIdentity: Schema_optionalKey(Schema_Boolean),
    Error: Schema_optionalKey(ErrorInfo),
    EnableAutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
    CurrentVersionEolDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AvailableUpgrade: Schema_optionalKey(AvailableUpgrade),
    IdcConfig: Schema_optionalKey(IdcConfigOutput),
  }),
);

export type DescribePartnerAppResponse = typeof DescribePartnerAppResponse.Type;

export const UpdatePartnerAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: PartnerAppArn,
    MaintenanceConfig: Schema_optionalKey(PartnerAppMaintenanceConfig),
    Tier: Schema_optionalKey(NonEmptyString64),
    ApplicationConfig: Schema_optionalKey(PartnerAppConfig),
    IdcConfig: Schema_optionalKey(IdcConfigInput),
    AuthType: Schema_optionalKey(PartnerAppAuthType),
    EnableIamSessionBasedIdentity: Schema_optionalKey(Schema_Boolean),
    EnableAutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
    AppVersion: Schema_optionalKey(MajorMinorVersion),
    ClientToken: Schema_optionalKey(ClientToken),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type UpdatePartnerAppRequest = typeof UpdatePartnerAppRequest.Type;

export const ListAssociationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssociationSummaries: Schema_optionalKey(Schema_Array(AssociationSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListAssociationsResponse = typeof ListAssociationsResponse.Type;

export const ListExperimentsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExperimentSummaries: Schema_optionalKey(Schema_Array(ExperimentSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListExperimentsResponse = typeof ListExperimentsResponse.Type;

export const ListFeatureGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FeatureGroupSummaries: Schema_Array(FeatureGroupSummary),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListFeatureGroupsResponse = typeof ListFeatureGroupsResponse.Type;

export const ListTrainingPlansResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    TrainingPlanSummaries: Schema_Array(TrainingPlanSummary),
  }),
);

export type ListTrainingPlansResponse = typeof ListTrainingPlansResponse.Type;

export const ListTrialsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrialSummaries: Schema_optionalKey(Schema_Array(TrialSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListTrialsResponse = typeof ListTrialsResponse.Type;

export const ListTrialComponentsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrialComponentSummaries: Schema_optionalKey(
        Schema_Array(TrialComponentSummary),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListTrialComponentsResponse =
  typeof ListTrialComponentsResponse.Type;

export const CreateCompilationJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CompilationJobName: EntityName,
      RoleArn: RoleArn,
      ModelPackageVersionArn: Schema_optionalKey(ModelPackageArn),
      InputConfig: Schema_optionalKey(InputConfig),
      OutputConfig: OutputConfig,
      VpcConfig: Schema_optionalKey(NeoVpcConfig),
      StoppingCondition: StoppingCondition,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
);

export type CreateCompilationJobRequest =
  typeof CreateCompilationJobRequest.Type;

export const DescribeCompilationJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CompilationJobName: EntityName,
      CompilationJobArn: CompilationJobArn,
      CompilationJobStatus: CompilationJobStatus,
      CompilationStartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CompilationEndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StoppingCondition: StoppingCondition,
      InferenceImage: Schema_optionalKey(InferenceImage),
      ModelPackageVersionArn: Schema_optionalKey(ModelPackageArn),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      FailureReason: FailureReason,
      ModelArtifacts: ModelArtifacts,
      ModelDigests: Schema_optionalKey(ModelDigests),
      RoleArn: RoleArn,
      InputConfig: InputConfig,
      OutputConfig: OutputConfig,
      VpcConfig: Schema_optionalKey(NeoVpcConfig),
      DerivedInformation: Schema_optionalKey(DerivedInformation),
    }),
);

export type DescribeCompilationJobResponse =
  typeof DescribeCompilationJobResponse.Type;

export const CreateAIRecommendationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AIRecommendationJobName: AIEntityName,
      ModelSource: AIModelSource,
      OutputConfig: AIRecommendationOutputConfig,
      AIWorkloadConfigIdentifier: AIResourceIdentifier,
      PerformanceTarget: AIRecommendationPerformanceTarget,
      RoleArn: RoleArn,
      InferenceSpecification: Schema_optionalKey(
        AIRecommendationInferenceSpecification,
      ),
      OptimizeModel: Schema_optionalKey(Schema_Boolean),
      ComputeSpec: Schema_optionalKey(AIRecommendationComputeSpec),
      AdapterSource: Schema_optionalKey(AIAdapterSource),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
  );

export type CreateAIRecommendationJobRequest =
  typeof CreateAIRecommendationJobRequest.Type;

export const ListTrainingJobsForHyperParameterTuningJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TrainingJobSummaries: Schema_Array(HyperParameterTrainingJobSummary),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListTrainingJobsForHyperParameterTuningJobResponse =
  typeof ListTrainingJobsForHyperParameterTuningJobResponse.Type;

export const CreateArtifactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ArtifactName: Schema_optionalKey(ExperimentEntityName),
    Source: ArtifactSource,
    ArtifactType: String256,
    Properties: Schema_optionalKey(ArtifactProperties),
    MetadataProperties: Schema_optionalKey(MetadataProperties),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateArtifactRequest = typeof CreateArtifactRequest.Type;

export const DeleteArtifactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ArtifactArn: Schema_optionalKey(ArtifactArn),
    Source: Schema_optionalKey(ArtifactSource),
  }),
);

export type DeleteArtifactRequest = typeof DeleteArtifactRequest.Type;

export const DescribeArtifactResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ArtifactName: Schema_optionalKey(ExperimentEntityNameOrArn),
    ArtifactArn: Schema_optionalKey(ArtifactArn),
    Source: Schema_optionalKey(ArtifactSource),
    ArtifactType: Schema_optionalKey(String256),
    Properties: Schema_optionalKey(LineageEntityParameters),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: Schema_optionalKey(UserContext),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: Schema_optionalKey(UserContext),
    MetadataProperties: Schema_optionalKey(MetadataProperties),
    LineageGroupArn: Schema_optionalKey(LineageGroupArn),
  }),
);

export type DescribeArtifactResponse = typeof DescribeArtifactResponse.Type;

export const CreateClusterSchedulerConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: EntityName,
      ClusterArn: ClusterArn,
      SchedulerConfig: SchedulerConfig,
      Description: Schema_optionalKey(EntityDescription),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
  );

export type CreateClusterSchedulerConfigRequest =
  typeof CreateClusterSchedulerConfigRequest.Type;

export const DescribeClusterSchedulerConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterSchedulerConfigArn: ClusterSchedulerConfigArn,
      ClusterSchedulerConfigId: ClusterSchedulerConfigId,
      Name: EntityName,
      ClusterSchedulerConfigVersion: Schema_Number.annotate({
        format: "int32",
      }).check(Schema_isInt()),
      Status: SchedulerResourceStatus,
      FailureReason: Schema_optionalKey(FailureReason),
      StatusDetails: Schema_optionalKey(StatusDetailsMap),
      ClusterArn: Schema_optionalKey(ClusterArn),
      SchedulerConfig: Schema_optionalKey(SchedulerConfig),
      Description: Schema_optionalKey(EntityDescription),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      CreatedBy: Schema_optionalKey(UserContext),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedBy: Schema_optionalKey(UserContext),
    }),
  );

export type DescribeClusterSchedulerConfigResponse =
  typeof DescribeClusterSchedulerConfigResponse.Type;

export const UpdateClusterSchedulerConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterSchedulerConfigId: ClusterSchedulerConfigId,
      TargetVersion: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
      ),
      SchedulerConfig: Schema_optionalKey(SchedulerConfig),
      Description: Schema_optionalKey(EntityDescription),
    }),
  );

export type UpdateClusterSchedulerConfigRequest =
  typeof UpdateClusterSchedulerConfigRequest.Type;

export const CreateEdgeDeploymentPlanRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EdgeDeploymentPlanName: EntityName,
      ModelConfigs: Schema_Array(EdgeDeploymentModelConfig),
      DeviceFleetName: EntityName,
      Stages: Schema_optionalKey(Schema_Array(DeploymentStage)),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
);

export type CreateEdgeDeploymentPlanRequest =
  typeof CreateEdgeDeploymentPlanRequest.Type;

export const CreateEdgeDeploymentStageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EdgeDeploymentPlanName: EntityName,
      Stages: Schema_Array(DeploymentStage),
    }),
  );

export type CreateEdgeDeploymentStageRequest =
  typeof CreateEdgeDeploymentStageRequest.Type;

export const UpdateFeatureGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FeatureGroupName: FeatureGroupNameOrArn,
    FeatureAdditions: Schema_optionalKey(
      Schema_Array(FeatureDefinition).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    OnlineStoreConfig: Schema_optionalKey(OnlineStoreConfigUpdate),
    ThroughputConfig: Schema_optionalKey(ThroughputConfigUpdate),
  }),
);

export type UpdateFeatureGroupRequest = typeof UpdateFeatureGroupRequest.Type;

export const CreateFeatureGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FeatureGroupName: FeatureGroupName,
    RecordIdentifierFeatureName: FeatureName,
    EventTimeFeatureName: FeatureName,
    FeatureDefinitions: Schema_Array(FeatureDefinition).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2500),
    ),
    OnlineStoreConfig: Schema_optionalKey(OnlineStoreConfig),
    OfflineStoreConfig: Schema_optionalKey(OfflineStoreConfig),
    ThroughputConfig: Schema_optionalKey(ThroughputConfig),
    RoleArn: Schema_optionalKey(RoleArn),
    Description: Schema_optionalKey(Description),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateFeatureGroupRequest = typeof CreateFeatureGroupRequest.Type;

export const DescribeFeatureGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FeatureGroupArn: FeatureGroupArn,
      FeatureGroupName: FeatureGroupName,
      RecordIdentifierFeatureName: FeatureName,
      EventTimeFeatureName: FeatureName,
      FeatureDefinitions: Schema_Array(FeatureDefinition).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2500),
      ),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      OnlineStoreConfig: Schema_optionalKey(OnlineStoreConfig),
      OfflineStoreConfig: Schema_optionalKey(OfflineStoreConfig),
      ThroughputConfig: Schema_optionalKey(ThroughputConfigDescription),
      RoleArn: Schema_optionalKey(RoleArn),
      FeatureGroupStatus: Schema_optionalKey(FeatureGroupStatus),
      OfflineStoreStatus: Schema_optionalKey(OfflineStoreStatus),
      LastUpdateStatus: Schema_optionalKey(LastUpdateStatus),
      FailureReason: Schema_optionalKey(FailureReason),
      Description: Schema_optionalKey(Description),
      NextToken: NextToken,
      OnlineStoreTotalSizeBytes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
    }),
);

export type DescribeFeatureGroupResponse =
  typeof DescribeFeatureGroupResponse.Type;

export const CreateFlowDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FlowDefinitionName: FlowDefinitionName,
      HumanLoopRequestSource: Schema_optionalKey(HumanLoopRequestSource),
      HumanLoopActivationConfig: Schema_optionalKey(HumanLoopActivationConfig),
      HumanLoopConfig: Schema_optionalKey(HumanLoopConfig),
      OutputConfig: FlowDefinitionOutputConfig,
      RoleArn: RoleArn,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
);

export type CreateFlowDefinitionRequest =
  typeof CreateFlowDefinitionRequest.Type;

export const DescribeFlowDefinitionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FlowDefinitionArn: FlowDefinitionArn,
      FlowDefinitionName: FlowDefinitionName,
      FlowDefinitionStatus: FlowDefinitionStatus,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      HumanLoopRequestSource: Schema_optionalKey(HumanLoopRequestSource),
      HumanLoopActivationConfig: Schema_optionalKey(HumanLoopActivationConfig),
      HumanLoopConfig: Schema_optionalKey(HumanLoopConfig),
      OutputConfig: FlowDefinitionOutputConfig,
      RoleArn: RoleArn,
      FailureReason: Schema_optionalKey(FailureReason),
    }),
);

export type DescribeFlowDefinitionResponse =
  typeof DescribeFlowDefinitionResponse.Type;

export const UpdateTrainingJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrainingJobName: TrainingJobName,
    ProfilerConfig: Schema_optionalKey(ProfilerConfigForUpdate),
    ProfilerRuleConfigurations: Schema_optionalKey(
      Schema_Array(ProfilerRuleConfiguration).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(20),
      ),
    ),
    ResourceConfig: Schema_optionalKey(ResourceConfigForUpdate),
    RemoteDebugConfig: Schema_optionalKey(RemoteDebugConfigForUpdate),
  }),
);

export type UpdateTrainingJobRequest = typeof UpdateTrainingJobRequest.Type;

export const CreateTrainingSessionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrainingSessionName: TrainingSessionName,
      ModelPackageGroupArn: Schema_optionalKey(ModelPackageGroupArn),
      LoraConfig: LoraConfig,
      RoleArn: RoleArn,
      VpcConfig: Schema_optionalKey(VpcConfig),
      ModelConfig: TrainingSessionModelConfig,
      OutputConfig: TrainingSessionOutputConfig,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
);

export type CreateTrainingSessionRequest =
  typeof CreateTrainingSessionRequest.Type;

export const CreateTrialComponentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrialComponentName: ExperimentEntityName,
      DisplayName: Schema_optionalKey(ExperimentEntityName),
      Status: Schema_optionalKey(TrialComponentStatus),
      StartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Parameters: Schema_optionalKey(TrialComponentParameters),
      InputArtifacts: Schema_optionalKey(TrialComponentArtifacts),
      OutputArtifacts: Schema_optionalKey(TrialComponentArtifacts),
      MetadataProperties: Schema_optionalKey(MetadataProperties),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
);

export type CreateTrialComponentRequest =
  typeof CreateTrialComponentRequest.Type;

export const DescribeTrialComponentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrialComponentName: Schema_optionalKey(ExperimentEntityName),
      TrialComponentArn: Schema_optionalKey(TrialComponentArn),
      DisplayName: Schema_optionalKey(ExperimentEntityName),
      Source: Schema_optionalKey(TrialComponentSource),
      Status: Schema_optionalKey(TrialComponentStatus),
      StartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedBy: Schema_optionalKey(UserContext),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedBy: Schema_optionalKey(UserContext),
      Parameters: Schema_optionalKey(TrialComponentParameters),
      InputArtifacts: Schema_optionalKey(TrialComponentArtifacts),
      OutputArtifacts: Schema_optionalKey(TrialComponentArtifacts),
      MetadataProperties: Schema_optionalKey(MetadataProperties),
      Metrics: Schema_optionalKey(Schema_Array(TrialComponentMetricSummary)),
      LineageGroupArn: Schema_optionalKey(LineageGroupArn),
      Sources: Schema_optionalKey(Schema_Array(TrialComponentSource)),
    }),
);

export type DescribeTrialComponentResponse =
  typeof DescribeTrialComponentResponse.Type;

export const UpdateTrialComponentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrialComponentName: ExperimentEntityName,
      DisplayName: Schema_optionalKey(ExperimentEntityName),
      Status: Schema_optionalKey(TrialComponentStatus),
      StartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Parameters: Schema_optionalKey(TrialComponentParameters),
      ParametersToRemove: Schema_optionalKey(
        Schema_Array(TrialComponentKey256),
      ),
      InputArtifacts: Schema_optionalKey(TrialComponentArtifacts),
      InputArtifactsToRemove: Schema_optionalKey(
        Schema_Array(TrialComponentKey256),
      ),
      OutputArtifacts: Schema_optionalKey(TrialComponentArtifacts),
      OutputArtifactsToRemove: Schema_optionalKey(
        Schema_Array(TrialComponentKey256),
      ),
    }),
);

export type UpdateTrialComponentRequest =
  typeof UpdateTrialComponentRequest.Type;

export const CreateWorkforceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CognitoConfig: Schema_optionalKey(CognitoConfig),
    OidcConfig: Schema_optionalKey(OidcConfig),
    SourceIpConfig: Schema_optionalKey(SourceIpConfig),
    WorkforceName: WorkforceName,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    WorkforceVpcConfig: Schema_optionalKey(WorkforceVpcConfigRequest),
    IpAddressType: Schema_optionalKey(WorkforceIpAddressType),
  }),
);

export type CreateWorkforceRequest = typeof CreateWorkforceRequest.Type;

export const UpdateWorkforceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkforceName: WorkforceName,
    SourceIpConfig: Schema_optionalKey(SourceIpConfig),
    OidcConfig: Schema_optionalKey(OidcConfig),
    WorkforceVpcConfig: Schema_optionalKey(WorkforceVpcConfigRequest),
    IpAddressType: Schema_optionalKey(WorkforceIpAddressType),
  }),
);

export type UpdateWorkforceRequest = typeof UpdateWorkforceRequest.Type;

export const DescribeEdgeDeploymentPlanResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EdgeDeploymentPlanArn: EdgeDeploymentPlanArn,
      EdgeDeploymentPlanName: EntityName,
      ModelConfigs: Schema_Array(EdgeDeploymentModelConfig),
      DeviceFleetName: EntityName,
      EdgeDeploymentSuccess: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      EdgeDeploymentPending: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      EdgeDeploymentFailed: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Stages: Schema_Array(DeploymentStageStatusSummary),
      NextToken: Schema_optionalKey(NextToken),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type DescribeEdgeDeploymentPlanResponse =
  typeof DescribeEdgeDeploymentPlanResponse.Type;

export const GetSearchSuggestionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Resource: ResourceType,
      SuggestionQuery: Schema_optionalKey(SuggestionQuery),
    }),
);

export type GetSearchSuggestionsRequest =
  typeof GetSearchSuggestionsRequest.Type;

export const ListModelMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SearchExpression: Schema_optionalKey(ModelMetadataSearchExpression),
    NextToken: Schema_optionalKey(NextToken),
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

export type ListModelMetadataRequest = typeof ListModelMetadataRequest.Type;

export const ListMonitoringAlertsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MonitoringAlertSummaries: Schema_optionalKey(
        Schema_Array(MonitoringAlertSummary).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListMonitoringAlertsResponse =
  typeof ListMonitoringAlertsResponse.Type;

export const CreateAIBenchmarkJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AIBenchmarkJobName: AIEntityName,
      BenchmarkTarget: AIBenchmarkTarget,
      OutputConfig: AIBenchmarkOutputConfig,
      AIWorkloadConfigIdentifier: AIResourceIdentifier,
      RoleArn: RoleArn,
      NetworkConfig: Schema_optionalKey(AIBenchmarkNetworkConfig),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
);

export type CreateAIBenchmarkJobRequest =
  typeof CreateAIBenchmarkJobRequest.Type;

export const DescribeAIBenchmarkJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AIBenchmarkJobName: AIEntityName,
      AIBenchmarkJobArn: AIBenchmarkJobArn,
      AIBenchmarkJobStatus: AIBenchmarkJobStatus,
      FailureReason: Schema_optionalKey(FailureReason),
      BenchmarkTarget: AIBenchmarkTarget,
      OutputConfig: AIBenchmarkOutputResult,
      AIWorkloadConfigIdentifier: AIResourceIdentifier,
      RoleArn: RoleArn,
      NetworkConfig: Schema_optionalKey(AIBenchmarkNetworkConfig),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      StartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
);

export type DescribeAIBenchmarkJobResponse =
  typeof DescribeAIBenchmarkJobResponse.Type;

export const CreateAppImageConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppImageConfigName: AppImageConfigName,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      KernelGatewayImageConfig: Schema_optionalKey(KernelGatewayImageConfig),
      JupyterLabAppImageConfig: Schema_optionalKey(JupyterLabAppImageConfig),
      CodeEditorAppImageConfig: Schema_optionalKey(CodeEditorAppImageConfig),
    }),
);

export type CreateAppImageConfigRequest =
  typeof CreateAppImageConfigRequest.Type;

export const DescribeAppImageConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppImageConfigArn: Schema_optionalKey(AppImageConfigArn),
      AppImageConfigName: Schema_optionalKey(AppImageConfigName),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      KernelGatewayImageConfig: Schema_optionalKey(KernelGatewayImageConfig),
      JupyterLabAppImageConfig: Schema_optionalKey(JupyterLabAppImageConfig),
      CodeEditorAppImageConfig: Schema_optionalKey(CodeEditorAppImageConfig),
    }),
);

export type DescribeAppImageConfigResponse =
  typeof DescribeAppImageConfigResponse.Type;

export const UpdateAppImageConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppImageConfigName: AppImageConfigName,
      KernelGatewayImageConfig: Schema_optionalKey(KernelGatewayImageConfig),
      JupyterLabAppImageConfig: Schema_optionalKey(JupyterLabAppImageConfig),
      CodeEditorAppImageConfig: Schema_optionalKey(CodeEditorAppImageConfig),
    }),
);

export type UpdateAppImageConfigRequest =
  typeof UpdateAppImageConfigRequest.Type;

export const CreateInferenceExperimentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: InferenceExperimentName,
      Type: InferenceExperimentType,
      Schedule: Schema_optionalKey(InferenceExperimentSchedule),
      Description: Schema_optionalKey(InferenceExperimentDescription),
      RoleArn: RoleArn,
      EndpointName: EndpointName,
      ModelVariants: Schema_Array(ModelVariantConfig).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
      DataStorageConfig: Schema_optionalKey(
        InferenceExperimentDataStorageConfig,
      ),
      ShadowModeConfig: ShadowModeConfig,
      KmsKey: Schema_optionalKey(KmsKeyId),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
  );

export type CreateInferenceExperimentRequest =
  typeof CreateInferenceExperimentRequest.Type;

export const StopInferenceExperimentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: InferenceExperimentName,
      ModelVariantActions: ModelVariantActionMap,
      DesiredModelVariants: Schema_optionalKey(
        Schema_Array(ModelVariantConfig).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
      DesiredState: Schema_optionalKey(InferenceExperimentStopDesiredState),
      Reason: Schema_optionalKey(InferenceExperimentStatusReason),
    }),
);

export type StopInferenceExperimentRequest =
  typeof StopInferenceExperimentRequest.Type;

export const UpdateInferenceExperimentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: InferenceExperimentName,
      Schedule: Schema_optionalKey(InferenceExperimentSchedule),
      Description: Schema_optionalKey(InferenceExperimentDescription),
      ModelVariants: Schema_optionalKey(
        Schema_Array(ModelVariantConfig).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
      DataStorageConfig: Schema_optionalKey(
        InferenceExperimentDataStorageConfig,
      ),
      ShadowModeConfig: Schema_optionalKey(ShadowModeConfig),
    }),
  );

export type UpdateInferenceExperimentRequest =
  typeof UpdateInferenceExperimentRequest.Type;

export const DescribeInferenceExperimentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: InferenceExperimentArn,
      Name: InferenceExperimentName,
      Type: InferenceExperimentType,
      Schedule: Schema_optionalKey(InferenceExperimentSchedule),
      Status: InferenceExperimentStatus,
      StatusReason: Schema_optionalKey(InferenceExperimentStatusReason),
      Description: Schema_optionalKey(InferenceExperimentDescription),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CompletionTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RoleArn: Schema_optionalKey(RoleArn),
      EndpointMetadata: EndpointMetadata,
      ModelVariants: Schema_Array(ModelVariantConfigSummary),
      DataStorageConfig: Schema_optionalKey(
        InferenceExperimentDataStorageConfig,
      ),
      ShadowModeConfig: Schema_optionalKey(ShadowModeConfig),
      KmsKey: Schema_optionalKey(KmsKeyId),
    }),
  );

export type DescribeInferenceExperimentResponse =
  typeof DescribeInferenceExperimentResponse.Type;

export const CreateLabelingJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelingJobName: LabelingJobName,
    LabelAttributeName: LabelAttributeName,
    InputConfig: LabelingJobInputConfig,
    OutputConfig: LabelingJobOutputConfig,
    RoleArn: RoleArn,
    LabelCategoryConfigS3Uri: Schema_optionalKey(S3Uri),
    StoppingConditions: Schema_optionalKey(LabelingJobStoppingConditions),
    LabelingJobAlgorithmsConfig: Schema_optionalKey(
      LabelingJobAlgorithmsConfig,
    ),
    HumanTaskConfig: HumanTaskConfig,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateLabelingJobRequest = typeof CreateLabelingJobRequest.Type;

export const DescribeLabelingJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LabelingJobStatus: LabelingJobStatus,
      LabelCounters: LabelCounters,
      FailureReason: Schema_optionalKey(FailureReason),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      JobReferenceCode: JobReferenceCode,
      LabelingJobName: LabelingJobName,
      LabelingJobArn: LabelingJobArn,
      LabelAttributeName: Schema_optionalKey(LabelAttributeName),
      InputConfig: LabelingJobInputConfig,
      OutputConfig: LabelingJobOutputConfig,
      RoleArn: RoleArn,
      LabelCategoryConfigS3Uri: Schema_optionalKey(S3Uri),
      StoppingConditions: Schema_optionalKey(LabelingJobStoppingConditions),
      LabelingJobAlgorithmsConfig: Schema_optionalKey(
        LabelingJobAlgorithmsConfig,
      ),
      HumanTaskConfig: HumanTaskConfig,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      LabelingJobOutput: Schema_optionalKey(LabelingJobOutput),
    }),
);

export type DescribeLabelingJobResponse =
  typeof DescribeLabelingJobResponse.Type;

export const ListArtifactsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ArtifactSummaries: Schema_optionalKey(Schema_Array(ArtifactSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListArtifactsResponse = typeof ListArtifactsResponse.Type;

export const DescribeAIRecommendationJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AIRecommendationJobName: AIEntityName,
      AIRecommendationJobArn: AIRecommendationJobArn,
      AIRecommendationJobStatus: AIRecommendationJobStatus,
      FailureReason: Schema_optionalKey(FailureReason),
      ModelSource: AIModelSource,
      OutputConfig: AIRecommendationOutputResult,
      InferenceSpecification: Schema_optionalKey(
        AIRecommendationInferenceSpecification,
      ),
      AIWorkloadConfigIdentifier: AIResourceIdentifier,
      OptimizeModel: Schema_optionalKey(Schema_Boolean),
      PerformanceTarget: Schema_optionalKey(AIRecommendationPerformanceTarget),
      Recommendations: Schema_optionalKey(Schema_Array(AIRecommendation)),
      RoleArn: RoleArn,
      ComputeSpec: Schema_optionalKey(AIRecommendationComputeSpec),
      AdapterSource: Schema_optionalKey(AIAdapterSource),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      StartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
  );

export type DescribeAIRecommendationJobResponse =
  typeof DescribeAIRecommendationJobResponse.Type;

export const ListSpacesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Spaces: Schema_optionalKey(Schema_Array(SpaceDetails)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListSpacesResponse = typeof ListSpacesResponse.Type;

export const DescribeTrainingSessionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrainingSessionDetail: TrainingSessionDetail,
    }),
);

export type DescribeTrainingSessionResponse =
  typeof DescribeTrainingSessionResponse.Type;

export const DescribeWorkforceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Workforce: Workforce,
  }),
);

export type DescribeWorkforceResponse = typeof DescribeWorkforceResponse.Type;

export const ListWorkforcesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Workforces: Schema_Array(Workforce),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListWorkforcesResponse = typeof ListWorkforcesResponse.Type;

export const UpdateWorkforceResponse = DescribeWorkforceResponse;

export type UpdateWorkforceResponse = typeof UpdateWorkforceResponse.Type;

export const ListInferenceRecommendationsJobStepsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Steps: Schema_optionalKey(Schema_Array(InferenceRecommendationsJobStep)),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListInferenceRecommendationsJobStepsResponse =
  typeof ListInferenceRecommendationsJobStepsResponse.Type;

export const SearchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Resource: ResourceType,
    SearchExpression: Schema_optionalKey(SearchExpression),
    SortBy: Schema_optionalKey(ResourcePropertyName),
    SortOrder: Schema_optionalKey(SearchSortOrder),
    NextToken: Schema_optionalKey(NextToken),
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
    CrossAccountFilterOption: Schema_optionalKey(CrossAccountFilterOption),
    VisibilityConditions: Schema_optionalKey(
      Schema_Array(VisibilityConditions).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
  }),
);

export type SearchRequest = typeof SearchRequest.Type;

export const CreateAutoMLJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AutoMLJobName: AutoMLJobName,
    InputDataConfig: Schema_Array(AutoMLChannel).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
    OutputDataConfig: AutoMLOutputDataConfig,
    ProblemType: Schema_optionalKey(ProblemType),
    AutoMLJobObjective: Schema_optionalKey(AutoMLJobObjective),
    AutoMLJobConfig: Schema_optionalKey(AutoMLJobConfig),
    RoleArn: RoleArn,
    GenerateCandidateDefinitionsOnly: Schema_optionalKey(Schema_Boolean),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    ModelDeployConfig: Schema_optionalKey(ModelDeployConfig),
  }),
);

export type CreateAutoMLJobRequest = typeof CreateAutoMLJobRequest.Type;

export const DescribeClusterNodeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NodeDetails: ClusterNodeDetails,
    }),
);

export type DescribeClusterNodeResponse =
  typeof DescribeClusterNodeResponse.Type;

export const CreateDataQualityJobDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobDefinitionName: MonitoringJobDefinitionName,
      DataQualityBaselineConfig: Schema_optionalKey(DataQualityBaselineConfig),
      DataQualityAppSpecification: DataQualityAppSpecification,
      DataQualityJobInput: DataQualityJobInput,
      DataQualityJobOutputConfig: MonitoringOutputConfig,
      JobResources: MonitoringResources,
      NetworkConfig: Schema_optionalKey(MonitoringNetworkConfig),
      RoleArn: RoleArn,
      StoppingCondition: Schema_optionalKey(MonitoringStoppingCondition),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
  );

export type CreateDataQualityJobDefinitionRequest =
  typeof CreateDataQualityJobDefinitionRequest.Type;

export const CreateModelBiasJobDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobDefinitionName: MonitoringJobDefinitionName,
      ModelBiasBaselineConfig: Schema_optionalKey(ModelBiasBaselineConfig),
      ModelBiasAppSpecification: ModelBiasAppSpecification,
      ModelBiasJobInput: ModelBiasJobInput,
      ModelBiasJobOutputConfig: MonitoringOutputConfig,
      JobResources: MonitoringResources,
      NetworkConfig: Schema_optionalKey(MonitoringNetworkConfig),
      RoleArn: RoleArn,
      StoppingCondition: Schema_optionalKey(MonitoringStoppingCondition),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
  );

export type CreateModelBiasJobDefinitionRequest =
  typeof CreateModelBiasJobDefinitionRequest.Type;

export const CreateModelExplainabilityJobDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobDefinitionName: MonitoringJobDefinitionName,
      ModelExplainabilityBaselineConfig: Schema_optionalKey(
        ModelExplainabilityBaselineConfig,
      ),
      ModelExplainabilityAppSpecification: ModelExplainabilityAppSpecification,
      ModelExplainabilityJobInput: ModelExplainabilityJobInput,
      ModelExplainabilityJobOutputConfig: MonitoringOutputConfig,
      JobResources: MonitoringResources,
      NetworkConfig: Schema_optionalKey(MonitoringNetworkConfig),
      RoleArn: RoleArn,
      StoppingCondition: Schema_optionalKey(MonitoringStoppingCondition),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
  );

export type CreateModelExplainabilityJobDefinitionRequest =
  typeof CreateModelExplainabilityJobDefinitionRequest.Type;

export const CreateModelQualityJobDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobDefinitionName: MonitoringJobDefinitionName,
      ModelQualityBaselineConfig: Schema_optionalKey(
        ModelQualityBaselineConfig,
      ),
      ModelQualityAppSpecification: ModelQualityAppSpecification,
      ModelQualityJobInput: ModelQualityJobInput,
      ModelQualityJobOutputConfig: MonitoringOutputConfig,
      JobResources: MonitoringResources,
      NetworkConfig: Schema_optionalKey(MonitoringNetworkConfig),
      RoleArn: RoleArn,
      StoppingCondition: Schema_optionalKey(MonitoringStoppingCondition),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
  );

export type CreateModelQualityJobDefinitionRequest =
  typeof CreateModelQualityJobDefinitionRequest.Type;

export const DescribeDataQualityJobDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobDefinitionArn: MonitoringJobDefinitionArn,
      JobDefinitionName: MonitoringJobDefinitionName,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      DataQualityBaselineConfig: Schema_optionalKey(DataQualityBaselineConfig),
      DataQualityAppSpecification: DataQualityAppSpecification,
      DataQualityJobInput: DataQualityJobInput,
      DataQualityJobOutputConfig: MonitoringOutputConfig,
      JobResources: MonitoringResources,
      NetworkConfig: Schema_optionalKey(MonitoringNetworkConfig),
      RoleArn: RoleArn,
      StoppingCondition: Schema_optionalKey(MonitoringStoppingCondition),
    }),
  );

export type DescribeDataQualityJobDefinitionResponse =
  typeof DescribeDataQualityJobDefinitionResponse.Type;

export const DescribeModelBiasJobDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobDefinitionArn: MonitoringJobDefinitionArn,
      JobDefinitionName: MonitoringJobDefinitionName,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ModelBiasBaselineConfig: Schema_optionalKey(ModelBiasBaselineConfig),
      ModelBiasAppSpecification: ModelBiasAppSpecification,
      ModelBiasJobInput: ModelBiasJobInput,
      ModelBiasJobOutputConfig: MonitoringOutputConfig,
      JobResources: MonitoringResources,
      NetworkConfig: Schema_optionalKey(MonitoringNetworkConfig),
      RoleArn: RoleArn,
      StoppingCondition: Schema_optionalKey(MonitoringStoppingCondition),
    }),
  );

export type DescribeModelBiasJobDefinitionResponse =
  typeof DescribeModelBiasJobDefinitionResponse.Type;

export const DescribeModelExplainabilityJobDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobDefinitionArn: MonitoringJobDefinitionArn,
      JobDefinitionName: MonitoringJobDefinitionName,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ModelExplainabilityBaselineConfig: Schema_optionalKey(
        ModelExplainabilityBaselineConfig,
      ),
      ModelExplainabilityAppSpecification: ModelExplainabilityAppSpecification,
      ModelExplainabilityJobInput: ModelExplainabilityJobInput,
      ModelExplainabilityJobOutputConfig: MonitoringOutputConfig,
      JobResources: MonitoringResources,
      NetworkConfig: Schema_optionalKey(MonitoringNetworkConfig),
      RoleArn: RoleArn,
      StoppingCondition: Schema_optionalKey(MonitoringStoppingCondition),
    }),
  );

export type DescribeModelExplainabilityJobDefinitionResponse =
  typeof DescribeModelExplainabilityJobDefinitionResponse.Type;

export const DescribeModelQualityJobDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobDefinitionArn: MonitoringJobDefinitionArn,
      JobDefinitionName: MonitoringJobDefinitionName,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ModelQualityBaselineConfig: Schema_optionalKey(
        ModelQualityBaselineConfig,
      ),
      ModelQualityAppSpecification: ModelQualityAppSpecification,
      ModelQualityJobInput: ModelQualityJobInput,
      ModelQualityJobOutputConfig: MonitoringOutputConfig,
      JobResources: MonitoringResources,
      NetworkConfig: Schema_optionalKey(MonitoringNetworkConfig),
      RoleArn: RoleArn,
      StoppingCondition: Schema_optionalKey(MonitoringStoppingCondition),
    }),
  );

export type DescribeModelQualityJobDefinitionResponse =
  typeof DescribeModelQualityJobDefinitionResponse.Type;

export const CreateOptimizationJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OptimizationJobName: EntityName,
      RoleArn: RoleArn,
      ModelSource: OptimizationJobModelSource,
      DeploymentInstanceType: OptimizationJobDeploymentInstanceType,
      MaxInstanceCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      OptimizationEnvironment: Schema_optionalKey(
        OptimizationJobEnvironmentVariables,
      ),
      OptimizationConfigs: Schema_Array(OptimizationConfig).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
      OutputConfig: OptimizationJobOutputConfig,
      StoppingCondition: StoppingCondition,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      VpcConfig: Schema_optionalKey(OptimizationVpcConfig),
      TrainingPlanArns: Schema_optionalKey(
        Schema_Array(TrainingPlanArn).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    }),
);

export type CreateOptimizationJobRequest =
  typeof CreateOptimizationJobRequest.Type;

export const DescribeOptimizationJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OptimizationJobArn: OptimizationJobArn,
      OptimizationJobStatus: OptimizationJobStatus,
      OptimizationStartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      OptimizationEndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      FailureReason: Schema_optionalKey(FailureReason),
      OptimizationJobName: EntityName,
      ModelSource: OptimizationJobModelSource,
      OptimizationEnvironment: Schema_optionalKey(
        OptimizationJobEnvironmentVariables,
      ),
      DeploymentInstanceType: OptimizationJobDeploymentInstanceType,
      MaxInstanceCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      OptimizationConfigs: Schema_Array(OptimizationConfig).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
      OutputConfig: OptimizationJobOutputConfig,
      OptimizationOutput: Schema_optionalKey(OptimizationOutput),
      RoleArn: RoleArn,
      StoppingCondition: StoppingCondition,
      VpcConfig: Schema_optionalKey(OptimizationVpcConfig),
      TrainingPlanArns: Schema_optionalKey(
        Schema_Array(TrainingPlanArn).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    }),
);

export type DescribeOptimizationJobResponse =
  typeof DescribeOptimizationJobResponse.Type;

export const CreateProcessingJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProcessingInputs: Schema_optionalKey(
      Schema_Array(ProcessingInput).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    ProcessingOutputConfig: Schema_optionalKey(ProcessingOutputConfig),
    ProcessingJobName: ProcessingJobName,
    ProcessingResources: ProcessingResources,
    StoppingCondition: Schema_optionalKey(ProcessingStoppingCondition),
    AppSpecification: AppSpecification,
    Environment: Schema_optionalKey(ProcessingEnvironmentMap),
    NetworkConfig: Schema_optionalKey(NetworkConfig),
    RoleArn: RoleArn,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    ExperimentConfig: Schema_optionalKey(ExperimentConfig),
  }),
);

export type CreateProcessingJobRequest = typeof CreateProcessingJobRequest.Type;

export const DescribeProcessingJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProcessingInputs: Schema_optionalKey(
        Schema_Array(ProcessingInput).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
      ProcessingOutputConfig: Schema_optionalKey(ProcessingOutputConfig),
      ProcessingJobName: ProcessingJobName,
      ProcessingResources: ProcessingResources,
      StoppingCondition: Schema_optionalKey(ProcessingStoppingCondition),
      AppSpecification: AppSpecification,
      Environment: Schema_optionalKey(ProcessingEnvironmentMap),
      NetworkConfig: Schema_optionalKey(NetworkConfig),
      RoleArn: Schema_optionalKey(RoleArn),
      ExperimentConfig: Schema_optionalKey(ExperimentConfig),
      ProcessingJobArn: ProcessingJobArn,
      ProcessingJobStatus: ProcessingJobStatus,
      ExitMessage: Schema_optionalKey(ExitMessage),
      FailureReason: Schema_optionalKey(FailureReason),
      ProcessingEndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ProcessingStartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      MonitoringScheduleArn: Schema_optionalKey(MonitoringScheduleArn),
      AutoMLJobArn: Schema_optionalKey(AutoMLJobArn),
      TrainingJobArn: Schema_optionalKey(TrainingJobArn),
    }),
);

export type DescribeProcessingJobResponse =
  typeof DescribeProcessingJobResponse.Type;

export const CreateProjectInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectName: ProjectEntityName,
    ProjectDescription: Schema_optionalKey(EntityDescription),
    ServiceCatalogProvisioningDetails: Schema_optionalKey(
      ServiceCatalogProvisioningDetails,
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    TemplateProviders: Schema_optionalKey(
      Schema_Array(CreateTemplateProvider).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
  }),
);

export type CreateProjectInput = typeof CreateProjectInput.Type;

export const UpdateProjectInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectName: ProjectEntityName,
    ProjectDescription: Schema_optionalKey(EntityDescription),
    ServiceCatalogProvisioningUpdateDetails: Schema_optionalKey(
      ServiceCatalogProvisioningUpdateDetails,
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    TemplateProvidersToUpdate: Schema_optionalKey(
      Schema_Array(UpdateTemplateProvider).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
  }),
);

export type UpdateProjectInput = typeof UpdateProjectInput.Type;

export const CreateSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    SpaceName: SpaceName,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    SpaceSettings: Schema_optionalKey(SpaceSettings),
    OwnershipSettings: Schema_optionalKey(OwnershipSettings),
    SpaceSharingSettings: Schema_optionalKey(SpaceSharingSettings),
    SpaceDisplayName: Schema_optionalKey(NonEmptyString64),
  }),
);

export type CreateSpaceRequest = typeof CreateSpaceRequest.Type;

export const DescribeSpaceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: Schema_optionalKey(DomainId),
    SpaceArn: Schema_optionalKey(SpaceArn),
    SpaceName: Schema_optionalKey(SpaceName),
    HomeEfsFileSystemUid: Schema_optionalKey(EfsUid),
    Status: Schema_optionalKey(SpaceStatus),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureReason: Schema_optionalKey(FailureReason),
    SpaceSettings: Schema_optionalKey(SpaceSettings),
    OwnershipSettings: Schema_optionalKey(OwnershipSettings),
    SpaceSharingSettings: Schema_optionalKey(SpaceSharingSettings),
    SpaceDisplayName: Schema_optionalKey(NonEmptyString64),
    Url: Schema_optionalKey(String1024),
  }),
);

export type DescribeSpaceResponse = typeof DescribeSpaceResponse.Type;

export const UpdateSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    SpaceName: SpaceName,
    SpaceSettings: Schema_optionalKey(SpaceSettings),
    SpaceDisplayName: Schema_optionalKey(NonEmptyString64),
  }),
);

export type UpdateSpaceRequest = typeof UpdateSpaceRequest.Type;

export const CreateTransformJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TransformJobName: TransformJobName,
    ModelName: ModelName,
    MaxConcurrentTransforms: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ModelClientConfig: Schema_optionalKey(ModelClientConfig),
    MaxPayloadInMB: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    BatchStrategy: Schema_optionalKey(BatchStrategy),
    Environment: Schema_optionalKey(TransformEnvironmentMap),
    TransformInput: TransformInput,
    TransformOutput: TransformOutput,
    DataCaptureConfig: Schema_optionalKey(BatchDataCaptureConfig),
    TransformResources: TransformResources,
    DataProcessing: Schema_optionalKey(DataProcessing),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    ExperimentConfig: Schema_optionalKey(ExperimentConfig),
  }),
);

export type CreateTransformJobRequest = typeof CreateTransformJobRequest.Type;

export const DescribeTransformJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TransformJobName: TransformJobName,
      TransformJobArn: TransformJobArn,
      TransformJobStatus: TransformJobStatus,
      FailureReason: Schema_optionalKey(FailureReason),
      ModelName: ModelName,
      MaxConcurrentTransforms: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ModelClientConfig: Schema_optionalKey(ModelClientConfig),
      MaxPayloadInMB: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      BatchStrategy: Schema_optionalKey(BatchStrategy),
      Environment: Schema_optionalKey(TransformEnvironmentMap),
      TransformInput: TransformInput,
      TransformOutput: Schema_optionalKey(TransformOutput),
      DataCaptureConfig: Schema_optionalKey(BatchDataCaptureConfig),
      TransformResources: TransformResources,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      TransformStartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TransformEndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LabelingJobArn: Schema_optionalKey(LabelingJobArn),
      AutoMLJobArn: Schema_optionalKey(AutoMLJobArn),
      DataProcessing: Schema_optionalKey(DataProcessing),
      ExperimentConfig: Schema_optionalKey(ExperimentConfig),
    }),
);

export type DescribeTransformJobResponse =
  typeof DescribeTransformJobResponse.Type;

export const CreateWorkteamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkteamName: WorkteamName,
    WorkforceName: Schema_optionalKey(WorkforceName),
    MemberDefinitions: Schema_Array(MemberDefinition).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    Description: String200,
    NotificationConfiguration: Schema_optionalKey(NotificationConfiguration),
    WorkerAccessConfiguration: Schema_optionalKey(WorkerAccessConfiguration),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateWorkteamRequest = typeof CreateWorkteamRequest.Type;

export const UpdateWorkteamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkteamName: WorkteamName,
    MemberDefinitions: Schema_optionalKey(
      Schema_Array(MemberDefinition).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    Description: Schema_optionalKey(String200),
    NotificationConfiguration: Schema_optionalKey(NotificationConfiguration),
    WorkerAccessConfiguration: Schema_optionalKey(WorkerAccessConfiguration),
  }),
);

export type UpdateWorkteamRequest = typeof UpdateWorkteamRequest.Type;

export const DescribeProjectOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectArn: ProjectArn,
    ProjectName: ProjectEntityName,
    ProjectId: ProjectId,
    ProjectDescription: Schema_optionalKey(EntityDescription),
    ServiceCatalogProvisioningDetails: Schema_optionalKey(
      ServiceCatalogProvisioningDetails,
    ),
    ServiceCatalogProvisionedProductDetails: Schema_optionalKey(
      ServiceCatalogProvisionedProductDetails,
    ),
    ProjectStatus: ProjectStatus,
    TemplateProviderDetails: Schema_optionalKey(
      Schema_Array(TemplateProviderDetail).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
    CreatedBy: Schema_optionalKey(UserContext),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: Schema_optionalKey(UserContext),
  }),
);

export type DescribeProjectOutput = typeof DescribeProjectOutput.Type;

export const UpdateClusterSoftwareRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterName: ClusterNameOrArn,
      InstanceGroups: Schema_optionalKey(
        Schema_Array(UpdateClusterSoftwareInstanceGroupSpecification).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
      DeploymentConfig: Schema_optionalKey(DeploymentConfiguration),
      ImageId: Schema_optionalKey(ImageId),
    }),
);

export type UpdateClusterSoftwareRequest =
  typeof UpdateClusterSoftwareRequest.Type;

export const ListAppImageConfigsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      AppImageConfigs: Schema_optionalKey(Schema_Array(AppImageConfigDetails)),
    }),
);

export type ListAppImageConfigsResponse =
  typeof ListAppImageConfigsResponse.Type;

export const CreateModelInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelName: ModelName,
    PrimaryContainer: Schema_optionalKey(ContainerDefinition),
    Containers: Schema_optionalKey(
      Schema_Array(ContainerDefinition).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(15),
      ),
    ),
    InferenceExecutionConfig: Schema_optionalKey(InferenceExecutionConfig),
    ExecutionRoleArn: Schema_optionalKey(RoleArn),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    VpcConfig: Schema_optionalKey(VpcConfig),
    EnableNetworkIsolation: Schema_optionalKey(Schema_Boolean),
  }),
);

export type CreateModelInput = typeof CreateModelInput.Type;

export const DescribeModelOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelName: ModelName,
    PrimaryContainer: Schema_optionalKey(ContainerDefinition),
    Containers: Schema_optionalKey(
      Schema_Array(ContainerDefinition).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(15),
      ),
    ),
    InferenceExecutionConfig: Schema_optionalKey(InferenceExecutionConfig),
    ExecutionRoleArn: Schema_optionalKey(RoleArn),
    VpcConfig: Schema_optionalKey(VpcConfig),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ModelArn: ModelArn,
    EnableNetworkIsolation: Schema_optionalKey(Schema_Boolean),
    DeploymentRecommendation: Schema_optionalKey(DeploymentRecommendation),
  }),
);

export type DescribeModelOutput = typeof DescribeModelOutput.Type;

export const CreateTrainingJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrainingJobName: TrainingJobName,
    HyperParameters: Schema_optionalKey(HyperParameters),
    AlgorithmSpecification: Schema_optionalKey(AlgorithmSpecification),
    RoleArn: RoleArn,
    InputDataConfig: Schema_optionalKey(
      Schema_Array(Channel).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    OutputDataConfig: OutputDataConfig,
    ResourceConfig: Schema_optionalKey(ResourceConfig),
    VpcConfig: Schema_optionalKey(VpcConfig),
    StoppingCondition: Schema_optionalKey(StoppingCondition),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    EnableNetworkIsolation: Schema_optionalKey(Schema_Boolean),
    EnableInterContainerTrafficEncryption: Schema_optionalKey(Schema_Boolean),
    EnableManagedSpotTraining: Schema_optionalKey(Schema_Boolean),
    CheckpointConfig: Schema_optionalKey(CheckpointConfig),
    DebugHookConfig: Schema_optionalKey(DebugHookConfig),
    DebugRuleConfigurations: Schema_optionalKey(
      Schema_Array(DebugRuleConfiguration).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(20),
      ),
    ),
    TensorBoardOutputConfig: Schema_optionalKey(TensorBoardOutputConfig),
    ExperimentConfig: Schema_optionalKey(ExperimentConfig),
    ProfilerConfig: Schema_optionalKey(ProfilerConfig),
    ProfilerRuleConfigurations: Schema_optionalKey(
      Schema_Array(ProfilerRuleConfiguration).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(20),
      ),
    ),
    Environment: Schema_optionalKey(TrainingEnvironmentMap),
    RetryStrategy: Schema_optionalKey(RetryStrategy),
    RemoteDebugConfig: Schema_optionalKey(RemoteDebugConfig),
    InfraCheckConfig: Schema_optionalKey(InfraCheckConfig),
    SessionChainingConfig: Schema_optionalKey(SessionChainingConfig),
    ServerlessJobConfig: Schema_optionalKey(ServerlessJobConfig),
    MlflowConfig: Schema_optionalKey(MlflowConfig),
    ModelPackageConfig: Schema_optionalKey(ModelPackageConfig),
  }),
);

export type CreateTrainingJobRequest = typeof CreateTrainingJobRequest.Type;

export const DescribeTrainingJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TrainingJobName: TrainingJobName,
      TrainingJobArn: TrainingJobArn,
      TuningJobArn: Schema_optionalKey(HyperParameterTuningJobArn),
      LabelingJobArn: Schema_optionalKey(LabelingJobArn),
      AutoMLJobArn: Schema_optionalKey(AutoMLJobArn),
      ModelArtifacts: ModelArtifacts,
      TrainingJobStatus: TrainingJobStatus,
      SecondaryStatus: SecondaryStatus,
      FailureReason: Schema_optionalKey(FailureReason),
      HyperParameters: Schema_optionalKey(HyperParameters),
      AlgorithmSpecification: Schema_optionalKey(AlgorithmSpecification),
      RoleArn: Schema_optionalKey(RoleArn),
      InputDataConfig: Schema_optionalKey(
        Schema_Array(Channel).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
      OutputDataConfig: Schema_optionalKey(OutputDataConfig),
      ResourceConfig: Schema_optionalKey(ResourceConfig),
      WarmPoolStatus: Schema_optionalKey(WarmPoolStatus),
      VpcConfig: Schema_optionalKey(VpcConfig),
      StoppingCondition: StoppingCondition,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      TrainingStartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TrainingEndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SecondaryStatusTransitions: Schema_optionalKey(
        Schema_Array(SecondaryStatusTransition),
      ),
      FinalMetricDataList: Schema_optionalKey(
        Schema_Array(MetricData).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(40),
        ),
      ),
      EnableNetworkIsolation: Schema_optionalKey(Schema_Boolean),
      EnableInterContainerTrafficEncryption: Schema_optionalKey(Schema_Boolean),
      EnableManagedSpotTraining: Schema_optionalKey(Schema_Boolean),
      CheckpointConfig: Schema_optionalKey(CheckpointConfig),
      TrainingTimeInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      BillableTimeInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      BillableTokenCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      DebugHookConfig: Schema_optionalKey(DebugHookConfig),
      ExperimentConfig: Schema_optionalKey(ExperimentConfig),
      DebugRuleConfigurations: Schema_optionalKey(
        Schema_Array(DebugRuleConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      ),
      TensorBoardOutputConfig: Schema_optionalKey(TensorBoardOutputConfig),
      DebugRuleEvaluationStatuses: Schema_optionalKey(
        Schema_Array(DebugRuleEvaluationStatus).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      ),
      ProfilerConfig: Schema_optionalKey(ProfilerConfig),
      ProfilerRuleConfigurations: Schema_optionalKey(
        Schema_Array(ProfilerRuleConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      ),
      ProfilerRuleEvaluationStatuses: Schema_optionalKey(
        Schema_Array(ProfilerRuleEvaluationStatus).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      ),
      ProfilingStatus: Schema_optionalKey(ProfilingStatus),
      Environment: Schema_optionalKey(TrainingEnvironmentMap),
      RetryStrategy: Schema_optionalKey(RetryStrategy),
      RemoteDebugConfig: Schema_optionalKey(RemoteDebugConfig),
      InfraCheckConfig: Schema_optionalKey(InfraCheckConfig),
      ServerlessJobConfig: Schema_optionalKey(ServerlessJobConfig),
      MlflowConfig: Schema_optionalKey(MlflowConfig),
      ModelPackageConfig: Schema_optionalKey(ModelPackageConfig),
      MlflowDetails: Schema_optionalKey(MlflowDetails),
      ProgressInfo: Schema_optionalKey(TrainingProgressInfo),
      OutputModelPackageArn: Schema_optionalKey(ModelPackageArn),
    }),
);

export type DescribeTrainingJobResponse =
  typeof DescribeTrainingJobResponse.Type;

export const CreateAIWorkloadConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AIWorkloadConfigName: AIEntityName,
      DatasetConfig: Schema_optionalKey(AIDatasetConfig),
      AIWorkloadConfigs: Schema_optionalKey(AIWorkloadConfigs),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
);

export type CreateAIWorkloadConfigRequest =
  typeof CreateAIWorkloadConfigRequest.Type;

export const DescribeAIWorkloadConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AIWorkloadConfigName: AIEntityName,
      AIWorkloadConfigArn: AIWorkloadConfigArn,
      DatasetConfig: Schema_optionalKey(AIDatasetConfig),
      AIWorkloadConfigs: Schema_optionalKey(AIWorkloadConfigs),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type DescribeAIWorkloadConfigResponse =
  typeof DescribeAIWorkloadConfigResponse.Type;

export const ListLabelingJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelingJobSummaryList: Schema_optionalKey(
      Schema_Array(LabelingJobSummary),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListLabelingJobsResponse = typeof ListLabelingJobsResponse.Type;

export const DescribeAutoMLJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AutoMLJobName: AutoMLJobName,
    AutoMLJobArn: AutoMLJobArn,
    InputDataConfig: Schema_Array(AutoMLChannel).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
    OutputDataConfig: AutoMLOutputDataConfig,
    RoleArn: RoleArn,
    AutoMLJobObjective: Schema_optionalKey(AutoMLJobObjective),
    ProblemType: Schema_optionalKey(ProblemType),
    AutoMLJobConfig: Schema_optionalKey(AutoMLJobConfig),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    FailureReason: Schema_optionalKey(AutoMLFailureReason),
    PartialFailureReasons: Schema_optionalKey(
      Schema_Array(AutoMLPartialFailureReason).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
    BestCandidate: Schema_optionalKey(AutoMLCandidate),
    AutoMLJobStatus: AutoMLJobStatus,
    AutoMLJobSecondaryStatus: AutoMLJobSecondaryStatus,
    GenerateCandidateDefinitionsOnly: Schema_optionalKey(Schema_Boolean),
    AutoMLJobArtifacts: Schema_optionalKey(AutoMLJobArtifacts),
    ResolvedAttributes: Schema_optionalKey(ResolvedAttributes),
    ModelDeployConfig: Schema_optionalKey(ModelDeployConfig),
    ModelDeployResult: Schema_optionalKey(ModelDeployResult),
  }),
);

export type DescribeAutoMLJobResponse = typeof DescribeAutoMLJobResponse.Type;

export const ListCandidatesForAutoMLJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Candidates: Schema_Array(AutoMLCandidate),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListCandidatesForAutoMLJobResponse =
  typeof ListCandidatesForAutoMLJobResponse.Type;

export const CreateComputeQuotaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: EntityName,
    Description: Schema_optionalKey(EntityDescription),
    ClusterArn: ClusterArn,
    ComputeQuotaConfig: ComputeQuotaConfig,
    ComputeQuotaTarget: ComputeQuotaTarget,
    ActivationState: Schema_optionalKey(ActivationState),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateComputeQuotaRequest = typeof CreateComputeQuotaRequest.Type;

export const DescribeComputeQuotaResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ComputeQuotaArn: ComputeQuotaArn,
      ComputeQuotaId: ComputeQuotaId,
      Name: EntityName,
      Description: Schema_optionalKey(EntityDescription),
      ComputeQuotaVersion: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
      ),
      Status: SchedulerResourceStatus,
      FailureReason: Schema_optionalKey(FailureReason),
      ClusterArn: Schema_optionalKey(ClusterArn),
      ComputeQuotaConfig: Schema_optionalKey(ComputeQuotaConfig),
      ComputeQuotaTarget: ComputeQuotaTarget,
      ActivationState: Schema_optionalKey(ActivationState),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      CreatedBy: Schema_optionalKey(UserContext),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedBy: Schema_optionalKey(UserContext),
    }),
);

export type DescribeComputeQuotaResponse =
  typeof DescribeComputeQuotaResponse.Type;

export const UpdateComputeQuotaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComputeQuotaId: ComputeQuotaId,
    TargetVersion: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    ComputeQuotaConfig: Schema_optionalKey(ComputeQuotaConfig),
    ComputeQuotaTarget: Schema_optionalKey(ComputeQuotaTarget),
    ActivationState: Schema_optionalKey(ActivationState),
    Description: Schema_optionalKey(EntityDescription),
  }),
);

export type UpdateComputeQuotaRequest = typeof UpdateComputeQuotaRequest.Type;

export const CreateEndpointInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointName: EndpointName,
    EndpointConfigName: EndpointConfigName,
    DeploymentConfig: Schema_optionalKey(DeploymentConfig),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateEndpointInput = typeof CreateEndpointInput.Type;

export const UpdateEndpointInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointName: EndpointName,
    EndpointConfigName: EndpointConfigName,
    RetainAllVariantProperties: Schema_optionalKey(Schema_Boolean),
    ExcludeRetainedVariantProperties: Schema_optionalKey(
      Schema_Array(VariantProperty).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(3),
      ),
    ),
    DeploymentConfig: Schema_optionalKey(DeploymentConfig),
    RetainDeploymentConfig: Schema_optionalKey(Schema_Boolean),
  }),
);

export type UpdateEndpointInput = typeof UpdateEndpointInput.Type;

export const CreateInferenceComponentInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InferenceComponentName: InferenceComponentName,
      EndpointName: EndpointName,
      VariantName: Schema_optionalKey(VariantName),
      Specification: Schema_optionalKey(InferenceComponentSpecification),
      Specifications: Schema_optionalKey(
        Schema_Array(InferenceComponentSpecification).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
      RuntimeConfig: Schema_optionalKey(InferenceComponentRuntimeConfig),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
);

export type CreateInferenceComponentInput =
  typeof CreateInferenceComponentInput.Type;

export const UpdateInferenceComponentInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InferenceComponentName: InferenceComponentName,
      Specification: Schema_optionalKey(InferenceComponentSpecification),
      Specifications: Schema_optionalKey(
        Schema_Array(InferenceComponentSpecification).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
      RuntimeConfig: Schema_optionalKey(InferenceComponentRuntimeConfig),
      DeploymentConfig: Schema_optionalKey(InferenceComponentDeploymentConfig),
    }),
);

export type UpdateInferenceComponentInput =
  typeof UpdateInferenceComponentInput.Type;

export const DescribeInferenceComponentOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InferenceComponentName: InferenceComponentName,
      InferenceComponentArn: InferenceComponentArn,
      EndpointName: EndpointName,
      EndpointArn: EndpointArn,
      VariantName: Schema_optionalKey(VariantName),
      FailureReason: Schema_optionalKey(FailureReason),
      Specification: Schema_optionalKey(InferenceComponentSpecificationSummary),
      Specifications: Schema_optionalKey(
        Schema_Array(InferenceComponentSpecificationSummary).check(
          Schema_isMinLength(1),
        ),
      ),
      RuntimeConfig: Schema_optionalKey(InferenceComponentRuntimeConfigSummary),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      InferenceComponentStatus: Schema_optionalKey(InferenceComponentStatus),
      LastDeploymentConfig: Schema_optionalKey(
        InferenceComponentDeploymentConfig,
      ),
    }),
  );

export type DescribeInferenceComponentOutput =
  typeof DescribeInferenceComponentOutput.Type;

export const DescribeWorkteamResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Workteam: Workteam,
  }),
);

export type DescribeWorkteamResponse = typeof DescribeWorkteamResponse.Type;

export const ListWorkteamsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Workteams: Schema_Array(Workteam),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListWorkteamsResponse = typeof ListWorkteamsResponse.Type;

export const UpdateWorkteamResponse = DescribeWorkteamResponse;

export type UpdateWorkteamResponse = typeof UpdateWorkteamResponse.Type;

export const CreateUserProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    UserProfileName: UserProfileName,
    SingleSignOnUserIdentifier: Schema_optionalKey(SingleSignOnUserIdentifier),
    SingleSignOnUserValue: Schema_optionalKey(String256),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    UserSettings: Schema_optionalKey(UserSettings),
  }),
);

export type CreateUserProfileRequest = typeof CreateUserProfileRequest.Type;

export const DescribeUserProfileResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DomainId: Schema_optionalKey(DomainId),
      UserProfileArn: Schema_optionalKey(UserProfileArn),
      UserProfileName: Schema_optionalKey(UserProfileName),
      HomeEfsFileSystemUid: Schema_optionalKey(EfsUid),
      Status: Schema_optionalKey(UserProfileStatus),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      FailureReason: Schema_optionalKey(FailureReason),
      SingleSignOnUserIdentifier: Schema_optionalKey(
        SingleSignOnUserIdentifier,
      ),
      SingleSignOnUserValue: Schema_optionalKey(String256),
      UserSettings: Schema_optionalKey(UserSettings),
    }),
);

export type DescribeUserProfileResponse =
  typeof DescribeUserProfileResponse.Type;

export const UpdateUserProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    UserProfileName: UserProfileName,
    UserSettings: Schema_optionalKey(UserSettings),
  }),
);

export type UpdateUserProfileRequest = typeof UpdateUserProfileRequest.Type;

export const CreateDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: DomainName,
    AuthMode: AuthMode,
    DefaultUserSettings: UserSettings,
    DomainSettings: Schema_optionalKey(DomainSettings),
    SubnetIds: Schema_optionalKey(
      Schema_Array(SubnetId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(16),
      ),
    ),
    VpcId: Schema_optionalKey(VpcId),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    AppNetworkAccessType: Schema_optionalKey(AppNetworkAccessType),
    HomeEfsFileSystemKmsKeyId: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
    ),
    KmsKeyId: Schema_optionalKey(KmsKeyId),
    AppSecurityGroupManagement: Schema_optionalKey(AppSecurityGroupManagement),
    HomeEfsFileSystemCreation: Schema_optionalKey(HomeEfsFileSystemCreation),
    TagPropagation: Schema_optionalKey(TagPropagation),
    DefaultSpaceSettings: Schema_optionalKey(DefaultSpaceSettings),
  }),
);

export type CreateDomainRequest = typeof CreateDomainRequest.Type;

export const DescribeDomainResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainArn: Schema_optionalKey(DomainArn),
    DomainId: Schema_optionalKey(DomainId),
    DomainName: Schema_optionalKey(DomainName),
    HomeEfsFileSystemId: Schema_optionalKey(ResourceId),
    SingleSignOnManagedApplicationInstanceId: Schema_optionalKey(String256),
    SingleSignOnApplicationArn: Schema_optionalKey(SingleSignOnApplicationArn),
    Status: Schema_optionalKey(DomainStatus),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureReason: Schema_optionalKey(FailureReason),
    SecurityGroupIdForDomainBoundary: Schema_optionalKey(SecurityGroupId),
    AuthMode: Schema_optionalKey(AuthMode),
    DefaultUserSettings: Schema_optionalKey(UserSettings),
    DomainSettings: Schema_optionalKey(DomainSettings),
    AppNetworkAccessType: Schema_optionalKey(AppNetworkAccessType),
    HomeEfsFileSystemKmsKeyId: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
    ),
    SubnetIds: Schema_optionalKey(
      Schema_Array(SubnetId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(16),
      ),
    ),
    Url: Schema_optionalKey(String1024),
    VpcId: Schema_optionalKey(VpcId),
    KmsKeyId: Schema_optionalKey(KmsKeyId),
    AppSecurityGroupManagement: Schema_optionalKey(AppSecurityGroupManagement),
    HomeEfsFileSystemCreation: Schema_optionalKey(HomeEfsFileSystemCreation),
    TagPropagation: Schema_optionalKey(TagPropagation),
    DefaultSpaceSettings: Schema_optionalKey(DefaultSpaceSettings),
  }),
);

export type DescribeDomainResponse = typeof DescribeDomainResponse.Type;

export const UpdateDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    DefaultUserSettings: Schema_optionalKey(UserSettings),
    DomainSettingsForUpdate: Schema_optionalKey(DomainSettingsForUpdate),
    AppSecurityGroupManagement: Schema_optionalKey(AppSecurityGroupManagement),
    DefaultSpaceSettings: Schema_optionalKey(DefaultSpaceSettings),
    SubnetIds: Schema_optionalKey(
      Schema_Array(SubnetId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(16),
      ),
    ),
    AppNetworkAccessType: Schema_optionalKey(AppNetworkAccessType),
    TagPropagation: Schema_optionalKey(TagPropagation),
    HomeEfsFileSystemCreation: Schema_optionalKey(HomeEfsFileSystemCreation),
    VpcId: Schema_optionalKey(VpcId),
  }),
);

export type UpdateDomainRequest = typeof UpdateDomainRequest.Type;

export const CreateEndpointConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointConfigName: EndpointConfigName,
    ProductionVariants: Schema_Array(ProductionVariant).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    DataCaptureConfig: Schema_optionalKey(DataCaptureConfig),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    KmsKeyId: Schema_optionalKey(KmsKeyId),
    AsyncInferenceConfig: Schema_optionalKey(AsyncInferenceConfig),
    ExplainerConfig: Schema_optionalKey(ExplainerConfig),
    ShadowProductionVariants: Schema_optionalKey(
      Schema_Array(ProductionVariant).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    ExecutionRoleArn: Schema_optionalKey(RoleArn),
    VpcConfig: Schema_optionalKey(VpcConfig),
    EnableNetworkIsolation: Schema_optionalKey(Schema_Boolean),
    MetricsConfig: Schema_optionalKey(MetricsConfig),
  }),
);

export type CreateEndpointConfigInput = typeof CreateEndpointConfigInput.Type;

export const DescribeEndpointOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointName: EndpointName,
    EndpointArn: EndpointArn,
    EndpointConfigName: Schema_optionalKey(EndpointConfigName),
    ProductionVariants: Schema_optionalKey(
      Schema_Array(ProductionVariantSummary).check(Schema_isMinLength(1)),
    ),
    DataCaptureConfig: Schema_optionalKey(DataCaptureConfigSummary),
    EndpointStatus: EndpointStatus,
    FailureReason: Schema_optionalKey(FailureReason),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastDeploymentConfig: Schema_optionalKey(DeploymentConfig),
    AsyncInferenceConfig: Schema_optionalKey(AsyncInferenceConfig),
    PendingDeploymentSummary: Schema_optionalKey(PendingDeploymentSummary),
    ExplainerConfig: Schema_optionalKey(ExplainerConfig),
    ShadowProductionVariants: Schema_optionalKey(
      Schema_Array(ProductionVariantSummary).check(Schema_isMinLength(1)),
    ),
    MetricsConfig: Schema_optionalKey(MetricsConfig),
  }),
);

export type DescribeEndpointOutput = typeof DescribeEndpointOutput.Type;

export const DescribeEndpointConfigOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EndpointConfigName: EndpointConfigName,
      EndpointConfigArn: EndpointConfigArn,
      ProductionVariants: Schema_Array(ProductionVariant).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      DataCaptureConfig: Schema_optionalKey(DataCaptureConfig),
      KmsKeyId: Schema_optionalKey(KmsKeyId),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      AsyncInferenceConfig: Schema_optionalKey(AsyncInferenceConfig),
      ExplainerConfig: Schema_optionalKey(ExplainerConfig),
      ShadowProductionVariants: Schema_optionalKey(
        Schema_Array(ProductionVariant).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      ExecutionRoleArn: Schema_optionalKey(RoleArn),
      VpcConfig: Schema_optionalKey(VpcConfig),
      EnableNetworkIsolation: Schema_optionalKey(Schema_Boolean),
      MetricsConfig: Schema_optionalKey(MetricsConfig),
    }),
);

export type DescribeEndpointConfigOutput =
  typeof DescribeEndpointConfigOutput.Type;

export const CreateInferenceRecommendationsJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobName: RecommendationJobName,
      JobType: RecommendationJobType,
      RoleArn: RoleArn,
      InputConfig: RecommendationJobInputConfig,
      JobDescription: Schema_optionalKey(RecommendationJobDescription),
      StoppingConditions: Schema_optionalKey(
        RecommendationJobStoppingConditions,
      ),
      OutputConfig: Schema_optionalKey(RecommendationJobOutputConfig),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
  );

export type CreateInferenceRecommendationsJobRequest =
  typeof CreateInferenceRecommendationsJobRequest.Type;

export const DescribeInferenceRecommendationsJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobName: RecommendationJobName,
      JobDescription: Schema_optionalKey(RecommendationJobDescription),
      JobType: RecommendationJobType,
      JobArn: RecommendationJobArn,
      RoleArn: RoleArn,
      Status: RecommendationJobStatus,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      CompletionTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      FailureReason: Schema_optionalKey(FailureReason),
      InputConfig: RecommendationJobInputConfig,
      StoppingConditions: Schema_optionalKey(
        RecommendationJobStoppingConditions,
      ),
      InferenceRecommendations: Schema_optionalKey(
        Schema_Array(InferenceRecommendation).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      EndpointPerformances: Schema_optionalKey(
        Schema_Array(EndpointPerformance).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    }),
  );

export type DescribeInferenceRecommendationsJobResponse =
  typeof DescribeInferenceRecommendationsJobResponse.Type;

export const ListPipelineExecutionStepsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PipelineExecutionSteps: Schema_optionalKey(
        Schema_Array(PipelineExecutionStep).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListPipelineExecutionStepsResponse =
  typeof ListPipelineExecutionStepsResponse.Type;

export const UpdateModelPackageInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelPackageArn: ModelPackageArn,
    ModelApprovalStatus: Schema_optionalKey(ModelApprovalStatus),
    ModelPackageRegistrationType: Schema_optionalKey(
      ModelPackageRegistrationType,
    ),
    ApprovalDescription: Schema_optionalKey(ApprovalDescription),
    CustomerMetadataProperties: Schema_optionalKey(CustomerMetadataMap),
    CustomerMetadataPropertiesToRemove: Schema_optionalKey(
      Schema_Array(CustomerMetadataKey),
    ),
    AdditionalInferenceSpecificationsToAdd: Schema_optionalKey(
      Schema_Array(AdditionalInferenceSpecificationDefinition).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(15),
      ),
    ),
    InferenceSpecification: Schema_optionalKey(InferenceSpecification),
    SourceUri: Schema_optionalKey(ModelPackageSourceUri),
    ModelCard: Schema_optionalKey(ModelPackageModelCard),
    ModelLifeCycle: Schema_optionalKey(ModelLifeCycle),
    ClientToken: Schema_optionalKey(ClientToken),
  }),
);

export type UpdateModelPackageInput = typeof UpdateModelPackageInput.Type;

export const CreateHyperParameterTuningJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HyperParameterTuningJobName: HyperParameterTuningJobName,
      HyperParameterTuningJobConfig: HyperParameterTuningJobConfig,
      TrainingJobDefinition: Schema_optionalKey(
        HyperParameterTrainingJobDefinition,
      ),
      TrainingJobDefinitions: Schema_optionalKey(
        Schema_Array(HyperParameterTrainingJobDefinition).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      WarmStartConfig: Schema_optionalKey(
        HyperParameterTuningJobWarmStartConfig,
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      Autotune: Schema_optionalKey(Autotune),
    }),
  );

export type CreateHyperParameterTuningJobRequest =
  typeof CreateHyperParameterTuningJobRequest.Type;

export const DescribeHyperParameterTuningJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HyperParameterTuningJobName: HyperParameterTuningJobName,
      HyperParameterTuningJobArn: HyperParameterTuningJobArn,
      HyperParameterTuningJobConfig: HyperParameterTuningJobConfig,
      TrainingJobDefinition: Schema_optionalKey(
        HyperParameterTrainingJobDefinition,
      ),
      TrainingJobDefinitions: Schema_optionalKey(
        Schema_Array(HyperParameterTrainingJobDefinition).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      HyperParameterTuningJobStatus: HyperParameterTuningJobStatus,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      HyperParameterTuningEndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TrainingJobStatusCounters: TrainingJobStatusCounters,
      ObjectiveStatusCounters: ObjectiveStatusCounters,
      BestTrainingJob: Schema_optionalKey(HyperParameterTrainingJobSummary),
      OverallBestTrainingJob: Schema_optionalKey(
        HyperParameterTrainingJobSummary,
      ),
      WarmStartConfig: Schema_optionalKey(
        HyperParameterTuningJobWarmStartConfig,
      ),
      Autotune: Schema_optionalKey(Autotune),
      FailureReason: Schema_optionalKey(FailureReason),
      TuningJobCompletionDetails: Schema_optionalKey(
        HyperParameterTuningJobCompletionDetails,
      ),
      ConsumedResources: Schema_optionalKey(
        HyperParameterTuningJobConsumedResources,
      ),
    }),
  );

export type DescribeHyperParameterTuningJobResponse =
  typeof DescribeHyperParameterTuningJobResponse.Type;

export const ListComputeQuotasResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComputeQuotaSummaries: Schema_optionalKey(
      Schema_Array(ComputeQuotaSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListComputeQuotasResponse = typeof ListComputeQuotasResponse.Type;

export const CreateMonitoringScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MonitoringScheduleName: MonitoringScheduleName,
      MonitoringScheduleConfig: MonitoringScheduleConfig,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
);

export type CreateMonitoringScheduleRequest =
  typeof CreateMonitoringScheduleRequest.Type;

export const DescribeMonitoringScheduleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MonitoringScheduleArn: MonitoringScheduleArn,
      MonitoringScheduleName: MonitoringScheduleName,
      MonitoringScheduleStatus: ScheduleStatus,
      MonitoringType: Schema_optionalKey(MonitoringType),
      FailureReason: Schema_optionalKey(FailureReason),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      MonitoringScheduleConfig: MonitoringScheduleConfig,
      EndpointName: Schema_optionalKey(EndpointName),
      LastMonitoringExecutionSummary: Schema_optionalKey(
        MonitoringExecutionSummary,
      ),
    }),
  );

export type DescribeMonitoringScheduleResponse =
  typeof DescribeMonitoringScheduleResponse.Type;

export const UpdateMonitoringScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MonitoringScheduleName: MonitoringScheduleName,
      MonitoringScheduleConfig: MonitoringScheduleConfig,
    }),
);

export type UpdateMonitoringScheduleRequest =
  typeof UpdateMonitoringScheduleRequest.Type;

export const CreateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: ClusterName,
    InstanceGroups: Schema_optionalKey(
      Schema_Array(ClusterInstanceGroupSpecification).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    RestrictedInstanceGroups: Schema_optionalKey(
      Schema_Array(ClusterRestrictedInstanceGroupSpecification).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    RestrictedInstanceGroupsConfig: Schema_optionalKey(
      ClusterRestrictedInstanceGroupsConfig,
    ),
    VpcConfig: Schema_optionalKey(VpcConfig),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    Orchestrator: Schema_optionalKey(ClusterOrchestrator),
    NodeRecovery: Schema_optionalKey(ClusterNodeRecovery),
    TieredStorageConfig: Schema_optionalKey(ClusterTieredStorageConfig),
    NodeProvisioningMode: Schema_optionalKey(ClusterNodeProvisioningMode),
    ClusterRole: Schema_optionalKey(RoleArn),
    AutoScaling: Schema_optionalKey(ClusterAutoScalingConfig),
  }),
);

export type CreateClusterRequest = typeof CreateClusterRequest.Type;

export const UpdateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: ClusterNameOrArn,
    InstanceGroups: Schema_optionalKey(
      Schema_Array(ClusterInstanceGroupSpecification).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    RestrictedInstanceGroups: Schema_optionalKey(
      Schema_Array(ClusterRestrictedInstanceGroupSpecification).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    RestrictedInstanceGroupsConfig: Schema_optionalKey(
      ClusterRestrictedInstanceGroupsConfig,
    ),
    TieredStorageConfig: Schema_optionalKey(ClusterTieredStorageConfig),
    NodeRecovery: Schema_optionalKey(ClusterNodeRecovery),
    InstanceGroupsToDelete: Schema_optionalKey(
      Schema_Array(ClusterInstanceGroupName).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    NodeProvisioningMode: Schema_optionalKey(ClusterNodeProvisioningMode),
    ClusterRole: Schema_optionalKey(RoleArn),
    AutoScaling: Schema_optionalKey(ClusterAutoScalingConfig),
    Orchestrator: Schema_optionalKey(ClusterOrchestrator),
  }),
);

export type UpdateClusterRequest = typeof UpdateClusterRequest.Type;

export const DescribeClusterResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: ClusterArn,
    ClusterName: Schema_optionalKey(ClusterName),
    ClusterStatus: ClusterStatus,
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureMessage: Schema_optionalKey(Schema_String),
    InstanceGroups: Schema_Array(ClusterInstanceGroupDetails),
    RestrictedInstanceGroups: Schema_optionalKey(
      Schema_Array(ClusterRestrictedInstanceGroupDetails),
    ),
    RestrictedInstanceGroupsConfig: Schema_optionalKey(
      ClusterRestrictedInstanceGroupsConfigOutput,
    ),
    VpcConfig: Schema_optionalKey(VpcConfig),
    Orchestrator: Schema_optionalKey(ClusterOrchestrator),
    TieredStorageConfig: Schema_optionalKey(ClusterTieredStorageConfig),
    NodeRecovery: Schema_optionalKey(ClusterNodeRecovery),
    NodeProvisioningMode: Schema_optionalKey(ClusterNodeProvisioningMode),
    ClusterRole: Schema_optionalKey(RoleArn),
    AutoScaling: Schema_optionalKey(ClusterAutoScalingConfigOutput),
  }),
);

export type DescribeClusterResponse = typeof DescribeClusterResponse.Type;

export const CreateAutoMLJobV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AutoMLJobName: AutoMLJobName,
    AutoMLJobInputDataConfig: Schema_Array(AutoMLJobChannel).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
    OutputDataConfig: AutoMLOutputDataConfig,
    AutoMLProblemTypeConfig: AutoMLProblemTypeConfig,
    RoleArn: RoleArn,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    SecurityConfig: Schema_optionalKey(AutoMLSecurityConfig),
    AutoMLJobObjective: Schema_optionalKey(AutoMLJobObjective),
    ModelDeployConfig: Schema_optionalKey(ModelDeployConfig),
    DataSplitConfig: Schema_optionalKey(AutoMLDataSplitConfig),
    AutoMLComputeConfig: Schema_optionalKey(AutoMLComputeConfig),
  }),
);

export type CreateAutoMLJobV2Request = typeof CreateAutoMLJobV2Request.Type;

export const DescribeAutoMLJobV2Response = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AutoMLJobName: AutoMLJobName,
      AutoMLJobArn: AutoMLJobArn,
      AutoMLJobInputDataConfig: Schema_Array(AutoMLJobChannel).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
      OutputDataConfig: AutoMLOutputDataConfig,
      RoleArn: RoleArn,
      AutoMLJobObjective: Schema_optionalKey(AutoMLJobObjective),
      AutoMLProblemTypeConfig: Schema_optionalKey(AutoMLProblemTypeConfig),
      AutoMLProblemTypeConfigName: Schema_optionalKey(
        AutoMLProblemTypeConfigName,
      ),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      FailureReason: Schema_optionalKey(AutoMLFailureReason),
      PartialFailureReasons: Schema_optionalKey(
        Schema_Array(AutoMLPartialFailureReason).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
      BestCandidate: Schema_optionalKey(AutoMLCandidate),
      AutoMLJobStatus: AutoMLJobStatus,
      AutoMLJobSecondaryStatus: AutoMLJobSecondaryStatus,
      AutoMLJobArtifacts: Schema_optionalKey(AutoMLJobArtifacts),
      ResolvedAttributes: Schema_optionalKey(AutoMLResolvedAttributes),
      ModelDeployConfig: Schema_optionalKey(ModelDeployConfig),
      ModelDeployResult: Schema_optionalKey(ModelDeployResult),
      DataSplitConfig: Schema_optionalKey(AutoMLDataSplitConfig),
      SecurityConfig: Schema_optionalKey(AutoMLSecurityConfig),
      AutoMLComputeConfig: Schema_optionalKey(AutoMLComputeConfig),
    }),
);

export type DescribeAutoMLJobV2Response =
  typeof DescribeAutoMLJobV2Response.Type;

export const DescribeClusterEventResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EventDetails: Schema_optionalKey(ClusterEventDetail),
    }),
);

export type DescribeClusterEventResponse =
  typeof DescribeClusterEventResponse.Type;

export const GetScalingConfigurationRecommendationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InferenceRecommendationsJobName: Schema_optionalKey(
        RecommendationJobName,
      ),
      RecommendationId: Schema_optionalKey(Schema_String),
      EndpointName: Schema_optionalKey(EndpointName),
      TargetCpuUtilizationPerCore: Schema_optionalKey(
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
      ScalingPolicyObjective: Schema_optionalKey(ScalingPolicyObjective),
      Metric: Schema_optionalKey(ScalingPolicyMetric),
      DynamicScalingConfiguration: Schema_optionalKey(
        DynamicScalingConfiguration,
      ),
    }),
  );

export type GetScalingConfigurationRecommendationResponse =
  typeof GetScalingConfigurationRecommendationResponse.Type;

export const CreateModelPackageInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelPackageName: Schema_optionalKey(EntityName),
    ModelPackageGroupName: Schema_optionalKey(ArnOrName),
    ModelPackageDescription: Schema_optionalKey(EntityDescription),
    ModelPackageRegistrationType: Schema_optionalKey(
      ModelPackageRegistrationType,
    ),
    InferenceSpecification: Schema_optionalKey(InferenceSpecification),
    ValidationSpecification: Schema_optionalKey(
      ModelPackageValidationSpecification,
    ),
    SourceAlgorithmSpecification: Schema_optionalKey(
      SourceAlgorithmSpecification,
    ),
    CertifyForMarketplace: Schema_optionalKey(Schema_Boolean),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    ModelApprovalStatus: Schema_optionalKey(ModelApprovalStatus),
    MetadataProperties: Schema_optionalKey(MetadataProperties),
    ModelMetrics: Schema_optionalKey(ModelMetrics),
    ClientToken: Schema_optionalKey(ClientToken),
    Domain: Schema_optionalKey(Schema_String),
    Task: Schema_optionalKey(Schema_String),
    SamplePayloadUrl: Schema_optionalKey(S3Uri),
    CustomerMetadataProperties: Schema_optionalKey(CustomerMetadataMap),
    DriftCheckBaselines: Schema_optionalKey(DriftCheckBaselines),
    AdditionalInferenceSpecifications: Schema_optionalKey(
      Schema_Array(AdditionalInferenceSpecificationDefinition).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(15),
      ),
    ),
    SkipModelValidation: Schema_optionalKey(SkipModelValidation),
    SourceUri: Schema_optionalKey(ModelPackageSourceUri),
    SecurityConfig: Schema_optionalKey(ModelPackageSecurityConfig),
    ModelCard: Schema_optionalKey(ModelPackageModelCard),
    ModelLifeCycle: Schema_optionalKey(ModelLifeCycle),
    ManagedStorageType: Schema_optionalKey(ManagedStorageType),
  }),
);

export type CreateModelPackageInput = typeof CreateModelPackageInput.Type;

export const DescribeModelPackageOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelPackageName: EntityName,
    ModelPackageGroupName: Schema_optionalKey(EntityName),
    ModelPackageVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ModelPackageRegistrationType: Schema_optionalKey(
      ModelPackageRegistrationType,
    ),
    ModelPackageArn: ModelPackageArn,
    ModelPackageDescription: Schema_optionalKey(EntityDescription),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    InferenceSpecification: Schema_optionalKey(InferenceSpecification),
    SourceAlgorithmSpecification: Schema_optionalKey(
      SourceAlgorithmSpecification,
    ),
    ValidationSpecification: Schema_optionalKey(
      ModelPackageValidationSpecification,
    ),
    ModelPackageStatus: ModelPackageStatus,
    ModelPackageStatusDetails: ModelPackageStatusDetails,
    CertifyForMarketplace: Schema_optionalKey(Schema_Boolean),
    ModelApprovalStatus: Schema_optionalKey(ModelApprovalStatus),
    CreatedBy: Schema_optionalKey(UserContext),
    MetadataProperties: Schema_optionalKey(MetadataProperties),
    ModelMetrics: Schema_optionalKey(ModelMetrics),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: Schema_optionalKey(UserContext),
    ApprovalDescription: Schema_optionalKey(ApprovalDescription),
    Domain: Schema_optionalKey(Schema_String),
    Task: Schema_optionalKey(Schema_String),
    SamplePayloadUrl: Schema_optionalKey(Schema_String),
    CustomerMetadataProperties: Schema_optionalKey(CustomerMetadataMap),
    DriftCheckBaselines: Schema_optionalKey(DriftCheckBaselines),
    AdditionalInferenceSpecifications: Schema_optionalKey(
      Schema_Array(AdditionalInferenceSpecificationDefinition).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(15),
      ),
    ),
    SkipModelValidation: Schema_optionalKey(SkipModelValidation),
    SourceUri: Schema_optionalKey(ModelPackageSourceUri),
    SecurityConfig: Schema_optionalKey(ModelPackageSecurityConfig),
    ModelCard: Schema_optionalKey(ModelPackageModelCard),
    ModelLifeCycle: Schema_optionalKey(ModelLifeCycle),
    ManagedStorageType: Schema_optionalKey(ManagedStorageType),
  }),
);

export type DescribeModelPackageOutput = typeof DescribeModelPackageOutput.Type;

export const BatchDescribeModelPackageOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModelPackageSummaries: Schema_optionalKey(ModelPackageSummaries),
      BatchDescribeModelPackageErrorMap: Schema_optionalKey(
        BatchDescribeModelPackageErrorMap,
      ),
    }),
);

export type BatchDescribeModelPackageOutput =
  typeof BatchDescribeModelPackageOutput.Type;

export const CreateAlgorithmInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AlgorithmName: EntityName,
    AlgorithmDescription: Schema_optionalKey(EntityDescription),
    TrainingSpecification: TrainingSpecification,
    InferenceSpecification: Schema_optionalKey(InferenceSpecification),
    ValidationSpecification: Schema_optionalKey(
      AlgorithmValidationSpecification,
    ),
    CertifyForMarketplace: Schema_optionalKey(Schema_Boolean),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateAlgorithmInput = typeof CreateAlgorithmInput.Type;

export const DescribeAlgorithmOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AlgorithmName: EntityName,
    AlgorithmArn: AlgorithmArn,
    AlgorithmDescription: Schema_optionalKey(EntityDescription),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    TrainingSpecification: TrainingSpecification,
    InferenceSpecification: Schema_optionalKey(InferenceSpecification),
    ValidationSpecification: Schema_optionalKey(
      AlgorithmValidationSpecification,
    ),
    AlgorithmStatus: AlgorithmStatus,
    AlgorithmStatusDetails: AlgorithmStatusDetails,
    ProductId: Schema_optionalKey(ProductId),
    CertifyForMarketplace: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DescribeAlgorithmOutput = typeof DescribeAlgorithmOutput.Type;

export const SearchResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Results: Schema_optionalKey(Schema_Array(SearchRecord)),
    NextToken: Schema_optionalKey(NextToken),
    TotalHits: Schema_optionalKey(TotalHits),
  }),
);

export type SearchResponse = typeof SearchResponse.Type;
