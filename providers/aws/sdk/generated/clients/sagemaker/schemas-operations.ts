// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { Function as Fn } from "effect";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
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
import { schemaPattern, schemaPattern_2 } from "./schemaPatterns.js";
import {
  AccessControlConfiguration,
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
  AliasOperations,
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
  AvailabilityZoneId,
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
  CapacityReservationArn,
  CapacityReservationDetail,
  CapacityReservationFilter,
  CapacityReservationInstanceUsage,
  CapacityReservationResourceAssociation,
  CapacityReservationSummary,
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
  ClusterOperationId,
  ClusterOperationScalingDetails,
  ClusterOperationSortBy,
  ClusterOperationStatus,
  ClusterOperationSummary,
  ClusterOperationType,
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
  CrossRegionTrafficConfig,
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
  DetailedObservabilityConfig,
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
  EndpointPolicyDocument,
  EndpointSortKey,
  EndpointStatus,
  EndpointSummary,
  EntityDescription,
  EntityName,
  ErrorInfo,
  EvaluationConfig,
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
  ExtensionArn,
  ExtensionConfigurationValues,
  ExtensionDetails,
  ExtensionHealth,
  ExtensionName,
  ExtensionNodeSummary,
  ExtensionSummary,
  ExtensionVersion,
  ExtensionVersionSummary,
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
  GlobalInferenceGatewayArn,
  GlobalInferenceGatewayClientToken,
  GlobalInferenceGatewayClusterArn,
  GlobalInferenceGatewayEndpointUrl,
  GlobalInferenceGatewayExecutionRoleArn,
  GlobalInferenceGatewayFailureReason,
  GlobalInferenceGatewayFilter,
  GlobalInferenceGatewayId,
  GlobalInferenceGatewayIdentifier,
  GlobalInferenceGatewayKubernetesNamespace,
  GlobalInferenceGatewayKubernetesResourceName,
  GlobalInferenceGatewayMember,
  GlobalInferenceGatewayMemberFilter,
  GlobalInferenceGatewayMemberStatus,
  GlobalInferenceGatewayMemberSummary,
  GlobalInferenceGatewayName,
  GlobalInferenceGatewayNextToken,
  GlobalInferenceGatewayRouting,
  GlobalInferenceGatewayStatus,
  GlobalInferenceGatewaySummary,
  GlobalInferenceGatewayVpcEndpointServiceName,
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
  InferenceRouterArn,
  InferenceRouterClientToken,
  InferenceRouterName,
  InferenceRouterStatus,
  InferenceRouterStatusReason,
  InferenceRouterSummary,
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
  LeaderboardArn,
  LeaderboardCandidateConfig,
  LeaderboardCandidateDisplayName,
  LeaderboardCandidateFilters,
  LeaderboardCandidateId,
  LeaderboardCandidateSummary,
  LeaderboardClientToken,
  LeaderboardDescription,
  LeaderboardEvaluationResult,
  LeaderboardLabelMap,
  LeaderboardName,
  LeaderboardRequiredMetric,
  LeaderboardSortBy,
  LeaderboardSortMetric,
  LeaderboardSortOrder,
  LeaderboardSummary,
  LeaderboardType,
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
  ModelMonitorClientToken,
  ModelMonitorConfigArn,
  ModelMonitorConfigName,
  ModelMonitorConfigNameOrArn,
  ModelMonitorConfigStatus,
  ModelMonitorConfigStatusReason,
  ModelMonitorConfigSummary,
  ModelMonitorCriteriaVersion,
  ModelMonitorExecutionFailureReason,
  ModelMonitorExecutionReasonCode,
  ModelMonitorExecutionStatus,
  ModelMonitorExecutionSummary,
  ModelMonitorScheduleConfig,
  ModelMonitorScorerStat,
  ModelMonitorTargetName,
  ModelMonitorTargetType,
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
  MonitoringSource,
  MonitoringStoppingCondition,
  MonitoringType,
  MoveClusterNodeLogicalIdsError,
  MoveClusterNodesError,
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
  PipelineManagedBy,
  PipelineName,
  PipelineNameOrArn,
  PipelineStatus,
  PipelineSummary,
  PipelineVersionAlias,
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
  ProjectConfig,
  ProjectConfigDetails,
  ProjectEntityName,
  ProjectId,
  ProjectSortBy,
  ProjectSortOrder,
  ProjectStatus,
  ProjectSummary,
  ProjectType,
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
  ResourceAssociation,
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
  RoutingTarget,
  S3Uri,
  SageMakerCapacityReservationId,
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
  TracingConfig,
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
    Struct({
      AuthorizedUrl: optionalKey(Schema_String),
    }),
  );

export type CreatePresignedDomainUrlResponse =
  typeof CreatePresignedDomainUrlResponse.Type;

export const CreatePresignedNotebookInstanceUrlOutput =
  CreatePresignedDomainUrlResponse;

export type CreatePresignedNotebookInstanceUrlOutput =
  typeof CreatePresignedNotebookInstanceUrlOutput.Type;

export const DeleteWorkteamResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Success: Schema_Boolean,
  }),
);

export type DeleteWorkteamResponse = typeof DeleteWorkteamResponse.Type;

export const DisableSagemakerServicecatalogPortfolioInput =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type DisableSagemakerServicecatalogPortfolioInput =
  typeof DisableSagemakerServicecatalogPortfolioInput.Type;

export const EnableSagemakerServicecatalogPortfolioInput =
  DisableSagemakerServicecatalogPortfolioInput;

export type EnableSagemakerServicecatalogPortfolioInput =
  typeof EnableSagemakerServicecatalogPortfolioInput.Type;

export const ExtendTrainingPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrainingPlanExtensionOfferingId: Schema_String,
  }),
);

export type ExtendTrainingPlanRequest = typeof ExtendTrainingPlanRequest.Type;

export const GetSagemakerServicecatalogPortfolioStatusInput =
  DisableSagemakerServicecatalogPortfolioInput;

export type GetSagemakerServicecatalogPortfolioStatusInput =
  typeof GetSagemakerServicecatalogPortfolioStatusInput.Type;

export const AddAssociationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceArn: optionalKey(AssociationEntityArn),
    DestinationArn: optionalKey(AssociationEntityArn),
  }),
);

export type AddAssociationResponse = typeof AddAssociationResponse.Type;

export const DeleteAssociationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceArn: AssociationEntityArn,
    DestinationArn: AssociationEntityArn,
  }),
);

export type DeleteAssociationRequest = typeof DeleteAssociationRequest.Type;

export const DeleteAssociationResponse = AddAssociationResponse;

export type DeleteAssociationResponse = typeof DeleteAssociationResponse.Type;

export const AddAssociationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceArn: AssociationEntityArn,
    DestinationArn: AssociationEntityArn,
    AssociationType: optionalKey(AssociationEdgeType),
  }),
);

export type AddAssociationRequest = typeof AddAssociationRequest.Type;

export const ResourceLimitExceeded = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(FailureReason),
  }),
);

export type ResourceLimitExceeded = typeof ResourceLimitExceeded.Type;

export const ResourceNotFound = ResourceLimitExceeded;

export type ResourceNotFound = typeof ResourceNotFound.Type;

export const ConflictException = ResourceLimitExceeded;

export type ConflictException = typeof ConflictException.Type;

export const ResourceInUse = ResourceLimitExceeded;

export type ResourceInUse = typeof ResourceInUse.Type;

export const ResourceAlreadyExists = ResourceLimitExceeded;

export type ResourceAlreadyExists = typeof ResourceAlreadyExists.Type;

export const CreateLeaderboardResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(LeaderboardArn),
  }),
);

export type CreateLeaderboardResponse = typeof CreateLeaderboardResponse.Type;

export const DeleteLeaderboardRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: LeaderboardArn,
  }),
);

export type DeleteLeaderboardRequest = typeof DeleteLeaderboardRequest.Type;

export const GetLeaderboardRequest = DeleteLeaderboardRequest;

export type GetLeaderboardRequest = typeof GetLeaderboardRequest.Type;

export const AddCandidateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CandidateId: optionalKey(LeaderboardCandidateId),
  }),
);

export type AddCandidateResponse = typeof AddCandidateResponse.Type;

export const DeleteCandidateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LeaderboardArn: LeaderboardArn,
    CandidateId: LeaderboardCandidateId,
  }),
);

export type DeleteCandidateRequest = typeof DeleteCandidateRequest.Type;

export const GetCandidateRequest = DeleteCandidateRequest;

export type GetCandidateRequest = typeof GetCandidateRequest.Type;

export const DeleteGlobalInferenceGatewayRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Identifier: GlobalInferenceGatewayIdentifier,
    }),
  );

export type DeleteGlobalInferenceGatewayRequest =
  typeof DeleteGlobalInferenceGatewayRequest.Type;

export const DescribeGlobalInferenceGatewayRequest =
  DeleteGlobalInferenceGatewayRequest;

export type DescribeGlobalInferenceGatewayRequest =
  typeof DescribeGlobalInferenceGatewayRequest.Type;

export const AddInferenceGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: GlobalInferenceGatewayIdentifier,
    ClusterArn: GlobalInferenceGatewayClusterArn,
    Namespace: GlobalInferenceGatewayKubernetesNamespace,
    Name: GlobalInferenceGatewayKubernetesResourceName,
  }),
);

export type AddInferenceGatewayRequest = typeof AddInferenceGatewayRequest.Type;

export const RemoveInferenceGatewayRequest = AddInferenceGatewayRequest;

export type RemoveInferenceGatewayRequest =
  typeof RemoveInferenceGatewayRequest.Type;

export const DeleteGlobalInferenceGatewayResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(GlobalInferenceGatewayArn),
      Id: optionalKey(GlobalInferenceGatewayId),
      Name: optionalKey(GlobalInferenceGatewayName),
    }),
  );

export type DeleteGlobalInferenceGatewayResponse =
  typeof DeleteGlobalInferenceGatewayResponse.Type;

export const AssociateTrialComponentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TrialComponentName: ExperimentEntityName,
      TrialName: ExperimentEntityName,
    }),
);

export type AssociateTrialComponentRequest =
  typeof AssociateTrialComponentRequest.Type;

export const DeleteActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionName: ExperimentEntityName,
  }),
);

export type DeleteActionRequest = typeof DeleteActionRequest.Type;

export const DeleteExperimentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExperimentName: ExperimentEntityName,
  }),
);

export type DeleteExperimentRequest = typeof DeleteExperimentRequest.Type;

export const DeleteTrialRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrialName: ExperimentEntityName,
  }),
);

export type DeleteTrialRequest = typeof DeleteTrialRequest.Type;

export const DeleteTrialComponentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TrialComponentName: ExperimentEntityName,
    }),
);

export type DeleteTrialComponentRequest =
  typeof DeleteTrialComponentRequest.Type;

export const DescribeExperimentRequest = DeleteExperimentRequest;

export type DescribeExperimentRequest = typeof DescribeExperimentRequest.Type;

export const DescribeLineageGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
  Struct({
    TrialName: ExperimentEntityName,
    DisplayName: optionalKey(ExperimentEntityName),
  }),
);

export type UpdateTrialRequest = typeof UpdateTrialRequest.Type;

export const CreateTrialComponentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TrialComponentArn: optionalKey(TrialComponentArn),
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
    Struct({
      TrialComponentArn: optionalKey(TrialComponentArn),
      TrialArn: optionalKey(TrialArn),
    }),
);

export type AssociateTrialComponentResponse =
  typeof AssociateTrialComponentResponse.Type;

export const CreateTrialResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrialArn: optionalKey(TrialArn),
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
  Struct({
    ClusterName: ClusterNameOrArn,
  }),
);

export type DeleteClusterRequest = typeof DeleteClusterRequest.Type;

export const DescribeClusterRequest = DeleteClusterRequest;

export type DescribeClusterRequest = typeof DescribeClusterRequest.Type;

export const AttachClusterNodeNetworkInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterName: ClusterNameOrArn,
      NodeId: ClusterNodeId,
      NetworkInterfaceId: ClusterNetworkInterfaceId,
    }),
  );

export type AttachClusterNodeNetworkInterfaceRequest =
  typeof AttachClusterNodeNetworkInterfaceRequest.Type;

export const CreateClusterResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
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
    Struct({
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
    Struct({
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
    Struct({
      ClusterName: ClusterNameOrArn,
      NodeIds: optionalKey(
        Schema_Array(ClusterNodeId).check(isMinLength(1), isMaxLength(3000)),
      ),
      NodeLogicalIds: optionalKey(
        Schema_Array(ClusterNodeLogicalId).check(
          isMinLength(1),
          isMaxLength(99),
        ),
      ),
    }),
);

export type BatchDeleteClusterNodesRequest =
  typeof BatchDeleteClusterNodesRequest.Type;

export const BatchRebootClusterNodesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterName: ClusterNameOrArn,
      NodeIds: optionalKey(
        Schema_Array(ClusterNodeId).check(isMinLength(1), isMaxLength(25)),
      ),
      NodeLogicalIds: optionalKey(
        Schema_Array(ClusterNodeLogicalId).check(
          isMinLength(1),
          isMaxLength(25),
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
  Struct({
    ClusterName: ClusterNameOrArn,
    NodeId: optionalKey(ClusterNodeId),
    NodeLogicalId: optionalKey(ClusterNodeLogicalId),
  }),
);

export type DescribeClusterNodeRequest = typeof DescribeClusterNodeRequest.Type;

export const BatchDescribeModelPackageInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelPackageArnList: Schema_Array(ModelPackageArn).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
);

export type BatchDescribeModelPackageInput =
  typeof BatchDescribeModelPackageInput.Type;

export const CreateModelPackageOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelPackageArn: ModelPackageArn,
  }),
);

export type CreateModelPackageOutput = typeof CreateModelPackageOutput.Type;

export const UpdateModelPackageOutput = CreateModelPackageOutput;

export type UpdateModelPackageOutput = typeof UpdateModelPackageOutput.Type;

export const DeleteAIBenchmarkJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AIBenchmarkJobName: AIEntityName,
    }),
);

export type DeleteAIBenchmarkJobRequest =
  typeof DeleteAIBenchmarkJobRequest.Type;

export const DeleteAIRecommendationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AIRecommendationJobName: AIEntityName,
    }),
  );

export type DeleteAIRecommendationJobRequest =
  typeof DeleteAIRecommendationJobRequest.Type;

export const DeleteAIWorkloadConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      AIBenchmarkJobArn: AIBenchmarkJobArn,
    }),
);

export type CreateAIBenchmarkJobResponse =
  typeof CreateAIBenchmarkJobResponse.Type;

export const DeleteAIBenchmarkJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AIBenchmarkJobArn: optionalKey(AIBenchmarkJobArn),
    }),
);

export type DeleteAIBenchmarkJobResponse =
  typeof DeleteAIBenchmarkJobResponse.Type;

export const StopAIBenchmarkJobResponse = CreateAIBenchmarkJobResponse;

export type StopAIBenchmarkJobResponse = typeof StopAIBenchmarkJobResponse.Type;

export const CreateAIRecommendationJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AIRecommendationJobArn: AIRecommendationJobArn,
    }),
  );

export type CreateAIRecommendationJobResponse =
  typeof CreateAIRecommendationJobResponse.Type;

export const DeleteAIRecommendationJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AIRecommendationJobArn: optionalKey(AIRecommendationJobArn),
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
    Struct({
      AIWorkloadConfigArn: AIWorkloadConfigArn,
    }),
);

export type CreateAIWorkloadConfigResponse =
  typeof CreateAIWorkloadConfigResponse.Type;

export const DeleteAIWorkloadConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AIWorkloadConfigArn: optionalKey(AIWorkloadConfigArn),
    }),
);

export type DeleteAIWorkloadConfigResponse =
  typeof DeleteAIWorkloadConfigResponse.Type;

export const UpdateExperimentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExperimentName: ExperimentEntityName,
    DisplayName: optionalKey(ExperimentEntityName),
    Description: optionalKey(ExperimentDescription),
  }),
);

export type UpdateExperimentRequest = typeof UpdateExperimentRequest.Type;

export const CreateActionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionArn: optionalKey(ActionArn),
  }),
);

export type CreateActionResponse = typeof CreateActionResponse.Type;

export const DeleteActionResponse = CreateActionResponse;

export type DeleteActionResponse = typeof DeleteActionResponse.Type;

export const UpdateActionResponse = CreateActionResponse;

export type UpdateActionResponse = typeof UpdateActionResponse.Type;

export const DeleteAlgorithmInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlgorithmName: EntityName,
  }),
);

export type DeleteAlgorithmInput = typeof DeleteAlgorithmInput.Type;

export const DeleteCodeRepositoryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CodeRepositoryName: EntityName,
  }),
);

export type DeleteCodeRepositoryInput = typeof DeleteCodeRepositoryInput.Type;

export const DeleteCompilationJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CompilationJobName: EntityName,
    }),
);

export type DeleteCompilationJobRequest =
  typeof DeleteCompilationJobRequest.Type;

export const DeleteDeviceFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeviceFleetName: EntityName,
  }),
);

export type DeleteDeviceFleetRequest = typeof DeleteDeviceFleetRequest.Type;

export const DeleteEdgeDeploymentPlanRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EdgeDeploymentPlanName: EntityName,
    }),
);

export type DeleteEdgeDeploymentPlanRequest =
  typeof DeleteEdgeDeploymentPlanRequest.Type;

export const DeleteEdgeDeploymentStageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EdgeDeploymentPlanName: EntityName,
      StageName: EntityName,
    }),
  );

export type DeleteEdgeDeploymentStageRequest =
  typeof DeleteEdgeDeploymentStageRequest.Type;

export const DeleteModelCardRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelCardName: EntityName,
  }),
);

export type DeleteModelCardRequest = typeof DeleteModelCardRequest.Type;

export const DeleteModelPackageGroupPolicyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ModelPackageGroupName: EntityName,
    }),
  );

export type DeleteModelPackageGroupPolicyInput =
  typeof DeleteModelPackageGroupPolicyInput.Type;

export const DeleteOptimizationJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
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
  Struct({
    AlgorithmArn: AlgorithmArn,
  }),
);

export type CreateAlgorithmOutput = typeof CreateAlgorithmOutput.Type;

export const DescribeDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainId: DomainId,
  }),
);

export type DescribeDomainRequest = typeof DescribeDomainRequest.Type;

export const DeleteUserProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainId: DomainId,
    UserProfileName: UserProfileName,
  }),
);

export type DeleteUserProfileRequest = typeof DeleteUserProfileRequest.Type;

export const DescribeUserProfileRequest = DeleteUserProfileRequest;

export type DescribeUserProfileRequest = typeof DescribeUserProfileRequest.Type;

export const DeleteSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainId: DomainId,
    SpaceName: SpaceName,
  }),
);

export type DeleteSpaceRequest = typeof DeleteSpaceRequest.Type;

export const DescribeSpaceRequest = DeleteSpaceRequest;

export type DescribeSpaceRequest = typeof DescribeSpaceRequest.Type;

export const DeleteAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainId: DomainId,
    UserProfileName: optionalKey(UserProfileName),
    SpaceName: optionalKey(SpaceName),
    AppType: AppType,
    AppName: AppName,
  }),
);

export type DeleteAppRequest = typeof DeleteAppRequest.Type;

export const DescribeAppRequest = DeleteAppRequest;

export type DescribeAppRequest = typeof DescribeAppRequest.Type;

export const CreateAppResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppArn: optionalKey(AppArn),
  }),
);

export type CreateAppResponse = typeof CreateAppResponse.Type;

export const DeleteAppImageConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      AppImageConfigArn: optionalKey(AppImageConfigArn),
    }),
);

export type CreateAppImageConfigResponse =
  typeof CreateAppImageConfigResponse.Type;

export const UpdateAppImageConfigResponse = CreateAppImageConfigResponse;

export type UpdateAppImageConfigResponse =
  typeof UpdateAppImageConfigResponse.Type;

export const CreateArtifactResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArtifactArn: optionalKey(ArtifactArn),
  }),
);

export type CreateArtifactResponse = typeof CreateArtifactResponse.Type;

export const DeleteArtifactResponse = CreateArtifactResponse;

export type DeleteArtifactResponse = typeof DeleteArtifactResponse.Type;

export const DescribeArtifactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArtifactArn: ArtifactArn,
  }),
);

export type DescribeArtifactRequest = typeof DescribeArtifactRequest.Type;

export const UpdateArtifactResponse = CreateArtifactResponse;

export type UpdateArtifactResponse = typeof UpdateArtifactResponse.Type;

export const DescribeAutoMLJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoMLJobName: AutoMLJobName,
  }),
);

export type DescribeAutoMLJobRequest = typeof DescribeAutoMLJobRequest.Type;

export const DescribeAutoMLJobV2Request = DescribeAutoMLJobRequest;

export type DescribeAutoMLJobV2Request = typeof DescribeAutoMLJobV2Request.Type;

export const StopAutoMLJobRequest = DescribeAutoMLJobRequest;

export type StopAutoMLJobRequest = typeof StopAutoMLJobRequest.Type;

export const CreateAutoMLJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoMLJobArn: AutoMLJobArn,
  }),
);

export type CreateAutoMLJobResponse = typeof CreateAutoMLJobResponse.Type;

export const CreateAutoMLJobV2Response = CreateAutoMLJobResponse;

export type CreateAutoMLJobV2Response = typeof CreateAutoMLJobV2Response.Type;

export const CreateClusterExtensionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ExtensionArn: ExtensionArn,
    }),
);

export type CreateClusterExtensionResponse =
  typeof CreateClusterExtensionResponse.Type;

export const DeleteClusterExtensionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterArn: ClusterArn,
      ExtensionArn: ExtensionArn,
    }),
);

export type DeleteClusterExtensionRequest =
  typeof DeleteClusterExtensionRequest.Type;

export const DeleteClusterExtensionResponse = CreateClusterExtensionResponse;

export type DeleteClusterExtensionResponse =
  typeof DeleteClusterExtensionResponse.Type;

export const DescribeClusterExtensionRequest = DeleteClusterExtensionRequest;

export type DescribeClusterExtensionRequest =
  typeof DescribeClusterExtensionRequest.Type;

export const UpdateClusterExtensionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterArn: ClusterArn,
      ExtensionArn: ExtensionArn,
      ExtensionVersion: optionalKey(ExtensionVersion),
      ConfigurationValues: optionalKey(ExtensionConfigurationValues),
      ClientToken: optionalKey(
        Schema_String.check(isMaxCodePoints(64), schemaPattern),
      ),
    }),
);

export type UpdateClusterExtensionRequest =
  typeof UpdateClusterExtensionRequest.Type;

export const UpdateClusterExtensionResponse = CreateClusterExtensionResponse;

export type UpdateClusterExtensionResponse =
  typeof UpdateClusterExtensionResponse.Type;

export const UpdateClusterSchedulerConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterSchedulerConfigArn: ClusterSchedulerConfigArn,
      ClusterSchedulerConfigVersion: Schema_Number.annotate({
        format: "int32",
      }).check(isInt()),
    }),
  );

export type UpdateClusterSchedulerConfigResponse =
  typeof UpdateClusterSchedulerConfigResponse.Type;

export const CreateClusterSchedulerConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterSchedulerConfigArn: ClusterSchedulerConfigArn,
      ClusterSchedulerConfigId: ClusterSchedulerConfigId,
    }),
  );

export type CreateClusterSchedulerConfigResponse =
  typeof CreateClusterSchedulerConfigResponse.Type;

export const DeleteClusterSchedulerConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterSchedulerConfigId: ClusterSchedulerConfigId,
    }),
  );

export type DeleteClusterSchedulerConfigRequest =
  typeof DeleteClusterSchedulerConfigRequest.Type;

export const DescribeClusterSchedulerConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterSchedulerConfigId: ClusterSchedulerConfigId,
      ClusterSchedulerConfigVersion: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
  );

export type DescribeClusterSchedulerConfigRequest =
  typeof DescribeClusterSchedulerConfigRequest.Type;

export const CreateCodeRepositoryOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CodeRepositoryArn: CodeRepositoryArn,
  }),
);

export type CreateCodeRepositoryOutput = typeof CreateCodeRepositoryOutput.Type;

export const UpdateCodeRepositoryOutput = CreateCodeRepositoryOutput;

export type UpdateCodeRepositoryOutput = typeof UpdateCodeRepositoryOutput.Type;

export const CreateCompilationJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CompilationJobArn: CompilationJobArn,
    }),
);

export type CreateCompilationJobResponse =
  typeof CreateCompilationJobResponse.Type;

export const UpdateComputeQuotaResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ComputeQuotaArn: ComputeQuotaArn,
    ComputeQuotaVersion: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
    ),
  }),
);

export type UpdateComputeQuotaResponse = typeof UpdateComputeQuotaResponse.Type;

export const CreateComputeQuotaResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ComputeQuotaArn: ComputeQuotaArn,
    ComputeQuotaId: ComputeQuotaId,
  }),
);

export type CreateComputeQuotaResponse = typeof CreateComputeQuotaResponse.Type;

export const DeleteComputeQuotaRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ComputeQuotaId: ComputeQuotaId,
  }),
);

export type DeleteComputeQuotaRequest = typeof DeleteComputeQuotaRequest.Type;

export const DescribeComputeQuotaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ComputeQuotaId: ComputeQuotaId,
      ComputeQuotaVersion: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
);

export type DescribeComputeQuotaRequest =
  typeof DescribeComputeQuotaRequest.Type;

export const DeleteContextRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContextName: ContextName,
  }),
);

export type DeleteContextRequest = typeof DeleteContextRequest.Type;

export const CreateContextResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContextArn: optionalKey(ContextArn),
  }),
);

export type CreateContextResponse = typeof CreateContextResponse.Type;

export const DeleteContextResponse = CreateContextResponse;

export type DeleteContextResponse = typeof DeleteContextResponse.Type;

export const UpdateContextResponse = CreateContextResponse;

export type UpdateContextResponse = typeof UpdateContextResponse.Type;

export const DeleteDataQualityJobDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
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
  Struct({
    DomainArn: optionalKey(DomainArn),
  }),
);

export type UpdateDomainResponse = typeof UpdateDomainResponse.Type;

export const CreateDomainResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainArn: optionalKey(DomainArn),
    DomainId: optionalKey(DomainId),
    Url: optionalKey(String1024),
  }),
);

export type CreateDomainResponse = typeof CreateDomainResponse.Type;

export const CreateEdgeDeploymentPlanResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EdgeDeploymentPlanArn: EdgeDeploymentPlanArn,
    }),
  );

export type CreateEdgeDeploymentPlanResponse =
  typeof CreateEdgeDeploymentPlanResponse.Type;

export const DeleteEndpointInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointName: EndpointName,
  }),
);

export type DeleteEndpointInput = typeof DeleteEndpointInput.Type;

export const DeleteEndpointPolicyRequest = DeleteEndpointInput;

export type DeleteEndpointPolicyRequest =
  typeof DeleteEndpointPolicyRequest.Type;

export const DescribeEndpointInput = DeleteEndpointInput;

export type DescribeEndpointInput = typeof DescribeEndpointInput.Type;

export const GetEndpointPolicyRequest = DeleteEndpointInput;

export type GetEndpointPolicyRequest = typeof GetEndpointPolicyRequest.Type;

export const DeleteEndpointConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointConfigName: EndpointConfigName,
  }),
);

export type DeleteEndpointConfigInput = typeof DeleteEndpointConfigInput.Type;

export const DescribeEndpointConfigInput = DeleteEndpointConfigInput;

export type DescribeEndpointConfigInput =
  typeof DescribeEndpointConfigInput.Type;

export const CreateEndpointOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointArn: EndpointArn,
  }),
);

export type CreateEndpointOutput = typeof CreateEndpointOutput.Type;

export const PutEndpointPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointArn: optionalKey(EndpointArn),
  }),
);

export type PutEndpointPolicyResponse = typeof PutEndpointPolicyResponse.Type;

export const UpdateEndpointOutput = CreateEndpointOutput;

export type UpdateEndpointOutput = typeof UpdateEndpointOutput.Type;

export const UpdateEndpointWeightsAndCapacitiesOutput = CreateEndpointOutput;

export type UpdateEndpointWeightsAndCapacitiesOutput =
  typeof UpdateEndpointWeightsAndCapacitiesOutput.Type;

export const CreateEndpointConfigOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointConfigArn: EndpointConfigArn,
  }),
);

export type CreateEndpointConfigOutput = typeof CreateEndpointConfigOutput.Type;

export const CreateExperimentResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExperimentArn: optionalKey(ExperimentArn),
  }),
);

export type CreateExperimentResponse = typeof CreateExperimentResponse.Type;

export const DeleteExperimentResponse = CreateExperimentResponse;

export type DeleteExperimentResponse = typeof DeleteExperimentResponse.Type;

export const UpdateExperimentResponse = CreateExperimentResponse;

export type UpdateExperimentResponse = typeof UpdateExperimentResponse.Type;

export const DeleteFeatureGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FeatureGroupName: FeatureGroupName,
  }),
);

export type DeleteFeatureGroupRequest = typeof DeleteFeatureGroupRequest.Type;

export const CreateFeatureGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FeatureGroupArn: FeatureGroupArn,
  }),
);

export type CreateFeatureGroupResponse = typeof CreateFeatureGroupResponse.Type;

export const UpdateFeatureGroupResponse = CreateFeatureGroupResponse;

export type UpdateFeatureGroupResponse = typeof UpdateFeatureGroupResponse.Type;

export const DeleteFlowDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      FlowDefinitionArn: FlowDefinitionArn,
    }),
);

export type CreateFlowDefinitionResponse =
  typeof CreateFlowDefinitionResponse.Type;

export const CreateHubResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HubArn: HubArn,
  }),
);

export type CreateHubResponse = typeof CreateHubResponse.Type;

export const UpdateHubResponse = CreateHubResponse;

export type UpdateHubResponse = typeof UpdateHubResponse.Type;

export const DeleteHubRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HubName: HubNameOrArn,
  }),
);

export type DeleteHubRequest = typeof DeleteHubRequest.Type;

export const DescribeHubRequest = DeleteHubRequest;

export type DescribeHubRequest = typeof DescribeHubRequest.Type;

export const UpdateHubRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HubName: HubNameOrArn,
    HubDescription: optionalKey(HubDescription),
    HubDisplayName: optionalKey(HubDisplayName),
    HubSearchKeywords: optionalKey(
      Schema_Array(HubSearchKeyword).check(isMinLength(0), isMaxLength(50)),
    ),
  }),
);

export type UpdateHubRequest = typeof UpdateHubRequest.Type;

export const DeleteHubContentReferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HubName: HubNameOrArn,
      HubContentType: HubContentType,
      HubContentName: HubContentName,
    }),
  );

export type DeleteHubContentReferenceRequest =
  typeof DeleteHubContentReferenceRequest.Type;

export const DeleteHubContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HubName: HubNameOrArn,
    HubContentType: HubContentType,
    HubContentName: HubContentName,
    HubContentVersion: HubContentVersion,
  }),
);

export type DeleteHubContentRequest = typeof DeleteHubContentRequest.Type;

export const DescribeHubContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HubName: HubNameOrArn,
    HubContentType: HubContentType,
    HubContentName: HubContentName,
    HubContentVersion: optionalKey(HubContentVersion),
  }),
);

export type DescribeHubContentRequest = typeof DescribeHubContentRequest.Type;

export const UpdateHubContentReferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HubName: HubNameOrArn,
      HubContentName: HubContentName,
      HubContentType: HubContentType,
      MinVersion: optionalKey(HubContentVersion),
    }),
  );

export type UpdateHubContentReferenceRequest =
  typeof UpdateHubContentReferenceRequest.Type;

export const DescribeDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    DeviceName: EntityName,
    DeviceFleetName: EntityName,
  }),
);

export type DescribeDeviceRequest = typeof DescribeDeviceRequest.Type;

export const DescribeEdgeDeploymentPlanRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EdgeDeploymentPlanName: EntityName,
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    }),
  );

export type DescribeEdgeDeploymentPlanRequest =
  typeof DescribeEdgeDeploymentPlanRequest.Type;

export const ListClusterExtensionVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ExtensionName: ExtensionName,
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

export type ListClusterExtensionVersionsRequest =
  typeof ListClusterExtensionVersionsRequest.Type;

export const ListClusterExtensionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterArn: ClusterArn,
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
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type ListClusterExtensionsRequest =
  typeof ListClusterExtensionsRequest.Type;

export const ListDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    LatestHeartbeatAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ModelName: optionalKey(EntityName),
    DeviceFleetName: optionalKey(EntityName),
  }),
);

export type ListDevicesRequest = typeof ListDevicesRequest.Type;

export const ListDomainsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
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

export type ListDomainsRequest = typeof ListDomainsRequest.Type;

export const ListInferenceRoutersInput = /* @__PURE__ */ initializeSchema(() =>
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

export type ListInferenceRoutersInput = typeof ListInferenceRoutersInput.Type;

export const ListLeaderboardsRequest = ListInferenceRoutersInput;

export type ListLeaderboardsRequest = typeof ListLeaderboardsRequest.Type;

export const ListPartnerAppsRequest = ListInferenceRoutersInput;

export type ListPartnerAppsRequest = typeof ListPartnerAppsRequest.Type;

export const ListStageDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    EdgeDeploymentPlanName: EntityName,
    ExcludeDevicesDeployedInOtherStage: optionalKey(Schema_Boolean),
    StageName: EntityName,
  }),
);

export type ListStageDevicesRequest = typeof ListStageDevicesRequest.Type;

export const ListTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArn,
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
      ),
    ),
  }),
);

export type ListTagsInput = typeof ListTagsInput.Type;

export const CreateHubContentReferenceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
  Struct({
    HumanTaskUiName: HumanTaskUiName,
  }),
);

export type DeleteHumanTaskUiRequest = typeof DeleteHumanTaskUiRequest.Type;

export const DescribeHumanTaskUiRequest = DeleteHumanTaskUiRequest;

export type DescribeHumanTaskUiRequest = typeof DescribeHumanTaskUiRequest.Type;

export const CreateHumanTaskUiResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HumanTaskUiArn: HumanTaskUiArn,
  }),
);

export type CreateHumanTaskUiResponse = typeof CreateHumanTaskUiResponse.Type;

export const DeleteHyperParameterTuningJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      HyperParameterTuningJobArn: HyperParameterTuningJobArn,
    }),
  );

export type CreateHyperParameterTuningJobResponse =
  typeof CreateHyperParameterTuningJobResponse.Type;

export const DeleteImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImageName: ImageName,
  }),
);

export type DeleteImageRequest = typeof DeleteImageRequest.Type;

export const DescribeImageRequest = DeleteImageRequest;

export type DescribeImageRequest = typeof DescribeImageRequest.Type;

export const CreateImageResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImageArn: optionalKey(ImageArn),
  }),
);

export type CreateImageResponse = typeof CreateImageResponse.Type;

export const UpdateImageResponse = CreateImageResponse;

export type UpdateImageResponse = typeof UpdateImageResponse.Type;

export const DeleteImageVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImageName: ImageName,
    Version: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Alias: optionalKey(SageMakerImageVersionAlias),
  }),
);

export type DeleteImageVersionRequest = typeof DeleteImageVersionRequest.Type;

export const DescribeImageVersionRequest = DeleteImageVersionRequest;

export type DescribeImageVersionRequest =
  typeof DescribeImageVersionRequest.Type;

export const ListAliasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImageName: ImageName,
    Alias: optionalKey(SageMakerImageVersionAlias),
    Version: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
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

export type ListAliasesRequest = typeof ListAliasesRequest.Type;

export const ListAliasesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SageMakerImageVersionAliases: optionalKey(
      Schema_Array(SageMakerImageVersionAlias),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListAliasesResponse = typeof ListAliasesResponse.Type;

export const CreateImageVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BaseImage: ImageBaseImage,
    ClientToken: ClientToken,
    ImageName: ImageName,
    Aliases: optionalKey(Schema_Array(SageMakerImageVersionAlias)),
    VendorGuidance: optionalKey(VendorGuidance),
    JobType: optionalKey(JobType),
    MLFramework: optionalKey(MLFramework),
    ProgrammingLang: optionalKey(ProgrammingLang),
    Processor: optionalKey(Processor),
    Horovod: optionalKey(Schema_Boolean),
    ReleaseNotes: optionalKey(ReleaseNotes),
  }),
);

export type CreateImageVersionRequest = typeof CreateImageVersionRequest.Type;

export const UpdateImageVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImageName: ImageName,
    Alias: optionalKey(SageMakerImageVersionAlias),
    Version: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    AliasesToAdd: optionalKey(Schema_Array(SageMakerImageVersionAlias)),
    AliasesToDelete: optionalKey(Schema_Array(SageMakerImageVersionAlias)),
    VendorGuidance: optionalKey(VendorGuidance),
    JobType: optionalKey(JobType),
    MLFramework: optionalKey(MLFramework),
    ProgrammingLang: optionalKey(ProgrammingLang),
    Processor: optionalKey(Processor),
    Horovod: optionalKey(Schema_Boolean),
    ReleaseNotes: optionalKey(ReleaseNotes),
  }),
);

export type UpdateImageVersionRequest = typeof UpdateImageVersionRequest.Type;

export const CreateImageVersionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImageVersionArn: optionalKey(ImageVersionArn),
  }),
);

export type CreateImageVersionResponse = typeof CreateImageVersionResponse.Type;

export const UpdateImageVersionResponse = CreateImageVersionResponse;

export type UpdateImageVersionResponse = typeof UpdateImageVersionResponse.Type;

export const DeleteInferenceComponentInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      InferenceComponentName: InferenceComponentName,
      DesiredRuntimeConfig: InferenceComponentRuntimeConfig,
    }),
  );

export type UpdateInferenceComponentRuntimeConfigInput =
  typeof UpdateInferenceComponentRuntimeConfigInput.Type;

export const CreateInferenceComponentOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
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
    Struct({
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
    Struct({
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
    Struct({
      JobArn: RecommendationJobArn,
    }),
  );

export type CreateInferenceRecommendationsJobResponse =
  typeof CreateInferenceRecommendationsJobResponse.Type;

export const DeleteInferenceRouterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InferenceRouterName: InferenceRouterName,
  }),
);

export type DeleteInferenceRouterInput = typeof DeleteInferenceRouterInput.Type;

export const DescribeInferenceRouterInput = DeleteInferenceRouterInput;

export type DescribeInferenceRouterInput =
  typeof DescribeInferenceRouterInput.Type;

export const CreateInferenceRouterOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InferenceRouterArn: InferenceRouterArn,
    }),
);

export type CreateInferenceRouterOutput =
  typeof CreateInferenceRouterOutput.Type;

export const UpdateInferenceRouterOutput = CreateInferenceRouterOutput;

export type UpdateInferenceRouterOutput =
  typeof UpdateInferenceRouterOutput.Type;

export const DeleteJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: JobName,
    JobCategory: JobCategory,
  }),
);

export type DeleteJobRequest = typeof DeleteJobRequest.Type;

export const DescribeJobRequest = DeleteJobRequest;

export type DescribeJobRequest = typeof DescribeJobRequest.Type;

export const ListJobSchemaVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobCategory: JobCategory,
      NextToken: optionalKey(NextToken),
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

export type ListJobSchemaVersionsRequest =
  typeof ListJobSchemaVersionsRequest.Type;

export const StopJobRequest = DeleteJobRequest;

export type StopJobRequest = typeof StopJobRequest.Type;

export const DescribeJobSchemaVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobCategory: JobCategory,
      JobConfigSchemaVersion: optionalKey(JobSchemaVersion),
    }),
);

export type DescribeJobSchemaVersionRequest =
  typeof DescribeJobSchemaVersionRequest.Type;

export const DescribeJobSchemaVersionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobCategory: JobCategory,
      JobConfigSchemaVersion: JobSchemaVersion,
      JobConfigSchema: JobConfigDocument,
    }),
  );

export type DescribeJobSchemaVersionResponse =
  typeof DescribeJobSchemaVersionResponse.Type;

export const CreateJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobArn: JobArn,
  }),
);

export type CreateJobResponse = typeof CreateJobResponse.Type;

export const DescribeLabelingJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LabelingJobName: LabelingJobName,
  }),
);

export type DescribeLabelingJobRequest = typeof DescribeLabelingJobRequest.Type;

export const StopLabelingJobRequest = DescribeLabelingJobRequest;

export type StopLabelingJobRequest = typeof StopLabelingJobRequest.Type;

export const CreateLabelingJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LabelingJobArn: LabelingJobArn,
  }),
);

export type CreateLabelingJobResponse = typeof CreateLabelingJobResponse.Type;

export const CreateMlflowAppResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(MlflowAppArn),
  }),
);

export type CreateMlflowAppResponse = typeof CreateMlflowAppResponse.Type;

export const CreatePresignedMlflowAppUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: MlflowAppArn,
      ExpiresInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
      SessionExpirationDurationInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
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

export type CreatePresignedMlflowAppUrlRequest =
  typeof CreatePresignedMlflowAppUrlRequest.Type;

export const DeleteMlflowAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: MlflowAppArn,
  }),
);

export type DeleteMlflowAppRequest = typeof DeleteMlflowAppRequest.Type;

export const DeleteMlflowAppResponse = CreateMlflowAppResponse;

export type DeleteMlflowAppResponse = typeof DeleteMlflowAppResponse.Type;

export const DescribeMlflowAppRequest = DeleteMlflowAppRequest;

export type DescribeMlflowAppRequest = typeof DescribeMlflowAppRequest.Type;

export const UpdateMlflowAppResponse = CreateMlflowAppResponse;

export type UpdateMlflowAppResponse = typeof UpdateMlflowAppResponse.Type;

export const CreatePresignedMlflowTrackingServerUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrackingServerName: TrackingServerName,
      ExpiresInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
      SessionExpirationDurationInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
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

export type CreatePresignedMlflowTrackingServerUrlRequest =
  typeof CreatePresignedMlflowTrackingServerUrlRequest.Type;

export const DeleteMlflowTrackingServerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      TrackingServerName: TrackingServerName,
      ArtifactStoreUri: optionalKey(S3Uri),
      TrackingServerSize: optionalKey(TrackingServerSize),
      AutomaticModelRegistration: optionalKey(Schema_Boolean),
      WeeklyMaintenanceWindowStart: optionalKey(WeeklyMaintenanceWindowStart),
      S3BucketOwnerAccountId: optionalKey(AccountId),
      S3BucketOwnerVerification: optionalKey(Schema_Boolean),
    }),
  );

export type UpdateMlflowTrackingServerRequest =
  typeof UpdateMlflowTrackingServerRequest.Type;

export const CreateMlflowTrackingServerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrackingServerArn: optionalKey(TrackingServerArn),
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
  Struct({
    ModelName: ModelName,
  }),
);

export type DeleteModelInput = typeof DeleteModelInput.Type;

export const DescribeModelInput = DeleteModelInput;

export type DescribeModelInput = typeof DescribeModelInput.Type;

export const CreateModelOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelArn: ModelArn,
  }),
);

export type CreateModelOutput = typeof CreateModelOutput.Type;

export const CreateModelCardResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelCardArn: ModelCardArn,
  }),
);

export type CreateModelCardResponse = typeof CreateModelCardResponse.Type;

export const UpdateModelCardResponse = CreateModelCardResponse;

export type UpdateModelCardResponse = typeof UpdateModelCardResponse.Type;

export const UpdateModelCardRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelCardName: ModelCardNameOrArn,
    Content: optionalKey(ModelCardContent),
    ModelCardStatus: optionalKey(ModelCardStatus),
  }),
);

export type UpdateModelCardRequest = typeof UpdateModelCardRequest.Type;

export const CreateModelCardExportJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ModelCardExportJobArn: ModelCardExportJobArn,
    }),
  );

export type CreateModelCardExportJobResponse =
  typeof CreateModelCardExportJobResponse.Type;

export const DescribeModelCardExportJobRequest =
  CreateModelCardExportJobResponse;

export type DescribeModelCardExportJobRequest =
  typeof DescribeModelCardExportJobRequest.Type;

export const CreateModelMonitorConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ModelMonitorConfigArn: ModelMonitorConfigArn,
    }),
  );

export type CreateModelMonitorConfigResponse =
  typeof CreateModelMonitorConfigResponse.Type;

export const DeleteModelPackageGroupInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelPackageGroupName: ArnOrName,
    }),
);

export type DeleteModelPackageGroupInput =
  typeof DeleteModelPackageGroupInput.Type;

export const DescribeAlgorithmInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlgorithmName: ArnOrName,
  }),
);

export type DescribeAlgorithmInput = typeof DescribeAlgorithmInput.Type;

export const DescribeModelPackageGroupInput = DeleteModelPackageGroupInput;

export type DescribeModelPackageGroupInput =
  typeof DescribeModelPackageGroupInput.Type;

export const CreateModelPackageGroupOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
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
    Struct({
      MonitoringScheduleName: MonitoringScheduleName,
      NextToken: optionalKey(NextToken),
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
    Struct({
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
    Struct({
      NotebookInstanceName: NotebookInstanceName,
      SessionExpirationDurationInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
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

export type CreatePresignedNotebookInstanceUrlInput =
  typeof CreatePresignedNotebookInstanceUrlInput.Type;

export const DeleteNotebookInstanceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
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
    Struct({
      NotebookInstanceArn: optionalKey(NotebookInstanceArn),
    }),
);

export type CreateNotebookInstanceOutput =
  typeof CreateNotebookInstanceOutput.Type;

export const CreateNotebookInstanceLifecycleConfigOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NotebookInstanceLifecycleConfigArn: optionalKey(
        NotebookInstanceLifecycleConfigArn,
      ),
    }),
  );

export type CreateNotebookInstanceLifecycleConfigOutput =
  typeof CreateNotebookInstanceLifecycleConfigOutput.Type;

export const CreateTrainingPlanResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrainingPlanArn: TrainingPlanArn,
  }),
);

export type CreateTrainingPlanResponse = typeof CreateTrainingPlanResponse.Type;

export const DescribeTrainingPlanExtensionHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrainingPlanArn: TrainingPlanArn,
      NextToken: optionalKey(NextToken),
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

export type DescribeTrainingPlanExtensionHistoryRequest =
  typeof DescribeTrainingPlanExtensionHistoryRequest.Type;

export const CreateOptimizationJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OptimizationJobArn: OptimizationJobArn,
    }),
);

export type CreateOptimizationJobResponse =
  typeof CreateOptimizationJobResponse.Type;

export const CreatePartnerAppResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(PartnerAppArn),
  }),
);

export type CreatePartnerAppResponse = typeof CreatePartnerAppResponse.Type;

export const CreatePartnerAppPresignedUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: PartnerAppArn,
      ExpiresInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
      SessionExpirationDurationInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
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

export type CreatePartnerAppPresignedUrlRequest =
  typeof CreatePartnerAppPresignedUrlRequest.Type;

export const DeletePartnerAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: PartnerAppArn,
    ClientToken: optionalKey(ClientToken),
  }),
);

export type DeletePartnerAppRequest = typeof DeletePartnerAppRequest.Type;

export const DeletePartnerAppResponse = CreatePartnerAppResponse;

export type DeletePartnerAppResponse = typeof DeletePartnerAppResponse.Type;

export const DescribePartnerAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: PartnerAppArn,
    IncludeAvailableUpgrade: optionalKey(Schema_Boolean),
  }),
);

export type DescribePartnerAppRequest = typeof DescribePartnerAppRequest.Type;

export const UpdatePartnerAppResponse = CreatePartnerAppResponse;

export type UpdatePartnerAppResponse = typeof UpdatePartnerAppResponse.Type;

export const CreatePartnerAppPresignedUrlResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Url: optionalKey(String2048),
    }),
  );

export type CreatePartnerAppPresignedUrlResponse =
  typeof CreatePartnerAppPresignedUrlResponse.Type;

export const DescribePipelineDefinitionForExecutionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PipelineDefinition: optionalKey(PipelineDefinition),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type DescribePipelineDefinitionForExecutionResponse =
  typeof DescribePipelineDefinitionForExecutionResponse.Type;

export const DeletePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PipelineName: PipelineName,
    ClientRequestToken: IdempotencyToken,
  }),
);

export type DeletePipelineRequest = typeof DeletePipelineRequest.Type;

export const CreatePipelineResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PipelineArn: optionalKey(PipelineArn),
  }),
);

export type CreatePipelineResponse = typeof CreatePipelineResponse.Type;

export const DeletePipelineResponse = CreatePipelineResponse;

export type DeletePipelineResponse = typeof DeletePipelineResponse.Type;

export const UpdatePipelineResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PipelineArn: optionalKey(PipelineArn),
    PipelineVersionId: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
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
    Struct({
      DomainId: DomainId,
      UserProfileName: UserProfileName,
      SessionExpirationDurationInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1800).annotate({
            expected: "a value greater than or equal to 1800",
          }),
          isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
      ExpiresInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
      SpaceName: optionalKey(SpaceName),
      LandingUri: optionalKey(LandingUri),
    }),
);

export type CreatePresignedDomainUrlRequest =
  typeof CreatePresignedDomainUrlRequest.Type;

export const CreatePresignedMlflowAppUrlResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuthorizedUrl: optionalKey(MlflowAppUrl),
    }),
  );

export type CreatePresignedMlflowAppUrlResponse =
  typeof CreatePresignedMlflowAppUrlResponse.Type;

export const CreatePresignedMlflowTrackingServerUrlResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuthorizedUrl: optionalKey(TrackingServerUrl),
    }),
  );

export type CreatePresignedMlflowTrackingServerUrlResponse =
  typeof CreatePresignedMlflowTrackingServerUrlResponse.Type;

export const DeleteProcessingJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      ProcessingJobArn: ProcessingJobArn,
    }),
);

export type CreateProcessingJobResponse =
  typeof CreateProcessingJobResponse.Type;

export const DeleteProjectInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProjectName: ProjectEntityName,
  }),
);

export type DeleteProjectInput = typeof DeleteProjectInput.Type;

export const DescribeProjectInput = DeleteProjectInput;

export type DescribeProjectInput = typeof DescribeProjectInput.Type;

export const UpdateProjectOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProjectArn: ProjectArn,
  }),
);

export type UpdateProjectOutput = typeof UpdateProjectOutput.Type;

export const CreateProjectOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProjectArn: ProjectArn,
    ProjectId: ProjectId,
  }),
);

export type CreateProjectOutput = typeof CreateProjectOutput.Type;

export const CreateSpaceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SpaceArn: optionalKey(SpaceArn),
  }),
);

export type CreateSpaceResponse = typeof CreateSpaceResponse.Type;

export const UpdateSpaceResponse = CreateSpaceResponse;

export type UpdateSpaceResponse = typeof UpdateSpaceResponse.Type;

export const DeleteStudioLifecycleConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      StudioLifecycleConfigArn: optionalKey(StudioLifecycleConfigArn),
    }),
  );

export type CreateStudioLifecycleConfigResponse =
  typeof CreateStudioLifecycleConfigResponse.Type;

export const DescribeStudioLifecycleConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StudioLifecycleConfigArn: optionalKey(StudioLifecycleConfigArn),
      StudioLifecycleConfigName: optionalKey(StudioLifecycleConfigName),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StudioLifecycleConfigContent: optionalKey(StudioLifecycleConfigContent),
      StudioLifecycleConfigAppType: optionalKey(StudioLifecycleConfigAppType),
    }),
  );

export type DescribeStudioLifecycleConfigResponse =
  typeof DescribeStudioLifecycleConfigResponse.Type;

export const DeleteTrainingJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrainingJobName: TrainingJobName,
  }),
);

export type DeleteTrainingJobRequest = typeof DeleteTrainingJobRequest.Type;

export const DescribeTrainingJobRequest = DeleteTrainingJobRequest;

export type DescribeTrainingJobRequest = typeof DescribeTrainingJobRequest.Type;

export const StopTrainingJobRequest = DeleteTrainingJobRequest;

export type StopTrainingJobRequest = typeof StopTrainingJobRequest.Type;

export const CreateTrainingJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrainingJobArn: TrainingJobArn,
  }),
);

export type CreateTrainingJobResponse = typeof CreateTrainingJobResponse.Type;

export const UpdateTrainingJobResponse = CreateTrainingJobResponse;

export type UpdateTrainingJobResponse = typeof UpdateTrainingJobResponse.Type;

export const DeleteTrainingSessionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      TrainingSessionArn: TrainingSessionArn,
    }),
);

export type CreateTrainingSessionResponse =
  typeof CreateTrainingSessionResponse.Type;

export const DescribeTransformJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TransformJobName: TransformJobName,
    }),
);

export type DescribeTransformJobRequest =
  typeof DescribeTransformJobRequest.Type;

export const StopTransformJobRequest = DescribeTransformJobRequest;

export type StopTransformJobRequest = typeof StopTransformJobRequest.Type;

export const CreateTransformJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TransformJobArn: TransformJobArn,
  }),
);

export type CreateTransformJobResponse = typeof CreateTransformJobResponse.Type;

export const CreateUserProfileResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserProfileArn: optionalKey(UserProfileArn),
  }),
);

export type CreateUserProfileResponse = typeof CreateUserProfileResponse.Type;

export const UpdateUserProfileResponse = CreateUserProfileResponse;

export type UpdateUserProfileResponse = typeof UpdateUserProfileResponse.Type;

export const DeleteWorkforceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkforceName: WorkforceName,
  }),
);

export type DeleteWorkforceRequest = typeof DeleteWorkforceRequest.Type;

export const DescribeWorkforceRequest = DeleteWorkforceRequest;

export type DescribeWorkforceRequest = typeof DescribeWorkforceRequest.Type;

export const CreateWorkforceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkforceArn: WorkforceArn,
  }),
);

export type CreateWorkforceResponse = typeof CreateWorkforceResponse.Type;

export const DeleteWorkteamRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkteamName: WorkteamName,
  }),
);

export type DeleteWorkteamRequest = typeof DeleteWorkteamRequest.Type;

export const DescribeWorkteamRequest = DeleteWorkteamRequest;

export type DescribeWorkteamRequest = typeof DescribeWorkteamRequest.Type;

export const ListSubscribedWorkteamsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NameContains: optionalKey(WorkteamName),
      NextToken: optionalKey(NextToken),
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

export type ListSubscribedWorkteamsRequest =
  typeof ListSubscribedWorkteamsRequest.Type;

export const CreateWorkteamResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkteamArn: optionalKey(WorkteamArn),
  }),
);

export type CreateWorkteamResponse = typeof CreateWorkteamResponse.Type;

export const DescribeSubscribedWorkteamRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkteamArn: WorkteamArn,
    }),
  );

export type DescribeSubscribedWorkteamRequest =
  typeof DescribeSubscribedWorkteamRequest.Type;

export const DeleteModelMonitorConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelMonitorConfigNameOrArn: ModelMonitorConfigNameOrArn,
    }),
);

export type DeleteModelMonitorConfigRequest =
  typeof DeleteModelMonitorConfigRequest.Type;

export const GetModelMonitorConfigRequest = DeleteModelMonitorConfigRequest;

export type GetModelMonitorConfigRequest =
  typeof GetModelMonitorConfigRequest.Type;

export const GetModelMonitorExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelMonitorConfigNameOrArn: ModelMonitorConfigNameOrArn,
      ScheduledAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type GetModelMonitorExecutionRequest =
  typeof GetModelMonitorExecutionRequest.Type;

export const DeleteModelPackageInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelPackageName: VersionedArnOrName,
  }),
);

export type DeleteModelPackageInput = typeof DeleteModelPackageInput.Type;

export const DeleteTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArn,
    TagKeys: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type DeleteTagsInput = typeof DeleteTagsInput.Type;

export const DeregisterDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeviceFleetName: EntityName,
    DeviceNames: Schema_Array(DeviceName),
  }),
);

export type DeregisterDevicesRequest = typeof DeregisterDevicesRequest.Type;

export const DescribeActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionName: ExperimentEntityNameOrArn,
  }),
);

export type DescribeActionRequest = typeof DescribeActionRequest.Type;

export const DescribeTrialComponentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TrialComponentName: ExperimentEntityNameOrArn,
    }),
);

export type DescribeTrialComponentRequest =
  typeof DescribeTrialComponentRequest.Type;

export const DescribeCapacityReservationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SMCapacityReservationArn: CapacityReservationArn,
    }),
  );

export type DescribeCapacityReservationRequest =
  typeof DescribeCapacityReservationRequest.Type;

export const DescribeResourceAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SMCapacityReservationArn: CapacityReservationArn,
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

export type DescribeResourceAssociationsRequest =
  typeof DescribeResourceAssociationsRequest.Type;

export const GetCapacityReservationUsageRequest =
  DescribeResourceAssociationsRequest;

export type GetCapacityReservationUsageRequest =
  typeof GetCapacityReservationUsageRequest.Type;

export const DescribeClusterEventRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EventId: EventId,
      ClusterName: ClusterNameOrArn,
    }),
);

export type DescribeClusterEventRequest =
  typeof DescribeClusterEventRequest.Type;

export const DescribeClusterOperationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterName: ClusterNameOrArn,
      OperationId: ClusterOperationId,
    }),
);

export type DescribeClusterOperationRequest =
  typeof DescribeClusterOperationRequest.Type;

export const DescribeContextRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContextName: ContextNameOrArn,
  }),
);

export type DescribeContextRequest = typeof DescribeContextRequest.Type;

export const DescribeFeatureGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FeatureGroupName: FeatureGroupNameOrArn,
      NextToken: optionalKey(NextToken),
    }),
);

export type DescribeFeatureGroupRequest =
  typeof DescribeFeatureGroupRequest.Type;

export const DescribeFeatureMetadataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FeatureGroupName: FeatureGroupNameOrArn,
      FeatureName: FeatureName,
    }),
);

export type DescribeFeatureMetadataRequest =
  typeof DescribeFeatureMetadataRequest.Type;

export const UpdateHubContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HubName: HubNameOrArn,
    HubContentName: HubContentName,
    HubContentType: HubContentType,
    HubContentVersion: HubContentVersion,
    HubContentDisplayName: optionalKey(HubContentDisplayName),
    HubContentDescription: optionalKey(HubContentDescription),
    HubContentMarkdown: optionalKey(HubContentMarkdown),
    HubContentSearchKeywords: optionalKey(
      Schema_Array(HubContentSearchKeyword).check(
        isMinLength(0),
        isMaxLength(50),
      ),
    ),
    SupportStatus: optionalKey(HubContentSupportStatus),
  }),
);

export type UpdateHubContentRequest = typeof UpdateHubContentRequest.Type;

export const DescribeImageResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: optionalKey(ImageDescription),
    DisplayName: optionalKey(ImageDisplayName),
    FailureReason: optionalKey(FailureReason),
    ImageArn: optionalKey(ImageArn),
    ImageName: optionalKey(ImageName),
    ImageStatus: optionalKey(ImageStatus),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RoleArn: optionalKey(RoleArn),
  }),
);

export type DescribeImageResponse = typeof DescribeImageResponse.Type;

export const DescribeImageVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BaseImage: optionalKey(ImageBaseImage),
      ContainerImage: optionalKey(ImageContainerImage),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      FailureReason: optionalKey(FailureReason),
      ImageArn: optionalKey(ImageArn),
      ImageVersionArn: optionalKey(ImageVersionArn),
      ImageVersionStatus: optionalKey(ImageVersionStatus),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Version: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      VendorGuidance: optionalKey(VendorGuidance),
      JobType: optionalKey(JobType),
      MLFramework: optionalKey(MLFramework),
      ProgrammingLang: optionalKey(ProgrammingLang),
      Processor: optionalKey(Processor),
      Horovod: optionalKey(Schema_Boolean),
      ReleaseNotes: optionalKey(ReleaseNotes),
    }),
);

export type DescribeImageVersionResponse =
  typeof DescribeImageVersionResponse.Type;

export const DescribeModelCardRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelCardName: ModelCardNameOrArn,
    ModelCardVersion: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    IncludedData: optionalKey(IncludedData),
  }),
);

export type DescribeModelCardRequest = typeof DescribeModelCardRequest.Type;

export const DescribeModelPackageInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelPackageName: VersionedArnOrName,
    IncludedData: optionalKey(IncludedData),
  }),
);

export type DescribeModelPackageInput = typeof DescribeModelPackageInput.Type;

export const DescribePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PipelineName: PipelineNameOrArn,
    PipelineVersionId: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    PipelineVersionAlias: optionalKey(PipelineVersionAlias),
  }),
);

export type DescribePipelineRequest = typeof DescribePipelineRequest.Type;

export const DescribePipelineDefinitionForExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      PipelineExecutionArn: PipelineExecutionArn,
      NextToken: optionalKey(NextToken),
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

export type ListPipelineParametersForExecutionRequest =
  typeof ListPipelineParametersForExecutionRequest.Type;

export const RetryPipelineExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PipelineExecutionArn: PipelineExecutionArn,
      ClientRequestToken: IdempotencyToken,
      ParallelismConfiguration: optionalKey(ParallelismConfiguration),
    }),
);

export type RetryPipelineExecutionRequest =
  typeof RetryPipelineExecutionRequest.Type;

export const RetryPipelineExecutionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PipelineExecutionArn: optionalKey(PipelineExecutionArn),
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
    Struct({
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
    Struct({
      PipelineExecutionArn: PipelineExecutionArn,
      PipelineExecutionDescription: optionalKey(PipelineExecutionDescription),
      PipelineExecutionDisplayName: optionalKey(PipelineExecutionName),
      ParallelismConfiguration: optionalKey(ParallelismConfiguration),
    }),
);

export type UpdatePipelineExecutionRequest =
  typeof UpdatePipelineExecutionRequest.Type;

export const DescribeReservedCapacityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReservedCapacityArn: ReservedCapacityArn,
    }),
);

export type DescribeReservedCapacityRequest =
  typeof DescribeReservedCapacityRequest.Type;

export const ListUltraServersByReservedCapacityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedCapacityArn: ReservedCapacityArn,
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

export type ListUltraServersByReservedCapacityRequest =
  typeof ListUltraServersByReservedCapacityRequest.Type;

export const DescribeTrainingPlanRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TrainingPlanName: TrainingPlanNameOrArn,
    }),
);

export type DescribeTrainingPlanRequest =
  typeof DescribeTrainingPlanRequest.Type;

export const UpdateTrainingPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrainingPlanArn: TrainingPlanArn,
    TargetResources: Schema_Array(SageMakerResourceName).check(isMinLength(1)),
  }),
);

export type UpdateTrainingPlanRequest = typeof UpdateTrainingPlanRequest.Type;

export const GetEndpointPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointName: optionalKey(EndpointName),
    EndpointArn: optionalKey(EndpointArn),
    ResourcePolicy: optionalKey(EndpointPolicyDocument),
  }),
);

export type GetEndpointPolicyResponse = typeof GetEndpointPolicyResponse.Type;

export const PutEndpointPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointName: EndpointName,
    ResourcePolicy: EndpointPolicyDocument,
  }),
);

export type PutEndpointPolicyRequest = typeof PutEndpointPolicyRequest.Type;

export const GetLineageGroupPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LineageGroupName: LineageGroupNameOrArn,
    }),
);

export type GetLineageGroupPolicyRequest =
  typeof GetLineageGroupPolicyRequest.Type;

export const GetLineageGroupPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LineageGroupArn: optionalKey(LineageGroupArn),
      ResourcePolicy: optionalKey(ResourcePolicyString),
    }),
);

export type GetLineageGroupPolicyResponse =
  typeof GetLineageGroupPolicyResponse.Type;

export const UpdateModelMonitorConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ModelMonitorConfigArn: ModelMonitorConfigArn,
      Version: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      Status: optionalKey(ModelMonitorConfigStatus),
    }),
  );

export type UpdateModelMonitorConfigResponse =
  typeof UpdateModelMonitorConfigResponse.Type;

export const ListModelMonitorExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ModelMonitorConfigNameOrArn: ModelMonitorConfigNameOrArn,
      StatusEquals: optionalKey(ModelMonitorExecutionStatus),
      ScheduledAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ScheduledBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NextToken: optionalKey(NextToken),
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

export type ListModelMonitorExecutionsRequest =
  typeof ListModelMonitorExecutionsRequest.Type;

export const GetModelPackageGroupPolicyOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourcePolicy: PolicyString,
    }),
  );

export type GetModelPackageGroupPolicyOutput =
  typeof GetModelPackageGroupPolicyOutput.Type;

export const PutModelPackageGroupPolicyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelPackageGroupName: EntityName,
      ResourcePolicy: PolicyString,
    }),
);

export type PutModelPackageGroupPolicyInput =
  typeof PutModelPackageGroupPolicyInput.Type;

export const GetSagemakerServicecatalogPortfolioStatusOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(SagemakerServicecatalogStatus),
    }),
  );

export type GetSagemakerServicecatalogPortfolioStatusOutput =
  typeof GetSagemakerServicecatalogPortfolioStatusOutput.Type;

export const GetScalingConfigurationRecommendationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InferenceRecommendationsJobName: RecommendationJobName,
      RecommendationId: optionalKey(Schema_String),
      EndpointName: optionalKey(EndpointName),
      TargetCpuUtilizationPerCore: optionalKey(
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
      ScalingPolicyObjective: optionalKey(ScalingPolicyObjective),
    }),
  );

export type GetScalingConfigurationRecommendationRequest =
  typeof GetScalingConfigurationRecommendationRequest.Type;

export const ListAIBenchmarkJobsRequest = /* @__PURE__ */ initializeSchema(() =>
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
    NameContains: optionalKey(NameContains),
    StatusEquals: optionalKey(AIBenchmarkJobStatus),
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: optionalKey(ListAIBenchmarkJobsSortBy),
    SortOrder: optionalKey(SortOrder),
  }),
);

export type ListAIBenchmarkJobsRequest = typeof ListAIBenchmarkJobsRequest.Type;

export const ListFlowDefinitionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortOrder: optionalKey(SortOrder),
    NextToken: optionalKey(NextToken),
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

export type ListFlowDefinitionsRequest = typeof ListFlowDefinitionsRequest.Type;

export const ListHumanTaskUisRequest = ListFlowDefinitionsRequest;

export type ListHumanTaskUisRequest = typeof ListHumanTaskUisRequest.Type;

export const ListPipelineExecutionStepsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PipelineExecutionArn: optionalKey(PipelineExecutionArn),
      NextToken: optionalKey(NextToken),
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
      SortOrder: optionalKey(SortOrder),
    }),
  );

export type ListPipelineExecutionStepsRequest =
  typeof ListPipelineExecutionStepsRequest.Type;

export const ListPipelineVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PipelineName: PipelineNameOrArn,
      CreatedAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SortOrder: optionalKey(SortOrder),
      NextToken: optionalKey(NextToken),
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

export type ListPipelineVersionsRequest =
  typeof ListPipelineVersionsRequest.Type;

export const ListAIRecommendationJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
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
      NameContains: optionalKey(NameContains),
      StatusEquals: optionalKey(AIRecommendationJobStatus),
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SortBy: optionalKey(ListAIRecommendationJobsSortBy),
      SortOrder: optionalKey(SortOrder),
    }),
);

export type ListAIRecommendationJobsRequest =
  typeof ListAIRecommendationJobsRequest.Type;

export const ListAIWorkloadConfigsRequest = /* @__PURE__ */ initializeSchema(
  () =>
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
      NameContains: optionalKey(NameContains),
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SortBy: optionalKey(ListAIWorkloadConfigsSortBy),
      SortOrder: optionalKey(SortOrder),
    }),
);

export type ListAIWorkloadConfigsRequest =
  typeof ListAIWorkloadConfigsRequest.Type;

export const ListActionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceUri: optionalKey(SourceUri),
    ActionType: optionalKey(String256),
    CreatedAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: optionalKey(SortActionsBy),
    SortOrder: optionalKey(SortOrder),
    NextToken: optionalKey(NextToken),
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

export type ListActionsRequest = typeof ListActionsRequest.Type;

export const ListAlgorithmsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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
    NameContains: optionalKey(NameContains),
    NextToken: optionalKey(NextToken),
    SortBy: optionalKey(AlgorithmSortBy),
    SortOrder: optionalKey(SortOrder),
  }),
);

export type ListAlgorithmsInput = typeof ListAlgorithmsInput.Type;

export const ListAppImageConfigsRequest = /* @__PURE__ */ initializeSchema(() =>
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
    NameContains: optionalKey(AppImageConfigName),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ModifiedTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ModifiedTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: optionalKey(AppImageConfigSortKey),
    SortOrder: optionalKey(SortOrder),
  }),
);

export type ListAppImageConfigsRequest = typeof ListAppImageConfigsRequest.Type;

export const ListAppsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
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
    SortOrder: optionalKey(SortOrder),
    SortBy: optionalKey(AppSortKey),
    DomainIdEquals: optionalKey(DomainId),
    UserProfileNameEquals: optionalKey(UserProfileName),
    SpaceNameEquals: optionalKey(SpaceName),
  }),
);

export type ListAppsRequest = typeof ListAppsRequest.Type;

export const ListArtifactsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceUri: optionalKey(SourceUri),
    ArtifactType: optionalKey(String256),
    CreatedAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: optionalKey(SortArtifactsBy),
    SortOrder: optionalKey(SortOrder),
    NextToken: optionalKey(NextToken),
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

export type ListArtifactsRequest = typeof ListArtifactsRequest.Type;

export const ListAssociationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceArn: optionalKey(AssociationEntityArn),
    DestinationArn: optionalKey(AssociationEntityArn),
    SourceType: optionalKey(String256),
    DestinationType: optionalKey(String256),
    AssociationType: optionalKey(AssociationEdgeType),
    CreatedAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: optionalKey(SortAssociationsBy),
    SortOrder: optionalKey(SortOrder),
    NextToken: optionalKey(NextToken),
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

export type ListAssociationsRequest = typeof ListAssociationsRequest.Type;

export const ListAutoMLJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NameContains: optionalKey(AutoMLNameContains),
    StatusEquals: optionalKey(AutoMLJobStatus),
    SortOrder: optionalKey(AutoMLSortOrder),
    SortBy: optionalKey(AutoMLSortBy),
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

export type ListAutoMLJobsRequest = typeof ListAutoMLJobsRequest.Type;

export const ListCandidatesForAutoMLJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutoMLJobName: AutoMLJobName,
      StatusEquals: optionalKey(CandidateStatus),
      CandidateNameEquals: optionalKey(CandidateName),
      SortOrder: optionalKey(AutoMLSortOrder),
      SortBy: optionalKey(CandidateSortBy),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListCandidatesForAutoMLJobRequest =
  typeof ListCandidatesForAutoMLJobRequest.Type;

export const MoveClusterNodesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceClusterArn: ClusterArn,
    SourceInstanceGroupName: ClusterInstanceGroupName,
    TargetClusterArn: ClusterArn,
    TargetInstanceGroupName: ClusterInstanceGroupName,
    InstanceCount: optionalKey(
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
    NodeIds: optionalKey(
      Schema_Array(ClusterNodeId).check(isMinLength(1), isMaxLength(50)),
    ),
    NodeLogicalIds: optionalKey(
      Schema_Array(ClusterNodeLogicalId).check(isMinLength(1), isMaxLength(50)),
    ),
    ClientToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
    ),
  }),
);

export type MoveClusterNodesRequest = typeof MoveClusterNodesRequest.Type;

export const ListClusterEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterName: ClusterNameOrArn,
    InstanceGroupName: optionalKey(ClusterInstanceGroupName),
    NodeId: optionalKey(ClusterNodeId),
    EventTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EventTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: optionalKey(EventSortBy),
    SortOrder: optionalKey(SortOrder),
    ResourceType: optionalKey(ClusterEventResourceType),
    OperationId: optionalKey(ClusterOperationId),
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

export type ListClusterEventsRequest = typeof ListClusterEventsRequest.Type;

export const ListClusterNodesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterName: ClusterNameOrArn,
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    InstanceGroupNameContains: optionalKey(ClusterInstanceGroupName),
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
    SortBy: optionalKey(ClusterSortBy),
    SortOrder: optionalKey(SortOrder),
    IncludeNodeLogicalIds: optionalKey(Schema_Boolean),
  }),
);

export type ListClusterNodesRequest = typeof ListClusterNodesRequest.Type;

export const ListClustersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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
    NameContains: optionalKey(NameContains),
    NextToken: optionalKey(NextToken),
    SortBy: optionalKey(ClusterSortBy),
    SortOrder: optionalKey(SortOrder),
    TrainingPlanArn: optionalKey(TrainingPlanArn),
  }),
);

export type ListClustersRequest = typeof ListClustersRequest.Type;

export const ListClusterOperationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterName: ClusterNameOrArn,
      Status: optionalKey(ClusterOperationStatus),
      Type: optionalKey(ClusterOperationType),
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SortBy: optionalKey(ClusterOperationSortBy),
      SortOrder: optionalKey(SortOrder),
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

export type ListClusterOperationsRequest =
  typeof ListClusterOperationsRequest.Type;

export const ListClusterSchedulerConfigsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CreatedAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NameContains: optionalKey(EntityName),
      ClusterArn: optionalKey(ClusterArn),
      Status: optionalKey(SchedulerResourceStatus),
      SortBy: optionalKey(SortClusterSchedulerConfigBy),
      SortOrder: optionalKey(SortOrder),
      NextToken: optionalKey(NextToken),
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

export type ListClusterSchedulerConfigsRequest =
  typeof ListClusterSchedulerConfigsRequest.Type;

export const ListCodeRepositoriesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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
    NameContains: optionalKey(CodeRepositoryNameContains),
    NextToken: optionalKey(NextToken),
    SortBy: optionalKey(CodeRepositorySortBy),
    SortOrder: optionalKey(CodeRepositorySortOrder),
  }),
);

export type ListCodeRepositoriesInput = typeof ListCodeRepositoriesInput.Type;

export const ListCompilationJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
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
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NameContains: optionalKey(NameContains),
    StatusEquals: optionalKey(CompilationJobStatus),
    SortBy: optionalKey(ListCompilationJobsSortBy),
    SortOrder: optionalKey(SortOrder),
  }),
);

export type ListCompilationJobsRequest = typeof ListCompilationJobsRequest.Type;

export const ListComputeQuotasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreatedAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NameContains: optionalKey(EntityName),
    Status: optionalKey(SchedulerResourceStatus),
    ClusterArn: optionalKey(ClusterArn),
    SortBy: optionalKey(SortQuotaBy),
    SortOrder: optionalKey(SortOrder),
    NextToken: optionalKey(NextToken),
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

export type ListComputeQuotasRequest = typeof ListComputeQuotasRequest.Type;

export const ListContextsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceUri: optionalKey(SourceUri),
    ContextType: optionalKey(String256),
    CreatedAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: optionalKey(SortContextsBy),
    SortOrder: optionalKey(SortOrder),
    NextToken: optionalKey(NextToken),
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

export type ListContextsRequest = typeof ListContextsRequest.Type;

export const ListDataQualityJobDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EndpointName: optionalKey(EndpointName),
      SortBy: optionalKey(MonitoringJobDefinitionSortKey),
      SortOrder: optionalKey(SortOrder),
      NextToken: optionalKey(NextToken),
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
      NameContains: optionalKey(NameContains),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeAfter: optionalKey(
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
  Struct({
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NameContains: optionalKey(NameContains),
    SortBy: optionalKey(ListDeviceFleetsSortBy),
    SortOrder: optionalKey(SortOrder),
  }),
);

export type ListDeviceFleetsRequest = typeof ListDeviceFleetsRequest.Type;

export const ListEdgeDeploymentPlansRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NameContains: optionalKey(NameContains),
      DeviceFleetNameContains: optionalKey(NameContains),
      SortBy: optionalKey(ListEdgeDeploymentPlansSortBy),
      SortOrder: optionalKey(SortOrder),
    }),
);

export type ListEdgeDeploymentPlansRequest =
  typeof ListEdgeDeploymentPlansRequest.Type;

export const ListEdgePackagingJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NameContains: optionalKey(NameContains),
      ModelNameContains: optionalKey(NameContains),
      StatusEquals: optionalKey(EdgePackagingJobStatus),
      SortBy: optionalKey(ListEdgePackagingJobsSortBy),
      SortOrder: optionalKey(SortOrder),
    }),
);

export type ListEdgePackagingJobsRequest =
  typeof ListEdgePackagingJobsRequest.Type;

export const ListEndpointConfigsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: optionalKey(EndpointConfigSortKey),
    SortOrder: optionalKey(OrderKey),
    NextToken: optionalKey(PaginationToken),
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
    NameContains: optionalKey(EndpointConfigNameContains),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type ListEndpointConfigsInput = typeof ListEndpointConfigsInput.Type;

export const ListEndpointsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: optionalKey(EndpointSortKey),
    SortOrder: optionalKey(OrderKey),
    NextToken: optionalKey(PaginationToken),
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
    NameContains: optionalKey(EndpointNameContains),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StatusEquals: optionalKey(EndpointStatus),
  }),
);

export type ListEndpointsInput = typeof ListEndpointsInput.Type;

export const ListExperimentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreatedAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: optionalKey(SortExperimentsBy),
    SortOrder: optionalKey(SortOrder),
    NextToken: optionalKey(NextToken),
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

export type ListExperimentsRequest = typeof ListExperimentsRequest.Type;

export const ListFeatureGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NameContains: optionalKey(FeatureGroupNameContains),
    FeatureGroupStatusEquals: optionalKey(FeatureGroupStatus),
    OfflineStoreStatusEquals: optionalKey(OfflineStoreStatusValue),
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortOrder: optionalKey(FeatureGroupSortOrder),
    SortBy: optionalKey(FeatureGroupSortBy),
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

export type ListFeatureGroupsRequest = typeof ListFeatureGroupsRequest.Type;

export const ListHubContentVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HubName: HubNameOrArn,
      HubContentType: HubContentType,
      HubContentName: HubContentName,
      MinVersion: optionalKey(HubContentVersion),
      MaxSchemaVersion: optionalKey(DocumentSchemaVersion),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SortBy: optionalKey(HubContentSortBy),
      SortOrder: optionalKey(SortOrder),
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

export type ListHubContentVersionsRequest =
  typeof ListHubContentVersionsRequest.Type;

export const ListHubContentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HubName: HubNameOrArn,
    HubContentType: HubContentType,
    NameContains: optionalKey(NameContains),
    MaxSchemaVersion: optionalKey(DocumentSchemaVersion),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: optionalKey(HubContentSortBy),
    SortOrder: optionalKey(SortOrder),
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

export type ListHubContentsRequest = typeof ListHubContentsRequest.Type;

export const ListHubsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NameContains: optionalKey(NameContains),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: optionalKey(HubSortBy),
    SortOrder: optionalKey(SortOrder),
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

export type ListHubsRequest = typeof ListHubsRequest.Type;

export const ListHyperParameterTuningJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(NextToken),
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
      SortBy: optionalKey(HyperParameterTuningJobSortByOptions),
      SortOrder: optionalKey(SortOrder),
      NameContains: optionalKey(NameContains),
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StatusEquals: optionalKey(HyperParameterTuningJobStatus),
    }),
  );

export type ListHyperParameterTuningJobsRequest =
  typeof ListHyperParameterTuningJobsRequest.Type;

export const ListImageVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ImageName: ImageName,
    LastModifiedTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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
    SortBy: optionalKey(ImageVersionSortBy),
    SortOrder: optionalKey(ImageVersionSortOrder),
  }),
);

export type ListImageVersionsRequest = typeof ListImageVersionsRequest.Type;

export const ListImagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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
    NameContains: optionalKey(ImageNameContains),
    NextToken: optionalKey(NextToken),
    SortBy: optionalKey(ImageSortBy),
    SortOrder: optionalKey(ImageSortOrder),
  }),
);

export type ListImagesRequest = typeof ListImagesRequest.Type;

export const ListInferenceComponentsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SortBy: optionalKey(InferenceComponentSortKey),
      SortOrder: optionalKey(OrderKey),
      NextToken: optionalKey(PaginationToken),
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
      NameContains: optionalKey(InferenceComponentNameContains),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StatusEquals: optionalKey(InferenceComponentStatus),
      EndpointNameEquals: optionalKey(EndpointName),
      VariantNameEquals: optionalKey(VariantName),
    }),
);

export type ListInferenceComponentsInput =
  typeof ListInferenceComponentsInput.Type;

export const ListInferenceExperimentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NameContains: optionalKey(NameContains),
      Type: optionalKey(InferenceExperimentType),
      StatusEquals: optionalKey(InferenceExperimentStatus),
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SortBy: optionalKey(SortInferenceExperimentsBy),
      SortOrder: optionalKey(SortOrder),
      NextToken: optionalKey(NextToken),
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

export type ListInferenceExperimentsRequest =
  typeof ListInferenceExperimentsRequest.Type;

export const ListInferenceRecommendationsJobStepsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobName: RecommendationJobName,
      Status: optionalKey(RecommendationJobStatus),
      StepType: optionalKey(RecommendationStepType),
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

export type ListInferenceRecommendationsJobStepsRequest =
  typeof ListInferenceRecommendationsJobStepsRequest.Type;

export const ListInferenceRecommendationsJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NameContains: optionalKey(NameContains),
      StatusEquals: optionalKey(RecommendationJobStatus),
      SortBy: optionalKey(ListInferenceRecommendationsJobsSortBy),
      SortOrder: optionalKey(SortOrder),
      NextToken: optionalKey(NextToken),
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
      ModelNameEquals: optionalKey(ModelName),
      ModelPackageVersionArnEquals: optionalKey(ModelPackageArn),
    }),
  );

export type ListInferenceRecommendationsJobsRequest =
  typeof ListInferenceRecommendationsJobsRequest.Type;

export const ListJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobCategory: JobCategory,
    NextToken: optionalKey(NextToken),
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
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NameContains: optionalKey(NameContains),
    SortBy: optionalKey(SortBy),
    SortOrder: optionalKey(SortOrder),
    StatusEquals: optionalKey(JobStatus),
  }),
);

export type ListJobsRequest = typeof ListJobsRequest.Type;

export const ListLabelingJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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
    NameContains: optionalKey(NameContains),
    SortBy: optionalKey(SortBy),
    SortOrder: optionalKey(SortOrder),
    StatusEquals: optionalKey(LabelingJobStatus),
  }),
);

export type ListLabelingJobsRequest = typeof ListLabelingJobsRequest.Type;

export const ListProcessingJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NameContains: optionalKey(Schema_String),
    StatusEquals: optionalKey(ProcessingJobStatus),
    SortBy: optionalKey(SortBy),
    SortOrder: optionalKey(SortOrder),
    NextToken: optionalKey(NextToken),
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

export type ListProcessingJobsRequest = typeof ListProcessingJobsRequest.Type;

export const ListTransformJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NameContains: optionalKey(NameContains),
    StatusEquals: optionalKey(TransformJobStatus),
    SortBy: optionalKey(SortBy),
    SortOrder: optionalKey(SortOrder),
    NextToken: optionalKey(NextToken),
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

export type ListTransformJobsRequest = typeof ListTransformJobsRequest.Type;

export const ListLabelingJobsForWorkteamRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkteamArn: WorkteamArn,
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
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      JobReferenceCodeContains: optionalKey(JobReferenceCodeContains),
      SortBy: optionalKey(ListLabelingJobsForWorkteamSortByOptions),
      SortOrder: optionalKey(SortOrder),
    }),
  );

export type ListLabelingJobsForWorkteamRequest =
  typeof ListLabelingJobsForWorkteamRequest.Type;

export const ListLineageGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreatedAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: optionalKey(SortLineageGroupsBy),
    SortOrder: optionalKey(SortOrder),
    NextToken: optionalKey(NextToken),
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

export type ListLineageGroupsRequest = typeof ListLineageGroupsRequest.Type;

export const ListMlflowAppsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreatedAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: optionalKey(MlflowAppStatus),
    MlflowVersion: optionalKey(MlflowVersion),
    DefaultForDomainId: optionalKey(Schema_String),
    AccountDefaultStatus: optionalKey(AccountDefaultStatus),
    SortBy: optionalKey(SortMlflowAppBy),
    SortOrder: optionalKey(SortOrder),
    NextToken: optionalKey(NextToken),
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

export type ListMlflowAppsRequest = typeof ListMlflowAppsRequest.Type;

export const ListMlflowTrackingServersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CreatedAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TrackingServerStatus: optionalKey(TrackingServerStatus),
      MlflowVersion: optionalKey(MlflowVersion),
      SortBy: optionalKey(SortTrackingServerBy),
      SortOrder: optionalKey(SortOrder),
      NextToken: optionalKey(NextToken),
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

export type ListMlflowTrackingServersRequest =
  typeof ListMlflowTrackingServersRequest.Type;

export const ListModelCardExportJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelCardName: EntityName,
      ModelCardVersion: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ModelCardExportJobNameContains: optionalKey(EntityName),
      StatusEquals: optionalKey(ModelCardExportJobStatus),
      SortBy: optionalKey(ModelCardExportJobSortBy),
      SortOrder: optionalKey(ModelCardExportJobSortOrder),
      NextToken: optionalKey(NextToken),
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

export type ListModelCardExportJobsRequest =
  typeof ListModelCardExportJobsRequest.Type;

export const ListModelCardVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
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
      ModelCardName: ModelCardNameOrArn,
      ModelCardStatus: optionalKey(ModelCardStatus),
      NextToken: optionalKey(NextToken),
      SortBy: optionalKey(ModelCardVersionSortBy),
      SortOrder: optionalKey(ModelCardSortOrder),
    }),
);

export type ListModelCardVersionsRequest =
  typeof ListModelCardVersionsRequest.Type;

export const ListModelCardsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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
    NameContains: optionalKey(EntityName),
    ModelCardStatus: optionalKey(ModelCardStatus),
    NextToken: optionalKey(NextToken),
    SortBy: optionalKey(ModelCardSortBy),
    SortOrder: optionalKey(ModelCardSortOrder),
  }),
);

export type ListModelCardsRequest = typeof ListModelCardsRequest.Type;

export const ListModelMetadataResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelMetadataSummaries: Schema_Array(ModelMetadataSummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListModelMetadataResponse = typeof ListModelMetadataResponse.Type;

export const ListModelMonitorConfigsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TargetType: ModelMonitorTargetType,
      TargetName: ModelMonitorTargetName,
      NextToken: optionalKey(NextToken),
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

export type ListModelMonitorConfigsRequest =
  typeof ListModelMonitorConfigsRequest.Type;

export const ListModelPackageGroupsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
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
      NameContains: optionalKey(NameContains),
      NextToken: optionalKey(NextToken),
      SortBy: optionalKey(ModelPackageGroupSortBy),
      SortOrder: optionalKey(SortOrder),
      CrossAccountFilterOption: optionalKey(CrossAccountFilterOption),
    }),
);

export type ListModelPackageGroupsInput =
  typeof ListModelPackageGroupsInput.Type;

export const ListModelPackagesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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
    NameContains: optionalKey(NameContains),
    ModelApprovalStatus: optionalKey(ModelApprovalStatus),
    ModelPackageGroupName: optionalKey(ArnOrName),
    ModelPackageType: optionalKey(ModelPackageType),
    NextToken: optionalKey(NextToken),
    SortBy: optionalKey(ModelPackageSortBy),
    SortOrder: optionalKey(SortOrder),
  }),
);

export type ListModelPackagesInput = typeof ListModelPackagesInput.Type;

export const ListModelsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: optionalKey(ModelSortKey),
    SortOrder: optionalKey(OrderKey),
    NextToken: optionalKey(PaginationToken),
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
    NameContains: optionalKey(ModelNameContains),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type ListModelsInput = typeof ListModelsInput.Type;

export const UpdateMonitoringAlertRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MonitoringScheduleName: MonitoringScheduleName,
      MonitoringAlertName: MonitoringAlertName,
      DatapointsToAlert: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
      EvaluationPeriod: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    }),
);

export type UpdateMonitoringAlertRequest =
  typeof UpdateMonitoringAlertRequest.Type;

export const UpdateMonitoringAlertResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MonitoringScheduleArn: MonitoringScheduleArn,
      MonitoringAlertName: optionalKey(MonitoringAlertName),
    }),
);

export type UpdateMonitoringAlertResponse =
  typeof UpdateMonitoringAlertResponse.Type;

export const ListMonitoringAlertHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MonitoringScheduleName: optionalKey(MonitoringScheduleName),
      MonitoringAlertName: optionalKey(MonitoringAlertName),
      SortBy: optionalKey(MonitoringAlertHistorySortKey),
      SortOrder: optionalKey(SortOrder),
      NextToken: optionalKey(NextToken),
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
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StatusEquals: optionalKey(MonitoringAlertStatus),
    }),
  );

export type ListMonitoringAlertHistoryRequest =
  typeof ListMonitoringAlertHistoryRequest.Type;

export const ListMonitoringExecutionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MonitoringScheduleName: optionalKey(MonitoringScheduleName),
      EndpointName: optionalKey(EndpointName),
      SortBy: optionalKey(MonitoringExecutionSortKey),
      SortOrder: optionalKey(SortOrder),
      NextToken: optionalKey(NextToken),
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
      ScheduledTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ScheduledTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StatusEquals: optionalKey(ExecutionStatus),
      MonitoringJobDefinitionName: optionalKey(MonitoringJobDefinitionName),
      MonitoringTypeEquals: optionalKey(MonitoringType),
    }),
);

export type ListMonitoringExecutionsRequest =
  typeof ListMonitoringExecutionsRequest.Type;

export const ListMonitoringSchedulesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EndpointName: optionalKey(EndpointName),
      SortBy: optionalKey(MonitoringScheduleSortKey),
      SortOrder: optionalKey(SortOrder),
      NextToken: optionalKey(NextToken),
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
      NameContains: optionalKey(NameContains),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StatusEquals: optionalKey(ScheduleStatus),
      MonitoringJobDefinitionName: optionalKey(MonitoringJobDefinitionName),
      MonitoringTypeEquals: optionalKey(MonitoringType),
    }),
);

export type ListMonitoringSchedulesRequest =
  typeof ListMonitoringSchedulesRequest.Type;

export const ListNotebookInstanceLifecycleConfigsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(NextToken),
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
      SortBy: optionalKey(NotebookInstanceLifecycleConfigSortKey),
      SortOrder: optionalKey(NotebookInstanceLifecycleConfigSortOrder),
      NameContains: optionalKey(NotebookInstanceLifecycleConfigNameContains),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type ListNotebookInstanceLifecycleConfigsInput =
  typeof ListNotebookInstanceLifecycleConfigsInput.Type;

export const ListNotebookInstancesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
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
    SortBy: optionalKey(NotebookInstanceSortKey),
    SortOrder: optionalKey(NotebookInstanceSortOrder),
    NameContains: optionalKey(NotebookInstanceNameContains),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StatusEquals: optionalKey(NotebookInstanceStatus),
    NotebookInstanceLifecycleConfigNameContains: optionalKey(
      NotebookInstanceLifecycleConfigName,
    ),
    DefaultCodeRepositoryContains: optionalKey(CodeRepositoryContains),
    AdditionalCodeRepositoryEquals: optionalKey(CodeRepositoryNameOrUrl),
  }),
);

export type ListNotebookInstancesInput = typeof ListNotebookInstancesInput.Type;

export const ListOptimizationJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(NextToken),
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
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      OptimizationContains: optionalKey(NameContains),
      NameContains: optionalKey(NameContains),
      StatusEquals: optionalKey(OptimizationJobStatus),
      SortBy: optionalKey(ListOptimizationJobsSortBy),
      SortOrder: optionalKey(SortOrder),
    }),
);

export type ListOptimizationJobsRequest =
  typeof ListOptimizationJobsRequest.Type;

export const ListPipelineExecutionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PipelineName: PipelineNameOrArn,
      CreatedAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SortBy: optionalKey(SortPipelineExecutionsBy),
      SortOrder: optionalKey(SortOrder),
      NextToken: optionalKey(NextToken),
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
      PipelineVersionAlias: optionalKey(PipelineVersionAlias),
    }),
);

export type ListPipelineExecutionsRequest =
  typeof ListPipelineExecutionsRequest.Type;

export const ListPipelinesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PipelineNamePrefix: optionalKey(PipelineName),
    CreatedAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: optionalKey(SortPipelinesBy),
    SortOrder: optionalKey(SortOrder),
    NextToken: optionalKey(NextToken),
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
    ManagedBy: optionalKey(PipelineManagedBy),
  }),
);

export type ListPipelinesRequest = typeof ListPipelinesRequest.Type;

export const ListProjectsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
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
    NameContains: optionalKey(ProjectEntityName),
    NextToken: optionalKey(NextToken),
    SortBy: optionalKey(ProjectSortBy),
    SortOrder: optionalKey(ProjectSortOrder),
    ProjectType: optionalKey(ProjectType),
  }),
);

export type ListProjectsInput = typeof ListProjectsInput.Type;

export const ListResourceCatalogsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NameContains: optionalKey(ResourceCatalogName),
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SortOrder: optionalKey(ResourceCatalogSortOrder),
      SortBy: optionalKey(ResourceCatalogSortBy),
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

export type ListResourceCatalogsRequest =
  typeof ListResourceCatalogsRequest.Type;

export const ListSpacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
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
    SortOrder: optionalKey(SortOrder),
    SortBy: optionalKey(SpaceSortKey),
    DomainIdEquals: optionalKey(DomainId),
    SpaceNameContains: optionalKey(SpaceName),
  }),
);

export type ListSpacesRequest = typeof ListSpacesRequest.Type;

export const ListStudioLifecycleConfigsRequest =
  /* @__PURE__ */ initializeSchema(() =>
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
      NameContains: optionalKey(StudioLifecycleConfigName),
      AppTypeEquals: optionalKey(StudioLifecycleConfigAppType),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ModifiedTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ModifiedTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SortBy: optionalKey(StudioLifecycleConfigSortKey),
      SortOrder: optionalKey(SortOrder),
    }),
  );

export type ListStudioLifecycleConfigsRequest =
  typeof ListStudioLifecycleConfigsRequest.Type;

export const ListTrainingJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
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
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NameContains: optionalKey(NameContains),
    StatusEquals: optionalKey(TrainingJobStatus),
    SortBy: optionalKey(SortBy),
    SortOrder: optionalKey(SortOrder),
    WarmPoolStatusEquals: optionalKey(WarmPoolResourceStatus),
    TrainingPlanArnEquals: optionalKey(TrainingPlanArn),
  }),
);

export type ListTrainingJobsRequest = typeof ListTrainingJobsRequest.Type;

export const ListTrainingJobsForHyperParameterTuningJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HyperParameterTuningJobName: HyperParameterTuningJobName,
      NextToken: optionalKey(NextToken),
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
      StatusEquals: optionalKey(TrainingJobStatus),
      SortBy: optionalKey(TrainingJobSortByOptions),
      SortOrder: optionalKey(SortOrder),
    }),
  );

export type ListTrainingJobsForHyperParameterTuningJobRequest =
  typeof ListTrainingJobsForHyperParameterTuningJobRequest.Type;

export const ListTrainingSessionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(NextToken),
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
      CreationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NameContains: optionalKey(NameContains),
      StatusEquals: optionalKey(TrainingSessionStatus),
    }),
);

export type ListTrainingSessionsRequest =
  typeof ListTrainingSessionsRequest.Type;

export const ListTrialComponentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExperimentName: optionalKey(ExperimentEntityName),
    TrialName: optionalKey(ExperimentEntityName),
    SourceArn: optionalKey(String256),
    CreatedAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: optionalKey(SortTrialComponentsBy),
    SortOrder: optionalKey(SortOrder),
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

export type ListTrialComponentsRequest = typeof ListTrialComponentsRequest.Type;

export const ListTrialsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExperimentName: optionalKey(ExperimentEntityName),
    TrialComponentName: optionalKey(ExperimentEntityName),
    CreatedAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: optionalKey(SortTrialsBy),
    SortOrder: optionalKey(SortOrder),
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

export type ListTrialsRequest = typeof ListTrialsRequest.Type;

export const ListUserProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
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
    SortOrder: optionalKey(SortOrder),
    SortBy: optionalKey(UserProfileSortKey),
    DomainIdEquals: optionalKey(DomainId),
    UserProfileNameContains: optionalKey(UserProfileName),
  }),
);

export type ListUserProfilesRequest = typeof ListUserProfilesRequest.Type;

export const ListWorkforcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: optionalKey(ListWorkforcesSortByOptions),
    SortOrder: optionalKey(SortOrder),
    NameContains: optionalKey(WorkforceName),
    NextToken: optionalKey(NextToken),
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

export type ListWorkforcesRequest = typeof ListWorkforcesRequest.Type;

export const ListWorkteamsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: optionalKey(ListWorkteamsSortByOptions),
    SortOrder: optionalKey(SortOrder),
    NameContains: optionalKey(WorkteamName),
    NextToken: optionalKey(NextToken),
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

export type ListWorkteamsRequest = typeof ListWorkteamsRequest.Type;

export const RenderUiTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RenderedContent: Schema_String,
    Errors: Schema_Array(RenderingError),
  }),
);

export type RenderUiTemplateResponse = typeof RenderUiTemplateResponse.Type;

export const SearchTrainingPlanOfferingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceType: optionalKey(ReservedCapacityInstanceType),
      InstanceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(256).annotate({
            expected: "a value less than or equal to 256",
          }),
        ),
      ),
      UltraServerType: optionalKey(UltraServerType),
      UltraServerCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      StartTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DurationHours: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(87600).annotate({
            expected: "a value less than or equal to 87600",
          }),
        ),
      ),
      TargetResources: optionalKey(
        Schema_Array(SageMakerResourceName).check(isMinLength(1)),
      ),
      TrainingPlanArn: optionalKey(Schema_String),
    }),
  );

export type SearchTrainingPlanOfferingsRequest =
  typeof SearchTrainingPlanOfferingsRequest.Type;

export const SendPipelineExecutionStepFailureRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CallbackToken: CallbackToken,
      FailureReason: optionalKey(String256),
      ClientRequestToken: optionalKey(IdempotencyToken),
    }),
  );

export type SendPipelineExecutionStepFailureRequest =
  typeof SendPipelineExecutionStepFailureRequest.Type;

export const StartSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceIdentifier: ResourceIdentifier,
  }),
);

export type StartSessionRequest = typeof StartSessionRequest.Type;

export const StartSessionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SessionId: optionalKey(SessionId),
    StreamUrl: optionalKey(Schema_String),
    TokenValue: optionalKey(TokenValue),
  }),
);

export type StartSessionResponse = typeof StartSessionResponse.Type;

export const UpdateImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeleteProperties: optionalKey(
      Schema_Array(ImageDeleteProperty).check(isMinLength(0), isMaxLength(2)),
    ),
    Description: optionalKey(ImageDescription),
    DisplayName: optionalKey(ImageDisplayName),
    ImageName: ImageName,
    RoleArn: optionalKey(RoleArn),
  }),
);

export type UpdateImageRequest = typeof UpdateImageRequest.Type;

export const AddInferenceGatewayResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: GlobalInferenceGatewayArn,
      Id: GlobalInferenceGatewayId,
      Name: GlobalInferenceGatewayName,
      Gateway: GlobalInferenceGatewayMember,
      Status: optionalKey(GlobalInferenceGatewayMemberStatus),
    }),
);

export type AddInferenceGatewayResponse =
  typeof AddInferenceGatewayResponse.Type;

export const RemoveInferenceGatewayResponse = AddInferenceGatewayResponse;

export type RemoveInferenceGatewayResponse =
  typeof RemoveInferenceGatewayResponse.Type;

export const ListAIWorkloadConfigsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AIWorkloadConfigs: Schema_Array(AIWorkloadConfigSummary),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListAIWorkloadConfigsResponse =
  typeof ListAIWorkloadConfigsResponse.Type;

export const ListClusterExtensionVersionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ExtensionVersions: Schema_Array(ExtensionVersionSummary).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListClusterExtensionVersionsResponse =
  typeof ListClusterExtensionVersionsResponse.Type;

export const SendPipelineExecutionStepSuccessRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CallbackToken: CallbackToken,
      OutputParameters: optionalKey(
        Schema_Array(OutputParameter).check(isMinLength(0), isMaxLength(50)),
      ),
      ClientRequestToken: optionalKey(IdempotencyToken),
    }),
  );

export type SendPipelineExecutionStepSuccessRequest =
  typeof SendPipelineExecutionStepSuccessRequest.Type;

export const ListEdgeDeploymentPlansResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EdgeDeploymentPlanSummaries: Schema_Array(EdgeDeploymentPlanSummary),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListEdgeDeploymentPlansResponse =
  typeof ListEdgeDeploymentPlansResponse.Type;

export const DescribeDeviceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeviceArn: optionalKey(DeviceArn),
    DeviceName: EntityName,
    Description: optionalKey(DeviceDescription),
    DeviceFleetName: EntityName,
    IotThingName: optionalKey(ThingName),
    RegistrationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LatestHeartbeat: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Models: optionalKey(Schema_Array(EdgeModel)),
    MaxModels: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    NextToken: optionalKey(NextToken),
    AgentVersion: optionalKey(EdgeVersion),
  }),
);

export type DescribeDeviceResponse = typeof DescribeDeviceResponse.Type;

export const ListDataQualityJobDefinitionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobDefinitionSummaries: Schema_Array(MonitoringJobDefinitionSummary),
      NextToken: optionalKey(NextToken),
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
  Struct({
    EndpointConfigs: Schema_Array(EndpointConfigSummary),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListEndpointConfigsOutput = typeof ListEndpointConfigsOutput.Type;

export const ListGlobalInferenceGatewaysResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GlobalInferenceGatewaySummaries: Schema_Array(
        GlobalInferenceGatewaySummary,
      ).check(isMinLength(0), isMaxLength(100)),
      NextToken: optionalKey(GlobalInferenceGatewayNextToken),
    }),
  );

export type ListGlobalInferenceGatewaysResponse =
  typeof ListGlobalInferenceGatewaysResponse.Type;

export const ListHumanTaskUisResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HumanTaskUiSummaries: Schema_Array(HumanTaskUiSummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListHumanTaskUisResponse = typeof ListHumanTaskUisResponse.Type;

export const ListInferenceRoutersOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InferenceRouters: Schema_Array(InferenceRouterSummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListInferenceRoutersOutput = typeof ListInferenceRoutersOutput.Type;

export const ListJobSchemaVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(NextToken),
      JobConfigSchemas: Schema_Array(JobConfigSchemaVersionSummary).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    }),
);

export type ListJobSchemaVersionsResponse =
  typeof ListJobSchemaVersionsResponse.Type;

export const CreateModelCardExportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelCardName: ModelCardNameOrArn,
      ModelCardVersion: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      ModelCardExportJobName: EntityName,
      OutputConfig: ModelCardExportOutputConfig,
    }),
);

export type CreateModelCardExportJobRequest =
  typeof CreateModelCardExportJobRequest.Type;

export const DescribeModelCardExportJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ModelCardExportJobName: EntityName,
      ModelCardExportJobArn: ModelCardExportJobArn,
      Status: ModelCardExportJobStatus,
      ModelCardName: EntityName,
      ModelCardVersion: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
      ),
      OutputConfig: ModelCardExportOutputConfig,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      FailureReason: optionalKey(FailureReason),
      ExportArtifacts: optionalKey(ModelCardExportArtifacts),
    }),
  );

export type DescribeModelCardExportJobResponse =
  typeof DescribeModelCardExportJobResponse.Type;

export const ListLeaderboardsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Items: optionalKey(
      Schema_Array(LeaderboardSummary).check(isMinLength(0), isMaxLength(100)),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListLeaderboardsResponse = typeof ListLeaderboardsResponse.Type;

export const ListModelsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Models: Schema_Array(ModelSummary),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListModelsOutput = typeof ListModelsOutput.Type;

export const ListModelCardVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelCardVersionSummaryList: Schema_Array(ModelCardVersionSummary),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListModelCardVersionsResponse =
  typeof ListModelCardVersionsResponse.Type;

export const ListModelCardsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelCardSummaries: Schema_Array(ModelCardSummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListModelCardsResponse = typeof ListModelCardsResponse.Type;

export const ListNotebookInstanceLifecycleConfigsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(NextToken),
      NotebookInstanceLifecycleConfigs: optionalKey(
        Schema_Array(NotebookInstanceLifecycleConfigSummary),
      ),
    }),
  );

export type ListNotebookInstanceLifecycleConfigsOutput =
  typeof ListNotebookInstanceLifecycleConfigsOutput.Type;

export const UpdatePipelineVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PipelineArn: PipelineArn,
      PipelineVersionId: Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      PipelineVersionDisplayName: optionalKey(PipelineVersionName),
      PipelineVersionDescription: optionalKey(PipelineVersionDescription),
      PipelineVersionAliasOperations: optionalKey(AliasOperations),
    }),
);

export type UpdatePipelineVersionRequest =
  typeof UpdatePipelineVersionRequest.Type;

export const ListPipelinesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PipelineSummaries: optionalKey(
      Schema_Array(PipelineSummary).check(isMinLength(0), isMaxLength(100)),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListPipelinesResponse = typeof ListPipelinesResponse.Type;

export const ListStudioLifecycleConfigsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(NextToken),
      StudioLifecycleConfigs: optionalKey(
        Schema_Array(StudioLifecycleConfigDetails),
      ),
    }),
  );

export type ListStudioLifecycleConfigsResponse =
  typeof ListStudioLifecycleConfigsResponse.Type;

export const DescribeSubscribedWorkteamResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SubscribedWorkteam: SubscribedWorkteam,
    }),
  );

export type DescribeSubscribedWorkteamResponse =
  typeof DescribeSubscribedWorkteamResponse.Type;

export const ListSubscribedWorkteamsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SubscribedWorkteams: Schema_Array(SubscribedWorkteam),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListSubscribedWorkteamsResponse =
  typeof ListSubscribedWorkteamsResponse.Type;

export const ListAIBenchmarkJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AIBenchmarkJobs: Schema_Array(AIBenchmarkJobSummary),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListAIBenchmarkJobsResponse =
  typeof ListAIBenchmarkJobsResponse.Type;

export const ListAIRecommendationJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AIRecommendationJobs: Schema_Array(AIRecommendationJobSummary),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListAIRecommendationJobsResponse =
  typeof ListAIRecommendationJobsResponse.Type;

export const ListLineageGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LineageGroupSummaries: optionalKey(Schema_Array(LineageGroupSummary)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListLineageGroupsResponse = typeof ListLineageGroupsResponse.Type;

export const ListAlgorithmsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlgorithmSummaryList: Schema_Array(AlgorithmSummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListAlgorithmsOutput = typeof ListAlgorithmsOutput.Type;

export const ListClusterOperationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(NextToken),
      ClusterOperationSummaries: optionalKey(
        Schema_Array(ClusterOperationSummary),
      ),
    }),
);

export type ListClusterOperationsResponse =
  typeof ListClusterOperationsResponse.Type;

export const ListClusterSchedulerConfigsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterSchedulerConfigSummaries: optionalKey(
        Schema_Array(ClusterSchedulerConfigSummary).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListClusterSchedulerConfigsResponse =
  typeof ListClusterSchedulerConfigsResponse.Type;

export const UpdateDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeviceFleetName: EntityName,
    Devices: Schema_Array(Device),
  }),
);

export type UpdateDevicesRequest = typeof UpdateDevicesRequest.Type;

export const ListDeviceFleetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeviceFleetSummaries: Schema_Array(DeviceFleetSummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListDeviceFleetsResponse = typeof ListDeviceFleetsResponse.Type;

export const ListDomainsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Domains: optionalKey(Schema_Array(DomainDetails)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListDomainsResponse = typeof ListDomainsResponse.Type;

export const ListEdgePackagingJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EdgePackagingJobSummaries: Schema_Array(EdgePackagingJobSummary),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListEdgePackagingJobsResponse =
  typeof ListEdgePackagingJobsResponse.Type;

export const ListEndpointsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Endpoints: Schema_Array(EndpointSummary),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListEndpointsOutput = typeof ListEndpointsOutput.Type;

export const ListFlowDefinitionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FlowDefinitionSummaries: Schema_Array(FlowDefinitionSummary),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListFlowDefinitionsResponse =
  typeof ListFlowDefinitionsResponse.Type;

export const ListInferenceGatewaysResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InferenceGatewaySummaries: Schema_Array(
        GlobalInferenceGatewayMemberSummary,
      ).check(isMinLength(0), isMaxLength(100)),
      NextToken: optionalKey(GlobalInferenceGatewayNextToken),
    }),
);

export type ListInferenceGatewaysResponse =
  typeof ListInferenceGatewaysResponse.Type;

export const ListHubsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HubSummaries: Schema_Array(HubInfo),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListHubsResponse = typeof ListHubsResponse.Type;

export const ListHubContentVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HubContentSummaries: Schema_Array(HubContentInfo),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListHubContentVersionsResponse =
  typeof ListHubContentVersionsResponse.Type;

export const ListHubContentsResponse = ListHubContentVersionsResponse;

export type ListHubContentsResponse = typeof ListHubContentsResponse.Type;

export const ListImagesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Images: optionalKey(Schema_Array(Image)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListImagesResponse = typeof ListImagesResponse.Type;

export const ListImageVersionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImageVersions: optionalKey(Schema_Array(ImageVersion)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListImageVersionsResponse = typeof ListImageVersionsResponse.Type;

export const ListInferenceComponentsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InferenceComponents: Schema_Array(InferenceComponentSummary),
      NextToken: optionalKey(PaginationToken),
    }),
);

export type ListInferenceComponentsOutput =
  typeof ListInferenceComponentsOutput.Type;

export const ListInferenceExperimentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InferenceExperiments: optionalKey(
        Schema_Array(InferenceExperimentSummary),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListInferenceExperimentsResponse =
  typeof ListInferenceExperimentsResponse.Type;

export const ListInferenceRecommendationsJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InferenceRecommendationsJobs: Schema_Array(InferenceRecommendationsJob),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListInferenceRecommendationsJobsResponse =
  typeof ListInferenceRecommendationsJobsResponse.Type;

export const ListJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    JobSummaries: Schema_Array(JobSummary).check(
      isMinLength(0),
      isMaxLength(100),
    ),
  }),
);

export type ListJobsResponse = typeof ListJobsResponse.Type;

export const ListMlflowAppsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Summaries: optionalKey(
      Schema_Array(MlflowAppSummary).check(isMinLength(0), isMaxLength(100)),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListMlflowAppsResponse = typeof ListMlflowAppsResponse.Type;

export const ListMlflowTrackingServersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrackingServerSummaries: optionalKey(
        Schema_Array(TrackingServerSummary).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListMlflowTrackingServersResponse =
  typeof ListMlflowTrackingServersResponse.Type;

export const ListModelCardExportJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelCardExportJobSummaries: Schema_Array(ModelCardExportJobSummary),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListModelCardExportJobsResponse =
  typeof ListModelCardExportJobsResponse.Type;

export const ListMonitoringSchedulesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MonitoringScheduleSummaries: Schema_Array(MonitoringScheduleSummary),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListMonitoringSchedulesResponse =
  typeof ListMonitoringSchedulesResponse.Type;

export const ListNotebookInstancesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(NextToken),
      NotebookInstances: optionalKey(Schema_Array(NotebookInstanceSummary)),
    }),
);

export type ListNotebookInstancesOutput =
  typeof ListNotebookInstancesOutput.Type;

export const ListOptimizationJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OptimizationJobSummaries: Schema_Array(OptimizationJobSummary),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListOptimizationJobsResponse =
  typeof ListOptimizationJobsResponse.Type;

export const ListPartnerAppsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Summaries: optionalKey(Schema_Array(PartnerAppSummary)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListPartnerAppsResponse = typeof ListPartnerAppsResponse.Type;

export const ListPipelineVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PipelineVersionSummaries: optionalKey(
        Schema_Array(PipelineVersionSummary).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListPipelineVersionsResponse =
  typeof ListPipelineVersionsResponse.Type;

export const ListProcessingJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProcessingJobSummaries: Schema_Array(ProcessingJobSummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListProcessingJobsResponse = typeof ListProcessingJobsResponse.Type;

export const ListProjectsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProjectSummaryList: Schema_Array(ProjectSummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListProjectsOutput = typeof ListProjectsOutput.Type;

export const DescribeTrainingPlanExtensionHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrainingPlanExtensions: Schema_Array(TrainingPlanExtension).check(
        isMinLength(0),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeTrainingPlanExtensionHistoryResponse =
  typeof DescribeTrainingPlanExtensionHistoryResponse.Type;

export const ExtendTrainingPlanResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrainingPlanExtensions: Schema_Array(TrainingPlanExtension).check(
      isMinLength(0),
    ),
  }),
);

export type ExtendTrainingPlanResponse = typeof ExtendTrainingPlanResponse.Type;

export const ListTransformJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TransformJobSummaries: Schema_Array(TransformJobSummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListTransformJobsResponse = typeof ListTransformJobsResponse.Type;

export const ListUserProfilesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserProfiles: optionalKey(Schema_Array(UserProfileDetails)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListUserProfilesResponse = typeof ListUserProfilesResponse.Type;

export const ListModelMonitorExecutionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ModelMonitorExecutionSummaries: Schema_Array(
        ModelMonitorExecutionSummary,
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListModelMonitorExecutionsResponse =
  typeof ListModelMonitorExecutionsResponse.Type;

export const ListMonitoringAlertHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MonitoringAlertHistory: optionalKey(
        Schema_Array(MonitoringAlertHistorySummary),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListMonitoringAlertHistoryResponse =
  typeof ListMonitoringAlertHistoryResponse.Type;

export const ListMonitoringExecutionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MonitoringExecutionSummaries: Schema_Array(MonitoringExecutionSummary),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListMonitoringExecutionsResponse =
  typeof ListMonitoringExecutionsResponse.Type;

export const ListTrainingSessionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(NextToken),
      TrainingSessionSummaries: optionalKey(
        Schema_Array(TrainingSessionSummary).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
    }),
);

export type ListTrainingSessionsResponse =
  typeof ListTrainingSessionsResponse.Type;

export const GetSearchSuggestionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PropertyNameSuggestions: optionalKey(
        Schema_Array(PropertyNameSuggestion),
      ),
    }),
);

export type GetSearchSuggestionsResponse =
  typeof GetSearchSuggestionsResponse.Type;

export const DescribeReservedCapacityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedCapacityArn: ReservedCapacityArn,
      ReservedCapacityType: optionalKey(ReservedCapacityType),
      Status: optionalKey(ReservedCapacityStatus),
      AvailabilityZone: optionalKey(AvailabilityZone),
      AvailabilityZoneId: optionalKey(AvailabilityZoneId),
      DurationHours: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(87600).annotate({
            expected: "a value less than or equal to 87600",
          }),
        ),
      ),
      DurationMinutes: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(59).annotate({
            expected: "a value less than or equal to 59",
          }),
        ),
      ),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InstanceType: ReservedCapacityInstanceType,
      TotalInstanceCount: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      AvailableInstanceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      InUseInstanceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      UltraServerSummary: optionalKey(UltraServerSummary),
    }),
  );

export type DescribeReservedCapacityResponse =
  typeof DescribeReservedCapacityResponse.Type;

export const UpdateActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionName: ExperimentEntityName,
    Description: optionalKey(ExperimentDescription),
    Status: optionalKey(ActionStatus),
    Properties: optionalKey(LineageEntityParameters),
    PropertiesToRemove: optionalKey(Schema_Array(StringParameterValue)),
  }),
);

export type UpdateActionRequest = typeof UpdateActionRequest.Type;

export const UpdateContextRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContextName: ContextName,
    Description: optionalKey(ExperimentDescription),
    Properties: optionalKey(LineageEntityParameters),
    PropertiesToRemove: optionalKey(Schema_Array(StringParameterValue)),
  }),
);

export type UpdateContextRequest = typeof UpdateContextRequest.Type;

export const AddTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArn,
    Tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type AddTagsInput = typeof AddTagsInput.Type;

export const AddTagsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type AddTagsOutput = typeof AddTagsOutput.Type;

export const CreateClusterExtensionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterArn: ClusterArn,
      ExtensionName: ExtensionName,
      ExtensionVersion: optionalKey(ExtensionVersion),
      ConfigurationValues: optionalKey(ExtensionConfigurationValues),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
      ClientToken: optionalKey(
        Schema_String.check(isMaxCodePoints(64), schemaPattern),
      ),
    }),
);

export type CreateClusterExtensionRequest =
  typeof CreateClusterExtensionRequest.Type;

export const CreateContextRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContextName: ContextName,
    Source: ContextSource,
    ContextType: String256,
    Description: optionalKey(ExperimentDescription),
    Properties: optionalKey(LineageEntityParameters),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateContextRequest = typeof CreateContextRequest.Type;

export const CreateExperimentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExperimentName: ExperimentEntityName,
    DisplayName: optionalKey(ExperimentEntityName),
    Description: optionalKey(ExperimentDescription),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateExperimentRequest = typeof CreateExperimentRequest.Type;

export const CreateHubContentReferenceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HubName: HubNameOrArn,
      SageMakerPublicHubContentArn: SageMakerPublicHubContentArn,
      HubContentName: optionalKey(HubContentName),
      MinVersion: optionalKey(HubContentVersion),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type CreateHubContentReferenceRequest =
  typeof CreateHubContentReferenceRequest.Type;

export const CreateImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(ImageDescription),
    DisplayName: optionalKey(ImageDisplayName),
    ImageName: ImageName,
    RoleArn: RoleArn,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateImageRequest = typeof CreateImageRequest.Type;

export const CreateJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: JobName,
    RoleArn: RoleArn,
    JobCategory: JobCategory,
    JobConfigSchemaVersion: JobSchemaVersion,
    JobConfigDocument: JobConfigDocument,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateJobRequest = typeof CreateJobRequest.Type;

export const CreateMlflowTrackingServerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrackingServerName: TrackingServerName,
      ArtifactStoreUri: S3Uri,
      TrackingServerSize: optionalKey(TrackingServerSize),
      MlflowVersion: optionalKey(MlflowVersion),
      RoleArn: RoleArn,
      AutomaticModelRegistration: optionalKey(Schema_Boolean),
      WeeklyMaintenanceWindowStart: optionalKey(WeeklyMaintenanceWindowStart),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
      S3BucketOwnerAccountId: optionalKey(AccountId),
      S3BucketOwnerVerification: optionalKey(Schema_Boolean),
    }),
  );

export type CreateMlflowTrackingServerRequest =
  typeof CreateMlflowTrackingServerRequest.Type;

export const CreateModelCardRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelCardName: EntityName,
    SecurityConfig: optionalKey(ModelCardSecurityConfig),
    Content: ModelCardContent,
    ModelCardStatus: ModelCardStatus,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateModelCardRequest = typeof CreateModelCardRequest.Type;

export const CreateModelPackageGroupInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelPackageGroupName: EntityName,
      ModelPackageGroupDescription: optionalKey(EntityDescription),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
      ManagedConfiguration: optionalKey(ManagedConfiguration),
    }),
);

export type CreateModelPackageGroupInput =
  typeof CreateModelPackageGroupInput.Type;

export const CreateStudioLifecycleConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StudioLifecycleConfigName: StudioLifecycleConfigName,
      StudioLifecycleConfigContent: StudioLifecycleConfigContent,
      StudioLifecycleConfigAppType: StudioLifecycleConfigAppType,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type CreateStudioLifecycleConfigRequest =
  typeof CreateStudioLifecycleConfigRequest.Type;

export const CreateTrainingPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrainingPlanName: TrainingPlanName,
    TrainingPlanOfferingId: TrainingPlanOfferingId,
    SpareInstanceCountPerUltraServer: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateTrainingPlanRequest = typeof CreateTrainingPlanRequest.Type;

export const DescribeJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: JobName,
    JobArn: JobArn,
    RoleArn: RoleArn,
    JobCategory: JobCategory,
    JobConfigSchemaVersion: JobSchemaVersion,
    JobConfigDocument: optionalKey(JobConfigDocument),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    JobStatus: JobStatus,
    SecondaryStatus: JobSecondaryStatus,
    SecondaryStatusTransitions: Schema_Array(
      JobSecondaryStatusTransition,
    ).check(isMinLength(0), isMaxLength(100)),
    FailureReason: optionalKey(FailureReason),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type DescribeJobResponse = typeof DescribeJobResponse.Type;

export const ImportHubContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HubContentName: HubContentName,
    HubContentVersion: optionalKey(HubContentVersion),
    HubContentType: HubContentType,
    DocumentSchemaVersion: DocumentSchemaVersion,
    HubName: HubNameOrArn,
    HubContentDisplayName: optionalKey(HubContentDisplayName),
    HubContentDescription: optionalKey(HubContentDescription),
    HubContentMarkdown: optionalKey(HubContentMarkdown),
    HubContentDocument: HubContentDocument,
    SupportStatus: optionalKey(HubContentSupportStatus),
    HubContentSearchKeywords: optionalKey(
      Schema_Array(HubContentSearchKeyword).check(
        isMinLength(0),
        isMaxLength(50),
      ),
    ),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type ImportHubContentRequest = typeof ImportHubContentRequest.Type;

export const ListTagsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListTagsOutput = typeof ListTagsOutput.Type;

export const RegisterDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeviceFleetName: EntityName,
    Devices: Schema_Array(Device),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type RegisterDevicesRequest = typeof RegisterDevicesRequest.Type;

export const BatchAddClusterNodesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterName: ClusterNameOrArn,
      ClientToken: optionalKey(
        Schema_String.check(isMaxCodePoints(64), schemaPattern),
      ),
      NodesToAdd: Schema_Array(AddClusterNodeSpecification).check(
        isMinLength(1),
        isMaxLength(5),
      ),
    }),
);

export type BatchAddClusterNodesRequest =
  typeof BatchAddClusterNodesRequest.Type;

export const BatchAddClusterNodesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Successful: Schema_Array(NodeAdditionResult),
      Failed: Schema_Array(BatchAddClusterNodesError),
    }),
);

export type BatchAddClusterNodesResponse =
  typeof BatchAddClusterNodesResponse.Type;

export const BatchDeleteClusterNodesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Failed: optionalKey(
        Schema_Array(BatchDeleteClusterNodesError).check(
          isMinLength(1),
          isMaxLength(3000),
        ),
      ),
      Successful: optionalKey(
        Schema_Array(ClusterNodeId).check(isMinLength(1), isMaxLength(3000)),
      ),
      FailedNodeLogicalIds: optionalKey(
        Schema_Array(BatchDeleteClusterNodeLogicalIdsError).check(
          isMinLength(1),
          isMaxLength(99),
        ),
      ),
      SuccessfulNodeLogicalIds: optionalKey(
        Schema_Array(ClusterNodeLogicalId).check(
          isMinLength(1),
          isMaxLength(99),
        ),
      ),
    }),
);

export type BatchDeleteClusterNodesResponse =
  typeof BatchDeleteClusterNodesResponse.Type;

export const BatchRebootClusterNodesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Successful: optionalKey(
        Schema_Array(ClusterNodeId).check(isMinLength(1), isMaxLength(3000)),
      ),
      Failed: optionalKey(
        Schema_Array(BatchRebootClusterNodesError).check(
          isMinLength(0),
          isMaxLength(25),
        ),
      ),
      FailedNodeLogicalIds: optionalKey(
        Schema_Array(BatchRebootClusterNodeLogicalIdsError).check(
          isMinLength(0),
          isMaxLength(25),
        ),
      ),
      SuccessfulNodeLogicalIds: optionalKey(
        Schema_Array(ClusterNodeLogicalId).check(
          isMinLength(1),
          isMaxLength(99),
        ),
      ),
    }),
);

export type BatchRebootClusterNodesResponse =
  typeof BatchRebootClusterNodesResponse.Type;

export const BatchReplaceClusterNodesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Successful: optionalKey(
        Schema_Array(ClusterNodeId).check(isMinLength(1), isMaxLength(3000)),
      ),
      Failed: optionalKey(
        Schema_Array(BatchReplaceClusterNodesError).check(
          isMinLength(0),
          isMaxLength(25),
        ),
      ),
      FailedNodeLogicalIds: optionalKey(
        Schema_Array(BatchReplaceClusterNodeLogicalIdsError).check(
          isMinLength(0),
          isMaxLength(25),
        ),
      ),
      SuccessfulNodeLogicalIds: optionalKey(
        Schema_Array(ClusterNodeLogicalId).check(
          isMinLength(1),
          isMaxLength(99),
        ),
      ),
    }),
  );

export type BatchReplaceClusterNodesResponse =
  typeof BatchReplaceClusterNodesResponse.Type;

export const CreateActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionName: ExperimentEntityName,
    Source: ActionSource,
    ActionType: String256,
    Description: optionalKey(ExperimentDescription),
    Status: optionalKey(ActionStatus),
    Properties: optionalKey(LineageEntityParameters),
    MetadataProperties: optionalKey(MetadataProperties),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateActionRequest = typeof CreateActionRequest.Type;

export const CreateTrialRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrialName: ExperimentEntityName,
    DisplayName: optionalKey(ExperimentEntityName),
    ExperimentName: ExperimentEntityName,
    MetadataProperties: optionalKey(MetadataProperties),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateTrialRequest = typeof CreateTrialRequest.Type;

export const CreateAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainId: DomainId,
    UserProfileName: optionalKey(UserProfileName),
    SpaceName: optionalKey(SpaceName),
    AppType: AppType,
    AppName: AppName,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    ResourceSpec: optionalKey(ResourceSpec),
    RecoveryMode: optionalKey(Schema_Boolean),
  }),
);

export type CreateAppRequest = typeof CreateAppRequest.Type;

export const DescribeAppResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppArn: optionalKey(AppArn),
    AppType: optionalKey(AppType),
    AppName: optionalKey(AppName),
    DomainId: optionalKey(DomainId),
    UserProfileName: optionalKey(UserProfileName),
    SpaceName: optionalKey(SpaceName),
    Status: optionalKey(AppStatus),
    EffectiveTrustedIdentityPropagationStatus: optionalKey(FeatureStatus),
    RecoveryMode: optionalKey(Schema_Boolean),
    LastHealthCheckTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUserActivityTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureReason: optionalKey(FailureReason),
    ResourceSpec: optionalKey(ResourceSpec),
    BuiltInLifecycleConfigArn: optionalKey(StudioLifecycleConfigArn),
  }),
);

export type DescribeAppResponse = typeof DescribeAppResponse.Type;

export const UpdateArtifactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArtifactArn: ArtifactArn,
    ArtifactName: optionalKey(ExperimentEntityName),
    Properties: optionalKey(ArtifactProperties),
    PropertiesToRemove: optionalKey(Schema_Array(StringParameterValue)),
  }),
);

export type UpdateArtifactRequest = typeof UpdateArtifactRequest.Type;

export const StartClusterHealthCheckRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterName: ClusterNameOrArn,
      DeepHealthCheckConfigurations: Schema_Array(
        InstanceGroupHealthCheckConfiguration,
      ).check(isMinLength(1), isMaxLength(99)),
    }),
);

export type StartClusterHealthCheckRequest =
  typeof StartClusterHealthCheckRequest.Type;

export const CreateCodeRepositoryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CodeRepositoryName: EntityName,
    GitConfig: GitConfig,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateCodeRepositoryInput = typeof CreateCodeRepositoryInput.Type;

export const DescribeCodeRepositoryOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CodeRepositoryName: EntityName,
      CodeRepositoryArn: CodeRepositoryArn,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      GitConfig: optionalKey(GitConfig),
    }),
);

export type DescribeCodeRepositoryOutput =
  typeof DescribeCodeRepositoryOutput.Type;

export const UpdateCodeRepositoryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CodeRepositoryName: EntityName,
    GitConfig: optionalKey(GitConfigForUpdate),
  }),
);

export type UpdateCodeRepositoryInput = typeof UpdateCodeRepositoryInput.Type;

export const CreateDeviceFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeviceFleetName: EntityName,
    RoleArn: optionalKey(RoleArn),
    Description: optionalKey(DeviceFleetDescription),
    OutputConfig: EdgeOutputConfig,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    EnableIotRoleAlias: optionalKey(Schema_Boolean),
  }),
);

export type CreateDeviceFleetRequest = typeof CreateDeviceFleetRequest.Type;

export const CreateEdgePackagingJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EdgePackagingJobName: EntityName,
      CompilationJobName: EntityName,
      ModelName: EntityName,
      ModelVersion: EdgeVersion,
      RoleArn: RoleArn,
      OutputConfig: EdgeOutputConfig,
      ResourceKey: optionalKey(KmsKeyId),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type CreateEdgePackagingJobRequest =
  typeof CreateEdgePackagingJobRequest.Type;

export const DescribeDeviceFleetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DeviceFleetName: EntityName,
      DeviceFleetArn: DeviceFleetArn,
      OutputConfig: EdgeOutputConfig,
      Description: optionalKey(DeviceFleetDescription),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      RoleArn: optionalKey(RoleArn),
      IotRoleAlias: optionalKey(IotRoleAlias),
    }),
);

export type DescribeDeviceFleetResponse =
  typeof DescribeDeviceFleetResponse.Type;

export const GetDeviceFleetReportResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DeviceFleetArn: DeviceFleetArn,
      DeviceFleetName: EntityName,
      OutputConfig: optionalKey(EdgeOutputConfig),
      Description: optionalKey(DeviceFleetDescription),
      ReportGenerated: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DeviceStats: optionalKey(DeviceStats),
      AgentVersions: optionalKey(Schema_Array(AgentVersion)),
      ModelStats: optionalKey(Schema_Array(EdgeModelStat)),
    }),
);

export type GetDeviceFleetReportResponse =
  typeof GetDeviceFleetReportResponse.Type;

export const UpdateDeviceFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeviceFleetName: EntityName,
    RoleArn: optionalKey(RoleArn),
    Description: optionalKey(DeviceFleetDescription),
    OutputConfig: EdgeOutputConfig,
    EnableIotRoleAlias: optionalKey(Schema_Boolean),
  }),
);

export type UpdateDeviceFleetRequest = typeof UpdateDeviceFleetRequest.Type;

export const CreateGlobalInferenceGatewayRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: GlobalInferenceGatewayName,
      Routing: optionalKey(GlobalInferenceGatewayRouting),
      ExecutionRoleArn: GlobalInferenceGatewayExecutionRoleArn,
      Gateways: Schema_Array(GlobalInferenceGatewayMember).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      ClientToken: optionalKey(GlobalInferenceGatewayClientToken),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type CreateGlobalInferenceGatewayRequest =
  typeof CreateGlobalInferenceGatewayRequest.Type;

export const CreateGlobalInferenceGatewayResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: GlobalInferenceGatewayArn,
      Id: GlobalInferenceGatewayId,
      Name: GlobalInferenceGatewayName,
      Status: GlobalInferenceGatewayStatus,
      ExecutionRoleArn: optionalKey(GlobalInferenceGatewayExecutionRoleArn),
      Routing: optionalKey(GlobalInferenceGatewayRouting),
      Gateways: optionalKey(
        Schema_Array(GlobalInferenceGatewayMember).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    }),
  );

export type CreateGlobalInferenceGatewayResponse =
  typeof CreateGlobalInferenceGatewayResponse.Type;

export const DescribeGlobalInferenceGatewayResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: GlobalInferenceGatewayArn,
      Id: GlobalInferenceGatewayId,
      Name: GlobalInferenceGatewayName,
      ExecutionRoleArn: GlobalInferenceGatewayExecutionRoleArn,
      Status: GlobalInferenceGatewayStatus,
      EndpointUrl: optionalKey(GlobalInferenceGatewayEndpointUrl),
      VpcEndpointServiceName: optionalKey(
        GlobalInferenceGatewayVpcEndpointServiceName,
      ),
      Routing: optionalKey(GlobalInferenceGatewayRouting),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      FailureReason: optionalKey(GlobalInferenceGatewayFailureReason),
    }),
  );

export type DescribeGlobalInferenceGatewayResponse =
  typeof DescribeGlobalInferenceGatewayResponse.Type;

export const UpdateGlobalInferenceGatewayRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Identifier: GlobalInferenceGatewayIdentifier,
      Routing: GlobalInferenceGatewayRouting,
    }),
  );

export type UpdateGlobalInferenceGatewayRequest =
  typeof UpdateGlobalInferenceGatewayRequest.Type;

export const UpdateGlobalInferenceGatewayResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: GlobalInferenceGatewayArn,
      Id: GlobalInferenceGatewayId,
      Name: GlobalInferenceGatewayName,
      Status: GlobalInferenceGatewayStatus,
      Routing: optionalKey(GlobalInferenceGatewayRouting),
    }),
  );

export type UpdateGlobalInferenceGatewayResponse =
  typeof UpdateGlobalInferenceGatewayResponse.Type;

export const CreateHubRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HubName: HubName,
    HubDescription: HubDescription,
    HubDisplayName: optionalKey(HubDisplayName),
    HubSearchKeywords: optionalKey(
      Schema_Array(HubSearchKeyword).check(isMinLength(0), isMaxLength(50)),
    ),
    S3StorageConfig: optionalKey(HubS3StorageConfig),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateHubRequest = typeof CreateHubRequest.Type;

export const CreateHubContentPresignedUrlsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HubName: HubNameOrArn,
      HubContentType: HubContentType,
      HubContentName: HubContentName,
      HubContentVersion: optionalKey(HubContentVersion),
      AccessConfig: optionalKey(PresignedUrlAccessConfig),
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

export type CreateHubContentPresignedUrlsRequest =
  typeof CreateHubContentPresignedUrlsRequest.Type;

export const CreateHubContentPresignedUrlsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuthorizedUrlConfigs: Schema_Array(AuthorizedUrl),
      NextToken: optionalKey(NextToken),
    }),
  );

export type CreateHubContentPresignedUrlsResponse =
  typeof CreateHubContentPresignedUrlsResponse.Type;

export const CreateHumanTaskUiRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HumanTaskUiName: HumanTaskUiName,
    UiTemplate: UiTemplate,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateHumanTaskUiRequest = typeof CreateHumanTaskUiRequest.Type;

export const ListHyperParameterTuningJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HyperParameterTuningJobSummaries: Schema_Array(
        HyperParameterTuningJobSummary,
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListHyperParameterTuningJobsResponse =
  typeof ListHyperParameterTuningJobsResponse.Type;

export const CreateLeaderboardRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: LeaderboardName,
    Type: LeaderboardType,
    Description: optionalKey(LeaderboardDescription),
    RequiredMetrics: optionalKey(
      Schema_Array(LeaderboardRequiredMetric).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    ),
    ClientToken: optionalKey(LeaderboardClientToken),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateLeaderboardRequest = typeof CreateLeaderboardRequest.Type;

export const GetLeaderboardResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(LeaderboardArn),
    Name: optionalKey(LeaderboardName),
    Type: optionalKey(LeaderboardType),
    Description: optionalKey(LeaderboardDescription),
    RequiredMetrics: optionalKey(
      Schema_Array(LeaderboardRequiredMetric).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    ),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetLeaderboardResponse = typeof GetLeaderboardResponse.Type;

export const CreateMlflowAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: MlflowAppName,
    ArtifactStoreUri: S3Uri,
    RoleArn: RoleArn,
    KmsKeyId: optionalKey(KmsKeyId),
    AccessControlConfiguration: optionalKey(AccessControlConfiguration),
    ModelRegistrationMode: optionalKey(ModelRegistrationMode),
    WeeklyMaintenanceWindowStart: optionalKey(WeeklyMaintenanceWindowStart),
    AccountDefaultStatus: optionalKey(AccountDefaultStatus),
    DefaultDomainIdList: optionalKey(Schema_Array(DomainId)),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateMlflowAppRequest = typeof CreateMlflowAppRequest.Type;

export const UpdateMlflowAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: MlflowAppArn,
    Name: optionalKey(MlflowAppName),
    ArtifactStoreUri: optionalKey(S3Uri),
    ModelRegistrationMode: optionalKey(ModelRegistrationMode),
    WeeklyMaintenanceWindowStart: optionalKey(WeeklyMaintenanceWindowStart),
    DefaultDomainIdList: optionalKey(Schema_Array(DomainId)),
    AccountDefaultStatus: optionalKey(AccountDefaultStatus),
    AccessControlConfiguration: optionalKey(AccessControlConfiguration),
  }),
);

export type UpdateMlflowAppRequest = typeof UpdateMlflowAppRequest.Type;

export const CreateNotebookInstanceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NotebookInstanceName: NotebookInstanceName,
      InstanceType: InstanceType,
      SubnetId: optionalKey(SubnetId),
      SecurityGroupIds: optionalKey(
        Schema_Array(SecurityGroupId).check(isMinLength(0), isMaxLength(5)),
      ),
      IpAddressType: optionalKey(IPAddressType),
      RoleArn: RoleArn,
      KmsKeyId: optionalKey(KmsKeyId),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
      LifecycleConfigName: optionalKey(NotebookInstanceLifecycleConfigName),
      DirectInternetAccess: optionalKey(DirectInternetAccess),
      VolumeSizeInGB: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(16384).annotate({
            expected: "a value less than or equal to 16384",
          }),
        ),
      ),
      AcceleratorTypes: optionalKey(
        Schema_Array(NotebookInstanceAcceleratorType),
      ),
      DefaultCodeRepository: optionalKey(CodeRepositoryNameOrUrl),
      AdditionalCodeRepositories: optionalKey(
        Schema_Array(CodeRepositoryNameOrUrl).check(
          isMinLength(0),
          isMaxLength(3),
        ),
      ),
      RootAccess: optionalKey(RootAccess),
      PlatformIdentifier: optionalKey(PlatformIdentifier),
      InstanceMetadataServiceConfiguration: optionalKey(
        InstanceMetadataServiceConfiguration,
      ),
    }),
);

export type CreateNotebookInstanceInput =
  typeof CreateNotebookInstanceInput.Type;

export const DescribeNotebookInstanceOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NotebookInstanceArn: optionalKey(NotebookInstanceArn),
      NotebookInstanceName: optionalKey(NotebookInstanceName),
      NotebookInstanceStatus: optionalKey(NotebookInstanceStatus),
      FailureReason: optionalKey(FailureReason),
      Url: optionalKey(Schema_String),
      InstanceType: optionalKey(InstanceType),
      IpAddressType: optionalKey(IPAddressType),
      SubnetId: optionalKey(SubnetId),
      SecurityGroups: optionalKey(
        Schema_Array(SecurityGroupId).check(isMinLength(0), isMaxLength(5)),
      ),
      RoleArn: optionalKey(RoleArn),
      KmsKeyId: optionalKey(KmsKeyId),
      NetworkInterfaceId: optionalKey(Schema_String),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NotebookInstanceLifecycleConfigName: optionalKey(
        NotebookInstanceLifecycleConfigName,
      ),
      DirectInternetAccess: optionalKey(DirectInternetAccess),
      VolumeSizeInGB: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(16384).annotate({
            expected: "a value less than or equal to 16384",
          }),
        ),
      ),
      AcceleratorTypes: optionalKey(
        Schema_Array(NotebookInstanceAcceleratorType),
      ),
      DefaultCodeRepository: optionalKey(CodeRepositoryNameOrUrl),
      AdditionalCodeRepositories: optionalKey(
        Schema_Array(CodeRepositoryNameOrUrl).check(
          isMinLength(0),
          isMaxLength(3),
        ),
      ),
      RootAccess: optionalKey(RootAccess),
      PlatformIdentifier: optionalKey(PlatformIdentifier),
      InstanceMetadataServiceConfiguration: optionalKey(
        InstanceMetadataServiceConfiguration,
      ),
    }),
);

export type DescribeNotebookInstanceOutput =
  typeof DescribeNotebookInstanceOutput.Type;

export const UpdateNotebookInstanceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NotebookInstanceName: NotebookInstanceName,
      InstanceType: optionalKey(InstanceType),
      IpAddressType: optionalKey(IPAddressType),
      PlatformIdentifier: optionalKey(PlatformIdentifier),
      RoleArn: optionalKey(RoleArn),
      LifecycleConfigName: optionalKey(NotebookInstanceLifecycleConfigName),
      DisassociateLifecycleConfig: optionalKey(Schema_Boolean),
      VolumeSizeInGB: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(16384).annotate({
            expected: "a value less than or equal to 16384",
          }),
        ),
      ),
      DefaultCodeRepository: optionalKey(CodeRepositoryNameOrUrl),
      AdditionalCodeRepositories: optionalKey(
        Schema_Array(CodeRepositoryNameOrUrl).check(
          isMinLength(0),
          isMaxLength(3),
        ),
      ),
      AcceleratorTypes: optionalKey(
        Schema_Array(NotebookInstanceAcceleratorType),
      ),
      DisassociateAcceleratorTypes: optionalKey(Schema_Boolean),
      DisassociateDefaultCodeRepository: optionalKey(Schema_Boolean),
      DisassociateAdditionalCodeRepositories: optionalKey(Schema_Boolean),
      RootAccess: optionalKey(RootAccess),
      InstanceMetadataServiceConfiguration: optionalKey(
        InstanceMetadataServiceConfiguration,
      ),
    }),
);

export type UpdateNotebookInstanceInput =
  typeof UpdateNotebookInstanceInput.Type;

export const CreateNotebookInstanceLifecycleConfigInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NotebookInstanceLifecycleConfigName: NotebookInstanceLifecycleConfigName,
      OnCreate: optionalKey(
        Schema_Array(NotebookInstanceLifecycleHook).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
      OnStart: optionalKey(
        Schema_Array(NotebookInstanceLifecycleHook).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type CreateNotebookInstanceLifecycleConfigInput =
  typeof CreateNotebookInstanceLifecycleConfigInput.Type;

export const DescribeNotebookInstanceLifecycleConfigOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NotebookInstanceLifecycleConfigArn: optionalKey(
        NotebookInstanceLifecycleConfigArn,
      ),
      NotebookInstanceLifecycleConfigName: optionalKey(
        NotebookInstanceLifecycleConfigName,
      ),
      OnCreate: optionalKey(
        Schema_Array(NotebookInstanceLifecycleHook).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
      OnStart: optionalKey(
        Schema_Array(NotebookInstanceLifecycleHook).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type DescribeNotebookInstanceLifecycleConfigOutput =
  typeof DescribeNotebookInstanceLifecycleConfigOutput.Type;

export const UpdateNotebookInstanceLifecycleConfigInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NotebookInstanceLifecycleConfigName: NotebookInstanceLifecycleConfigName,
      OnCreate: optionalKey(
        Schema_Array(NotebookInstanceLifecycleHook).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
      OnStart: optionalKey(
        Schema_Array(NotebookInstanceLifecycleHook).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
    }),
  );

export type UpdateNotebookInstanceLifecycleConfigInput =
  typeof UpdateNotebookInstanceLifecycleConfigInput.Type;

export const CreatePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PipelineName: PipelineName,
    PipelineDisplayName: optionalKey(PipelineName),
    PipelineDefinition: optionalKey(PipelineDefinition),
    PipelineDefinitionS3Location: optionalKey(PipelineDefinitionS3Location),
    PipelineDescription: optionalKey(PipelineDescription),
    ClientRequestToken: IdempotencyToken,
    RoleArn: RoleArn,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    ParallelismConfiguration: optionalKey(ParallelismConfiguration),
    PipelineVersionAliases: optionalKey(
      Schema_Array(PipelineVersionAlias).check(isMinLength(0), isMaxLength(10)),
    ),
  }),
);

export type CreatePipelineRequest = typeof CreatePipelineRequest.Type;

export const UpdatePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PipelineName: PipelineName,
    PipelineDisplayName: optionalKey(PipelineName),
    PipelineDefinition: optionalKey(PipelineDefinition),
    PipelineDefinitionS3Location: optionalKey(PipelineDefinitionS3Location),
    PipelineDescription: optionalKey(PipelineDescription),
    RoleArn: optionalKey(RoleArn),
    ParallelismConfiguration: optionalKey(ParallelismConfiguration),
    PipelineVersionAliases: optionalKey(
      Schema_Array(PipelineVersionAlias).check(isMinLength(0), isMaxLength(10)),
    ),
  }),
);

export type UpdatePipelineRequest = typeof UpdatePipelineRequest.Type;

export const DeleteDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainId: DomainId,
    RetentionPolicy: optionalKey(RetentionPolicy),
  }),
);

export type DeleteDomainRequest = typeof DeleteDomainRequest.Type;

export const DescribeActionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionName: optionalKey(ExperimentEntityNameOrArn),
    ActionArn: optionalKey(ActionArn),
    Source: optionalKey(ActionSource),
    ActionType: optionalKey(String256),
    Description: optionalKey(ExperimentDescription),
    Status: optionalKey(ActionStatus),
    Properties: optionalKey(LineageEntityParameters),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: optionalKey(UserContext),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: optionalKey(UserContext),
    MetadataProperties: optionalKey(MetadataProperties),
    LineageGroupArn: optionalKey(LineageGroupArn),
  }),
);

export type DescribeActionResponse = typeof DescribeActionResponse.Type;

export const DescribeContextResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContextName: optionalKey(ContextName),
    ContextArn: optionalKey(ContextArn),
    Source: optionalKey(ContextSource),
    ContextType: optionalKey(String256),
    Description: optionalKey(ExperimentDescription),
    Properties: optionalKey(LineageEntityParameters),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: optionalKey(UserContext),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: optionalKey(UserContext),
    LineageGroupArn: optionalKey(LineageGroupArn),
  }),
);

export type DescribeContextResponse = typeof DescribeContextResponse.Type;

export const DescribeHubResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HubName: HubName,
    HubArn: HubArn,
    HubDisplayName: optionalKey(HubDisplayName),
    HubDescription: optionalKey(HubDescription),
    HubSearchKeywords: optionalKey(
      Schema_Array(HubSearchKeyword).check(isMinLength(0), isMaxLength(50)),
    ),
    S3StorageConfig: optionalKey(HubS3StorageConfig),
    HubStatus: HubStatus,
    FailureReason: optionalKey(FailureReason),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    CreatedBy: optionalKey(UserContext),
    LastModifiedBy: optionalKey(UserContext),
  }),
);

export type DescribeHubResponse = typeof DescribeHubResponse.Type;

export const DescribeLineageGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LineageGroupName: optionalKey(ExperimentEntityName),
      LineageGroupArn: optionalKey(LineageGroupArn),
      DisplayName: optionalKey(ExperimentEntityName),
      Description: optionalKey(ExperimentDescription),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedBy: optionalKey(UserContext),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedBy: optionalKey(UserContext),
    }),
);

export type DescribeLineageGroupResponse =
  typeof DescribeLineageGroupResponse.Type;

export const DescribeMlflowAppResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(MlflowAppArn),
    Name: optionalKey(MlflowAppName),
    ArtifactStoreUri: optionalKey(S3Uri),
    MlflowVersion: optionalKey(MlflowVersion),
    RoleArn: optionalKey(RoleArn),
    KmsKeyId: optionalKey(KmsKeyId),
    AccessControlConfiguration: optionalKey(AccessControlConfiguration),
    Status: optionalKey(MlflowAppStatus),
    ModelRegistrationMode: optionalKey(ModelRegistrationMode),
    AccountDefaultStatus: optionalKey(AccountDefaultStatus),
    DefaultDomainIdList: optionalKey(Schema_Array(DomainId)),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: optionalKey(UserContext),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: optionalKey(UserContext),
    WeeklyMaintenanceWindowStart: optionalKey(WeeklyMaintenanceWindowStart),
    MaintenanceStatus: optionalKey(MaintenanceStatus),
  }),
);

export type DescribeMlflowAppResponse = typeof DescribeMlflowAppResponse.Type;

export const DescribeMlflowTrackingServerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrackingServerArn: optionalKey(TrackingServerArn),
      TrackingServerName: optionalKey(TrackingServerName),
      ArtifactStoreUri: optionalKey(S3Uri),
      TrackingServerSize: optionalKey(TrackingServerSize),
      MlflowVersion: optionalKey(MlflowVersion),
      RoleArn: optionalKey(RoleArn),
      TrackingServerStatus: optionalKey(TrackingServerStatus),
      TrackingServerMaintenanceStatus: optionalKey(
        TrackingServerMaintenanceStatus,
      ),
      IsActive: optionalKey(IsTrackingServerActive),
      TrackingServerUrl: optionalKey(TrackingServerUrl),
      WeeklyMaintenanceWindowStart: optionalKey(WeeklyMaintenanceWindowStart),
      AutomaticModelRegistration: optionalKey(Schema_Boolean),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedBy: optionalKey(UserContext),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedBy: optionalKey(UserContext),
      S3BucketOwnerAccountId: optionalKey(AccountId),
      S3BucketOwnerVerification: optionalKey(Schema_Boolean),
    }),
  );

export type DescribeMlflowTrackingServerResponse =
  typeof DescribeMlflowTrackingServerResponse.Type;

export const DescribeModelCardResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelCardArn: ModelCardArn,
    ModelCardName: EntityName,
    ModelCardVersion: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
    ),
    Content: ModelCardContent,
    ModelCardStatus: ModelCardStatus,
    SecurityConfig: optionalKey(ModelCardSecurityConfig),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    CreatedBy: UserContext,
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: optionalKey(UserContext),
    ModelCardProcessingStatus: optionalKey(ModelCardProcessingStatus),
  }),
);

export type DescribeModelCardResponse = typeof DescribeModelCardResponse.Type;

export const DescribeModelPackageGroupOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelPackageGroupName: EntityName,
      ModelPackageGroupArn: ModelPackageGroupArn,
      ModelPackageGroupDescription: optionalKey(EntityDescription),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      CreatedBy: UserContext,
      ModelPackageGroupStatus: ModelPackageGroupStatus,
      ManagedConfiguration: optionalKey(ManagedConfiguration),
    }),
);

export type DescribeModelPackageGroupOutput =
  typeof DescribeModelPackageGroupOutput.Type;

export const DescribePipelineResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PipelineArn: optionalKey(PipelineArn),
    PipelineName: optionalKey(PipelineName),
    PipelineDisplayName: optionalKey(PipelineName),
    PipelineDefinition: optionalKey(PipelineDefinition),
    PipelineDescription: optionalKey(PipelineDescription),
    RoleArn: optionalKey(RoleArn),
    PipelineStatus: optionalKey(PipelineStatus),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastRunTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: optionalKey(UserContext),
    LastModifiedBy: optionalKey(UserContext),
    ParallelismConfiguration: optionalKey(ParallelismConfiguration),
    PipelineVersionDisplayName: optionalKey(PipelineVersionName),
    PipelineVersionDescription: optionalKey(PipelineVersionDescription),
    PipelineVersionAliases: optionalKey(
      Schema_Array(PipelineVersionAlias).check(isMinLength(0), isMaxLength(10)),
    ),
  }),
);

export type DescribePipelineResponse = typeof DescribePipelineResponse.Type;

export const DescribeCapacityReservationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservation: CapacityReservationDetail,
    }),
  );

export type DescribeCapacityReservationResponse =
  typeof DescribeCapacityReservationResponse.Type;

export const ListCapacityReservationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationSummaries: Schema_Array(CapacityReservationSummary),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListCapacityReservationsResponse =
  typeof ListCapacityReservationsResponse.Type;

export const ListClustersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    ClusterSummaries: Schema_Array(ClusterSummary),
  }),
);

export type ListClustersResponse = typeof ListClustersResponse.Type;

export const ListClusterEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    Events: optionalKey(
      Schema_Array(ClusterEventSummary).check(isMinLength(0), isMaxLength(100)),
    ),
  }),
);

export type ListClusterEventsResponse = typeof ListClusterEventsResponse.Type;

export const ListClusterExtensionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Extensions: Schema_Array(ExtensionSummary).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListClusterExtensionsResponse =
  typeof ListClusterExtensionsResponse.Type;

export const DescribeClusterOperationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OperationId: optionalKey(ClusterOperationId),
      ClusterArn: optionalKey(ClusterArn),
      Type: optionalKey(ClusterOperationType),
      Status: optionalKey(ClusterOperationStatus),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ScalingDetails: optionalKey(Schema_Array(ClusterOperationScalingDetails)),
      DeepHealthCheckDetails: optionalKey(
        Schema_Array(InstanceGroupHealthCheckConfiguration).check(
          isMinLength(1),
          isMaxLength(99),
        ),
      ),
    }),
  );

export type DescribeClusterOperationResponse =
  typeof DescribeClusterOperationResponse.Type;

export const DescribeEdgePackagingJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EdgePackagingJobArn: EdgePackagingJobArn,
      EdgePackagingJobName: EntityName,
      CompilationJobName: optionalKey(EntityName),
      ModelName: optionalKey(EntityName),
      ModelVersion: optionalKey(EdgeVersion),
      RoleArn: optionalKey(RoleArn),
      OutputConfig: optionalKey(EdgeOutputConfig),
      ResourceKey: optionalKey(KmsKeyId),
      EdgePackagingJobStatus: EdgePackagingJobStatus,
      EdgePackagingJobStatusMessage: optionalKey(Schema_String),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ModelArtifact: optionalKey(S3Uri),
      ModelSignature: optionalKey(Schema_String),
      PresetDeploymentOutput: optionalKey(EdgePresetDeploymentOutput),
    }),
  );

export type DescribeEdgePackagingJobResponse =
  typeof DescribeEdgePackagingJobResponse.Type;

export const DescribeExperimentResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExperimentName: optionalKey(ExperimentEntityName),
    ExperimentArn: optionalKey(ExperimentArn),
    DisplayName: optionalKey(ExperimentEntityName),
    Source: optionalKey(ExperimentSource),
    Description: optionalKey(ExperimentDescription),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: optionalKey(UserContext),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: optionalKey(UserContext),
  }),
);

export type DescribeExperimentResponse = typeof DescribeExperimentResponse.Type;

export const DescribeFeatureMetadataResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
      Description: optionalKey(FeatureDescription),
      Parameters: optionalKey(
        Schema_Array(FeatureParameter).check(isMinLength(0), isMaxLength(25)),
      ),
    }),
);

export type DescribeFeatureMetadataResponse =
  typeof DescribeFeatureMetadataResponse.Type;

export const UpdateFeatureMetadataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FeatureGroupName: FeatureGroupNameOrArn,
      FeatureName: FeatureName,
      Description: optionalKey(FeatureDescription),
      ParameterAdditions: optionalKey(
        Schema_Array(FeatureParameter).check(isMinLength(0), isMaxLength(25)),
      ),
      ParameterRemovals: optionalKey(
        Schema_Array(FeatureParameterKey).check(
          isMinLength(0),
          isMaxLength(25),
        ),
      ),
    }),
);

export type UpdateFeatureMetadataRequest =
  typeof UpdateFeatureMetadataRequest.Type;

export const DescribeHubContentResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HubContentName: HubContentName,
    HubContentArn: HubContentArn,
    HubContentVersion: HubContentVersion,
    HubContentType: HubContentType,
    DocumentSchemaVersion: DocumentSchemaVersion,
    HubName: HubName,
    HubArn: HubArn,
    HubContentDisplayName: optionalKey(HubContentDisplayName),
    HubContentDescription: optionalKey(HubContentDescription),
    HubContentMarkdown: optionalKey(HubContentMarkdown),
    HubContentDocument: HubContentDocument,
    SageMakerPublicHubContentArn: optionalKey(SageMakerPublicHubContentArn),
    ReferenceMinVersion: optionalKey(ReferenceMinVersion),
    SupportStatus: optionalKey(HubContentSupportStatus),
    HubContentSearchKeywords: optionalKey(
      Schema_Array(HubContentSearchKeyword).check(
        isMinLength(0),
        isMaxLength(50),
      ),
    ),
    HubContentDependencies: optionalKey(
      Schema_Array(HubContentDependency).check(isMinLength(0), isMaxLength(50)),
    ),
    HubContentStatus: HubContentStatus,
    FailureReason: optionalKey(FailureReason),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: optionalKey(UserContext),
    LastModifiedBy: optionalKey(UserContext),
  }),
);

export type DescribeHubContentResponse = typeof DescribeHubContentResponse.Type;

export const DescribeHumanTaskUiResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HumanTaskUiArn: HumanTaskUiArn,
      HumanTaskUiName: HumanTaskUiName,
      HumanTaskUiStatus: optionalKey(HumanTaskUiStatus),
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
    Struct({
      TrainingPlanArn: TrainingPlanArn,
      TrainingPlanName: TrainingPlanName,
      Status: TrainingPlanStatus,
      StatusMessage: optionalKey(TrainingPlanStatusMessage),
      DurationHours: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(87600).annotate({
            expected: "a value less than or equal to 87600",
          }),
        ),
      ),
      DurationMinutes: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(59).annotate({
            expected: "a value less than or equal to 59",
          }),
        ),
      ),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpfrontFee: optionalKey(String256),
      CurrencyCode: optionalKey(Schema_String),
      TotalInstanceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      AvailableInstanceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      InUseInstanceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      UnhealthyInstanceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      AvailableSpareInstanceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      TotalUltraServerCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      TargetResources: optionalKey(
        Schema_Array(SageMakerResourceName).check(isMinLength(1)),
      ),
      ResourceAssociations: optionalKey(
        Schema_Array(ResourceAssociation).check(isMinLength(0)),
      ),
      ReservedCapacitySummaries: optionalKey(
        Schema_Array(ReservedCapacitySummary).check(
          isMinLength(0),
          isMaxLength(5),
        ),
      ),
    }),
);

export type DescribeTrainingPlanResponse =
  typeof DescribeTrainingPlanResponse.Type;

export const UpdateTrainingPlanResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrainingPlanArn: TrainingPlanArn,
    Status: TrainingPlanStatus,
    TargetResources: optionalKey(
      Schema_Array(SageMakerResourceName).check(isMinLength(1)),
    ),
    ResourceAssociations: optionalKey(
      Schema_Array(ResourceAssociation).check(isMinLength(0)),
    ),
  }),
);

export type UpdateTrainingPlanResponse = typeof UpdateTrainingPlanResponse.Type;

export const DescribeTrialResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrialName: optionalKey(ExperimentEntityName),
    TrialArn: optionalKey(TrialArn),
    DisplayName: optionalKey(ExperimentEntityName),
    ExperimentName: optionalKey(ExperimentEntityName),
    Source: optionalKey(TrialSource),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: optionalKey(UserContext),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: optionalKey(UserContext),
    MetadataProperties: optionalKey(MetadataProperties),
  }),
);

export type DescribeTrialResponse = typeof DescribeTrialResponse.Type;

export const GetModelMonitorExecutionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ModelMonitorConfigArn: ModelMonitorConfigArn,
      ModelMonitorConfigName: ModelMonitorConfigName,
      ConfigVersion: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      ScheduledAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      StartedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Status: ModelMonitorExecutionStatus,
      FailureReason: optionalKey(ModelMonitorExecutionFailureReason),
      ReasonCode: optionalKey(ModelMonitorExecutionReasonCode),
      TracesRead: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      TracesSampled: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ScorerCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ScorerInvocationsRun: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ScorerInvocationsSucceeded: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ScorerInvocationsFailed: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      PerScorer: optionalKey(
        Schema_Array(ModelMonitorScorerStat).check(isMaxLength(100)),
      ),
      EvalCriteriaVersion: optionalKey(ModelMonitorCriteriaVersion),
    }),
  );

export type GetModelMonitorExecutionResponse =
  typeof GetModelMonitorExecutionResponse.Type;

export const ListCandidatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LeaderboardArn: LeaderboardArn,
    Filters: optionalKey(LeaderboardCandidateFilters),
    SortBy: optionalKey(LeaderboardSortBy),
    SortMetric: optionalKey(LeaderboardSortMetric),
    SortOrder: optionalKey(LeaderboardSortOrder),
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

export type ListCandidatesRequest = typeof ListCandidatesRequest.Type;

export const ListCapacityReservationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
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
      Filters: optionalKey(
        Schema_Array(CapacityReservationFilter).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    }),
);

export type ListCapacityReservationsRequest =
  typeof ListCapacityReservationsRequest.Type;

export const ListCompilationJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CompilationJobSummaries: Schema_Array(CompilationJobSummary),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListCompilationJobsResponse =
  typeof ListCompilationJobsResponse.Type;

export const ListGlobalInferenceGatewaysRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Filters: optionalKey(
        Schema_Array(GlobalInferenceGatewayFilter).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
      NextToken: optionalKey(GlobalInferenceGatewayNextToken),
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

export type ListGlobalInferenceGatewaysRequest =
  typeof ListGlobalInferenceGatewaysRequest.Type;

export const ListInferenceGatewaysRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Identifier: GlobalInferenceGatewayIdentifier,
      Filters: optionalKey(
        Schema_Array(GlobalInferenceGatewayMemberFilter).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
      NextToken: optionalKey(GlobalInferenceGatewayNextToken),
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

export type ListInferenceGatewaysRequest =
  typeof ListInferenceGatewaysRequest.Type;

export const ListLabelingJobsForWorkteamResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LabelingJobSummaryList: Schema_Array(LabelingJobForWorkteamSummary),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListLabelingJobsForWorkteamResponse =
  typeof ListLabelingJobsForWorkteamResponse.Type;

export const ListPipelineExecutionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PipelineExecutionSummaries: optionalKey(
        Schema_Array(PipelineExecutionSummary).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListPipelineExecutionsResponse =
  typeof ListPipelineExecutionsResponse.Type;

export const ListPipelineParametersForExecutionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PipelineParameters: optionalKey(
        Schema_Array(Parameter).check(isMinLength(0), isMaxLength(200)),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListPipelineParametersForExecutionResponse =
  typeof ListPipelineParametersForExecutionResponse.Type;

export const ListResourceCatalogsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceCatalogs: optionalKey(Schema_Array(ResourceCatalog)),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListResourceCatalogsResponse =
  typeof ListResourceCatalogsResponse.Type;

export const ListStageDevicesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeviceDeploymentSummaries: Schema_Array(DeviceDeploymentSummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListStageDevicesResponse = typeof ListStageDevicesResponse.Type;

export const ListTrainingPlansRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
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
    StartTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SortBy: optionalKey(TrainingPlanSortBy),
    SortOrder: optionalKey(TrainingPlanSortOrder),
    Filters: optionalKey(
      Schema_Array(TrainingPlanFilter).check(isMinLength(1), isMaxLength(5)),
    ),
  }),
);

export type ListTrainingPlansRequest = typeof ListTrainingPlansRequest.Type;

export const ListUltraServersByReservedCapacityResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(NextToken),
      UltraServers: Schema_Array(UltraServer).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    }),
  );

export type ListUltraServersByReservedCapacityResponse =
  typeof ListUltraServersByReservedCapacityResponse.Type;

export const MoveClusterNodesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Successful: optionalKey(
      Schema_Array(ClusterNodeId).check(isMinLength(1), isMaxLength(50)),
    ),
    Failed: optionalKey(
      Schema_Array(MoveClusterNodesError).check(
        isMinLength(1),
        isMaxLength(50),
      ),
    ),
    SuccessfulNodeLogicalIds: optionalKey(
      Schema_Array(ClusterNodeLogicalId).check(isMinLength(1), isMaxLength(50)),
    ),
    FailedNodeLogicalIds: optionalKey(
      Schema_Array(MoveClusterNodeLogicalIdsError).check(
        isMinLength(1),
        isMaxLength(50),
      ),
    ),
  }),
);

export type MoveClusterNodesResponse = typeof MoveClusterNodesResponse.Type;

export const RenderUiTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UiTemplate: optionalKey(UiTemplate),
    Task: RenderableTask,
    RoleArn: RoleArn,
    HumanTaskUiArn: optionalKey(HumanTaskUiArn),
  }),
);

export type RenderUiTemplateRequest = typeof RenderUiTemplateRequest.Type;

export const UpdateEndpointWeightsAndCapacitiesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EndpointName: EndpointName,
      DesiredWeightsAndCapacities: Schema_Array(DesiredWeightAndCapacity).check(
        isMinLength(1),
      ),
    }),
  );

export type UpdateEndpointWeightsAndCapacitiesInput =
  typeof UpdateEndpointWeightsAndCapacitiesInput.Type;

export const DescribePipelineExecutionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PipelineArn: optionalKey(PipelineArn),
      PipelineExecutionArn: optionalKey(PipelineExecutionArn),
      PipelineExecutionDisplayName: optionalKey(PipelineExecutionName),
      PipelineExecutionStatus: optionalKey(PipelineExecutionStatus),
      PipelineExecutionDescription: optionalKey(PipelineExecutionDescription),
      PipelineExperimentConfig: optionalKey(PipelineExperimentConfig),
      FailureReason: optionalKey(PipelineExecutionFailureReason),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedBy: optionalKey(UserContext),
      LastModifiedBy: optionalKey(UserContext),
      ParallelismConfiguration: optionalKey(ParallelismConfiguration),
      SelectiveExecutionConfig: optionalKey(SelectiveExecutionConfig),
      PipelineVersionId: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      MLflowConfig: optionalKey(MLflowConfiguration),
      PipelineVersionAliases: optionalKey(
        Schema_Array(PipelineVersionAlias).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
      RoleArn: optionalKey(RoleArn),
    }),
  );

export type DescribePipelineExecutionResponse =
  typeof DescribePipelineExecutionResponse.Type;

export const StartPipelineExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PipelineName: PipelineNameOrArn,
      PipelineExecutionDisplayName: optionalKey(PipelineExecutionName),
      PipelineParameters: optionalKey(
        Schema_Array(Parameter).check(isMinLength(0), isMaxLength(200)),
      ),
      PipelineExecutionDescription: optionalKey(PipelineExecutionDescription),
      ClientRequestToken: IdempotencyToken,
      ParallelismConfiguration: optionalKey(ParallelismConfiguration),
      SelectiveExecutionConfig: optionalKey(SelectiveExecutionConfig),
      PipelineVersionId: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      MlflowExperimentName: optionalKey(MlflowExperimentEntityName),
      PipelineVersionAlias: optionalKey(PipelineVersionAlias),
      RoleArn: optionalKey(RoleArn),
    }),
);

export type StartPipelineExecutionRequest =
  typeof StartPipelineExecutionRequest.Type;

export const QueryLineageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartArns: optionalKey(
      Schema_Array(AssociationEntityArn).check(isMinLength(0), isMaxLength(1)),
    ),
    Direction: optionalKey(Direction),
    IncludeEdges: optionalKey(Schema_Boolean),
    IncludeSource: optionalKey(Schema_Boolean),
    Filters: optionalKey(QueryFilters),
    MaxDepth: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: optionalKey(String8192),
  }),
);

export type QueryLineageRequest = typeof QueryLineageRequest.Type;

export const ListDevicesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeviceSummaries: Schema_Array(DeviceSummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListDevicesResponse = typeof ListDevicesResponse.Type;

export const ListModelPackageGroupsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelPackageGroupSummaryList: Schema_Array(ModelPackageGroupSummary),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListModelPackageGroupsOutput =
  typeof ListModelPackageGroupsOutput.Type;

export const QueryLineageResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Vertices: optionalKey(Schema_Array(Vertex)),
    Edges: optionalKey(Schema_Array(Edge)),
    NextToken: optionalKey(String8192),
  }),
);

export type QueryLineageResponse = typeof QueryLineageResponse.Type;

export const ListAutoMLJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoMLJobSummaries: Schema_Array(AutoMLJobSummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListAutoMLJobsResponse = typeof ListAutoMLJobsResponse.Type;

export const ListActionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionSummaries: optionalKey(Schema_Array(ActionSummary)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListActionsResponse = typeof ListActionsResponse.Type;

export const ListContextsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContextSummaries: optionalKey(Schema_Array(ContextSummary)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListContextsResponse = typeof ListContextsResponse.Type;

export const ListModelMonitorConfigsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelMonitorConfigSummaries: Schema_Array(ModelMonitorConfigSummary),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListModelMonitorConfigsResponse =
  typeof ListModelMonitorConfigsResponse.Type;

export const ListTrainingJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrainingJobSummaries: Schema_Array(TrainingJobSummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListTrainingJobsResponse = typeof ListTrainingJobsResponse.Type;

export const ListTrainingPlansResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    TrainingPlanSummaries: Schema_Array(TrainingPlanSummary),
  }),
);

export type ListTrainingPlansResponse = typeof ListTrainingPlansResponse.Type;

export const SearchTrainingPlanOfferingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrainingPlanOfferings: Schema_Array(TrainingPlanOffering).check(
        isMinLength(0),
      ),
      TrainingPlanExtensionOfferings: optionalKey(
        Schema_Array(TrainingPlanExtensionOffering).check(isMinLength(0)),
      ),
    }),
  );

export type SearchTrainingPlanOfferingsResponse =
  typeof SearchTrainingPlanOfferingsResponse.Type;

export const ListClusterNodesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    ClusterNodeSummaries: Schema_Array(ClusterNodeSummary),
  }),
);

export type ListClusterNodesResponse = typeof ListClusterNodesResponse.Type;

export const ListAppsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Apps: optionalKey(Schema_Array(AppDetails)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListAppsResponse = typeof ListAppsResponse.Type;

export const ListCodeRepositoriesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CodeRepositorySummaryList: Schema_Array(CodeRepositorySummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListCodeRepositoriesOutput = typeof ListCodeRepositoriesOutput.Type;

export const ListModelPackagesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelPackageSummaryList: Schema_Array(ModelPackageSummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListModelPackagesOutput = typeof ListModelPackagesOutput.Type;

export const ListAssociationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssociationSummaries: optionalKey(Schema_Array(AssociationSummary)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListAssociationsResponse = typeof ListAssociationsResponse.Type;

export const ListExperimentsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExperimentSummaries: optionalKey(Schema_Array(ExperimentSummary)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListExperimentsResponse = typeof ListExperimentsResponse.Type;

export const ListFeatureGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FeatureGroupSummaries: Schema_Array(FeatureGroupSummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListFeatureGroupsResponse = typeof ListFeatureGroupsResponse.Type;

export const ListTrialsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrialSummaries: optionalKey(Schema_Array(TrialSummary)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListTrialsResponse = typeof ListTrialsResponse.Type;

export const ListTrialComponentsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TrialComponentSummaries: optionalKey(Schema_Array(TrialComponentSummary)),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListTrialComponentsResponse =
  typeof ListTrialComponentsResponse.Type;

export const CreateCompilationJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CompilationJobName: EntityName,
      RoleArn: RoleArn,
      ModelPackageVersionArn: optionalKey(ModelPackageArn),
      InputConfig: optionalKey(InputConfig),
      OutputConfig: OutputConfig,
      VpcConfig: optionalKey(NeoVpcConfig),
      StoppingCondition: StoppingCondition,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type CreateCompilationJobRequest =
  typeof CreateCompilationJobRequest.Type;

export const DescribeCompilationJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CompilationJobName: EntityName,
      CompilationJobArn: CompilationJobArn,
      CompilationJobStatus: CompilationJobStatus,
      CompilationStartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CompilationEndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StoppingCondition: StoppingCondition,
      InferenceImage: optionalKey(InferenceImage),
      ModelPackageVersionArn: optionalKey(ModelPackageArn),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      FailureReason: FailureReason,
      ModelArtifacts: ModelArtifacts,
      ModelDigests: optionalKey(ModelDigests),
      RoleArn: RoleArn,
      InputConfig: InputConfig,
      OutputConfig: OutputConfig,
      VpcConfig: optionalKey(NeoVpcConfig),
      DerivedInformation: optionalKey(DerivedInformation),
    }),
);

export type DescribeCompilationJobResponse =
  typeof DescribeCompilationJobResponse.Type;

export const ListTrainingJobsForHyperParameterTuningJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrainingJobSummaries: Schema_Array(HyperParameterTrainingJobSummary),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListTrainingJobsForHyperParameterTuningJobResponse =
  typeof ListTrainingJobsForHyperParameterTuningJobResponse.Type;

export const CreateArtifactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArtifactName: optionalKey(ExperimentEntityName),
    Source: ArtifactSource,
    ArtifactType: String256,
    Properties: optionalKey(ArtifactProperties),
    MetadataProperties: optionalKey(MetadataProperties),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateArtifactRequest = typeof CreateArtifactRequest.Type;

export const DeleteArtifactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArtifactArn: optionalKey(ArtifactArn),
    Source: optionalKey(ArtifactSource),
  }),
);

export type DeleteArtifactRequest = typeof DeleteArtifactRequest.Type;

export const DescribeArtifactResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArtifactName: optionalKey(ExperimentEntityNameOrArn),
    ArtifactArn: optionalKey(ArtifactArn),
    Source: optionalKey(ArtifactSource),
    ArtifactType: optionalKey(String256),
    Properties: optionalKey(LineageEntityParameters),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: optionalKey(UserContext),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: optionalKey(UserContext),
    MetadataProperties: optionalKey(MetadataProperties),
    LineageGroupArn: optionalKey(LineageGroupArn),
  }),
);

export type DescribeArtifactResponse = typeof DescribeArtifactResponse.Type;

export const CreateClusterSchedulerConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: EntityName,
      ClusterArn: ClusterArn,
      SchedulerConfig: SchedulerConfig,
      Description: optionalKey(EntityDescription),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type CreateClusterSchedulerConfigRequest =
  typeof CreateClusterSchedulerConfigRequest.Type;

export const DescribeClusterSchedulerConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterSchedulerConfigArn: ClusterSchedulerConfigArn,
      ClusterSchedulerConfigId: ClusterSchedulerConfigId,
      Name: EntityName,
      ClusterSchedulerConfigVersion: Schema_Number.annotate({
        format: "int32",
      }).check(isInt()),
      Status: SchedulerResourceStatus,
      FailureReason: optionalKey(FailureReason),
      StatusDetails: optionalKey(StatusDetailsMap),
      ClusterArn: optionalKey(ClusterArn),
      SchedulerConfig: optionalKey(SchedulerConfig),
      Description: optionalKey(EntityDescription),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      CreatedBy: optionalKey(UserContext),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedBy: optionalKey(UserContext),
    }),
  );

export type DescribeClusterSchedulerConfigResponse =
  typeof DescribeClusterSchedulerConfigResponse.Type;

export const UpdateClusterSchedulerConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterSchedulerConfigId: ClusterSchedulerConfigId,
      TargetVersion: Schema_Number.annotate({ format: "int32" }).check(isInt()),
      SchedulerConfig: optionalKey(SchedulerConfig),
      Description: optionalKey(EntityDescription),
    }),
  );

export type UpdateClusterSchedulerConfigRequest =
  typeof UpdateClusterSchedulerConfigRequest.Type;

export const CreateEdgeDeploymentPlanRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EdgeDeploymentPlanName: EntityName,
      ModelConfigs: Schema_Array(EdgeDeploymentModelConfig),
      DeviceFleetName: EntityName,
      Stages: optionalKey(Schema_Array(DeploymentStage)),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type CreateEdgeDeploymentPlanRequest =
  typeof CreateEdgeDeploymentPlanRequest.Type;

export const CreateEdgeDeploymentStageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EdgeDeploymentPlanName: EntityName,
      Stages: Schema_Array(DeploymentStage),
    }),
  );

export type CreateEdgeDeploymentStageRequest =
  typeof CreateEdgeDeploymentStageRequest.Type;

export const UpdateFeatureGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FeatureGroupName: FeatureGroupNameOrArn,
    FeatureAdditions: optionalKey(
      Schema_Array(FeatureDefinition).check(isMinLength(1), isMaxLength(100)),
    ),
    OnlineStoreConfig: optionalKey(OnlineStoreConfigUpdate),
    ThroughputConfig: optionalKey(ThroughputConfigUpdate),
  }),
);

export type UpdateFeatureGroupRequest = typeof UpdateFeatureGroupRequest.Type;

export const CreateFeatureGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FeatureGroupName: FeatureGroupName,
    RecordIdentifierFeatureName: FeatureName,
    EventTimeFeatureName: FeatureName,
    FeatureDefinitions: Schema_Array(FeatureDefinition).check(
      isMinLength(1),
      isMaxLength(2500),
    ),
    OnlineStoreConfig: optionalKey(OnlineStoreConfig),
    OfflineStoreConfig: optionalKey(OfflineStoreConfig),
    ThroughputConfig: optionalKey(ThroughputConfig),
    RoleArn: optionalKey(RoleArn),
    Description: optionalKey(Description),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateFeatureGroupRequest = typeof CreateFeatureGroupRequest.Type;

export const DescribeFeatureGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FeatureGroupArn: FeatureGroupArn,
      FeatureGroupName: FeatureGroupName,
      RecordIdentifierFeatureName: FeatureName,
      EventTimeFeatureName: FeatureName,
      FeatureDefinitions: Schema_Array(FeatureDefinition).check(
        isMinLength(1),
        isMaxLength(2500),
      ),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      OnlineStoreConfig: optionalKey(OnlineStoreConfig),
      OfflineStoreConfig: optionalKey(OfflineStoreConfig),
      ThroughputConfig: optionalKey(ThroughputConfigDescription),
      RoleArn: optionalKey(RoleArn),
      FeatureGroupStatus: optionalKey(FeatureGroupStatus),
      OfflineStoreStatus: optionalKey(OfflineStoreStatus),
      LastUpdateStatus: optionalKey(LastUpdateStatus),
      FailureReason: optionalKey(FailureReason),
      Description: optionalKey(Description),
      NextToken: NextToken,
      OnlineStoreTotalSizeBytes: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
    }),
);

export type DescribeFeatureGroupResponse =
  typeof DescribeFeatureGroupResponse.Type;

export const CreateFlowDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FlowDefinitionName: FlowDefinitionName,
      HumanLoopRequestSource: optionalKey(HumanLoopRequestSource),
      HumanLoopActivationConfig: optionalKey(HumanLoopActivationConfig),
      HumanLoopConfig: optionalKey(HumanLoopConfig),
      OutputConfig: FlowDefinitionOutputConfig,
      RoleArn: RoleArn,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type CreateFlowDefinitionRequest =
  typeof CreateFlowDefinitionRequest.Type;

export const DescribeFlowDefinitionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FlowDefinitionArn: FlowDefinitionArn,
      FlowDefinitionName: FlowDefinitionName,
      FlowDefinitionStatus: FlowDefinitionStatus,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      HumanLoopRequestSource: optionalKey(HumanLoopRequestSource),
      HumanLoopActivationConfig: optionalKey(HumanLoopActivationConfig),
      HumanLoopConfig: optionalKey(HumanLoopConfig),
      OutputConfig: FlowDefinitionOutputConfig,
      RoleArn: RoleArn,
      FailureReason: optionalKey(FailureReason),
    }),
);

export type DescribeFlowDefinitionResponse =
  typeof DescribeFlowDefinitionResponse.Type;

export const UpdateModelMonitorConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelMonitorConfigNameOrArn: ModelMonitorConfigNameOrArn,
      EvaluationConfig: optionalKey(EvaluationConfig),
      ScheduleConfig: optionalKey(ModelMonitorScheduleConfig),
      RoleArn: optionalKey(RoleArn),
      Enabled: optionalKey(Schema_Boolean),
      ClientToken: optionalKey(ModelMonitorClientToken),
    }),
);

export type UpdateModelMonitorConfigRequest =
  typeof UpdateModelMonitorConfigRequest.Type;

export const CreatePartnerAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: PartnerAppName,
    Type: PartnerAppType,
    ExecutionRoleArn: RoleArn,
    KmsKeyId: optionalKey(KmsKeyId),
    MaintenanceConfig: optionalKey(PartnerAppMaintenanceConfig),
    Tier: NonEmptyString64,
    ApplicationConfig: optionalKey(PartnerAppConfig),
    IdcConfig: optionalKey(IdcConfigInput),
    AuthType: PartnerAppAuthType,
    EnableIamSessionBasedIdentity: optionalKey(Schema_Boolean),
    EnableAutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
    ClientToken: optionalKey(ClientToken),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreatePartnerAppRequest = typeof CreatePartnerAppRequest.Type;

export const DescribePartnerAppResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(PartnerAppArn),
    Name: optionalKey(PartnerAppName),
    Type: optionalKey(PartnerAppType),
    Status: optionalKey(PartnerAppStatus),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExecutionRoleArn: optionalKey(RoleArn),
    KmsKeyId: optionalKey(KmsKeyId),
    BaseUrl: optionalKey(String2048),
    MaintenanceConfig: optionalKey(PartnerAppMaintenanceConfig),
    Tier: optionalKey(NonEmptyString64),
    Version: optionalKey(NonEmptyString64),
    ApplicationConfig: optionalKey(PartnerAppConfig),
    AuthType: optionalKey(PartnerAppAuthType),
    EnableIamSessionBasedIdentity: optionalKey(Schema_Boolean),
    Error: optionalKey(ErrorInfo),
    EnableAutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
    CurrentVersionEolDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AvailableUpgrade: optionalKey(AvailableUpgrade),
    IdcConfig: optionalKey(IdcConfigOutput),
  }),
);

export type DescribePartnerAppResponse = typeof DescribePartnerAppResponse.Type;

export const UpdatePartnerAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: PartnerAppArn,
    MaintenanceConfig: optionalKey(PartnerAppMaintenanceConfig),
    Tier: optionalKey(NonEmptyString64),
    ApplicationConfig: optionalKey(PartnerAppConfig),
    IdcConfig: optionalKey(IdcConfigInput),
    AuthType: optionalKey(PartnerAppAuthType),
    EnableIamSessionBasedIdentity: optionalKey(Schema_Boolean),
    EnableAutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
    AppVersion: optionalKey(MajorMinorVersion),
    ClientToken: optionalKey(ClientToken),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type UpdatePartnerAppRequest = typeof UpdatePartnerAppRequest.Type;

export const UpdateTrainingJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrainingJobName: TrainingJobName,
    ProfilerConfig: optionalKey(ProfilerConfigForUpdate),
    ProfilerRuleConfigurations: optionalKey(
      Schema_Array(ProfilerRuleConfiguration).check(
        isMinLength(0),
        isMaxLength(20),
      ),
    ),
    ResourceConfig: optionalKey(ResourceConfigForUpdate),
    RemoteDebugConfig: optionalKey(RemoteDebugConfigForUpdate),
  }),
);

export type UpdateTrainingJobRequest = typeof UpdateTrainingJobRequest.Type;

export const CreateTrainingSessionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TrainingSessionName: TrainingSessionName,
      ModelPackageGroupArn: optionalKey(ModelPackageGroupArn),
      LoraConfig: LoraConfig,
      RoleArn: RoleArn,
      VpcConfig: optionalKey(VpcConfig),
      ModelConfig: TrainingSessionModelConfig,
      OutputConfig: TrainingSessionOutputConfig,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type CreateTrainingSessionRequest =
  typeof CreateTrainingSessionRequest.Type;

export const CreateTrialComponentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TrialComponentName: ExperimentEntityName,
      DisplayName: optionalKey(ExperimentEntityName),
      Status: optionalKey(TrialComponentStatus),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Parameters: optionalKey(TrialComponentParameters),
      InputArtifacts: optionalKey(TrialComponentArtifacts),
      OutputArtifacts: optionalKey(TrialComponentArtifacts),
      MetadataProperties: optionalKey(MetadataProperties),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type CreateTrialComponentRequest =
  typeof CreateTrialComponentRequest.Type;

export const DescribeTrialComponentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TrialComponentName: optionalKey(ExperimentEntityName),
      TrialComponentArn: optionalKey(TrialComponentArn),
      DisplayName: optionalKey(ExperimentEntityName),
      Source: optionalKey(TrialComponentSource),
      Status: optionalKey(TrialComponentStatus),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedBy: optionalKey(UserContext),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedBy: optionalKey(UserContext),
      Parameters: optionalKey(TrialComponentParameters),
      InputArtifacts: optionalKey(TrialComponentArtifacts),
      OutputArtifacts: optionalKey(TrialComponentArtifacts),
      MetadataProperties: optionalKey(MetadataProperties),
      Metrics: optionalKey(Schema_Array(TrialComponentMetricSummary)),
      LineageGroupArn: optionalKey(LineageGroupArn),
      Sources: optionalKey(Schema_Array(TrialComponentSource)),
    }),
);

export type DescribeTrialComponentResponse =
  typeof DescribeTrialComponentResponse.Type;

export const UpdateTrialComponentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TrialComponentName: ExperimentEntityName,
      DisplayName: optionalKey(ExperimentEntityName),
      Status: optionalKey(TrialComponentStatus),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Parameters: optionalKey(TrialComponentParameters),
      ParametersToRemove: optionalKey(Schema_Array(TrialComponentKey256)),
      InputArtifacts: optionalKey(TrialComponentArtifacts),
      InputArtifactsToRemove: optionalKey(Schema_Array(TrialComponentKey256)),
      OutputArtifacts: optionalKey(TrialComponentArtifacts),
      OutputArtifactsToRemove: optionalKey(Schema_Array(TrialComponentKey256)),
    }),
);

export type UpdateTrialComponentRequest =
  typeof UpdateTrialComponentRequest.Type;

export const CreateWorkforceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CognitoConfig: optionalKey(CognitoConfig),
    OidcConfig: optionalKey(OidcConfig),
    SourceIpConfig: optionalKey(SourceIpConfig),
    WorkforceName: WorkforceName,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    WorkforceVpcConfig: optionalKey(WorkforceVpcConfigRequest),
    IpAddressType: optionalKey(WorkforceIpAddressType),
  }),
);

export type CreateWorkforceRequest = typeof CreateWorkforceRequest.Type;

export const UpdateWorkforceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkforceName: WorkforceName,
    SourceIpConfig: optionalKey(SourceIpConfig),
    OidcConfig: optionalKey(OidcConfig),
    WorkforceVpcConfig: optionalKey(WorkforceVpcConfigRequest),
    IpAddressType: optionalKey(WorkforceIpAddressType),
  }),
);

export type UpdateWorkforceRequest = typeof UpdateWorkforceRequest.Type;

export const DescribeClusterExtensionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ExtensionDetails: ExtensionDetails,
      NodeSummary: optionalKey(ExtensionNodeSummary),
      Health: optionalKey(ExtensionHealth),
    }),
  );

export type DescribeClusterExtensionResponse =
  typeof DescribeClusterExtensionResponse.Type;

export const DescribeEdgeDeploymentPlanResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EdgeDeploymentPlanArn: EdgeDeploymentPlanArn,
      EdgeDeploymentPlanName: EntityName,
      ModelConfigs: Schema_Array(EdgeDeploymentModelConfig),
      DeviceFleetName: EntityName,
      EdgeDeploymentSuccess: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      EdgeDeploymentPending: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      EdgeDeploymentFailed: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      Stages: Schema_Array(DeploymentStageStatusSummary),
      NextToken: optionalKey(NextToken),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type DescribeEdgeDeploymentPlanResponse =
  typeof DescribeEdgeDeploymentPlanResponse.Type;

export const DescribeResourceAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SMCapacityReservationArn: CapacityReservationArn,
      SMCapacityReservationId: SageMakerCapacityReservationId,
      ResourceAssociations: Schema_Array(
        CapacityReservationResourceAssociation,
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeResourceAssociationsResponse =
  typeof DescribeResourceAssociationsResponse.Type;

export const GetCapacityReservationUsageResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SMCapacityReservationId: SageMakerCapacityReservationId,
      TotalInstanceCount: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      AvailableInstanceCount: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      LastRefreshTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      InstanceUsageSet: Schema_Array(CapacityReservationInstanceUsage),
      NextToken: optionalKey(NextToken),
    }),
  );

export type GetCapacityReservationUsageResponse =
  typeof GetCapacityReservationUsageResponse.Type;

export const GetSearchSuggestionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Resource: ResourceType,
      SuggestionQuery: optionalKey(SuggestionQuery),
    }),
);

export type GetSearchSuggestionsRequest =
  typeof GetSearchSuggestionsRequest.Type;

export const ListModelMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SearchExpression: optionalKey(ModelMetadataSearchExpression),
    NextToken: optionalKey(NextToken),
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

export type ListModelMetadataRequest = typeof ListModelMetadataRequest.Type;

export const ListMonitoringAlertsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MonitoringAlertSummaries: optionalKey(
        Schema_Array(MonitoringAlertSummary).check(
          isMinLength(1),
          isMaxLength(100),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListMonitoringAlertsResponse =
  typeof ListMonitoringAlertsResponse.Type;

export const CreateAIBenchmarkJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AIBenchmarkJobName: AIEntityName,
      BenchmarkTarget: AIBenchmarkTarget,
      OutputConfig: AIBenchmarkOutputConfig,
      AIWorkloadConfigIdentifier: AIResourceIdentifier,
      RoleArn: RoleArn,
      NetworkConfig: optionalKey(AIBenchmarkNetworkConfig),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type CreateAIBenchmarkJobRequest =
  typeof CreateAIBenchmarkJobRequest.Type;

export const DescribeAIBenchmarkJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AIBenchmarkJobName: AIEntityName,
      AIBenchmarkJobArn: AIBenchmarkJobArn,
      AIBenchmarkJobStatus: AIBenchmarkJobStatus,
      FailureReason: optionalKey(FailureReason),
      BenchmarkTarget: AIBenchmarkTarget,
      OutputConfig: AIBenchmarkOutputResult,
      AIWorkloadConfigIdentifier: AIResourceIdentifier,
      RoleArn: RoleArn,
      NetworkConfig: optionalKey(AIBenchmarkNetworkConfig),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type DescribeAIBenchmarkJobResponse =
  typeof DescribeAIBenchmarkJobResponse.Type;

export const CreateAppImageConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AppImageConfigName: AppImageConfigName,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
      KernelGatewayImageConfig: optionalKey(KernelGatewayImageConfig),
      JupyterLabAppImageConfig: optionalKey(JupyterLabAppImageConfig),
      CodeEditorAppImageConfig: optionalKey(CodeEditorAppImageConfig),
    }),
);

export type CreateAppImageConfigRequest =
  typeof CreateAppImageConfigRequest.Type;

export const DescribeAppImageConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AppImageConfigArn: optionalKey(AppImageConfigArn),
      AppImageConfigName: optionalKey(AppImageConfigName),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      KernelGatewayImageConfig: optionalKey(KernelGatewayImageConfig),
      JupyterLabAppImageConfig: optionalKey(JupyterLabAppImageConfig),
      CodeEditorAppImageConfig: optionalKey(CodeEditorAppImageConfig),
    }),
);

export type DescribeAppImageConfigResponse =
  typeof DescribeAppImageConfigResponse.Type;

export const UpdateAppImageConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AppImageConfigName: AppImageConfigName,
      KernelGatewayImageConfig: optionalKey(KernelGatewayImageConfig),
      JupyterLabAppImageConfig: optionalKey(JupyterLabAppImageConfig),
      CodeEditorAppImageConfig: optionalKey(CodeEditorAppImageConfig),
    }),
);

export type UpdateAppImageConfigRequest =
  typeof UpdateAppImageConfigRequest.Type;

export const CreateInferenceExperimentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: InferenceExperimentName,
      Type: InferenceExperimentType,
      Schedule: optionalKey(InferenceExperimentSchedule),
      Description: optionalKey(InferenceExperimentDescription),
      RoleArn: RoleArn,
      EndpointName: EndpointName,
      ModelVariants: Schema_Array(ModelVariantConfig).check(
        isMinLength(1),
        isMaxLength(2),
      ),
      DataStorageConfig: optionalKey(InferenceExperimentDataStorageConfig),
      ShadowModeConfig: ShadowModeConfig,
      KmsKey: optionalKey(KmsKeyId),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type CreateInferenceExperimentRequest =
  typeof CreateInferenceExperimentRequest.Type;

export const StopInferenceExperimentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: InferenceExperimentName,
      ModelVariantActions: ModelVariantActionMap,
      DesiredModelVariants: optionalKey(
        Schema_Array(ModelVariantConfig).check(isMinLength(1), isMaxLength(2)),
      ),
      DesiredState: optionalKey(InferenceExperimentStopDesiredState),
      Reason: optionalKey(InferenceExperimentStatusReason),
    }),
);

export type StopInferenceExperimentRequest =
  typeof StopInferenceExperimentRequest.Type;

export const UpdateInferenceExperimentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: InferenceExperimentName,
      Schedule: optionalKey(InferenceExperimentSchedule),
      Description: optionalKey(InferenceExperimentDescription),
      ModelVariants: optionalKey(
        Schema_Array(ModelVariantConfig).check(isMinLength(1), isMaxLength(2)),
      ),
      DataStorageConfig: optionalKey(InferenceExperimentDataStorageConfig),
      ShadowModeConfig: optionalKey(ShadowModeConfig),
    }),
  );

export type UpdateInferenceExperimentRequest =
  typeof UpdateInferenceExperimentRequest.Type;

export const DescribeInferenceExperimentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: InferenceExperimentArn,
      Name: InferenceExperimentName,
      Type: InferenceExperimentType,
      Schedule: optionalKey(InferenceExperimentSchedule),
      Status: InferenceExperimentStatus,
      StatusReason: optionalKey(InferenceExperimentStatusReason),
      Description: optionalKey(InferenceExperimentDescription),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CompletionTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RoleArn: optionalKey(RoleArn),
      EndpointMetadata: EndpointMetadata,
      ModelVariants: Schema_Array(ModelVariantConfigSummary),
      DataStorageConfig: optionalKey(InferenceExperimentDataStorageConfig),
      ShadowModeConfig: optionalKey(ShadowModeConfig),
      KmsKey: optionalKey(KmsKeyId),
    }),
  );

export type DescribeInferenceExperimentResponse =
  typeof DescribeInferenceExperimentResponse.Type;

export const CreateLabelingJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LabelingJobName: LabelingJobName,
    LabelAttributeName: LabelAttributeName,
    InputConfig: LabelingJobInputConfig,
    OutputConfig: LabelingJobOutputConfig,
    RoleArn: RoleArn,
    LabelCategoryConfigS3Uri: optionalKey(S3Uri),
    StoppingConditions: optionalKey(LabelingJobStoppingConditions),
    LabelingJobAlgorithmsConfig: optionalKey(LabelingJobAlgorithmsConfig),
    HumanTaskConfig: HumanTaskConfig,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateLabelingJobRequest = typeof CreateLabelingJobRequest.Type;

export const DescribeLabelingJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LabelingJobStatus: LabelingJobStatus,
      LabelCounters: LabelCounters,
      FailureReason: optionalKey(FailureReason),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      JobReferenceCode: JobReferenceCode,
      LabelingJobName: LabelingJobName,
      LabelingJobArn: LabelingJobArn,
      LabelAttributeName: optionalKey(LabelAttributeName),
      InputConfig: LabelingJobInputConfig,
      OutputConfig: LabelingJobOutputConfig,
      RoleArn: RoleArn,
      LabelCategoryConfigS3Uri: optionalKey(S3Uri),
      StoppingConditions: optionalKey(LabelingJobStoppingConditions),
      LabelingJobAlgorithmsConfig: optionalKey(LabelingJobAlgorithmsConfig),
      HumanTaskConfig: HumanTaskConfig,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
      LabelingJobOutput: optionalKey(LabelingJobOutput),
    }),
);

export type DescribeLabelingJobResponse =
  typeof DescribeLabelingJobResponse.Type;

export const ListArtifactsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArtifactSummaries: optionalKey(Schema_Array(ArtifactSummary)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListArtifactsResponse = typeof ListArtifactsResponse.Type;

export const ListSpacesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Spaces: optionalKey(Schema_Array(SpaceDetails)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListSpacesResponse = typeof ListSpacesResponse.Type;

export const DescribeTrainingSessionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TrainingSessionDetail: TrainingSessionDetail,
    }),
);

export type DescribeTrainingSessionResponse =
  typeof DescribeTrainingSessionResponse.Type;

export const DescribeWorkforceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Workforce: Workforce,
  }),
);

export type DescribeWorkforceResponse = typeof DescribeWorkforceResponse.Type;

export const ListWorkforcesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Workforces: Schema_Array(Workforce),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListWorkforcesResponse = typeof ListWorkforcesResponse.Type;

export const UpdateWorkforceResponse = DescribeWorkforceResponse;

export type UpdateWorkforceResponse = typeof UpdateWorkforceResponse.Type;

export const ListInferenceRecommendationsJobStepsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Steps: optionalKey(Schema_Array(InferenceRecommendationsJobStep)),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListInferenceRecommendationsJobStepsResponse =
  typeof ListInferenceRecommendationsJobStepsResponse.Type;

export const SearchRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Resource: ResourceType,
    SearchExpression: optionalKey(SearchExpression),
    SortBy: optionalKey(ResourcePropertyName),
    SortOrder: optionalKey(SearchSortOrder),
    NextToken: optionalKey(NextToken),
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
    CrossAccountFilterOption: optionalKey(CrossAccountFilterOption),
    VisibilityConditions: optionalKey(
      Schema_Array(VisibilityConditions).check(isMinLength(1), isMaxLength(5)),
    ),
  }),
);

export type SearchRequest = typeof SearchRequest.Type;

export const AddCandidateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LeaderboardArn: LeaderboardArn,
    DisplayName: optionalKey(LeaderboardCandidateDisplayName),
    Labels: optionalKey(LeaderboardLabelMap),
    CandidateConfig: LeaderboardCandidateConfig,
    EvaluationResults: Schema_Array(LeaderboardEvaluationResult).check(
      isMinLength(1),
      isMaxLength(100),
    ),
    ClientToken: optionalKey(LeaderboardClientToken),
  }),
);

export type AddCandidateRequest = typeof AddCandidateRequest.Type;

export const GetCandidateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CandidateId: optionalKey(LeaderboardCandidateId),
    LeaderboardArn: optionalKey(LeaderboardArn),
    DisplayName: optionalKey(LeaderboardCandidateDisplayName),
    Labels: optionalKey(LeaderboardLabelMap),
    CandidateConfig: optionalKey(LeaderboardCandidateConfig),
    EvaluationResults: optionalKey(
      Schema_Array(LeaderboardEvaluationResult).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    ),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetCandidateResponse = typeof GetCandidateResponse.Type;

export const CreateAutoMLJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoMLJobName: AutoMLJobName,
    InputDataConfig: Schema_Array(AutoMLChannel).check(
      isMinLength(1),
      isMaxLength(2),
    ),
    OutputDataConfig: AutoMLOutputDataConfig,
    ProblemType: optionalKey(ProblemType),
    AutoMLJobObjective: optionalKey(AutoMLJobObjective),
    AutoMLJobConfig: optionalKey(AutoMLJobConfig),
    RoleArn: RoleArn,
    GenerateCandidateDefinitionsOnly: optionalKey(Schema_Boolean),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    ModelDeployConfig: optionalKey(ModelDeployConfig),
  }),
);

export type CreateAutoMLJobRequest = typeof CreateAutoMLJobRequest.Type;

export const DescribeClusterNodeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NodeDetails: ClusterNodeDetails,
    }),
);

export type DescribeClusterNodeResponse =
  typeof DescribeClusterNodeResponse.Type;

export const CreateDataQualityJobDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobDefinitionName: MonitoringJobDefinitionName,
      DataQualityBaselineConfig: optionalKey(DataQualityBaselineConfig),
      DataQualityAppSpecification: DataQualityAppSpecification,
      DataQualityJobInput: DataQualityJobInput,
      DataQualityJobOutputConfig: MonitoringOutputConfig,
      JobResources: MonitoringResources,
      NetworkConfig: optionalKey(MonitoringNetworkConfig),
      RoleArn: RoleArn,
      StoppingCondition: optionalKey(MonitoringStoppingCondition),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type CreateDataQualityJobDefinitionRequest =
  typeof CreateDataQualityJobDefinitionRequest.Type;

export const CreateModelBiasJobDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobDefinitionName: MonitoringJobDefinitionName,
      ModelBiasBaselineConfig: optionalKey(ModelBiasBaselineConfig),
      ModelBiasAppSpecification: ModelBiasAppSpecification,
      ModelBiasJobInput: ModelBiasJobInput,
      ModelBiasJobOutputConfig: MonitoringOutputConfig,
      JobResources: MonitoringResources,
      NetworkConfig: optionalKey(MonitoringNetworkConfig),
      RoleArn: RoleArn,
      StoppingCondition: optionalKey(MonitoringStoppingCondition),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type CreateModelBiasJobDefinitionRequest =
  typeof CreateModelBiasJobDefinitionRequest.Type;

export const CreateModelExplainabilityJobDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobDefinitionName: MonitoringJobDefinitionName,
      ModelExplainabilityBaselineConfig: optionalKey(
        ModelExplainabilityBaselineConfig,
      ),
      ModelExplainabilityAppSpecification: ModelExplainabilityAppSpecification,
      ModelExplainabilityJobInput: ModelExplainabilityJobInput,
      ModelExplainabilityJobOutputConfig: MonitoringOutputConfig,
      JobResources: MonitoringResources,
      NetworkConfig: optionalKey(MonitoringNetworkConfig),
      RoleArn: RoleArn,
      StoppingCondition: optionalKey(MonitoringStoppingCondition),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type CreateModelExplainabilityJobDefinitionRequest =
  typeof CreateModelExplainabilityJobDefinitionRequest.Type;

export const CreateModelQualityJobDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobDefinitionName: MonitoringJobDefinitionName,
      ModelQualityBaselineConfig: optionalKey(ModelQualityBaselineConfig),
      ModelQualityAppSpecification: ModelQualityAppSpecification,
      ModelQualityJobInput: ModelQualityJobInput,
      ModelQualityJobOutputConfig: MonitoringOutputConfig,
      JobResources: MonitoringResources,
      NetworkConfig: optionalKey(MonitoringNetworkConfig),
      RoleArn: RoleArn,
      StoppingCondition: optionalKey(MonitoringStoppingCondition),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type CreateModelQualityJobDefinitionRequest =
  typeof CreateModelQualityJobDefinitionRequest.Type;

export const DescribeDataQualityJobDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobDefinitionArn: MonitoringJobDefinitionArn,
      JobDefinitionName: MonitoringJobDefinitionName,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      DataQualityBaselineConfig: optionalKey(DataQualityBaselineConfig),
      DataQualityAppSpecification: DataQualityAppSpecification,
      DataQualityJobInput: DataQualityJobInput,
      DataQualityJobOutputConfig: MonitoringOutputConfig,
      JobResources: MonitoringResources,
      NetworkConfig: optionalKey(MonitoringNetworkConfig),
      RoleArn: RoleArn,
      StoppingCondition: optionalKey(MonitoringStoppingCondition),
    }),
  );

export type DescribeDataQualityJobDefinitionResponse =
  typeof DescribeDataQualityJobDefinitionResponse.Type;

export const DescribeModelBiasJobDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobDefinitionArn: MonitoringJobDefinitionArn,
      JobDefinitionName: MonitoringJobDefinitionName,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ModelBiasBaselineConfig: optionalKey(ModelBiasBaselineConfig),
      ModelBiasAppSpecification: ModelBiasAppSpecification,
      ModelBiasJobInput: ModelBiasJobInput,
      ModelBiasJobOutputConfig: MonitoringOutputConfig,
      JobResources: MonitoringResources,
      NetworkConfig: optionalKey(MonitoringNetworkConfig),
      RoleArn: RoleArn,
      StoppingCondition: optionalKey(MonitoringStoppingCondition),
    }),
  );

export type DescribeModelBiasJobDefinitionResponse =
  typeof DescribeModelBiasJobDefinitionResponse.Type;

export const DescribeModelExplainabilityJobDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobDefinitionArn: MonitoringJobDefinitionArn,
      JobDefinitionName: MonitoringJobDefinitionName,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ModelExplainabilityBaselineConfig: optionalKey(
        ModelExplainabilityBaselineConfig,
      ),
      ModelExplainabilityAppSpecification: ModelExplainabilityAppSpecification,
      ModelExplainabilityJobInput: ModelExplainabilityJobInput,
      ModelExplainabilityJobOutputConfig: MonitoringOutputConfig,
      JobResources: MonitoringResources,
      NetworkConfig: optionalKey(MonitoringNetworkConfig),
      RoleArn: RoleArn,
      StoppingCondition: optionalKey(MonitoringStoppingCondition),
    }),
  );

export type DescribeModelExplainabilityJobDefinitionResponse =
  typeof DescribeModelExplainabilityJobDefinitionResponse.Type;

export const DescribeModelQualityJobDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobDefinitionArn: MonitoringJobDefinitionArn,
      JobDefinitionName: MonitoringJobDefinitionName,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ModelQualityBaselineConfig: optionalKey(ModelQualityBaselineConfig),
      ModelQualityAppSpecification: ModelQualityAppSpecification,
      ModelQualityJobInput: ModelQualityJobInput,
      ModelQualityJobOutputConfig: MonitoringOutputConfig,
      JobResources: MonitoringResources,
      NetworkConfig: optionalKey(MonitoringNetworkConfig),
      RoleArn: RoleArn,
      StoppingCondition: optionalKey(MonitoringStoppingCondition),
    }),
  );

export type DescribeModelQualityJobDefinitionResponse =
  typeof DescribeModelQualityJobDefinitionResponse.Type;

export const CreateModelMonitorConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelMonitorConfigName: ModelMonitorConfigName,
      MonitoringSource: MonitoringSource,
      EvaluationConfig: optionalKey(EvaluationConfig),
      ScheduleConfig: ModelMonitorScheduleConfig,
      RoleArn: RoleArn,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
      ClientToken: optionalKey(ModelMonitorClientToken),
    }),
);

export type CreateModelMonitorConfigRequest =
  typeof CreateModelMonitorConfigRequest.Type;

export const GetModelMonitorConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelMonitorConfigArn: ModelMonitorConfigArn,
      ModelMonitorConfigName: ModelMonitorConfigName,
      MonitoringSource: MonitoringSource,
      EvaluationConfig: optionalKey(EvaluationConfig),
      ScheduleConfig: ModelMonitorScheduleConfig,
      Status: ModelMonitorConfigStatus,
      StatusReason: optionalKey(ModelMonitorConfigStatusReason),
      Version: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      RoleArn: RoleArn,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type GetModelMonitorConfigResponse =
  typeof GetModelMonitorConfigResponse.Type;

export const CreateOptimizationJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OptimizationJobName: EntityName,
      RoleArn: RoleArn,
      ModelSource: OptimizationJobModelSource,
      DeploymentInstanceType: OptimizationJobDeploymentInstanceType,
      MaxInstanceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      OptimizationEnvironment: optionalKey(OptimizationJobEnvironmentVariables),
      OptimizationConfigs: Schema_Array(OptimizationConfig).check(
        isMinLength(0),
        isMaxLength(10),
      ),
      OutputConfig: OptimizationJobOutputConfig,
      StoppingCondition: StoppingCondition,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
      VpcConfig: optionalKey(OptimizationVpcConfig),
      TrainingPlanArns: optionalKey(
        Schema_Array(TrainingPlanArn).check(isMinLength(0), isMaxLength(1)),
      ),
    }),
);

export type CreateOptimizationJobRequest =
  typeof CreateOptimizationJobRequest.Type;

export const DescribeOptimizationJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OptimizationJobArn: OptimizationJobArn,
      OptimizationJobStatus: OptimizationJobStatus,
      OptimizationStartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      OptimizationEndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      FailureReason: optionalKey(FailureReason),
      OptimizationJobName: EntityName,
      ModelSource: OptimizationJobModelSource,
      OptimizationEnvironment: optionalKey(OptimizationJobEnvironmentVariables),
      DeploymentInstanceType: OptimizationJobDeploymentInstanceType,
      MaxInstanceCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      OptimizationConfigs: Schema_Array(OptimizationConfig).check(
        isMinLength(0),
        isMaxLength(10),
      ),
      OutputConfig: OptimizationJobOutputConfig,
      OptimizationOutput: optionalKey(OptimizationOutput),
      RoleArn: RoleArn,
      StoppingCondition: StoppingCondition,
      VpcConfig: optionalKey(OptimizationVpcConfig),
      TrainingPlanArns: optionalKey(
        Schema_Array(TrainingPlanArn).check(isMinLength(0), isMaxLength(1)),
      ),
    }),
);

export type DescribeOptimizationJobResponse =
  typeof DescribeOptimizationJobResponse.Type;

export const CreateProcessingJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProcessingInputs: optionalKey(
      Schema_Array(ProcessingInput).check(isMinLength(0), isMaxLength(10)),
    ),
    ProcessingOutputConfig: optionalKey(ProcessingOutputConfig),
    ProcessingJobName: ProcessingJobName,
    ProcessingResources: ProcessingResources,
    StoppingCondition: optionalKey(ProcessingStoppingCondition),
    AppSpecification: AppSpecification,
    Environment: optionalKey(ProcessingEnvironmentMap),
    NetworkConfig: optionalKey(NetworkConfig),
    RoleArn: RoleArn,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    ExperimentConfig: optionalKey(ExperimentConfig),
  }),
);

export type CreateProcessingJobRequest = typeof CreateProcessingJobRequest.Type;

export const DescribeProcessingJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProcessingInputs: optionalKey(
        Schema_Array(ProcessingInput).check(isMinLength(0), isMaxLength(10)),
      ),
      ProcessingOutputConfig: optionalKey(ProcessingOutputConfig),
      ProcessingJobName: ProcessingJobName,
      ProcessingResources: ProcessingResources,
      StoppingCondition: optionalKey(ProcessingStoppingCondition),
      AppSpecification: AppSpecification,
      Environment: optionalKey(ProcessingEnvironmentMap),
      NetworkConfig: optionalKey(NetworkConfig),
      RoleArn: optionalKey(RoleArn),
      ExperimentConfig: optionalKey(ExperimentConfig),
      ProcessingJobArn: ProcessingJobArn,
      ProcessingJobStatus: ProcessingJobStatus,
      ExitMessage: optionalKey(ExitMessage),
      FailureReason: optionalKey(FailureReason),
      ProcessingEndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ProcessingStartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      MonitoringScheduleArn: optionalKey(MonitoringScheduleArn),
      AutoMLJobArn: optionalKey(AutoMLJobArn),
      TrainingJobArn: optionalKey(TrainingJobArn),
    }),
);

export type DescribeProcessingJobResponse =
  typeof DescribeProcessingJobResponse.Type;

export const UpdateProjectInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProjectName: ProjectEntityName,
    ProjectDescription: optionalKey(EntityDescription),
    ServiceCatalogProvisioningUpdateDetails: optionalKey(
      ServiceCatalogProvisioningUpdateDetails,
    ),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    TemplateProvidersToUpdate: optionalKey(
      Schema_Array(UpdateTemplateProvider).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    ),
  }),
);

export type UpdateProjectInput = typeof UpdateProjectInput.Type;

export const CreateProjectInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProjectName: ProjectEntityName,
    ProjectDescription: optionalKey(EntityDescription),
    ServiceCatalogProvisioningDetails: optionalKey(
      ServiceCatalogProvisioningDetails,
    ),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    TemplateProviders: optionalKey(
      Schema_Array(CreateTemplateProvider).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    ),
    ProjectConfig: optionalKey(ProjectConfig),
  }),
);

export type CreateProjectInput = typeof CreateProjectInput.Type;

export const CreateSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainId: DomainId,
    SpaceName: SpaceName,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    SpaceSettings: optionalKey(SpaceSettings),
    OwnershipSettings: optionalKey(OwnershipSettings),
    SpaceSharingSettings: optionalKey(SpaceSharingSettings),
    SpaceDisplayName: optionalKey(NonEmptyString64),
  }),
);

export type CreateSpaceRequest = typeof CreateSpaceRequest.Type;

export const DescribeSpaceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainId: optionalKey(DomainId),
    SpaceArn: optionalKey(SpaceArn),
    SpaceName: optionalKey(SpaceName),
    HomeEfsFileSystemUid: optionalKey(EfsUid),
    Status: optionalKey(SpaceStatus),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureReason: optionalKey(FailureReason),
    SpaceSettings: optionalKey(SpaceSettings),
    OwnershipSettings: optionalKey(OwnershipSettings),
    SpaceSharingSettings: optionalKey(SpaceSharingSettings),
    SpaceDisplayName: optionalKey(NonEmptyString64),
    Url: optionalKey(String1024),
  }),
);

export type DescribeSpaceResponse = typeof DescribeSpaceResponse.Type;

export const UpdateSpaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainId: DomainId,
    SpaceName: SpaceName,
    SpaceSettings: optionalKey(SpaceSettings),
    SpaceDisplayName: optionalKey(NonEmptyString64),
  }),
);

export type UpdateSpaceRequest = typeof UpdateSpaceRequest.Type;

export const CreateTransformJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TransformJobName: TransformJobName,
    ModelName: ModelName,
    MaxConcurrentTransforms: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ModelClientConfig: optionalKey(ModelClientConfig),
    MaxPayloadInMB: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    BatchStrategy: optionalKey(BatchStrategy),
    Environment: optionalKey(TransformEnvironmentMap),
    TransformInput: TransformInput,
    TransformOutput: TransformOutput,
    DataCaptureConfig: optionalKey(BatchDataCaptureConfig),
    TransformResources: TransformResources,
    DataProcessing: optionalKey(DataProcessing),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    ExperimentConfig: optionalKey(ExperimentConfig),
  }),
);

export type CreateTransformJobRequest = typeof CreateTransformJobRequest.Type;

export const DescribeTransformJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TransformJobName: TransformJobName,
      TransformJobArn: TransformJobArn,
      TransformJobStatus: TransformJobStatus,
      FailureReason: optionalKey(FailureReason),
      ModelName: ModelName,
      MaxConcurrentTransforms: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ModelClientConfig: optionalKey(ModelClientConfig),
      MaxPayloadInMB: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      BatchStrategy: optionalKey(BatchStrategy),
      Environment: optionalKey(TransformEnvironmentMap),
      TransformInput: TransformInput,
      TransformOutput: optionalKey(TransformOutput),
      DataCaptureConfig: optionalKey(BatchDataCaptureConfig),
      TransformResources: TransformResources,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      TransformStartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TransformEndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LabelingJobArn: optionalKey(LabelingJobArn),
      AutoMLJobArn: optionalKey(AutoMLJobArn),
      DataProcessing: optionalKey(DataProcessing),
      ExperimentConfig: optionalKey(ExperimentConfig),
    }),
);

export type DescribeTransformJobResponse =
  typeof DescribeTransformJobResponse.Type;

export const CreateWorkteamRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkteamName: WorkteamName,
    WorkforceName: optionalKey(WorkforceName),
    MemberDefinitions: Schema_Array(MemberDefinition).check(
      isMinLength(1),
      isMaxLength(10),
    ),
    Description: String200,
    NotificationConfiguration: optionalKey(NotificationConfiguration),
    WorkerAccessConfiguration: optionalKey(WorkerAccessConfiguration),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateWorkteamRequest = typeof CreateWorkteamRequest.Type;

export const UpdateWorkteamRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkteamName: WorkteamName,
    MemberDefinitions: optionalKey(
      Schema_Array(MemberDefinition).check(isMinLength(1), isMaxLength(10)),
    ),
    Description: optionalKey(String200),
    NotificationConfiguration: optionalKey(NotificationConfiguration),
    WorkerAccessConfiguration: optionalKey(WorkerAccessConfiguration),
  }),
);

export type UpdateWorkteamRequest = typeof UpdateWorkteamRequest.Type;

export const DescribeProjectOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProjectArn: ProjectArn,
    ProjectName: ProjectEntityName,
    ProjectId: ProjectId,
    ProjectDescription: optionalKey(EntityDescription),
    ServiceCatalogProvisioningDetails: optionalKey(
      ServiceCatalogProvisioningDetails,
    ),
    ServiceCatalogProvisionedProductDetails: optionalKey(
      ServiceCatalogProvisionedProductDetails,
    ),
    ProjectStatus: ProjectStatus,
    TemplateProviderDetails: optionalKey(
      Schema_Array(TemplateProviderDetail).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    ),
    CreatedBy: optionalKey(UserContext),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: optionalKey(UserContext),
    ProjectType: optionalKey(ProjectType),
    ProjectConfigDetails: optionalKey(ProjectConfigDetails),
  }),
);

export type DescribeProjectOutput = typeof DescribeProjectOutput.Type;

export const UpdateClusterSoftwareRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterName: ClusterNameOrArn,
      InstanceGroups: optionalKey(
        Schema_Array(UpdateClusterSoftwareInstanceGroupSpecification).check(
          isMinLength(1),
          isMaxLength(100),
        ),
      ),
      DeploymentConfig: optionalKey(DeploymentConfiguration),
      ImageId: optionalKey(ImageId),
    }),
);

export type UpdateClusterSoftwareRequest =
  typeof UpdateClusterSoftwareRequest.Type;

export const ListAppImageConfigsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(NextToken),
      AppImageConfigs: optionalKey(Schema_Array(AppImageConfigDetails)),
    }),
);

export type ListAppImageConfigsResponse =
  typeof ListAppImageConfigsResponse.Type;

export const CreateModelInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelName: ModelName,
    PrimaryContainer: optionalKey(ContainerDefinition),
    Containers: optionalKey(
      Schema_Array(ContainerDefinition).check(isMinLength(0), isMaxLength(15)),
    ),
    InferenceExecutionConfig: optionalKey(InferenceExecutionConfig),
    ExecutionRoleArn: optionalKey(RoleArn),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    VpcConfig: optionalKey(VpcConfig),
    EnableNetworkIsolation: optionalKey(Schema_Boolean),
  }),
);

export type CreateModelInput = typeof CreateModelInput.Type;

export const DescribeModelOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelName: ModelName,
    PrimaryContainer: optionalKey(ContainerDefinition),
    Containers: optionalKey(
      Schema_Array(ContainerDefinition).check(isMinLength(0), isMaxLength(15)),
    ),
    InferenceExecutionConfig: optionalKey(InferenceExecutionConfig),
    ExecutionRoleArn: optionalKey(RoleArn),
    VpcConfig: optionalKey(VpcConfig),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ModelArn: ModelArn,
    EnableNetworkIsolation: optionalKey(Schema_Boolean),
    DeploymentRecommendation: optionalKey(DeploymentRecommendation),
  }),
);

export type DescribeModelOutput = typeof DescribeModelOutput.Type;

export const CreateTrainingJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrainingJobName: TrainingJobName,
    HyperParameters: optionalKey(HyperParameters),
    AlgorithmSpecification: optionalKey(AlgorithmSpecification),
    RoleArn: RoleArn,
    InputDataConfig: optionalKey(
      Schema_Array(Channel).check(isMinLength(1), isMaxLength(20)),
    ),
    OutputDataConfig: OutputDataConfig,
    ResourceConfig: optionalKey(ResourceConfig),
    VpcConfig: optionalKey(VpcConfig),
    StoppingCondition: optionalKey(StoppingCondition),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    EnableNetworkIsolation: optionalKey(Schema_Boolean),
    EnableInterContainerTrafficEncryption: optionalKey(Schema_Boolean),
    EnableManagedSpotTraining: optionalKey(Schema_Boolean),
    CheckpointConfig: optionalKey(CheckpointConfig),
    DebugHookConfig: optionalKey(DebugHookConfig),
    DebugRuleConfigurations: optionalKey(
      Schema_Array(DebugRuleConfiguration).check(
        isMinLength(0),
        isMaxLength(20),
      ),
    ),
    TensorBoardOutputConfig: optionalKey(TensorBoardOutputConfig),
    ExperimentConfig: optionalKey(ExperimentConfig),
    ProfilerConfig: optionalKey(ProfilerConfig),
    ProfilerRuleConfigurations: optionalKey(
      Schema_Array(ProfilerRuleConfiguration).check(
        isMinLength(0),
        isMaxLength(20),
      ),
    ),
    Environment: optionalKey(TrainingEnvironmentMap),
    RetryStrategy: optionalKey(RetryStrategy),
    RemoteDebugConfig: optionalKey(RemoteDebugConfig),
    InfraCheckConfig: optionalKey(InfraCheckConfig),
    SessionChainingConfig: optionalKey(SessionChainingConfig),
    ServerlessJobConfig: optionalKey(ServerlessJobConfig),
    MlflowConfig: optionalKey(MlflowConfig),
    ModelPackageConfig: optionalKey(ModelPackageConfig),
    DetailedObservabilityConfig: optionalKey(DetailedObservabilityConfig),
  }),
);

export type CreateTrainingJobRequest = typeof CreateTrainingJobRequest.Type;

export const DescribeTrainingJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TrainingJobName: TrainingJobName,
      TrainingJobArn: TrainingJobArn,
      TuningJobArn: optionalKey(HyperParameterTuningJobArn),
      LabelingJobArn: optionalKey(LabelingJobArn),
      AutoMLJobArn: optionalKey(AutoMLJobArn),
      ModelArtifacts: ModelArtifacts,
      TrainingJobStatus: TrainingJobStatus,
      SecondaryStatus: SecondaryStatus,
      FailureReason: optionalKey(FailureReason),
      HyperParameters: optionalKey(HyperParameters),
      AlgorithmSpecification: optionalKey(AlgorithmSpecification),
      RoleArn: optionalKey(RoleArn),
      InputDataConfig: optionalKey(
        Schema_Array(Channel).check(isMinLength(1), isMaxLength(20)),
      ),
      OutputDataConfig: optionalKey(OutputDataConfig),
      ResourceConfig: optionalKey(ResourceConfig),
      WarmPoolStatus: optionalKey(WarmPoolStatus),
      VpcConfig: optionalKey(VpcConfig),
      StoppingCondition: StoppingCondition,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      TrainingStartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TrainingEndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SecondaryStatusTransitions: optionalKey(
        Schema_Array(SecondaryStatusTransition),
      ),
      FinalMetricDataList: optionalKey(
        Schema_Array(MetricData).check(isMinLength(0), isMaxLength(40)),
      ),
      EnableNetworkIsolation: optionalKey(Schema_Boolean),
      EnableInterContainerTrafficEncryption: optionalKey(Schema_Boolean),
      EnableManagedSpotTraining: optionalKey(Schema_Boolean),
      CheckpointConfig: optionalKey(CheckpointConfig),
      TrainingTimeInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      BillableTimeInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      BillableTokenCount: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      DebugHookConfig: optionalKey(DebugHookConfig),
      ExperimentConfig: optionalKey(ExperimentConfig),
      DebugRuleConfigurations: optionalKey(
        Schema_Array(DebugRuleConfiguration).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
      TensorBoardOutputConfig: optionalKey(TensorBoardOutputConfig),
      DebugRuleEvaluationStatuses: optionalKey(
        Schema_Array(DebugRuleEvaluationStatus).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
      ProfilerConfig: optionalKey(ProfilerConfig),
      ProfilerRuleConfigurations: optionalKey(
        Schema_Array(ProfilerRuleConfiguration).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
      ProfilerRuleEvaluationStatuses: optionalKey(
        Schema_Array(ProfilerRuleEvaluationStatus).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
      ProfilingStatus: optionalKey(ProfilingStatus),
      Environment: optionalKey(TrainingEnvironmentMap),
      RetryStrategy: optionalKey(RetryStrategy),
      RemoteDebugConfig: optionalKey(RemoteDebugConfig),
      InfraCheckConfig: optionalKey(InfraCheckConfig),
      ServerlessJobConfig: optionalKey(ServerlessJobConfig),
      MlflowConfig: optionalKey(MlflowConfig),
      ModelPackageConfig: optionalKey(ModelPackageConfig),
      MlflowDetails: optionalKey(MlflowDetails),
      ProgressInfo: optionalKey(TrainingProgressInfo),
      OutputModelPackageArn: optionalKey(ModelPackageArn),
      DetailedObservabilityConfig: optionalKey(DetailedObservabilityConfig),
    }),
);

export type DescribeTrainingJobResponse =
  typeof DescribeTrainingJobResponse.Type;

export const CreateAIWorkloadConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AIWorkloadConfigName: AIEntityName,
      DatasetConfig: optionalKey(AIDatasetConfig),
      AIWorkloadConfigs: optionalKey(AIWorkloadConfigs),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type CreateAIWorkloadConfigRequest =
  typeof CreateAIWorkloadConfigRequest.Type;

export const DescribeAIWorkloadConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AIWorkloadConfigName: AIEntityName,
      AIWorkloadConfigArn: AIWorkloadConfigArn,
      DatasetConfig: optionalKey(AIDatasetConfig),
      AIWorkloadConfigs: optionalKey(AIWorkloadConfigs),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type DescribeAIWorkloadConfigResponse =
  typeof DescribeAIWorkloadConfigResponse.Type;

export const ListLabelingJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LabelingJobSummaryList: optionalKey(Schema_Array(LabelingJobSummary)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListLabelingJobsResponse = typeof ListLabelingJobsResponse.Type;

export const DescribeAutoMLJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoMLJobName: AutoMLJobName,
    AutoMLJobArn: AutoMLJobArn,
    InputDataConfig: Schema_Array(AutoMLChannel).check(
      isMinLength(1),
      isMaxLength(2),
    ),
    OutputDataConfig: AutoMLOutputDataConfig,
    RoleArn: RoleArn,
    AutoMLJobObjective: optionalKey(AutoMLJobObjective),
    ProblemType: optionalKey(ProblemType),
    AutoMLJobConfig: optionalKey(AutoMLJobConfig),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    FailureReason: optionalKey(AutoMLFailureReason),
    PartialFailureReasons: optionalKey(
      Schema_Array(AutoMLPartialFailureReason).check(
        isMinLength(1),
        isMaxLength(5),
      ),
    ),
    BestCandidate: optionalKey(AutoMLCandidate),
    AutoMLJobStatus: AutoMLJobStatus,
    AutoMLJobSecondaryStatus: AutoMLJobSecondaryStatus,
    GenerateCandidateDefinitionsOnly: optionalKey(Schema_Boolean),
    AutoMLJobArtifacts: optionalKey(AutoMLJobArtifacts),
    ResolvedAttributes: optionalKey(ResolvedAttributes),
    ModelDeployConfig: optionalKey(ModelDeployConfig),
    ModelDeployResult: optionalKey(ModelDeployResult),
  }),
);

export type DescribeAutoMLJobResponse = typeof DescribeAutoMLJobResponse.Type;

export const ListCandidatesForAutoMLJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Candidates: Schema_Array(AutoMLCandidate),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListCandidatesForAutoMLJobResponse =
  typeof ListCandidatesForAutoMLJobResponse.Type;

export const ListCandidatesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Items: optionalKey(
      Schema_Array(LeaderboardCandidateSummary).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListCandidatesResponse = typeof ListCandidatesResponse.Type;

export const CreateComputeQuotaRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: EntityName,
    Description: optionalKey(EntityDescription),
    ClusterArn: ClusterArn,
    ComputeQuotaConfig: ComputeQuotaConfig,
    ComputeQuotaTarget: ComputeQuotaTarget,
    ActivationState: optionalKey(ActivationState),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateComputeQuotaRequest = typeof CreateComputeQuotaRequest.Type;

export const DescribeComputeQuotaResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ComputeQuotaArn: ComputeQuotaArn,
      ComputeQuotaId: ComputeQuotaId,
      Name: EntityName,
      Description: optionalKey(EntityDescription),
      ComputeQuotaVersion: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
      ),
      Status: SchedulerResourceStatus,
      FailureReason: optionalKey(FailureReason),
      ClusterArn: optionalKey(ClusterArn),
      ComputeQuotaConfig: optionalKey(ComputeQuotaConfig),
      ComputeQuotaTarget: ComputeQuotaTarget,
      ActivationState: optionalKey(ActivationState),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      CreatedBy: optionalKey(UserContext),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedBy: optionalKey(UserContext),
    }),
);

export type DescribeComputeQuotaResponse =
  typeof DescribeComputeQuotaResponse.Type;

export const UpdateComputeQuotaRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ComputeQuotaId: ComputeQuotaId,
    TargetVersion: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ComputeQuotaConfig: optionalKey(ComputeQuotaConfig),
    ComputeQuotaTarget: optionalKey(ComputeQuotaTarget),
    ActivationState: optionalKey(ActivationState),
    Description: optionalKey(EntityDescription),
  }),
);

export type UpdateComputeQuotaRequest = typeof UpdateComputeQuotaRequest.Type;

export const CreateEndpointInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointName: EndpointName,
    EndpointConfigName: EndpointConfigName,
    DeploymentConfig: optionalKey(DeploymentConfig),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateEndpointInput = typeof CreateEndpointInput.Type;

export const UpdateEndpointInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointName: EndpointName,
    EndpointConfigName: EndpointConfigName,
    RetainAllVariantProperties: optionalKey(Schema_Boolean),
    ExcludeRetainedVariantProperties: optionalKey(
      Schema_Array(VariantProperty).check(isMinLength(0), isMaxLength(3)),
    ),
    DeploymentConfig: optionalKey(DeploymentConfig),
    RetainDeploymentConfig: optionalKey(Schema_Boolean),
  }),
);

export type UpdateEndpointInput = typeof UpdateEndpointInput.Type;

export const CreateInferenceComponentInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InferenceComponentName: InferenceComponentName,
      EndpointName: EndpointName,
      VariantName: optionalKey(VariantName),
      Specification: optionalKey(InferenceComponentSpecification),
      Specifications: optionalKey(
        Schema_Array(InferenceComponentSpecification).check(
          isMinLength(1),
          isMaxLength(5),
        ),
      ),
      RuntimeConfig: optionalKey(InferenceComponentRuntimeConfig),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type CreateInferenceComponentInput =
  typeof CreateInferenceComponentInput.Type;

export const UpdateInferenceComponentInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InferenceComponentName: InferenceComponentName,
      Specification: optionalKey(InferenceComponentSpecification),
      Specifications: optionalKey(
        Schema_Array(InferenceComponentSpecification).check(
          isMinLength(1),
          isMaxLength(5),
        ),
      ),
      RuntimeConfig: optionalKey(InferenceComponentRuntimeConfig),
      DeploymentConfig: optionalKey(InferenceComponentDeploymentConfig),
    }),
);

export type UpdateInferenceComponentInput =
  typeof UpdateInferenceComponentInput.Type;

export const DescribeInferenceComponentOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InferenceComponentName: InferenceComponentName,
      InferenceComponentArn: InferenceComponentArn,
      EndpointName: EndpointName,
      EndpointArn: EndpointArn,
      VariantName: optionalKey(VariantName),
      FailureReason: optionalKey(FailureReason),
      Specification: optionalKey(InferenceComponentSpecificationSummary),
      Specifications: optionalKey(
        Schema_Array(InferenceComponentSpecificationSummary).check(
          isMinLength(1),
        ),
      ),
      RuntimeConfig: optionalKey(InferenceComponentRuntimeConfigSummary),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      InferenceComponentStatus: optionalKey(InferenceComponentStatus),
      LastDeploymentConfig: optionalKey(InferenceComponentDeploymentConfig),
    }),
  );

export type DescribeInferenceComponentOutput =
  typeof DescribeInferenceComponentOutput.Type;

export const DescribeWorkteamResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Workteam: Workteam,
  }),
);

export type DescribeWorkteamResponse = typeof DescribeWorkteamResponse.Type;

export const ListWorkteamsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Workteams: Schema_Array(Workteam),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListWorkteamsResponse = typeof ListWorkteamsResponse.Type;

export const UpdateWorkteamResponse = DescribeWorkteamResponse;

export type UpdateWorkteamResponse = typeof UpdateWorkteamResponse.Type;

export const CreateUserProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainId: DomainId,
    UserProfileName: UserProfileName,
    SingleSignOnUserIdentifier: optionalKey(SingleSignOnUserIdentifier),
    SingleSignOnUserValue: optionalKey(String256),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    UserSettings: optionalKey(UserSettings),
  }),
);

export type CreateUserProfileRequest = typeof CreateUserProfileRequest.Type;

export const DescribeUserProfileResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainId: optionalKey(DomainId),
      UserProfileArn: optionalKey(UserProfileArn),
      UserProfileName: optionalKey(UserProfileName),
      HomeEfsFileSystemUid: optionalKey(EfsUid),
      Status: optionalKey(UserProfileStatus),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      FailureReason: optionalKey(FailureReason),
      SingleSignOnUserIdentifier: optionalKey(SingleSignOnUserIdentifier),
      SingleSignOnUserValue: optionalKey(String256),
      UserSettings: optionalKey(UserSettings),
    }),
);

export type DescribeUserProfileResponse =
  typeof DescribeUserProfileResponse.Type;

export const UpdateUserProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainId: DomainId,
    UserProfileName: UserProfileName,
    UserSettings: optionalKey(UserSettings),
  }),
);

export type UpdateUserProfileRequest = typeof UpdateUserProfileRequest.Type;

export const CreateDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainName: DomainName,
    AuthMode: AuthMode,
    DefaultUserSettings: UserSettings,
    DomainSettings: optionalKey(DomainSettings),
    SubnetIds: optionalKey(
      Schema_Array(SubnetId).check(isMinLength(1), isMaxLength(16)),
    ),
    VpcId: optionalKey(VpcId),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    AppNetworkAccessType: optionalKey(AppNetworkAccessType),
    HomeEfsFileSystemKmsKeyId: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(2048),
        schemaPattern_2,
      ),
    ),
    KmsKeyId: optionalKey(KmsKeyId),
    AppSecurityGroupManagement: optionalKey(AppSecurityGroupManagement),
    HomeEfsFileSystemCreation: optionalKey(HomeEfsFileSystemCreation),
    TagPropagation: optionalKey(TagPropagation),
    DefaultSpaceSettings: optionalKey(DefaultSpaceSettings),
  }),
);

export type CreateDomainRequest = typeof CreateDomainRequest.Type;

export const DescribeDomainResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainArn: optionalKey(DomainArn),
    DomainId: optionalKey(DomainId),
    DomainName: optionalKey(DomainName),
    HomeEfsFileSystemId: optionalKey(ResourceId),
    SingleSignOnManagedApplicationInstanceId: optionalKey(String256),
    SingleSignOnApplicationArn: optionalKey(SingleSignOnApplicationArn),
    Status: optionalKey(DomainStatus),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureReason: optionalKey(FailureReason),
    SecurityGroupIdForDomainBoundary: optionalKey(SecurityGroupId),
    AuthMode: optionalKey(AuthMode),
    DefaultUserSettings: optionalKey(UserSettings),
    DomainSettings: optionalKey(DomainSettings),
    AppNetworkAccessType: optionalKey(AppNetworkAccessType),
    HomeEfsFileSystemKmsKeyId: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(2048),
        schemaPattern_2,
      ),
    ),
    SubnetIds: optionalKey(
      Schema_Array(SubnetId).check(isMinLength(1), isMaxLength(16)),
    ),
    Url: optionalKey(String1024),
    VpcId: optionalKey(VpcId),
    KmsKeyId: optionalKey(KmsKeyId),
    AppSecurityGroupManagement: optionalKey(AppSecurityGroupManagement),
    HomeEfsFileSystemCreation: optionalKey(HomeEfsFileSystemCreation),
    TagPropagation: optionalKey(TagPropagation),
    DefaultSpaceSettings: optionalKey(DefaultSpaceSettings),
  }),
);

export type DescribeDomainResponse = typeof DescribeDomainResponse.Type;

export const UpdateDomainRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainId: DomainId,
    DefaultUserSettings: optionalKey(UserSettings),
    DomainSettingsForUpdate: optionalKey(DomainSettingsForUpdate),
    AppSecurityGroupManagement: optionalKey(AppSecurityGroupManagement),
    DefaultSpaceSettings: optionalKey(DefaultSpaceSettings),
    SubnetIds: optionalKey(
      Schema_Array(SubnetId).check(isMinLength(1), isMaxLength(16)),
    ),
    AppNetworkAccessType: optionalKey(AppNetworkAccessType),
    TagPropagation: optionalKey(TagPropagation),
    HomeEfsFileSystemCreation: optionalKey(HomeEfsFileSystemCreation),
    VpcId: optionalKey(VpcId),
  }),
);

export type UpdateDomainRequest = typeof UpdateDomainRequest.Type;

export const CreateEndpointConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointConfigName: EndpointConfigName,
    ProductionVariants: Schema_Array(ProductionVariant).check(
      isMinLength(1),
      isMaxLength(10),
    ),
    DataCaptureConfig: optionalKey(DataCaptureConfig),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    KmsKeyId: optionalKey(KmsKeyId),
    AsyncInferenceConfig: optionalKey(AsyncInferenceConfig),
    ExplainerConfig: optionalKey(ExplainerConfig),
    ShadowProductionVariants: optionalKey(
      Schema_Array(ProductionVariant).check(isMinLength(1), isMaxLength(10)),
    ),
    ExecutionRoleArn: optionalKey(RoleArn),
    VpcConfig: optionalKey(VpcConfig),
    EnableNetworkIsolation: optionalKey(Schema_Boolean),
    MetricsConfig: optionalKey(MetricsConfig),
    TracingConfig: optionalKey(TracingConfig),
    CrossRegionTrafficConfig: optionalKey(CrossRegionTrafficConfig),
  }),
);

export type CreateEndpointConfigInput = typeof CreateEndpointConfigInput.Type;

export const DescribeEndpointOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointName: EndpointName,
    EndpointArn: EndpointArn,
    EndpointConfigName: optionalKey(EndpointConfigName),
    ProductionVariants: optionalKey(
      Schema_Array(ProductionVariantSummary).check(isMinLength(1)),
    ),
    DataCaptureConfig: optionalKey(DataCaptureConfigSummary),
    EndpointStatus: EndpointStatus,
    FailureReason: optionalKey(FailureReason),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastDeploymentConfig: optionalKey(DeploymentConfig),
    AsyncInferenceConfig: optionalKey(AsyncInferenceConfig),
    PendingDeploymentSummary: optionalKey(PendingDeploymentSummary),
    ExplainerConfig: optionalKey(ExplainerConfig),
    ShadowProductionVariants: optionalKey(
      Schema_Array(ProductionVariantSummary).check(isMinLength(1)),
    ),
    MetricsConfig: optionalKey(MetricsConfig),
    TracingConfig: optionalKey(TracingConfig),
    CrossRegionTrafficConfig: optionalKey(CrossRegionTrafficConfig),
  }),
);

export type DescribeEndpointOutput = typeof DescribeEndpointOutput.Type;

export const DescribeEndpointConfigOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EndpointConfigName: EndpointConfigName,
      EndpointConfigArn: EndpointConfigArn,
      ProductionVariants: Schema_Array(ProductionVariant).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      DataCaptureConfig: optionalKey(DataCaptureConfig),
      KmsKeyId: optionalKey(KmsKeyId),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      AsyncInferenceConfig: optionalKey(AsyncInferenceConfig),
      ExplainerConfig: optionalKey(ExplainerConfig),
      ShadowProductionVariants: optionalKey(
        Schema_Array(ProductionVariant).check(isMinLength(1), isMaxLength(10)),
      ),
      ExecutionRoleArn: optionalKey(RoleArn),
      VpcConfig: optionalKey(VpcConfig),
      EnableNetworkIsolation: optionalKey(Schema_Boolean),
      MetricsConfig: optionalKey(MetricsConfig),
      TracingConfig: optionalKey(TracingConfig),
      CrossRegionTrafficConfig: optionalKey(CrossRegionTrafficConfig),
    }),
);

export type DescribeEndpointConfigOutput =
  typeof DescribeEndpointConfigOutput.Type;

export const CreateInferenceRecommendationsJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobName: RecommendationJobName,
      JobType: RecommendationJobType,
      RoleArn: RoleArn,
      InputConfig: RecommendationJobInputConfig,
      JobDescription: optionalKey(RecommendationJobDescription),
      StoppingConditions: optionalKey(RecommendationJobStoppingConditions),
      OutputConfig: optionalKey(RecommendationJobOutputConfig),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type CreateInferenceRecommendationsJobRequest =
  typeof CreateInferenceRecommendationsJobRequest.Type;

export const DescribeInferenceRecommendationsJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobName: RecommendationJobName,
      JobDescription: optionalKey(RecommendationJobDescription),
      JobType: RecommendationJobType,
      JobArn: RecommendationJobArn,
      RoleArn: RoleArn,
      Status: RecommendationJobStatus,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      CompletionTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      FailureReason: optionalKey(FailureReason),
      InputConfig: RecommendationJobInputConfig,
      StoppingConditions: optionalKey(RecommendationJobStoppingConditions),
      InferenceRecommendations: optionalKey(
        Schema_Array(InferenceRecommendation).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      EndpointPerformances: optionalKey(
        Schema_Array(EndpointPerformance).check(isMinLength(0), isMaxLength(1)),
      ),
    }),
  );

export type DescribeInferenceRecommendationsJobResponse =
  typeof DescribeInferenceRecommendationsJobResponse.Type;

export const CreateInferenceRouterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InferenceRouterName: InferenceRouterName,
    RoutingTargets: Schema_Array(RoutingTarget).check(
      isMinLength(1),
      isMaxLength(20),
    ),
    ClientToken: optionalKey(InferenceRouterClientToken),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateInferenceRouterInput = typeof CreateInferenceRouterInput.Type;

export const DescribeInferenceRouterOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InferenceRouterName: InferenceRouterName,
      InferenceRouterArn: InferenceRouterArn,
      RoutingTargets: Schema_Array(RoutingTarget).check(
        isMinLength(1),
        isMaxLength(20),
      ),
      Status: InferenceRouterStatus,
      StatusReason: optionalKey(InferenceRouterStatusReason),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type DescribeInferenceRouterOutput =
  typeof DescribeInferenceRouterOutput.Type;

export const UpdateInferenceRouterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InferenceRouterName: InferenceRouterName,
    RoutingTargets: Schema_Array(RoutingTarget).check(
      isMinLength(1),
      isMaxLength(20),
    ),
  }),
);

export type UpdateInferenceRouterInput = typeof UpdateInferenceRouterInput.Type;

export const ListPipelineExecutionStepsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PipelineExecutionSteps: optionalKey(
        Schema_Array(PipelineExecutionStep).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListPipelineExecutionStepsResponse =
  typeof ListPipelineExecutionStepsResponse.Type;

export const UpdateModelPackageInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelPackageArn: ModelPackageArn,
    ModelApprovalStatus: optionalKey(ModelApprovalStatus),
    ModelPackageRegistrationType: optionalKey(ModelPackageRegistrationType),
    ApprovalDescription: optionalKey(ApprovalDescription),
    CustomerMetadataProperties: optionalKey(CustomerMetadataMap),
    CustomerMetadataPropertiesToRemove: optionalKey(
      Schema_Array(CustomerMetadataKey),
    ),
    AdditionalInferenceSpecificationsToAdd: optionalKey(
      Schema_Array(AdditionalInferenceSpecificationDefinition).check(
        isMinLength(1),
        isMaxLength(15),
      ),
    ),
    InferenceSpecification: optionalKey(InferenceSpecification),
    SourceUri: optionalKey(ModelPackageSourceUri),
    ModelCard: optionalKey(ModelPackageModelCard),
    ModelLifeCycle: optionalKey(ModelLifeCycle),
    ClientToken: optionalKey(ClientToken),
  }),
);

export type UpdateModelPackageInput = typeof UpdateModelPackageInput.Type;

export const CreateHyperParameterTuningJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HyperParameterTuningJobName: HyperParameterTuningJobName,
      HyperParameterTuningJobConfig: HyperParameterTuningJobConfig,
      TrainingJobDefinition: optionalKey(HyperParameterTrainingJobDefinition),
      TrainingJobDefinitions: optionalKey(
        Schema_Array(HyperParameterTrainingJobDefinition).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      WarmStartConfig: optionalKey(HyperParameterTuningJobWarmStartConfig),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
      Autotune: optionalKey(Autotune),
    }),
  );

export type CreateHyperParameterTuningJobRequest =
  typeof CreateHyperParameterTuningJobRequest.Type;

export const DescribeHyperParameterTuningJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HyperParameterTuningJobName: HyperParameterTuningJobName,
      HyperParameterTuningJobArn: HyperParameterTuningJobArn,
      HyperParameterTuningJobConfig: HyperParameterTuningJobConfig,
      TrainingJobDefinition: optionalKey(HyperParameterTrainingJobDefinition),
      TrainingJobDefinitions: optionalKey(
        Schema_Array(HyperParameterTrainingJobDefinition).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      HyperParameterTuningJobStatus: HyperParameterTuningJobStatus,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      HyperParameterTuningEndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TrainingJobStatusCounters: TrainingJobStatusCounters,
      ObjectiveStatusCounters: ObjectiveStatusCounters,
      BestTrainingJob: optionalKey(HyperParameterTrainingJobSummary),
      OverallBestTrainingJob: optionalKey(HyperParameterTrainingJobSummary),
      WarmStartConfig: optionalKey(HyperParameterTuningJobWarmStartConfig),
      Autotune: optionalKey(Autotune),
      FailureReason: optionalKey(FailureReason),
      TuningJobCompletionDetails: optionalKey(
        HyperParameterTuningJobCompletionDetails,
      ),
      ConsumedResources: optionalKey(HyperParameterTuningJobConsumedResources),
    }),
  );

export type DescribeHyperParameterTuningJobResponse =
  typeof DescribeHyperParameterTuningJobResponse.Type;

export const CreateAIRecommendationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AIRecommendationJobName: AIEntityName,
      ModelSource: AIModelSource,
      OutputConfig: AIRecommendationOutputConfig,
      AIWorkloadConfigIdentifier: AIResourceIdentifier,
      PerformanceTarget: AIRecommendationPerformanceTarget,
      RoleArn: RoleArn,
      InferenceSpecification: optionalKey(
        AIRecommendationInferenceSpecification,
      ),
      OptimizeModel: optionalKey(Schema_Boolean),
      ComputeSpec: optionalKey(AIRecommendationComputeSpec),
      AdapterSource: optionalKey(AIAdapterSource),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type CreateAIRecommendationJobRequest =
  typeof CreateAIRecommendationJobRequest.Type;

export const DescribeAIRecommendationJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AIRecommendationJobName: AIEntityName,
      AIRecommendationJobArn: AIRecommendationJobArn,
      AIRecommendationJobStatus: AIRecommendationJobStatus,
      FailureReason: optionalKey(FailureReason),
      ModelSource: AIModelSource,
      OutputConfig: AIRecommendationOutputResult,
      InferenceSpecification: optionalKey(
        AIRecommendationInferenceSpecification,
      ),
      AIWorkloadConfigIdentifier: AIResourceIdentifier,
      OptimizeModel: optionalKey(Schema_Boolean),
      PerformanceTarget: optionalKey(AIRecommendationPerformanceTarget),
      Recommendations: optionalKey(Schema_Array(AIRecommendation)),
      RoleArn: RoleArn,
      ComputeSpec: optionalKey(AIRecommendationComputeSpec),
      AdapterSource: optionalKey(AIAdapterSource),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type DescribeAIRecommendationJobResponse =
  typeof DescribeAIRecommendationJobResponse.Type;

export const ListComputeQuotasResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ComputeQuotaSummaries: optionalKey(
      Schema_Array(ComputeQuotaSummary).check(isMinLength(0), isMaxLength(100)),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListComputeQuotasResponse = typeof ListComputeQuotasResponse.Type;

export const CreateMonitoringScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MonitoringScheduleName: MonitoringScheduleName,
      MonitoringScheduleConfig: MonitoringScheduleConfig,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type CreateMonitoringScheduleRequest =
  typeof CreateMonitoringScheduleRequest.Type;

export const DescribeMonitoringScheduleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MonitoringScheduleArn: MonitoringScheduleArn,
      MonitoringScheduleName: MonitoringScheduleName,
      MonitoringScheduleStatus: ScheduleStatus,
      MonitoringType: optionalKey(MonitoringType),
      FailureReason: optionalKey(FailureReason),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      MonitoringScheduleConfig: MonitoringScheduleConfig,
      EndpointName: optionalKey(EndpointName),
      LastMonitoringExecutionSummary: optionalKey(MonitoringExecutionSummary),
    }),
  );

export type DescribeMonitoringScheduleResponse =
  typeof DescribeMonitoringScheduleResponse.Type;

export const UpdateMonitoringScheduleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MonitoringScheduleName: MonitoringScheduleName,
      MonitoringScheduleConfig: MonitoringScheduleConfig,
    }),
);

export type UpdateMonitoringScheduleRequest =
  typeof UpdateMonitoringScheduleRequest.Type;

export const CreateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterName: ClusterName,
    InstanceGroups: optionalKey(
      Schema_Array(ClusterInstanceGroupSpecification).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    ),
    RestrictedInstanceGroups: optionalKey(
      Schema_Array(ClusterRestrictedInstanceGroupSpecification).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    ),
    RestrictedInstanceGroupsConfig: optionalKey(
      ClusterRestrictedInstanceGroupsConfig,
    ),
    VpcConfig: optionalKey(VpcConfig),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    Orchestrator: optionalKey(ClusterOrchestrator),
    NodeRecovery: optionalKey(ClusterNodeRecovery),
    TieredStorageConfig: optionalKey(ClusterTieredStorageConfig),
    NodeProvisioningMode: optionalKey(ClusterNodeProvisioningMode),
    ClusterRole: optionalKey(RoleArn),
    AutoScaling: optionalKey(ClusterAutoScalingConfig),
  }),
);

export type CreateClusterRequest = typeof CreateClusterRequest.Type;

export const UpdateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterName: ClusterNameOrArn,
    InstanceGroups: optionalKey(
      Schema_Array(ClusterInstanceGroupSpecification).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    ),
    RestrictedInstanceGroups: optionalKey(
      Schema_Array(ClusterRestrictedInstanceGroupSpecification).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    ),
    RestrictedInstanceGroupsConfig: optionalKey(
      ClusterRestrictedInstanceGroupsConfig,
    ),
    TieredStorageConfig: optionalKey(ClusterTieredStorageConfig),
    NodeRecovery: optionalKey(ClusterNodeRecovery),
    InstanceGroupsToDelete: optionalKey(
      Schema_Array(ClusterInstanceGroupName).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    ),
    NodeProvisioningMode: optionalKey(ClusterNodeProvisioningMode),
    ClusterRole: optionalKey(RoleArn),
    AutoScaling: optionalKey(ClusterAutoScalingConfig),
    Orchestrator: optionalKey(ClusterOrchestrator),
  }),
);

export type UpdateClusterRequest = typeof UpdateClusterRequest.Type;

export const DescribeClusterResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterArn: ClusterArn,
    ClusterName: optionalKey(ClusterName),
    ClusterStatus: ClusterStatus,
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureMessage: optionalKey(Schema_String),
    InstanceGroups: Schema_Array(ClusterInstanceGroupDetails),
    RestrictedInstanceGroups: optionalKey(
      Schema_Array(ClusterRestrictedInstanceGroupDetails),
    ),
    RestrictedInstanceGroupsConfig: optionalKey(
      ClusterRestrictedInstanceGroupsConfigOutput,
    ),
    VpcConfig: optionalKey(VpcConfig),
    Orchestrator: optionalKey(ClusterOrchestrator),
    TieredStorageConfig: optionalKey(ClusterTieredStorageConfig),
    NodeRecovery: optionalKey(ClusterNodeRecovery),
    NodeProvisioningMode: optionalKey(ClusterNodeProvisioningMode),
    ClusterRole: optionalKey(RoleArn),
    AutoScaling: optionalKey(ClusterAutoScalingConfigOutput),
  }),
);

export type DescribeClusterResponse = typeof DescribeClusterResponse.Type;

export const CreateAutoMLJobV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoMLJobName: AutoMLJobName,
    AutoMLJobInputDataConfig: Schema_Array(AutoMLJobChannel).check(
      isMinLength(1),
      isMaxLength(2),
    ),
    OutputDataConfig: AutoMLOutputDataConfig,
    AutoMLProblemTypeConfig: AutoMLProblemTypeConfig,
    RoleArn: RoleArn,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    SecurityConfig: optionalKey(AutoMLSecurityConfig),
    AutoMLJobObjective: optionalKey(AutoMLJobObjective),
    ModelDeployConfig: optionalKey(ModelDeployConfig),
    DataSplitConfig: optionalKey(AutoMLDataSplitConfig),
    AutoMLComputeConfig: optionalKey(AutoMLComputeConfig),
  }),
);

export type CreateAutoMLJobV2Request = typeof CreateAutoMLJobV2Request.Type;

export const DescribeAutoMLJobV2Response = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AutoMLJobName: AutoMLJobName,
      AutoMLJobArn: AutoMLJobArn,
      AutoMLJobInputDataConfig: Schema_Array(AutoMLJobChannel).check(
        isMinLength(1),
        isMaxLength(2),
      ),
      OutputDataConfig: AutoMLOutputDataConfig,
      RoleArn: RoleArn,
      AutoMLJobObjective: optionalKey(AutoMLJobObjective),
      AutoMLProblemTypeConfig: optionalKey(AutoMLProblemTypeConfig),
      AutoMLProblemTypeConfigName: optionalKey(AutoMLProblemTypeConfigName),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      FailureReason: optionalKey(AutoMLFailureReason),
      PartialFailureReasons: optionalKey(
        Schema_Array(AutoMLPartialFailureReason).check(
          isMinLength(1),
          isMaxLength(5),
        ),
      ),
      BestCandidate: optionalKey(AutoMLCandidate),
      AutoMLJobStatus: AutoMLJobStatus,
      AutoMLJobSecondaryStatus: AutoMLJobSecondaryStatus,
      AutoMLJobArtifacts: optionalKey(AutoMLJobArtifacts),
      ResolvedAttributes: optionalKey(AutoMLResolvedAttributes),
      ModelDeployConfig: optionalKey(ModelDeployConfig),
      ModelDeployResult: optionalKey(ModelDeployResult),
      DataSplitConfig: optionalKey(AutoMLDataSplitConfig),
      SecurityConfig: optionalKey(AutoMLSecurityConfig),
      AutoMLComputeConfig: optionalKey(AutoMLComputeConfig),
    }),
);

export type DescribeAutoMLJobV2Response =
  typeof DescribeAutoMLJobV2Response.Type;

export const DescribeClusterEventResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EventDetails: optionalKey(ClusterEventDetail),
    }),
);

export type DescribeClusterEventResponse =
  typeof DescribeClusterEventResponse.Type;

export const GetScalingConfigurationRecommendationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InferenceRecommendationsJobName: optionalKey(RecommendationJobName),
      RecommendationId: optionalKey(Schema_String),
      EndpointName: optionalKey(EndpointName),
      TargetCpuUtilizationPerCore: optionalKey(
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
      ScalingPolicyObjective: optionalKey(ScalingPolicyObjective),
      Metric: optionalKey(ScalingPolicyMetric),
      DynamicScalingConfiguration: optionalKey(DynamicScalingConfiguration),
    }),
  );

export type GetScalingConfigurationRecommendationResponse =
  typeof GetScalingConfigurationRecommendationResponse.Type;

export const CreateModelPackageInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelPackageName: optionalKey(EntityName),
    ModelPackageGroupName: optionalKey(ArnOrName),
    ModelPackageDescription: optionalKey(EntityDescription),
    ModelPackageRegistrationType: optionalKey(ModelPackageRegistrationType),
    InferenceSpecification: optionalKey(InferenceSpecification),
    ValidationSpecification: optionalKey(ModelPackageValidationSpecification),
    SourceAlgorithmSpecification: optionalKey(SourceAlgorithmSpecification),
    CertifyForMarketplace: optionalKey(Schema_Boolean),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    ModelApprovalStatus: optionalKey(ModelApprovalStatus),
    MetadataProperties: optionalKey(MetadataProperties),
    ModelMetrics: optionalKey(ModelMetrics),
    ClientToken: optionalKey(ClientToken),
    Domain: optionalKey(Schema_String),
    Task: optionalKey(Schema_String),
    SamplePayloadUrl: optionalKey(S3Uri),
    CustomerMetadataProperties: optionalKey(CustomerMetadataMap),
    DriftCheckBaselines: optionalKey(DriftCheckBaselines),
    AdditionalInferenceSpecifications: optionalKey(
      Schema_Array(AdditionalInferenceSpecificationDefinition).check(
        isMinLength(1),
        isMaxLength(15),
      ),
    ),
    SkipModelValidation: optionalKey(SkipModelValidation),
    SourceUri: optionalKey(ModelPackageSourceUri),
    SecurityConfig: optionalKey(ModelPackageSecurityConfig),
    ModelCard: optionalKey(ModelPackageModelCard),
    ModelLifeCycle: optionalKey(ModelLifeCycle),
    ManagedStorageType: optionalKey(ManagedStorageType),
  }),
);

export type CreateModelPackageInput = typeof CreateModelPackageInput.Type;

export const DescribeModelPackageOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelPackageName: EntityName,
    ModelPackageGroupName: optionalKey(EntityName),
    ModelPackageVersion: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ModelPackageRegistrationType: optionalKey(ModelPackageRegistrationType),
    ModelPackageArn: ModelPackageArn,
    ModelPackageDescription: optionalKey(EntityDescription),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    InferenceSpecification: optionalKey(InferenceSpecification),
    SourceAlgorithmSpecification: optionalKey(SourceAlgorithmSpecification),
    ValidationSpecification: optionalKey(ModelPackageValidationSpecification),
    ModelPackageStatus: ModelPackageStatus,
    ModelPackageStatusDetails: ModelPackageStatusDetails,
    CertifyForMarketplace: optionalKey(Schema_Boolean),
    ModelApprovalStatus: optionalKey(ModelApprovalStatus),
    CreatedBy: optionalKey(UserContext),
    MetadataProperties: optionalKey(MetadataProperties),
    ModelMetrics: optionalKey(ModelMetrics),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: optionalKey(UserContext),
    ApprovalDescription: optionalKey(ApprovalDescription),
    Domain: optionalKey(Schema_String),
    Task: optionalKey(Schema_String),
    SamplePayloadUrl: optionalKey(Schema_String),
    CustomerMetadataProperties: optionalKey(CustomerMetadataMap),
    DriftCheckBaselines: optionalKey(DriftCheckBaselines),
    AdditionalInferenceSpecifications: optionalKey(
      Schema_Array(AdditionalInferenceSpecificationDefinition).check(
        isMinLength(1),
        isMaxLength(15),
      ),
    ),
    SkipModelValidation: optionalKey(SkipModelValidation),
    SourceUri: optionalKey(ModelPackageSourceUri),
    SecurityConfig: optionalKey(ModelPackageSecurityConfig),
    ModelCard: optionalKey(ModelPackageModelCard),
    ModelLifeCycle: optionalKey(ModelLifeCycle),
    ManagedStorageType: optionalKey(ManagedStorageType),
  }),
);

export type DescribeModelPackageOutput = typeof DescribeModelPackageOutput.Type;

export const BatchDescribeModelPackageOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelPackageSummaries: optionalKey(ModelPackageSummaries),
      BatchDescribeModelPackageErrorMap: optionalKey(
        BatchDescribeModelPackageErrorMap,
      ),
    }),
);

export type BatchDescribeModelPackageOutput =
  typeof BatchDescribeModelPackageOutput.Type;

export const CreateAlgorithmInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlgorithmName: EntityName,
    AlgorithmDescription: optionalKey(EntityDescription),
    TrainingSpecification: TrainingSpecification,
    InferenceSpecification: optionalKey(InferenceSpecification),
    ValidationSpecification: optionalKey(AlgorithmValidationSpecification),
    CertifyForMarketplace: optionalKey(Schema_Boolean),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type CreateAlgorithmInput = typeof CreateAlgorithmInput.Type;

export const DescribeAlgorithmOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlgorithmName: EntityName,
    AlgorithmArn: AlgorithmArn,
    AlgorithmDescription: optionalKey(EntityDescription),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    TrainingSpecification: TrainingSpecification,
    InferenceSpecification: optionalKey(InferenceSpecification),
    ValidationSpecification: optionalKey(AlgorithmValidationSpecification),
    AlgorithmStatus: AlgorithmStatus,
    AlgorithmStatusDetails: AlgorithmStatusDetails,
    ProductId: optionalKey(ProductId),
    CertifyForMarketplace: optionalKey(Schema_Boolean),
  }),
);

export type DescribeAlgorithmOutput = typeof DescribeAlgorithmOutput.Type;

export const SearchResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Results: optionalKey(Schema_Array(SearchRecord)),
    NextToken: optionalKey(NextToken),
    TotalHits: optionalKey(TotalHits),
  }),
);

export type SearchResponse = typeof SearchResponse.Type;
