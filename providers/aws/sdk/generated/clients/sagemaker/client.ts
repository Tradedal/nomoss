import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AddAssociationRequest,
  AddAssociationResponse,
  AddCandidateRequest,
  AddCandidateResponse,
  AddInferenceGatewayRequest,
  AddInferenceGatewayResponse,
  AddTagsInput,
  AddTagsOutput,
  AssociateTrialComponentRequest,
  AssociateTrialComponentResponse,
  AttachClusterNodeNetworkInterfaceRequest,
  AttachClusterNodeNetworkInterfaceResponse,
  AttachClusterNodeVolumeRequest,
  AttachClusterNodeVolumeResponse,
  BatchAddClusterNodesRequest,
  BatchAddClusterNodesResponse,
  BatchDeleteClusterNodesRequest,
  BatchDeleteClusterNodesResponse,
  BatchDescribeModelPackageInput,
  BatchDescribeModelPackageOutput,
  BatchRebootClusterNodesRequest,
  BatchRebootClusterNodesResponse,
  BatchReplaceClusterNodesRequest,
  BatchReplaceClusterNodesResponse,
  ConflictException,
  CreateActionRequest,
  CreateActionResponse,
  CreateAIBenchmarkJobRequest,
  CreateAIBenchmarkJobResponse,
  CreateAIRecommendationJobRequest,
  CreateAIRecommendationJobResponse,
  CreateAIWorkloadConfigRequest,
  CreateAIWorkloadConfigResponse,
  CreateAlgorithmInput,
  CreateAlgorithmOutput,
  CreateAppImageConfigRequest,
  CreateAppImageConfigResponse,
  CreateAppRequest,
  CreateAppResponse,
  CreateArtifactRequest,
  CreateArtifactResponse,
  CreateAutoMLJobRequest,
  CreateAutoMLJobResponse,
  CreateAutoMLJobV2Request,
  CreateAutoMLJobV2Response,
  CreateClusterExtensionRequest,
  CreateClusterExtensionResponse,
  CreateClusterRequest,
  CreateClusterResponse,
  CreateClusterSchedulerConfigRequest,
  CreateClusterSchedulerConfigResponse,
  CreateCodeRepositoryInput,
  CreateCodeRepositoryOutput,
  CreateCompilationJobRequest,
  CreateCompilationJobResponse,
  CreateComputeQuotaRequest,
  CreateComputeQuotaResponse,
  CreateContextRequest,
  CreateContextResponse,
  CreateDataQualityJobDefinitionRequest,
  CreateDataQualityJobDefinitionResponse,
  CreateDeviceFleetRequest,
  CreateDomainRequest,
  CreateDomainResponse,
  CreateEdgeDeploymentPlanRequest,
  CreateEdgeDeploymentPlanResponse,
  CreateEdgeDeploymentStageRequest,
  CreateEdgePackagingJobRequest,
  CreateEndpointConfigInput,
  CreateEndpointConfigOutput,
  CreateEndpointInput,
  CreateEndpointOutput,
  CreateExperimentRequest,
  CreateExperimentResponse,
  CreateFeatureGroupRequest,
  CreateFeatureGroupResponse,
  CreateFlowDefinitionRequest,
  CreateFlowDefinitionResponse,
  CreateGlobalInferenceGatewayRequest,
  CreateGlobalInferenceGatewayResponse,
  CreateHubContentPresignedUrlsRequest,
  CreateHubContentPresignedUrlsResponse,
  CreateHubContentReferenceRequest,
  CreateHubContentReferenceResponse,
  CreateHubRequest,
  CreateHubResponse,
  CreateHumanTaskUiRequest,
  CreateHumanTaskUiResponse,
  CreateHyperParameterTuningJobRequest,
  CreateHyperParameterTuningJobResponse,
  CreateImageRequest,
  CreateImageResponse,
  CreateImageVersionRequest,
  CreateImageVersionResponse,
  CreateInferenceComponentInput,
  CreateInferenceComponentOutput,
  CreateInferenceExperimentRequest,
  CreateInferenceExperimentResponse,
  CreateInferenceRecommendationsJobRequest,
  CreateInferenceRecommendationsJobResponse,
  CreateInferenceRouterInput,
  CreateInferenceRouterOutput,
  CreateJobRequest,
  CreateJobResponse,
  CreateLabelingJobRequest,
  CreateLabelingJobResponse,
  CreateLeaderboardRequest,
  CreateLeaderboardResponse,
  CreateMlflowAppRequest,
  CreateMlflowAppResponse,
  CreateMlflowTrackingServerRequest,
  CreateMlflowTrackingServerResponse,
  CreateModelBiasJobDefinitionRequest,
  CreateModelBiasJobDefinitionResponse,
  CreateModelCardExportJobRequest,
  CreateModelCardExportJobResponse,
  CreateModelCardRequest,
  CreateModelCardResponse,
  CreateModelExplainabilityJobDefinitionRequest,
  CreateModelExplainabilityJobDefinitionResponse,
  CreateModelInput,
  CreateModelMonitorConfigRequest,
  CreateModelMonitorConfigResponse,
  CreateModelOutput,
  CreateModelPackageGroupInput,
  CreateModelPackageGroupOutput,
  CreateModelPackageInput,
  CreateModelPackageOutput,
  CreateModelQualityJobDefinitionRequest,
  CreateModelQualityJobDefinitionResponse,
  CreateMonitoringScheduleRequest,
  CreateMonitoringScheduleResponse,
  CreateNotebookInstanceInput,
  CreateNotebookInstanceLifecycleConfigInput,
  CreateNotebookInstanceLifecycleConfigOutput,
  CreateNotebookInstanceOutput,
  CreateOptimizationJobRequest,
  CreateOptimizationJobResponse,
  CreatePartnerAppPresignedUrlRequest,
  CreatePartnerAppPresignedUrlResponse,
  CreatePartnerAppRequest,
  CreatePartnerAppResponse,
  CreatePipelineRequest,
  CreatePipelineResponse,
  CreatePresignedDomainUrlRequest,
  CreatePresignedDomainUrlResponse,
  CreatePresignedMlflowAppUrlRequest,
  CreatePresignedMlflowAppUrlResponse,
  CreatePresignedMlflowTrackingServerUrlRequest,
  CreatePresignedMlflowTrackingServerUrlResponse,
  CreatePresignedNotebookInstanceUrlInput,
  CreatePresignedNotebookInstanceUrlOutput,
  CreateProcessingJobRequest,
  CreateProcessingJobResponse,
  CreateProjectInput,
  CreateProjectOutput,
  CreateSpaceRequest,
  CreateSpaceResponse,
  CreateStudioLifecycleConfigRequest,
  CreateStudioLifecycleConfigResponse,
  CreateTrainingJobRequest,
  CreateTrainingJobResponse,
  CreateTrainingPlanRequest,
  CreateTrainingPlanResponse,
  CreateTrainingSessionRequest,
  CreateTrainingSessionResponse,
  CreateTransformJobRequest,
  CreateTransformJobResponse,
  CreateTrialComponentRequest,
  CreateTrialComponentResponse,
  CreateTrialRequest,
  CreateTrialResponse,
  CreateUserProfileRequest,
  CreateUserProfileResponse,
  CreateWorkforceRequest,
  CreateWorkforceResponse,
  CreateWorkteamRequest,
  CreateWorkteamResponse,
  DeleteActionRequest,
  DeleteActionResponse,
  DeleteAIBenchmarkJobRequest,
  DeleteAIBenchmarkJobResponse,
  DeleteAIRecommendationJobRequest,
  DeleteAIRecommendationJobResponse,
  DeleteAIWorkloadConfigRequest,
  DeleteAIWorkloadConfigResponse,
  DeleteAlgorithmInput,
  DeleteAppImageConfigRequest,
  DeleteAppRequest,
  DeleteArtifactRequest,
  DeleteArtifactResponse,
  DeleteAssociationRequest,
  DeleteAssociationResponse,
  DeleteCandidateRequest,
  DeleteClusterExtensionRequest,
  DeleteClusterExtensionResponse,
  DeleteClusterRequest,
  DeleteClusterResponse,
  DeleteClusterSchedulerConfigRequest,
  DeleteCodeRepositoryInput,
  DeleteCompilationJobRequest,
  DeleteComputeQuotaRequest,
  DeleteContextRequest,
  DeleteContextResponse,
  DeleteDataQualityJobDefinitionRequest,
  DeleteDeviceFleetRequest,
  DeleteDomainRequest,
  DeleteEdgeDeploymentPlanRequest,
  DeleteEdgeDeploymentStageRequest,
  DeleteEndpointConfigInput,
  DeleteEndpointInput,
  DeleteEndpointPolicyRequest,
  DeleteExperimentRequest,
  DeleteExperimentResponse,
  DeleteFeatureGroupRequest,
  DeleteFlowDefinitionRequest,
  DeleteGlobalInferenceGatewayRequest,
  DeleteGlobalInferenceGatewayResponse,
  DeleteHubContentReferenceRequest,
  DeleteHubContentRequest,
  DeleteHubRequest,
  DeleteHumanTaskUiRequest,
  DeleteHyperParameterTuningJobRequest,
  DeleteImageRequest,
  DeleteImageVersionRequest,
  DeleteInferenceComponentInput,
  DeleteInferenceExperimentRequest,
  DeleteInferenceExperimentResponse,
  DeleteInferenceRouterInput,
  DeleteJobRequest,
  DeleteLeaderboardRequest,
  DeleteMlflowAppRequest,
  DeleteMlflowAppResponse,
  DeleteMlflowTrackingServerRequest,
  DeleteMlflowTrackingServerResponse,
  DeleteModelBiasJobDefinitionRequest,
  DeleteModelCardRequest,
  DeleteModelExplainabilityJobDefinitionRequest,
  DeleteModelInput,
  DeleteModelMonitorConfigRequest,
  DeleteModelPackageGroupInput,
  DeleteModelPackageGroupPolicyInput,
  DeleteModelPackageInput,
  DeleteModelQualityJobDefinitionRequest,
  DeleteMonitoringScheduleRequest,
  DeleteNotebookInstanceInput,
  DeleteNotebookInstanceLifecycleConfigInput,
  DeleteOptimizationJobRequest,
  DeletePartnerAppRequest,
  DeletePartnerAppResponse,
  DeletePipelineRequest,
  DeletePipelineResponse,
  DeleteProcessingJobRequest,
  DeleteProjectInput,
  DeleteSpaceRequest,
  DeleteStudioLifecycleConfigRequest,
  DeleteTagsInput,
  DeleteTrainingJobRequest,
  DeleteTrainingSessionRequest,
  DeleteTrialComponentRequest,
  DeleteTrialComponentResponse,
  DeleteTrialRequest,
  DeleteTrialResponse,
  DeleteUserProfileRequest,
  DeleteWorkforceRequest,
  DeleteWorkteamRequest,
  DeleteWorkteamResponse,
  DeregisterDevicesRequest,
  DescribeActionRequest,
  DescribeActionResponse,
  DescribeAIBenchmarkJobRequest,
  DescribeAIBenchmarkJobResponse,
  DescribeAIRecommendationJobRequest,
  DescribeAIRecommendationJobResponse,
  DescribeAIWorkloadConfigRequest,
  DescribeAIWorkloadConfigResponse,
  DescribeAlgorithmInput,
  DescribeAlgorithmOutput,
  DescribeAppImageConfigRequest,
  DescribeAppImageConfigResponse,
  DescribeAppRequest,
  DescribeAppResponse,
  DescribeArtifactRequest,
  DescribeArtifactResponse,
  DescribeAutoMLJobRequest,
  DescribeAutoMLJobResponse,
  DescribeAutoMLJobV2Request,
  DescribeAutoMLJobV2Response,
  DescribeCapacityReservationRequest,
  DescribeCapacityReservationResponse,
  DescribeClusterEventRequest,
  DescribeClusterEventResponse,
  DescribeClusterExtensionRequest,
  DescribeClusterExtensionResponse,
  DescribeClusterNodeRequest,
  DescribeClusterNodeResponse,
  DescribeClusterOperationRequest,
  DescribeClusterOperationResponse,
  DescribeClusterRequest,
  DescribeClusterResponse,
  DescribeClusterSchedulerConfigRequest,
  DescribeClusterSchedulerConfigResponse,
  DescribeCodeRepositoryInput,
  DescribeCodeRepositoryOutput,
  DescribeCompilationJobRequest,
  DescribeCompilationJobResponse,
  DescribeComputeQuotaRequest,
  DescribeComputeQuotaResponse,
  DescribeContextRequest,
  DescribeContextResponse,
  DescribeDataQualityJobDefinitionRequest,
  DescribeDataQualityJobDefinitionResponse,
  DescribeDeviceFleetRequest,
  DescribeDeviceFleetResponse,
  DescribeDeviceRequest,
  DescribeDeviceResponse,
  DescribeDomainRequest,
  DescribeDomainResponse,
  DescribeEdgeDeploymentPlanRequest,
  DescribeEdgeDeploymentPlanResponse,
  DescribeEdgePackagingJobRequest,
  DescribeEdgePackagingJobResponse,
  DescribeEndpointConfigInput,
  DescribeEndpointConfigOutput,
  DescribeEndpointInput,
  DescribeEndpointOutput,
  DescribeExperimentRequest,
  DescribeExperimentResponse,
  DescribeFeatureGroupRequest,
  DescribeFeatureGroupResponse,
  DescribeFeatureMetadataRequest,
  DescribeFeatureMetadataResponse,
  DescribeFlowDefinitionRequest,
  DescribeFlowDefinitionResponse,
  DescribeGlobalInferenceGatewayRequest,
  DescribeGlobalInferenceGatewayResponse,
  DescribeHubContentRequest,
  DescribeHubContentResponse,
  DescribeHubRequest,
  DescribeHubResponse,
  DescribeHumanTaskUiRequest,
  DescribeHumanTaskUiResponse,
  DescribeHyperParameterTuningJobRequest,
  DescribeHyperParameterTuningJobResponse,
  DescribeImageRequest,
  DescribeImageResponse,
  DescribeImageVersionRequest,
  DescribeImageVersionResponse,
  DescribeInferenceComponentInput,
  DescribeInferenceComponentOutput,
  DescribeInferenceExperimentRequest,
  DescribeInferenceExperimentResponse,
  DescribeInferenceRecommendationsJobRequest,
  DescribeInferenceRecommendationsJobResponse,
  DescribeInferenceRouterInput,
  DescribeInferenceRouterOutput,
  DescribeJobRequest,
  DescribeJobResponse,
  DescribeJobSchemaVersionRequest,
  DescribeJobSchemaVersionResponse,
  DescribeLabelingJobRequest,
  DescribeLabelingJobResponse,
  DescribeLineageGroupRequest,
  DescribeLineageGroupResponse,
  DescribeMlflowAppRequest,
  DescribeMlflowAppResponse,
  DescribeMlflowTrackingServerRequest,
  DescribeMlflowTrackingServerResponse,
  DescribeModelBiasJobDefinitionRequest,
  DescribeModelBiasJobDefinitionResponse,
  DescribeModelCardExportJobRequest,
  DescribeModelCardExportJobResponse,
  DescribeModelCardRequest,
  DescribeModelCardResponse,
  DescribeModelExplainabilityJobDefinitionRequest,
  DescribeModelExplainabilityJobDefinitionResponse,
  DescribeModelInput,
  DescribeModelOutput,
  DescribeModelPackageGroupInput,
  DescribeModelPackageGroupOutput,
  DescribeModelPackageInput,
  DescribeModelPackageOutput,
  DescribeModelQualityJobDefinitionRequest,
  DescribeModelQualityJobDefinitionResponse,
  DescribeMonitoringScheduleRequest,
  DescribeMonitoringScheduleResponse,
  DescribeNotebookInstanceInput,
  DescribeNotebookInstanceLifecycleConfigInput,
  DescribeNotebookInstanceLifecycleConfigOutput,
  DescribeNotebookInstanceOutput,
  DescribeOptimizationJobRequest,
  DescribeOptimizationJobResponse,
  DescribePartnerAppRequest,
  DescribePartnerAppResponse,
  DescribePipelineDefinitionForExecutionRequest,
  DescribePipelineDefinitionForExecutionResponse,
  DescribePipelineExecutionRequest,
  DescribePipelineExecutionResponse,
  DescribePipelineRequest,
  DescribePipelineResponse,
  DescribeProcessingJobRequest,
  DescribeProcessingJobResponse,
  DescribeProjectInput,
  DescribeProjectOutput,
  DescribeReservedCapacityRequest,
  DescribeReservedCapacityResponse,
  DescribeResourceAssociationsRequest,
  DescribeResourceAssociationsResponse,
  DescribeSpaceRequest,
  DescribeSpaceResponse,
  DescribeStudioLifecycleConfigRequest,
  DescribeStudioLifecycleConfigResponse,
  DescribeSubscribedWorkteamRequest,
  DescribeSubscribedWorkteamResponse,
  DescribeTrainingJobRequest,
  DescribeTrainingJobResponse,
  DescribeTrainingPlanExtensionHistoryRequest,
  DescribeTrainingPlanExtensionHistoryResponse,
  DescribeTrainingPlanRequest,
  DescribeTrainingPlanResponse,
  DescribeTrainingSessionRequest,
  DescribeTrainingSessionResponse,
  DescribeTransformJobRequest,
  DescribeTransformJobResponse,
  DescribeTrialComponentRequest,
  DescribeTrialComponentResponse,
  DescribeTrialRequest,
  DescribeTrialResponse,
  DescribeUserProfileRequest,
  DescribeUserProfileResponse,
  DescribeWorkforceRequest,
  DescribeWorkforceResponse,
  DescribeWorkteamRequest,
  DescribeWorkteamResponse,
  DetachClusterNodeVolumeRequest,
  DetachClusterNodeVolumeResponse,
  DisableSagemakerServicecatalogPortfolioInput,
  DisassociateTrialComponentRequest,
  DisassociateTrialComponentResponse,
  EnableSagemakerServicecatalogPortfolioInput,
  ExtendTrainingPlanRequest,
  ExtendTrainingPlanResponse,
  GetCandidateRequest,
  GetCandidateResponse,
  GetCapacityReservationUsageRequest,
  GetCapacityReservationUsageResponse,
  GetDeviceFleetReportRequest,
  GetDeviceFleetReportResponse,
  GetEndpointPolicyRequest,
  GetEndpointPolicyResponse,
  GetLeaderboardRequest,
  GetLeaderboardResponse,
  GetLineageGroupPolicyRequest,
  GetLineageGroupPolicyResponse,
  GetModelMonitorConfigRequest,
  GetModelMonitorConfigResponse,
  GetModelMonitorExecutionRequest,
  GetModelMonitorExecutionResponse,
  GetModelPackageGroupPolicyInput,
  GetModelPackageGroupPolicyOutput,
  GetSagemakerServicecatalogPortfolioStatusInput,
  GetSagemakerServicecatalogPortfolioStatusOutput,
  GetScalingConfigurationRecommendationRequest,
  GetScalingConfigurationRecommendationResponse,
  GetSearchSuggestionsRequest,
  GetSearchSuggestionsResponse,
  ImportHubContentRequest,
  ImportHubContentResponse,
  ListActionsRequest,
  ListActionsResponse,
  ListAIBenchmarkJobsRequest,
  ListAIBenchmarkJobsResponse,
  ListAIRecommendationJobsRequest,
  ListAIRecommendationJobsResponse,
  ListAIWorkloadConfigsRequest,
  ListAIWorkloadConfigsResponse,
  ListAlgorithmsInput,
  ListAlgorithmsOutput,
  ListAliasesRequest,
  ListAliasesResponse,
  ListAppImageConfigsRequest,
  ListAppImageConfigsResponse,
  ListAppsRequest,
  ListAppsResponse,
  ListArtifactsRequest,
  ListArtifactsResponse,
  ListAssociationsRequest,
  ListAssociationsResponse,
  ListAutoMLJobsRequest,
  ListAutoMLJobsResponse,
  ListCandidatesForAutoMLJobRequest,
  ListCandidatesForAutoMLJobResponse,
  ListCandidatesRequest,
  ListCandidatesResponse,
  ListCapacityReservationsRequest,
  ListCapacityReservationsResponse,
  ListClusterEventsRequest,
  ListClusterEventsResponse,
  ListClusterExtensionsRequest,
  ListClusterExtensionsResponse,
  ListClusterExtensionVersionsRequest,
  ListClusterExtensionVersionsResponse,
  ListClusterNodesRequest,
  ListClusterNodesResponse,
  ListClusterOperationsRequest,
  ListClusterOperationsResponse,
  ListClusterSchedulerConfigsRequest,
  ListClusterSchedulerConfigsResponse,
  ListClustersRequest,
  ListClustersResponse,
  ListCodeRepositoriesInput,
  ListCodeRepositoriesOutput,
  ListCompilationJobsRequest,
  ListCompilationJobsResponse,
  ListComputeQuotasRequest,
  ListComputeQuotasResponse,
  ListContextsRequest,
  ListContextsResponse,
  ListDataQualityJobDefinitionsRequest,
  ListDataQualityJobDefinitionsResponse,
  ListDeviceFleetsRequest,
  ListDeviceFleetsResponse,
  ListDevicesRequest,
  ListDevicesResponse,
  ListDomainsRequest,
  ListDomainsResponse,
  ListEdgeDeploymentPlansRequest,
  ListEdgeDeploymentPlansResponse,
  ListEdgePackagingJobsRequest,
  ListEdgePackagingJobsResponse,
  ListEndpointConfigsInput,
  ListEndpointConfigsOutput,
  ListEndpointsInput,
  ListEndpointsOutput,
  ListExperimentsRequest,
  ListExperimentsResponse,
  ListFeatureGroupsRequest,
  ListFeatureGroupsResponse,
  ListFlowDefinitionsRequest,
  ListFlowDefinitionsResponse,
  ListGlobalInferenceGatewaysRequest,
  ListGlobalInferenceGatewaysResponse,
  ListHubContentsRequest,
  ListHubContentsResponse,
  ListHubContentVersionsRequest,
  ListHubContentVersionsResponse,
  ListHubsRequest,
  ListHubsResponse,
  ListHumanTaskUisRequest,
  ListHumanTaskUisResponse,
  ListHyperParameterTuningJobsRequest,
  ListHyperParameterTuningJobsResponse,
  ListImagesRequest,
  ListImagesResponse,
  ListImageVersionsRequest,
  ListImageVersionsResponse,
  ListInferenceComponentsInput,
  ListInferenceComponentsOutput,
  ListInferenceExperimentsRequest,
  ListInferenceExperimentsResponse,
  ListInferenceGatewaysRequest,
  ListInferenceGatewaysResponse,
  ListInferenceRecommendationsJobStepsRequest,
  ListInferenceRecommendationsJobStepsResponse,
  ListInferenceRecommendationsJobsRequest,
  ListInferenceRecommendationsJobsResponse,
  ListInferenceRoutersInput,
  ListInferenceRoutersOutput,
  ListJobSchemaVersionsRequest,
  ListJobSchemaVersionsResponse,
  ListJobsRequest,
  ListJobsResponse,
  ListLabelingJobsForWorkteamRequest,
  ListLabelingJobsForWorkteamResponse,
  ListLabelingJobsRequest,
  ListLabelingJobsResponse,
  ListLeaderboardsRequest,
  ListLeaderboardsResponse,
  ListLineageGroupsRequest,
  ListLineageGroupsResponse,
  ListMlflowAppsRequest,
  ListMlflowAppsResponse,
  ListMlflowTrackingServersRequest,
  ListMlflowTrackingServersResponse,
  ListModelBiasJobDefinitionsRequest,
  ListModelBiasJobDefinitionsResponse,
  ListModelCardExportJobsRequest,
  ListModelCardExportJobsResponse,
  ListModelCardsRequest,
  ListModelCardsResponse,
  ListModelCardVersionsRequest,
  ListModelCardVersionsResponse,
  ListModelExplainabilityJobDefinitionsRequest,
  ListModelExplainabilityJobDefinitionsResponse,
  ListModelMetadataRequest,
  ListModelMetadataResponse,
  ListModelMonitorConfigsRequest,
  ListModelMonitorConfigsResponse,
  ListModelMonitorExecutionsRequest,
  ListModelMonitorExecutionsResponse,
  ListModelPackageGroupsInput,
  ListModelPackageGroupsOutput,
  ListModelPackagesInput,
  ListModelPackagesOutput,
  ListModelQualityJobDefinitionsRequest,
  ListModelQualityJobDefinitionsResponse,
  ListModelsInput,
  ListModelsOutput,
  ListMonitoringAlertHistoryRequest,
  ListMonitoringAlertHistoryResponse,
  ListMonitoringAlertsRequest,
  ListMonitoringAlertsResponse,
  ListMonitoringExecutionsRequest,
  ListMonitoringExecutionsResponse,
  ListMonitoringSchedulesRequest,
  ListMonitoringSchedulesResponse,
  ListNotebookInstanceLifecycleConfigsInput,
  ListNotebookInstanceLifecycleConfigsOutput,
  ListNotebookInstancesInput,
  ListNotebookInstancesOutput,
  ListOptimizationJobsRequest,
  ListOptimizationJobsResponse,
  ListPartnerAppsRequest,
  ListPartnerAppsResponse,
  ListPipelineExecutionStepsRequest,
  ListPipelineExecutionStepsResponse,
  ListPipelineExecutionsRequest,
  ListPipelineExecutionsResponse,
  ListPipelineParametersForExecutionRequest,
  ListPipelineParametersForExecutionResponse,
  ListPipelinesRequest,
  ListPipelinesResponse,
  ListPipelineVersionsRequest,
  ListPipelineVersionsResponse,
  ListProcessingJobsRequest,
  ListProcessingJobsResponse,
  ListProjectsInput,
  ListProjectsOutput,
  ListResourceCatalogsRequest,
  ListResourceCatalogsResponse,
  ListSpacesRequest,
  ListSpacesResponse,
  ListStageDevicesRequest,
  ListStageDevicesResponse,
  ListStudioLifecycleConfigsRequest,
  ListStudioLifecycleConfigsResponse,
  ListSubscribedWorkteamsRequest,
  ListSubscribedWorkteamsResponse,
  ListTagsInput,
  ListTagsOutput,
  ListTrainingJobsForHyperParameterTuningJobRequest,
  ListTrainingJobsForHyperParameterTuningJobResponse,
  ListTrainingJobsRequest,
  ListTrainingJobsResponse,
  ListTrainingPlansRequest,
  ListTrainingPlansResponse,
  ListTrainingSessionsRequest,
  ListTrainingSessionsResponse,
  ListTransformJobsRequest,
  ListTransformJobsResponse,
  ListTrialComponentsRequest,
  ListTrialComponentsResponse,
  ListTrialsRequest,
  ListTrialsResponse,
  ListUltraServersByReservedCapacityRequest,
  ListUltraServersByReservedCapacityResponse,
  ListUserProfilesRequest,
  ListUserProfilesResponse,
  ListWorkforcesRequest,
  ListWorkforcesResponse,
  ListWorkteamsRequest,
  ListWorkteamsResponse,
  MoveClusterNodesRequest,
  MoveClusterNodesResponse,
  PutEndpointPolicyRequest,
  PutEndpointPolicyResponse,
  PutModelPackageGroupPolicyInput,
  PutModelPackageGroupPolicyOutput,
  QueryLineageRequest,
  QueryLineageResponse,
  RegisterDevicesRequest,
  RemoveInferenceGatewayRequest,
  RemoveInferenceGatewayResponse,
  RenderUiTemplateRequest,
  RenderUiTemplateResponse,
  ResourceAlreadyExists,
  ResourceInUse,
  ResourceLimitExceeded,
  ResourceNotFound,
  RetryPipelineExecutionRequest,
  RetryPipelineExecutionResponse,
  SearchRequest,
  SearchResponse,
  SearchTrainingPlanOfferingsRequest,
  SearchTrainingPlanOfferingsResponse,
  SendPipelineExecutionStepFailureRequest,
  SendPipelineExecutionStepFailureResponse,
  SendPipelineExecutionStepSuccessRequest,
  SendPipelineExecutionStepSuccessResponse,
  StartClusterHealthCheckRequest,
  StartClusterHealthCheckResponse,
  StartEdgeDeploymentStageRequest,
  StartInferenceExperimentRequest,
  StartInferenceExperimentResponse,
  StartMlflowTrackingServerRequest,
  StartMlflowTrackingServerResponse,
  StartMonitoringScheduleRequest,
  StartNotebookInstanceInput,
  StartPipelineExecutionRequest,
  StartPipelineExecutionResponse,
  StartSessionRequest,
  StartSessionResponse,
  StopAIBenchmarkJobRequest,
  StopAIBenchmarkJobResponse,
  StopAIRecommendationJobRequest,
  StopAIRecommendationJobResponse,
  StopAutoMLJobRequest,
  StopCompilationJobRequest,
  StopEdgeDeploymentStageRequest,
  StopEdgePackagingJobRequest,
  StopHyperParameterTuningJobRequest,
  StopInferenceExperimentRequest,
  StopInferenceExperimentResponse,
  StopInferenceRecommendationsJobRequest,
  StopJobRequest,
  StopLabelingJobRequest,
  StopMlflowTrackingServerRequest,
  StopMlflowTrackingServerResponse,
  StopMonitoringScheduleRequest,
  StopNotebookInstanceInput,
  StopOptimizationJobRequest,
  StopPipelineExecutionRequest,
  StopPipelineExecutionResponse,
  StopProcessingJobRequest,
  StopTrainingJobRequest,
  StopTrainingSessionRequest,
  StopTransformJobRequest,
  UpdateActionRequest,
  UpdateActionResponse,
  UpdateAppImageConfigRequest,
  UpdateAppImageConfigResponse,
  UpdateArtifactRequest,
  UpdateArtifactResponse,
  UpdateClusterExtensionRequest,
  UpdateClusterExtensionResponse,
  UpdateClusterRequest,
  UpdateClusterResponse,
  UpdateClusterSchedulerConfigRequest,
  UpdateClusterSchedulerConfigResponse,
  UpdateClusterSoftwareRequest,
  UpdateClusterSoftwareResponse,
  UpdateCodeRepositoryInput,
  UpdateCodeRepositoryOutput,
  UpdateComputeQuotaRequest,
  UpdateComputeQuotaResponse,
  UpdateContextRequest,
  UpdateContextResponse,
  UpdateDeviceFleetRequest,
  UpdateDevicesRequest,
  UpdateDomainRequest,
  UpdateDomainResponse,
  UpdateEndpointInput,
  UpdateEndpointOutput,
  UpdateEndpointWeightsAndCapacitiesInput,
  UpdateEndpointWeightsAndCapacitiesOutput,
  UpdateExperimentRequest,
  UpdateExperimentResponse,
  UpdateFeatureGroupRequest,
  UpdateFeatureGroupResponse,
  UpdateFeatureMetadataRequest,
  UpdateGlobalInferenceGatewayRequest,
  UpdateGlobalInferenceGatewayResponse,
  UpdateHubContentReferenceRequest,
  UpdateHubContentReferenceResponse,
  UpdateHubContentRequest,
  UpdateHubContentResponse,
  UpdateHubRequest,
  UpdateHubResponse,
  UpdateImageRequest,
  UpdateImageResponse,
  UpdateImageVersionRequest,
  UpdateImageVersionResponse,
  UpdateInferenceComponentInput,
  UpdateInferenceComponentOutput,
  UpdateInferenceComponentRuntimeConfigInput,
  UpdateInferenceComponentRuntimeConfigOutput,
  UpdateInferenceExperimentRequest,
  UpdateInferenceExperimentResponse,
  UpdateInferenceRouterInput,
  UpdateInferenceRouterOutput,
  UpdateMlflowAppRequest,
  UpdateMlflowAppResponse,
  UpdateMlflowTrackingServerRequest,
  UpdateMlflowTrackingServerResponse,
  UpdateModelCardRequest,
  UpdateModelCardResponse,
  UpdateModelMonitorConfigRequest,
  UpdateModelMonitorConfigResponse,
  UpdateModelPackageInput,
  UpdateModelPackageOutput,
  UpdateMonitoringAlertRequest,
  UpdateMonitoringAlertResponse,
  UpdateMonitoringScheduleRequest,
  UpdateMonitoringScheduleResponse,
  UpdateNotebookInstanceInput,
  UpdateNotebookInstanceLifecycleConfigInput,
  UpdatePartnerAppRequest,
  UpdatePartnerAppResponse,
  UpdatePipelineExecutionRequest,
  UpdatePipelineExecutionResponse,
  UpdatePipelineRequest,
  UpdatePipelineResponse,
  UpdatePipelineVersionRequest,
  UpdatePipelineVersionResponse,
  UpdateProjectInput,
  UpdateProjectOutput,
  UpdateSpaceRequest,
  UpdateSpaceResponse,
  UpdateTrainingJobRequest,
  UpdateTrainingJobResponse,
  UpdateTrainingPlanRequest,
  UpdateTrainingPlanResponse,
  UpdateTrialComponentRequest,
  UpdateTrialComponentResponse,
  UpdateTrialRequest,
  UpdateTrialResponse,
  UpdateUserProfileRequest,
  UpdateUserProfileResponse,
  UpdateWorkforceRequest,
  UpdateWorkforceResponse,
  UpdateWorkteamRequest,
  UpdateWorkteamResponse,
} from "./schemas.js";

export const sageMakerService: AwsServiceDefinition = {
  service: "com.amazonaws.sagemaker#SageMaker",
  version: "2017-07-24",
  protocol: "awsJson1_1",
  signingName: "sagemaker",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.sagemaker.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.sagemaker.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.sagemaker.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.sagemaker.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.sagemaker.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.sagemaker.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api-fips.sagemaker.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.sagemaker-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.sagemaker-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.sagemaker-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.sagemaker-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.sagemaker-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.sagemaker.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.sagemaker.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.sagemaker.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.sagemaker.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.sagemaker.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.sagemaker.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.sagemaker-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.sagemaker-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.sagemaker-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.sagemaker-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.sagemaker-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.sagemaker-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const sageMakerErrorResourceLimitExceeded = {
  name: "ResourceLimitExceeded",
  retryable: null,
  schema: ResourceLimitExceeded,
};

const sageMakerErrorResourceNotFound = {
  name: "ResourceNotFound",
  retryable: null,
  schema: ResourceNotFound,
};

const sageMakerErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const sageMakerErrorResourceInUse = {
  name: "ResourceInUse",
  retryable: null,
  schema: ResourceInUse,
};

const sageMakerErrorResourceAlreadyExists = {
  name: "ResourceAlreadyExists",
  retryable: null,
  schema: ResourceAlreadyExists,
};

const addAssociationOperation = () =>
  ({
    name: "AddAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.AddAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AddAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddAssociationRequest,
    output: AddAssociationResponse,
    errors: [
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const addCandidateOperation = () =>
  ({
    name: "AddCandidate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.AddCandidate",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: AddCandidateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddCandidateRequest,
    output: AddCandidateResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const addInferenceGatewayOperation = () =>
  ({
    name: "AddInferenceGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.AddInferenceGateway",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AddInferenceGatewayRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddInferenceGatewayRequest,
    output: AddInferenceGatewayResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceInUse,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const addTagsOperation = () =>
  ({
    name: "AddTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.AddTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AddTagsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddTagsInput,
    output: AddTagsOutput,
    errors: [],
  }) as const;

const associateTrialComponentOperation = () =>
  ({
    name: "AssociateTrialComponent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.AssociateTrialComponent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AssociateTrialComponentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateTrialComponentRequest,
    output: AssociateTrialComponentResponse,
    errors: [
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const attachClusterNodeNetworkInterfaceOperation = () =>
  ({
    name: "AttachClusterNodeNetworkInterface",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.AttachClusterNodeNetworkInterface",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AttachClusterNodeNetworkInterfaceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AttachClusterNodeNetworkInterfaceRequest,
    output: AttachClusterNodeNetworkInterfaceResponse,
    errors: [
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const attachClusterNodeVolumeOperation = () =>
  ({
    name: "AttachClusterNodeVolume",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.AttachClusterNodeVolume",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AttachClusterNodeVolumeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AttachClusterNodeVolumeRequest,
    output: AttachClusterNodeVolumeResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const batchAddClusterNodesOperation = () =>
  ({
    name: "BatchAddClusterNodes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.BatchAddClusterNodes",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: BatchAddClusterNodesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchAddClusterNodesRequest,
    output: BatchAddClusterNodesResponse,
    errors: [
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const batchDeleteClusterNodesOperation = () =>
  ({
    name: "BatchDeleteClusterNodes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.BatchDeleteClusterNodes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchDeleteClusterNodesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchDeleteClusterNodesRequest,
    output: BatchDeleteClusterNodesResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const batchDescribeModelPackageOperation = () =>
  ({
    name: "BatchDescribeModelPackage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.BatchDescribeModelPackage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchDescribeModelPackageInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchDescribeModelPackageInput,
    output: BatchDescribeModelPackageOutput,
    errors: [],
  }) as const;

const batchRebootClusterNodesOperation = () =>
  ({
    name: "BatchRebootClusterNodes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.BatchRebootClusterNodes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchRebootClusterNodesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchRebootClusterNodesRequest,
    output: BatchRebootClusterNodesResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const batchReplaceClusterNodesOperation = () =>
  ({
    name: "BatchReplaceClusterNodes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.BatchReplaceClusterNodes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchReplaceClusterNodesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchReplaceClusterNodesRequest,
    output: BatchReplaceClusterNodesResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const createAIBenchmarkJobOperation = () =>
  ({
    name: "CreateAIBenchmarkJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateAIBenchmarkJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateAIBenchmarkJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAIBenchmarkJobRequest,
    output: CreateAIBenchmarkJobResponse,
    errors: [
      sageMakerErrorResourceInUse,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const createAIRecommendationJobOperation = () =>
  ({
    name: "CreateAIRecommendationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateAIRecommendationJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateAIRecommendationJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAIRecommendationJobRequest,
    output: CreateAIRecommendationJobResponse,
    errors: [
      sageMakerErrorResourceInUse,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const createAIWorkloadConfigOperation = () =>
  ({
    name: "CreateAIWorkloadConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateAIWorkloadConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateAIWorkloadConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAIWorkloadConfigRequest,
    output: CreateAIWorkloadConfigResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createActionOperation = () =>
  ({
    name: "CreateAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateAction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateActionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateActionRequest,
    output: CreateActionResponse,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const createAlgorithmOperation = () =>
  ({
    name: "CreateAlgorithm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateAlgorithm",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateAlgorithmInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAlgorithmInput,
    output: CreateAlgorithmOutput,
    errors: [],
  }) as const;

const createAppOperation = () =>
  ({
    name: "CreateApp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateApp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateAppRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAppRequest,
    output: CreateAppResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createAppImageConfigOperation = () =>
  ({
    name: "CreateAppImageConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateAppImageConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateAppImageConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAppImageConfigRequest,
    output: CreateAppImageConfigResponse,
    errors: [sageMakerErrorResourceInUse],
  }) as const;

const createArtifactOperation = () =>
  ({
    name: "CreateArtifact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateArtifact",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateArtifactRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateArtifactRequest,
    output: CreateArtifactResponse,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const createAutoMLJobOperation = () =>
  ({
    name: "CreateAutoMLJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateAutoMLJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateAutoMLJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAutoMLJobRequest,
    output: CreateAutoMLJobResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createAutoMLJobV2Operation = () =>
  ({
    name: "CreateAutoMLJobV2",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateAutoMLJobV2",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateAutoMLJobV2Request.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAutoMLJobV2Request,
    output: CreateAutoMLJobV2Response,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createClusterOperation = () =>
  ({
    name: "CreateCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateClusterRequest,
    output: CreateClusterResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createClusterExtensionOperation = () =>
  ({
    name: "CreateClusterExtension",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateClusterExtension",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateClusterExtensionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateClusterExtensionRequest,
    output: CreateClusterExtensionResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceInUse,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const createClusterSchedulerConfigOperation = () =>
  ({
    name: "CreateClusterSchedulerConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateClusterSchedulerConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateClusterSchedulerConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateClusterSchedulerConfigRequest,
    output: CreateClusterSchedulerConfigResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceLimitExceeded,
    ],
  }) as const;

const createCodeRepositoryOperation = () =>
  ({
    name: "CreateCodeRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateCodeRepository",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateCodeRepositoryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCodeRepositoryInput,
    output: CreateCodeRepositoryOutput,
    errors: [],
  }) as const;

const createCompilationJobOperation = () =>
  ({
    name: "CreateCompilationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateCompilationJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateCompilationJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCompilationJobRequest,
    output: CreateCompilationJobResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createComputeQuotaOperation = () =>
  ({
    name: "CreateComputeQuota",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateComputeQuota",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateComputeQuotaRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateComputeQuotaRequest,
    output: CreateComputeQuotaResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceLimitExceeded,
    ],
  }) as const;

const createContextOperation = () =>
  ({
    name: "CreateContext",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateContext",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateContextRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateContextRequest,
    output: CreateContextResponse,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const createDataQualityJobDefinitionOperation = () =>
  ({
    name: "CreateDataQualityJobDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateDataQualityJobDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateDataQualityJobDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDataQualityJobDefinitionRequest,
    output: CreateDataQualityJobDefinitionResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createDeviceFleetOperation = () =>
  ({
    name: "CreateDeviceFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateDeviceFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateDeviceFleetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDeviceFleetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createDomainOperation = () =>
  ({
    name: "CreateDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDomainRequest,
    output: CreateDomainResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createEdgeDeploymentPlanOperation = () =>
  ({
    name: "CreateEdgeDeploymentPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateEdgeDeploymentPlan",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateEdgeDeploymentPlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateEdgeDeploymentPlanRequest,
    output: CreateEdgeDeploymentPlanResponse,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const createEdgeDeploymentStageOperation = () =>
  ({
    name: "CreateEdgeDeploymentStage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateEdgeDeploymentStage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateEdgeDeploymentStageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateEdgeDeploymentStageRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const createEdgePackagingJobOperation = () =>
  ({
    name: "CreateEdgePackagingJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateEdgePackagingJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateEdgePackagingJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateEdgePackagingJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const createEndpointOperation = () =>
  ({
    name: "CreateEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateEndpointInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateEndpointInput,
    output: CreateEndpointOutput,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const createEndpointConfigOperation = () =>
  ({
    name: "CreateEndpointConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateEndpointConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateEndpointConfigInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateEndpointConfigInput,
    output: CreateEndpointConfigOutput,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const createExperimentOperation = () =>
  ({
    name: "CreateExperiment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateExperiment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateExperimentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateExperimentRequest,
    output: CreateExperimentResponse,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const createFeatureGroupOperation = () =>
  ({
    name: "CreateFeatureGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateFeatureGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateFeatureGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateFeatureGroupRequest,
    output: CreateFeatureGroupResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createFlowDefinitionOperation = () =>
  ({
    name: "CreateFlowDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateFlowDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateFlowDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateFlowDefinitionRequest,
    output: CreateFlowDefinitionResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createGlobalInferenceGatewayOperation = () =>
  ({
    name: "CreateGlobalInferenceGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateGlobalInferenceGateway",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateGlobalInferenceGatewayRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateGlobalInferenceGatewayRequest,
    output: CreateGlobalInferenceGatewayResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createHubOperation = () =>
  ({
    name: "CreateHub",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateHub",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateHubRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateHubRequest,
    output: CreateHubResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createHubContentPresignedUrlsOperation = () =>
  ({
    name: "CreateHubContentPresignedUrls",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateHubContentPresignedUrls",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: CreateHubContentPresignedUrlsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateHubContentPresignedUrlsRequest,
    output: CreateHubContentPresignedUrlsResponse,
    errors: [],
  }) as const;

const createHubContentReferenceOperation = () =>
  ({
    name: "CreateHubContentReference",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateHubContentReference",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateHubContentReferenceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateHubContentReferenceRequest,
    output: CreateHubContentReferenceResponse,
    errors: [
      sageMakerErrorResourceInUse,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const createHumanTaskUiOperation = () =>
  ({
    name: "CreateHumanTaskUi",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateHumanTaskUi",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateHumanTaskUiRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateHumanTaskUiRequest,
    output: CreateHumanTaskUiResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createHyperParameterTuningJobOperation = () =>
  ({
    name: "CreateHyperParameterTuningJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateHyperParameterTuningJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateHyperParameterTuningJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateHyperParameterTuningJobRequest,
    output: CreateHyperParameterTuningJobResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createImageOperation = () =>
  ({
    name: "CreateImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateImageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateImageRequest,
    output: CreateImageResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createImageVersionOperation = () =>
  ({
    name: "CreateImageVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateImageVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateImageVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateImageVersionRequest,
    output: CreateImageVersionResponse,
    errors: [
      sageMakerErrorResourceInUse,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const createInferenceComponentOperation = () =>
  ({
    name: "CreateInferenceComponent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateInferenceComponent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateInferenceComponentInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateInferenceComponentInput,
    output: CreateInferenceComponentOutput,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const createInferenceExperimentOperation = () =>
  ({
    name: "CreateInferenceExperiment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateInferenceExperiment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateInferenceExperimentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateInferenceExperimentRequest,
    output: CreateInferenceExperimentResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createInferenceRecommendationsJobOperation = () =>
  ({
    name: "CreateInferenceRecommendationsJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateInferenceRecommendationsJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateInferenceRecommendationsJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateInferenceRecommendationsJobRequest,
    output: CreateInferenceRecommendationsJobResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createInferenceRouterOperation = () =>
  ({
    name: "CreateInferenceRouter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateInferenceRouter",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateInferenceRouterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateInferenceRouterInput,
    output: CreateInferenceRouterOutput,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceAlreadyExists,
      sageMakerErrorResourceLimitExceeded,
    ],
  }) as const;

const createJobOperation = () =>
  ({
    name: "CreateJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateJobRequest,
    output: CreateJobResponse,
    errors: [
      sageMakerErrorResourceInUse,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const createLabelingJobOperation = () =>
  ({
    name: "CreateLabelingJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateLabelingJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateLabelingJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateLabelingJobRequest,
    output: CreateLabelingJobResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createLeaderboardOperation = () =>
  ({
    name: "CreateLeaderboard",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateLeaderboard",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateLeaderboardRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateLeaderboardRequest,
    output: CreateLeaderboardResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceAlreadyExists,
      sageMakerErrorResourceLimitExceeded,
    ],
  }) as const;

const createMlflowAppOperation = () =>
  ({
    name: "CreateMlflowApp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateMlflowApp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateMlflowAppRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateMlflowAppRequest,
    output: CreateMlflowAppResponse,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const createMlflowTrackingServerOperation = () =>
  ({
    name: "CreateMlflowTrackingServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateMlflowTrackingServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateMlflowTrackingServerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateMlflowTrackingServerRequest,
    output: CreateMlflowTrackingServerResponse,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const createModelOperation = () =>
  ({
    name: "CreateModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateModelInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateModelInput,
    output: CreateModelOutput,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const createModelBiasJobDefinitionOperation = () =>
  ({
    name: "CreateModelBiasJobDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateModelBiasJobDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateModelBiasJobDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateModelBiasJobDefinitionRequest,
    output: CreateModelBiasJobDefinitionResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createModelCardOperation = () =>
  ({
    name: "CreateModelCard",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateModelCard",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateModelCardRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateModelCardRequest,
    output: CreateModelCardResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceLimitExceeded,
    ],
  }) as const;

const createModelCardExportJobOperation = () =>
  ({
    name: "CreateModelCardExportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateModelCardExportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateModelCardExportJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateModelCardExportJobRequest,
    output: CreateModelCardExportJobResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const createModelExplainabilityJobDefinitionOperation = () =>
  ({
    name: "CreateModelExplainabilityJobDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateModelExplainabilityJobDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateModelExplainabilityJobDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateModelExplainabilityJobDefinitionRequest,
    output: CreateModelExplainabilityJobDefinitionResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createModelMonitorConfigOperation = () =>
  ({
    name: "CreateModelMonitorConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateModelMonitorConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateModelMonitorConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateModelMonitorConfigRequest,
    output: CreateModelMonitorConfigResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceInUse,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const createModelPackageOperation = () =>
  ({
    name: "CreateModelPackage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateModelPackage",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateModelPackageInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateModelPackageInput,
    output: CreateModelPackageOutput,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceLimitExceeded,
    ],
  }) as const;

const createModelPackageGroupOperation = () =>
  ({
    name: "CreateModelPackageGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateModelPackageGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateModelPackageGroupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateModelPackageGroupInput,
    output: CreateModelPackageGroupOutput,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const createModelQualityJobDefinitionOperation = () =>
  ({
    name: "CreateModelQualityJobDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateModelQualityJobDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateModelQualityJobDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateModelQualityJobDefinitionRequest,
    output: CreateModelQualityJobDefinitionResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createMonitoringScheduleOperation = () =>
  ({
    name: "CreateMonitoringSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateMonitoringSchedule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateMonitoringScheduleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateMonitoringScheduleRequest,
    output: CreateMonitoringScheduleResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createNotebookInstanceOperation = () =>
  ({
    name: "CreateNotebookInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateNotebookInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateNotebookInstanceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateNotebookInstanceInput,
    output: CreateNotebookInstanceOutput,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const createNotebookInstanceLifecycleConfigOperation = () =>
  ({
    name: "CreateNotebookInstanceLifecycleConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateNotebookInstanceLifecycleConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateNotebookInstanceLifecycleConfigInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateNotebookInstanceLifecycleConfigInput,
    output: CreateNotebookInstanceLifecycleConfigOutput,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const createOptimizationJobOperation = () =>
  ({
    name: "CreateOptimizationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateOptimizationJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateOptimizationJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateOptimizationJobRequest,
    output: CreateOptimizationJobResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createPartnerAppOperation = () =>
  ({
    name: "CreatePartnerApp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreatePartnerApp",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreatePartnerAppRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePartnerAppRequest,
    output: CreatePartnerAppResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceLimitExceeded,
    ],
  }) as const;

const createPartnerAppPresignedUrlOperation = () =>
  ({
    name: "CreatePartnerAppPresignedUrl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreatePartnerAppPresignedUrl",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreatePartnerAppPresignedUrlRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePartnerAppPresignedUrlRequest,
    output: CreatePartnerAppPresignedUrlResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const createPipelineOperation = () =>
  ({
    name: "CreatePipeline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreatePipeline",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: CreatePipelineRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePipelineRequest,
    output: CreatePipelineResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const createPresignedDomainUrlOperation = () =>
  ({
    name: "CreatePresignedDomainUrl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreatePresignedDomainUrl",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreatePresignedDomainUrlRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePresignedDomainUrlRequest,
    output: CreatePresignedDomainUrlResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const createPresignedMlflowAppUrlOperation = () =>
  ({
    name: "CreatePresignedMlflowAppUrl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreatePresignedMlflowAppUrl",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreatePresignedMlflowAppUrlRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePresignedMlflowAppUrlRequest,
    output: CreatePresignedMlflowAppUrlResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const createPresignedMlflowTrackingServerUrlOperation = () =>
  ({
    name: "CreatePresignedMlflowTrackingServerUrl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreatePresignedMlflowTrackingServerUrl",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreatePresignedMlflowTrackingServerUrlRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePresignedMlflowTrackingServerUrlRequest,
    output: CreatePresignedMlflowTrackingServerUrlResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const createPresignedNotebookInstanceUrlOperation = () =>
  ({
    name: "CreatePresignedNotebookInstanceUrl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreatePresignedNotebookInstanceUrl",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreatePresignedNotebookInstanceUrlInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePresignedNotebookInstanceUrlInput,
    output: CreatePresignedNotebookInstanceUrlOutput,
    errors: [],
  }) as const;

const createProcessingJobOperation = () =>
  ({
    name: "CreateProcessingJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateProcessingJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateProcessingJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateProcessingJobRequest,
    output: CreateProcessingJobResponse,
    errors: [
      sageMakerErrorResourceInUse,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const createProjectOperation = () =>
  ({
    name: "CreateProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateProjectInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateProjectInput,
    output: CreateProjectOutput,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const createSpaceOperation = () =>
  ({
    name: "CreateSpace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateSpace",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateSpaceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateSpaceRequest,
    output: CreateSpaceResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createStudioLifecycleConfigOperation = () =>
  ({
    name: "CreateStudioLifecycleConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateStudioLifecycleConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateStudioLifecycleConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateStudioLifecycleConfigRequest,
    output: CreateStudioLifecycleConfigResponse,
    errors: [sageMakerErrorResourceInUse],
  }) as const;

const createTrainingJobOperation = () =>
  ({
    name: "CreateTrainingJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateTrainingJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateTrainingJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateTrainingJobRequest,
    output: CreateTrainingJobResponse,
    errors: [
      sageMakerErrorResourceInUse,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const createTrainingPlanOperation = () =>
  ({
    name: "CreateTrainingPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateTrainingPlan",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateTrainingPlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateTrainingPlanRequest,
    output: CreateTrainingPlanResponse,
    errors: [
      sageMakerErrorResourceInUse,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const createTrainingSessionOperation = () =>
  ({
    name: "CreateTrainingSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateTrainingSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateTrainingSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateTrainingSessionRequest,
    output: CreateTrainingSessionResponse,
    errors: [
      sageMakerErrorResourceInUse,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const createTransformJobOperation = () =>
  ({
    name: "CreateTransformJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateTransformJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateTransformJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateTransformJobRequest,
    output: CreateTransformJobResponse,
    errors: [
      sageMakerErrorResourceInUse,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const createTrialOperation = () =>
  ({
    name: "CreateTrial",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateTrial",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateTrialRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateTrialRequest,
    output: CreateTrialResponse,
    errors: [
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const createTrialComponentOperation = () =>
  ({
    name: "CreateTrialComponent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateTrialComponent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateTrialComponentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateTrialComponentRequest,
    output: CreateTrialComponentResponse,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const createUserProfileOperation = () =>
  ({
    name: "CreateUserProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateUserProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateUserProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateUserProfileRequest,
    output: CreateUserProfileResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const createWorkforceOperation = () =>
  ({
    name: "CreateWorkforce",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateWorkforce",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateWorkforceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateWorkforceRequest,
    output: CreateWorkforceResponse,
    errors: [],
  }) as const;

const createWorkteamOperation = () =>
  ({
    name: "CreateWorkteam",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.CreateWorkteam",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateWorkteamRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateWorkteamRequest,
    output: CreateWorkteamResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceLimitExceeded],
  }) as const;

const deleteAIBenchmarkJobOperation = () =>
  ({
    name: "DeleteAIBenchmarkJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteAIBenchmarkJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteAIBenchmarkJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAIBenchmarkJobRequest,
    output: DeleteAIBenchmarkJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteAIRecommendationJobOperation = () =>
  ({
    name: "DeleteAIRecommendationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteAIRecommendationJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteAIRecommendationJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAIRecommendationJobRequest,
    output: DeleteAIRecommendationJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteAIWorkloadConfigOperation = () =>
  ({
    name: "DeleteAIWorkloadConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteAIWorkloadConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteAIWorkloadConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAIWorkloadConfigRequest,
    output: DeleteAIWorkloadConfigResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceNotFound],
  }) as const;

const deleteActionOperation = () =>
  ({
    name: "DeleteAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteAction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteActionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteActionRequest,
    output: DeleteActionResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteAlgorithmOperation = () =>
  ({
    name: "DeleteAlgorithm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteAlgorithm",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteAlgorithmInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAlgorithmInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorConflictException],
  }) as const;

const deleteAppOperation = () =>
  ({
    name: "DeleteApp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteApp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteAppRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAppRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceNotFound],
  }) as const;

const deleteAppImageConfigOperation = () =>
  ({
    name: "DeleteAppImageConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteAppImageConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteAppImageConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAppImageConfigRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteArtifactOperation = () =>
  ({
    name: "DeleteArtifact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteArtifact",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteArtifactRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteArtifactRequest,
    output: DeleteArtifactResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteAssociationOperation = () =>
  ({
    name: "DeleteAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAssociationRequest,
    output: DeleteAssociationResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteCandidateOperation = () =>
  ({
    name: "DeleteCandidate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteCandidate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteCandidateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCandidateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteClusterOperation = () =>
  ({
    name: "DeleteCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteClusterRequest,
    output: DeleteClusterResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const deleteClusterExtensionOperation = () =>
  ({
    name: "DeleteClusterExtension",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteClusterExtension",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteClusterExtensionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteClusterExtensionRequest,
    output: DeleteClusterExtensionResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceInUse,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const deleteClusterSchedulerConfigOperation = () =>
  ({
    name: "DeleteClusterSchedulerConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteClusterSchedulerConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteClusterSchedulerConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteClusterSchedulerConfigRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteCodeRepositoryOperation = () =>
  ({
    name: "DeleteCodeRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteCodeRepository",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteCodeRepositoryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCodeRepositoryInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const deleteCompilationJobOperation = () =>
  ({
    name: "DeleteCompilationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteCompilationJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteCompilationJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCompilationJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteComputeQuotaOperation = () =>
  ({
    name: "DeleteComputeQuota",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteComputeQuota",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteComputeQuotaRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteComputeQuotaRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteContextOperation = () =>
  ({
    name: "DeleteContext",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteContext",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteContextRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteContextRequest,
    output: DeleteContextResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteDataQualityJobDefinitionOperation = () =>
  ({
    name: "DeleteDataQualityJobDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteDataQualityJobDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteDataQualityJobDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDataQualityJobDefinitionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteDeviceFleetOperation = () =>
  ({
    name: "DeleteDeviceFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteDeviceFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteDeviceFleetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDeviceFleetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceInUse],
  }) as const;

const deleteDomainOperation = () =>
  ({
    name: "DeleteDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDomainRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceNotFound],
  }) as const;

const deleteEdgeDeploymentPlanOperation = () =>
  ({
    name: "DeleteEdgeDeploymentPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteEdgeDeploymentPlan",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteEdgeDeploymentPlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteEdgeDeploymentPlanRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceInUse],
  }) as const;

const deleteEdgeDeploymentStageOperation = () =>
  ({
    name: "DeleteEdgeDeploymentStage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteEdgeDeploymentStage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteEdgeDeploymentStageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteEdgeDeploymentStageRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceInUse],
  }) as const;

const deleteEndpointOperation = () =>
  ({
    name: "DeleteEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteEndpointInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteEndpointInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const deleteEndpointConfigOperation = () =>
  ({
    name: "DeleteEndpointConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteEndpointConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteEndpointConfigInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteEndpointConfigInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const deleteEndpointPolicyOperation = () =>
  ({
    name: "DeleteEndpointPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteEndpointPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteEndpointPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteEndpointPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteExperimentOperation = () =>
  ({
    name: "DeleteExperiment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteExperiment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteExperimentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteExperimentRequest,
    output: DeleteExperimentResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteFeatureGroupOperation = () =>
  ({
    name: "DeleteFeatureGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteFeatureGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteFeatureGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteFeatureGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteFlowDefinitionOperation = () =>
  ({
    name: "DeleteFlowDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteFlowDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteFlowDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteFlowDefinitionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceNotFound],
  }) as const;

const deleteGlobalInferenceGatewayOperation = () =>
  ({
    name: "DeleteGlobalInferenceGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteGlobalInferenceGateway",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteGlobalInferenceGatewayRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteGlobalInferenceGatewayRequest,
    output: DeleteGlobalInferenceGatewayResponse,
    errors: [sageMakerErrorConflictException],
  }) as const;

const deleteHubOperation = () =>
  ({
    name: "DeleteHub",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteHub",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteHubRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteHubRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceNotFound],
  }) as const;

const deleteHubContentOperation = () =>
  ({
    name: "DeleteHubContent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteHubContent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteHubContentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteHubContentRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceNotFound],
  }) as const;

const deleteHubContentReferenceOperation = () =>
  ({
    name: "DeleteHubContentReference",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteHubContentReference",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteHubContentReferenceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteHubContentReferenceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteHumanTaskUiOperation = () =>
  ({
    name: "DeleteHumanTaskUi",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteHumanTaskUi",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteHumanTaskUiRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteHumanTaskUiRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteHyperParameterTuningJobOperation = () =>
  ({
    name: "DeleteHyperParameterTuningJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteHyperParameterTuningJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteHyperParameterTuningJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteHyperParameterTuningJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const deleteImageOperation = () =>
  ({
    name: "DeleteImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteImageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteImageRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceNotFound],
  }) as const;

const deleteImageVersionOperation = () =>
  ({
    name: "DeleteImageVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteImageVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteImageVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteImageVersionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceNotFound],
  }) as const;

const deleteInferenceComponentOperation = () =>
  ({
    name: "DeleteInferenceComponent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteInferenceComponent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteInferenceComponentInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteInferenceComponentInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const deleteInferenceExperimentOperation = () =>
  ({
    name: "DeleteInferenceExperiment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteInferenceExperiment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteInferenceExperimentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteInferenceExperimentRequest,
    output: DeleteInferenceExperimentResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const deleteInferenceRouterOperation = () =>
  ({
    name: "DeleteInferenceRouter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteInferenceRouter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteInferenceRouterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteInferenceRouterInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const deleteJobOperation = () =>
  ({
    name: "DeleteJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceNotFound],
  }) as const;

const deleteLeaderboardOperation = () =>
  ({
    name: "DeleteLeaderboard",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteLeaderboard",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteLeaderboardRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteLeaderboardRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const deleteMlflowAppOperation = () =>
  ({
    name: "DeleteMlflowApp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteMlflowApp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteMlflowAppRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteMlflowAppRequest,
    output: DeleteMlflowAppResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteMlflowTrackingServerOperation = () =>
  ({
    name: "DeleteMlflowTrackingServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteMlflowTrackingServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteMlflowTrackingServerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteMlflowTrackingServerRequest,
    output: DeleteMlflowTrackingServerResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteModelOperation = () =>
  ({
    name: "DeleteModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteModelInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteModelInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const deleteModelBiasJobDefinitionOperation = () =>
  ({
    name: "DeleteModelBiasJobDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteModelBiasJobDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteModelBiasJobDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteModelBiasJobDefinitionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteModelCardOperation = () =>
  ({
    name: "DeleteModelCard",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteModelCard",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteModelCardRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteModelCardRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const deleteModelExplainabilityJobDefinitionOperation = () =>
  ({
    name: "DeleteModelExplainabilityJobDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteModelExplainabilityJobDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteModelExplainabilityJobDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteModelExplainabilityJobDefinitionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteModelMonitorConfigOperation = () =>
  ({
    name: "DeleteModelMonitorConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteModelMonitorConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteModelMonitorConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteModelMonitorConfigRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const deleteModelPackageOperation = () =>
  ({
    name: "DeleteModelPackage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteModelPackage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteModelPackageInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteModelPackageInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorConflictException],
  }) as const;

const deleteModelPackageGroupOperation = () =>
  ({
    name: "DeleteModelPackageGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteModelPackageGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteModelPackageGroupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteModelPackageGroupInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorConflictException],
  }) as const;

const deleteModelPackageGroupPolicyOperation = () =>
  ({
    name: "DeleteModelPackageGroupPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteModelPackageGroupPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteModelPackageGroupPolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteModelPackageGroupPolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const deleteModelQualityJobDefinitionOperation = () =>
  ({
    name: "DeleteModelQualityJobDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteModelQualityJobDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteModelQualityJobDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteModelQualityJobDefinitionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteMonitoringScheduleOperation = () =>
  ({
    name: "DeleteMonitoringSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteMonitoringSchedule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteMonitoringScheduleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteMonitoringScheduleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteNotebookInstanceOperation = () =>
  ({
    name: "DeleteNotebookInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteNotebookInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteNotebookInstanceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteNotebookInstanceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const deleteNotebookInstanceLifecycleConfigOperation = () =>
  ({
    name: "DeleteNotebookInstanceLifecycleConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteNotebookInstanceLifecycleConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteNotebookInstanceLifecycleConfigInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteNotebookInstanceLifecycleConfigInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const deleteOptimizationJobOperation = () =>
  ({
    name: "DeleteOptimizationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteOptimizationJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteOptimizationJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteOptimizationJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deletePartnerAppOperation = () =>
  ({
    name: "DeletePartnerApp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeletePartnerApp",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: DeletePartnerAppRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeletePartnerAppRequest,
    output: DeletePartnerAppResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const deletePipelineOperation = () =>
  ({
    name: "DeletePipeline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeletePipeline",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: DeletePipelineRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeletePipelineRequest,
    output: DeletePipelineResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const deleteProcessingJobOperation = () =>
  ({
    name: "DeleteProcessingJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteProcessingJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteProcessingJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteProcessingJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceNotFound],
  }) as const;

const deleteProjectOperation = () =>
  ({
    name: "DeleteProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteProjectInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteProjectInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorConflictException],
  }) as const;

const deleteSpaceOperation = () =>
  ({
    name: "DeleteSpace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteSpace",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteSpaceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteSpaceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceNotFound],
  }) as const;

const deleteStudioLifecycleConfigOperation = () =>
  ({
    name: "DeleteStudioLifecycleConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteStudioLifecycleConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteStudioLifecycleConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteStudioLifecycleConfigRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceNotFound],
  }) as const;

const deleteTagsOperation = () =>
  ({
    name: "DeleteTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteTagsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteTagsInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const deleteTrainingJobOperation = () =>
  ({
    name: "DeleteTrainingJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteTrainingJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteTrainingJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteTrainingJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceNotFound],
  }) as const;

const deleteTrainingSessionOperation = () =>
  ({
    name: "DeleteTrainingSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteTrainingSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteTrainingSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteTrainingSessionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteTrialOperation = () =>
  ({
    name: "DeleteTrial",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteTrial",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteTrialRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteTrialRequest,
    output: DeleteTrialResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteTrialComponentOperation = () =>
  ({
    name: "DeleteTrialComponent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteTrialComponent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteTrialComponentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteTrialComponentRequest,
    output: DeleteTrialComponentResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const deleteUserProfileOperation = () =>
  ({
    name: "DeleteUserProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteUserProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteUserProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteUserProfileRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceNotFound],
  }) as const;

const deleteWorkforceOperation = () =>
  ({
    name: "DeleteWorkforce",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteWorkforce",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteWorkforceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteWorkforceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const deleteWorkteamOperation = () =>
  ({
    name: "DeleteWorkteam",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeleteWorkteam",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteWorkteamRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteWorkteamRequest,
    output: DeleteWorkteamResponse,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const deregisterDevicesOperation = () =>
  ({
    name: "DeregisterDevices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DeregisterDevices",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeregisterDevicesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeregisterDevicesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const describeAIBenchmarkJobOperation = () =>
  ({
    name: "DescribeAIBenchmarkJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeAIBenchmarkJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeAIBenchmarkJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAIBenchmarkJobRequest,
    output: DescribeAIBenchmarkJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeAIRecommendationJobOperation = () =>
  ({
    name: "DescribeAIRecommendationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeAIRecommendationJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeAIRecommendationJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAIRecommendationJobRequest,
    output: DescribeAIRecommendationJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeAIWorkloadConfigOperation = () =>
  ({
    name: "DescribeAIWorkloadConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeAIWorkloadConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeAIWorkloadConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAIWorkloadConfigRequest,
    output: DescribeAIWorkloadConfigResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeActionOperation = () =>
  ({
    name: "DescribeAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeAction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeActionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeActionRequest,
    output: DescribeActionResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeAlgorithmOperation = () =>
  ({
    name: "DescribeAlgorithm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeAlgorithm",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeAlgorithmInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAlgorithmInput,
    output: DescribeAlgorithmOutput,
    errors: [],
  }) as const;

const describeAppOperation = () =>
  ({
    name: "DescribeApp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeApp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeAppRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAppRequest,
    output: DescribeAppResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeAppImageConfigOperation = () =>
  ({
    name: "DescribeAppImageConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeAppImageConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeAppImageConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAppImageConfigRequest,
    output: DescribeAppImageConfigResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeArtifactOperation = () =>
  ({
    name: "DescribeArtifact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeArtifact",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeArtifactRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeArtifactRequest,
    output: DescribeArtifactResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeAutoMLJobOperation = () =>
  ({
    name: "DescribeAutoMLJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeAutoMLJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeAutoMLJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAutoMLJobRequest,
    output: DescribeAutoMLJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeAutoMLJobV2Operation = () =>
  ({
    name: "DescribeAutoMLJobV2",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeAutoMLJobV2",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeAutoMLJobV2Request.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAutoMLJobV2Request,
    output: DescribeAutoMLJobV2Response,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeCapacityReservationOperation = () =>
  ({
    name: "DescribeCapacityReservation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeCapacityReservation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeCapacityReservationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCapacityReservationRequest,
    output: DescribeCapacityReservationResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeClusterOperation = () =>
  ({
    name: "DescribeCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeClusterRequest,
    output: DescribeClusterResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeClusterEventOperation = () =>
  ({
    name: "DescribeClusterEvent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeClusterEvent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeClusterEventRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeClusterEventRequest,
    output: DescribeClusterEventResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeClusterExtensionOperation = () =>
  ({
    name: "DescribeClusterExtension",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeClusterExtension",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeClusterExtensionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeClusterExtensionRequest,
    output: DescribeClusterExtensionResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeClusterNodeOperation = () =>
  ({
    name: "DescribeClusterNode",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeClusterNode",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeClusterNodeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeClusterNodeRequest,
    output: DescribeClusterNodeResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeClusterOperationOperation = () =>
  ({
    name: "DescribeClusterOperation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeClusterOperation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeClusterOperationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeClusterOperationRequest,
    output: DescribeClusterOperationResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeClusterSchedulerConfigOperation = () =>
  ({
    name: "DescribeClusterSchedulerConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeClusterSchedulerConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeClusterSchedulerConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeClusterSchedulerConfigRequest,
    output: DescribeClusterSchedulerConfigResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeCodeRepositoryOperation = () =>
  ({
    name: "DescribeCodeRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeCodeRepository",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeCodeRepositoryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCodeRepositoryInput,
    output: DescribeCodeRepositoryOutput,
    errors: [],
  }) as const;

const describeCompilationJobOperation = () =>
  ({
    name: "DescribeCompilationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeCompilationJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeCompilationJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCompilationJobRequest,
    output: DescribeCompilationJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeComputeQuotaOperation = () =>
  ({
    name: "DescribeComputeQuota",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeComputeQuota",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeComputeQuotaRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeComputeQuotaRequest,
    output: DescribeComputeQuotaResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeContextOperation = () =>
  ({
    name: "DescribeContext",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeContext",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeContextRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeContextRequest,
    output: DescribeContextResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeDataQualityJobDefinitionOperation = () =>
  ({
    name: "DescribeDataQualityJobDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeDataQualityJobDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeDataQualityJobDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeDataQualityJobDefinitionRequest,
    output: DescribeDataQualityJobDefinitionResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeDeviceOperation = () =>
  ({
    name: "DescribeDevice",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeDevice",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeDeviceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeDeviceRequest,
    output: DescribeDeviceResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeDeviceFleetOperation = () =>
  ({
    name: "DescribeDeviceFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeDeviceFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeDeviceFleetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeDeviceFleetRequest,
    output: DescribeDeviceFleetResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeDomainOperation = () =>
  ({
    name: "DescribeDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeDomainRequest,
    output: DescribeDomainResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeEdgeDeploymentPlanOperation = () =>
  ({
    name: "DescribeEdgeDeploymentPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeEdgeDeploymentPlan",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeEdgeDeploymentPlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEdgeDeploymentPlanRequest,
    output: DescribeEdgeDeploymentPlanResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeEdgePackagingJobOperation = () =>
  ({
    name: "DescribeEdgePackagingJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeEdgePackagingJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeEdgePackagingJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEdgePackagingJobRequest,
    output: DescribeEdgePackagingJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeEndpointOperation = () =>
  ({
    name: "DescribeEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeEndpointInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEndpointInput,
    output: DescribeEndpointOutput,
    errors: [],
  }) as const;

const describeEndpointConfigOperation = () =>
  ({
    name: "DescribeEndpointConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeEndpointConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeEndpointConfigInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEndpointConfigInput,
    output: DescribeEndpointConfigOutput,
    errors: [],
  }) as const;

const describeExperimentOperation = () =>
  ({
    name: "DescribeExperiment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeExperiment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeExperimentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeExperimentRequest,
    output: DescribeExperimentResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeFeatureGroupOperation = () =>
  ({
    name: "DescribeFeatureGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeFeatureGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeFeatureGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeFeatureGroupRequest,
    output: DescribeFeatureGroupResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeFeatureMetadataOperation = () =>
  ({
    name: "DescribeFeatureMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeFeatureMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeFeatureMetadataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeFeatureMetadataRequest,
    output: DescribeFeatureMetadataResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeFlowDefinitionOperation = () =>
  ({
    name: "DescribeFlowDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeFlowDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeFlowDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeFlowDefinitionRequest,
    output: DescribeFlowDefinitionResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeGlobalInferenceGatewayOperation = () =>
  ({
    name: "DescribeGlobalInferenceGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeGlobalInferenceGateway",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeGlobalInferenceGatewayRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeGlobalInferenceGatewayRequest,
    output: DescribeGlobalInferenceGatewayResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeHubOperation = () =>
  ({
    name: "DescribeHub",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeHub",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeHubRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeHubRequest,
    output: DescribeHubResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeHubContentOperation = () =>
  ({
    name: "DescribeHubContent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeHubContent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeHubContentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeHubContentRequest,
    output: DescribeHubContentResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeHumanTaskUiOperation = () =>
  ({
    name: "DescribeHumanTaskUi",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeHumanTaskUi",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeHumanTaskUiRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeHumanTaskUiRequest,
    output: DescribeHumanTaskUiResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeHyperParameterTuningJobOperation = () =>
  ({
    name: "DescribeHyperParameterTuningJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeHyperParameterTuningJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeHyperParameterTuningJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeHyperParameterTuningJobRequest,
    output: DescribeHyperParameterTuningJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeImageOperation = () =>
  ({
    name: "DescribeImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeImageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeImageRequest,
    output: DescribeImageResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeImageVersionOperation = () =>
  ({
    name: "DescribeImageVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeImageVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeImageVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeImageVersionRequest,
    output: DescribeImageVersionResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeInferenceComponentOperation = () =>
  ({
    name: "DescribeInferenceComponent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeInferenceComponent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeInferenceComponentInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeInferenceComponentInput,
    output: DescribeInferenceComponentOutput,
    errors: [],
  }) as const;

const describeInferenceExperimentOperation = () =>
  ({
    name: "DescribeInferenceExperiment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeInferenceExperiment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeInferenceExperimentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeInferenceExperimentRequest,
    output: DescribeInferenceExperimentResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeInferenceRecommendationsJobOperation = () =>
  ({
    name: "DescribeInferenceRecommendationsJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeInferenceRecommendationsJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeInferenceRecommendationsJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeInferenceRecommendationsJobRequest,
    output: DescribeInferenceRecommendationsJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeInferenceRouterOperation = () =>
  ({
    name: "DescribeInferenceRouter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeInferenceRouter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeInferenceRouterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeInferenceRouterInput,
    output: DescribeInferenceRouterOutput,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeJobOperation = () =>
  ({
    name: "DescribeJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeJobRequest,
    output: DescribeJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeJobSchemaVersionOperation = () =>
  ({
    name: "DescribeJobSchemaVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeJobSchemaVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeJobSchemaVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeJobSchemaVersionRequest,
    output: DescribeJobSchemaVersionResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeLabelingJobOperation = () =>
  ({
    name: "DescribeLabelingJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeLabelingJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeLabelingJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeLabelingJobRequest,
    output: DescribeLabelingJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeLineageGroupOperation = () =>
  ({
    name: "DescribeLineageGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeLineageGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeLineageGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeLineageGroupRequest,
    output: DescribeLineageGroupResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeMlflowAppOperation = () =>
  ({
    name: "DescribeMlflowApp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeMlflowApp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeMlflowAppRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeMlflowAppRequest,
    output: DescribeMlflowAppResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeMlflowTrackingServerOperation = () =>
  ({
    name: "DescribeMlflowTrackingServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeMlflowTrackingServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeMlflowTrackingServerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeMlflowTrackingServerRequest,
    output: DescribeMlflowTrackingServerResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeModelOperation = () =>
  ({
    name: "DescribeModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeModelInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeModelInput,
    output: DescribeModelOutput,
    errors: [],
  }) as const;

const describeModelBiasJobDefinitionOperation = () =>
  ({
    name: "DescribeModelBiasJobDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeModelBiasJobDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeModelBiasJobDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeModelBiasJobDefinitionRequest,
    output: DescribeModelBiasJobDefinitionResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeModelCardOperation = () =>
  ({
    name: "DescribeModelCard",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeModelCard",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeModelCardRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeModelCardRequest,
    output: DescribeModelCardResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeModelCardExportJobOperation = () =>
  ({
    name: "DescribeModelCardExportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeModelCardExportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeModelCardExportJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeModelCardExportJobRequest,
    output: DescribeModelCardExportJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeModelExplainabilityJobDefinitionOperation = () =>
  ({
    name: "DescribeModelExplainabilityJobDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeModelExplainabilityJobDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeModelExplainabilityJobDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeModelExplainabilityJobDefinitionRequest,
    output: DescribeModelExplainabilityJobDefinitionResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeModelPackageOperation = () =>
  ({
    name: "DescribeModelPackage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeModelPackage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeModelPackageInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeModelPackageInput,
    output: DescribeModelPackageOutput,
    errors: [],
  }) as const;

const describeModelPackageGroupOperation = () =>
  ({
    name: "DescribeModelPackageGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeModelPackageGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeModelPackageGroupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeModelPackageGroupInput,
    output: DescribeModelPackageGroupOutput,
    errors: [],
  }) as const;

const describeModelQualityJobDefinitionOperation = () =>
  ({
    name: "DescribeModelQualityJobDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeModelQualityJobDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeModelQualityJobDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeModelQualityJobDefinitionRequest,
    output: DescribeModelQualityJobDefinitionResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeMonitoringScheduleOperation = () =>
  ({
    name: "DescribeMonitoringSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeMonitoringSchedule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeMonitoringScheduleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeMonitoringScheduleRequest,
    output: DescribeMonitoringScheduleResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeNotebookInstanceOperation = () =>
  ({
    name: "DescribeNotebookInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeNotebookInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeNotebookInstanceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeNotebookInstanceInput,
    output: DescribeNotebookInstanceOutput,
    errors: [],
  }) as const;

const describeNotebookInstanceLifecycleConfigOperation = () =>
  ({
    name: "DescribeNotebookInstanceLifecycleConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeNotebookInstanceLifecycleConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeNotebookInstanceLifecycleConfigInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeNotebookInstanceLifecycleConfigInput,
    output: DescribeNotebookInstanceLifecycleConfigOutput,
    errors: [],
  }) as const;

const describeOptimizationJobOperation = () =>
  ({
    name: "DescribeOptimizationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeOptimizationJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeOptimizationJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeOptimizationJobRequest,
    output: DescribeOptimizationJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describePartnerAppOperation = () =>
  ({
    name: "DescribePartnerApp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribePartnerApp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribePartnerAppRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribePartnerAppRequest,
    output: DescribePartnerAppResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describePipelineOperation = () =>
  ({
    name: "DescribePipeline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribePipeline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribePipelineRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribePipelineRequest,
    output: DescribePipelineResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describePipelineDefinitionForExecutionOperation = () =>
  ({
    name: "DescribePipelineDefinitionForExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribePipelineDefinitionForExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribePipelineDefinitionForExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribePipelineDefinitionForExecutionRequest,
    output: DescribePipelineDefinitionForExecutionResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describePipelineExecutionOperation = () =>
  ({
    name: "DescribePipelineExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribePipelineExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribePipelineExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribePipelineExecutionRequest,
    output: DescribePipelineExecutionResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeProcessingJobOperation = () =>
  ({
    name: "DescribeProcessingJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeProcessingJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeProcessingJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeProcessingJobRequest,
    output: DescribeProcessingJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeProjectOperation = () =>
  ({
    name: "DescribeProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeProjectInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeProjectInput,
    output: DescribeProjectOutput,
    errors: [],
  }) as const;

const describeReservedCapacityOperation = () =>
  ({
    name: "DescribeReservedCapacity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeReservedCapacity",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeReservedCapacityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeReservedCapacityRequest,
    output: DescribeReservedCapacityResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeResourceAssociationsOperation = () =>
  ({
    name: "DescribeResourceAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeResourceAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeResourceAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeResourceAssociationsRequest,
    output: DescribeResourceAssociationsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeSpaceOperation = () =>
  ({
    name: "DescribeSpace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeSpace",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeSpaceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSpaceRequest,
    output: DescribeSpaceResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeStudioLifecycleConfigOperation = () =>
  ({
    name: "DescribeStudioLifecycleConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeStudioLifecycleConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeStudioLifecycleConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeStudioLifecycleConfigRequest,
    output: DescribeStudioLifecycleConfigResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeSubscribedWorkteamOperation = () =>
  ({
    name: "DescribeSubscribedWorkteam",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeSubscribedWorkteam",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeSubscribedWorkteamRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSubscribedWorkteamRequest,
    output: DescribeSubscribedWorkteamResponse,
    errors: [],
  }) as const;

const describeTrainingJobOperation = () =>
  ({
    name: "DescribeTrainingJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeTrainingJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeTrainingJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeTrainingJobRequest,
    output: DescribeTrainingJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeTrainingPlanOperation = () =>
  ({
    name: "DescribeTrainingPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeTrainingPlan",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeTrainingPlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeTrainingPlanRequest,
    output: DescribeTrainingPlanResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeTrainingPlanExtensionHistoryOperation = () =>
  ({
    name: "DescribeTrainingPlanExtensionHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeTrainingPlanExtensionHistory",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeTrainingPlanExtensionHistoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeTrainingPlanExtensionHistoryRequest,
    output: DescribeTrainingPlanExtensionHistoryResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeTrainingSessionOperation = () =>
  ({
    name: "DescribeTrainingSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeTrainingSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeTrainingSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeTrainingSessionRequest,
    output: DescribeTrainingSessionResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeTransformJobOperation = () =>
  ({
    name: "DescribeTransformJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeTransformJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeTransformJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeTransformJobRequest,
    output: DescribeTransformJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeTrialOperation = () =>
  ({
    name: "DescribeTrial",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeTrial",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeTrialRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeTrialRequest,
    output: DescribeTrialResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeTrialComponentOperation = () =>
  ({
    name: "DescribeTrialComponent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeTrialComponent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeTrialComponentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeTrialComponentRequest,
    output: DescribeTrialComponentResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const describeUserProfileOperation = () =>
  ({
    name: "DescribeUserProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeUserProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeUserProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeUserProfileRequest,
    output: DescribeUserProfileResponse,
    errors: [
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const describeWorkforceOperation = () =>
  ({
    name: "DescribeWorkforce",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeWorkforce",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeWorkforceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeWorkforceRequest,
    output: DescribeWorkforceResponse,
    errors: [],
  }) as const;

const describeWorkteamOperation = () =>
  ({
    name: "DescribeWorkteam",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DescribeWorkteam",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeWorkteamRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeWorkteamRequest,
    output: DescribeWorkteamResponse,
    errors: [],
  }) as const;

const detachClusterNodeVolumeOperation = () =>
  ({
    name: "DetachClusterNodeVolume",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DetachClusterNodeVolume",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DetachClusterNodeVolumeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DetachClusterNodeVolumeRequest,
    output: DetachClusterNodeVolumeResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const disableSagemakerServicecatalogPortfolioOperation = () =>
  ({
    name: "DisableSagemakerServicecatalogPortfolio",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DisableSagemakerServicecatalogPortfolio",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisableSagemakerServicecatalogPortfolioInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisableSagemakerServicecatalogPortfolioInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const disassociateTrialComponentOperation = () =>
  ({
    name: "DisassociateTrialComponent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.DisassociateTrialComponent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisassociateTrialComponentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateTrialComponentRequest,
    output: DisassociateTrialComponentResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const enableSagemakerServicecatalogPortfolioOperation = () =>
  ({
    name: "EnableSagemakerServicecatalogPortfolio",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.EnableSagemakerServicecatalogPortfolio",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: EnableSagemakerServicecatalogPortfolioInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: EnableSagemakerServicecatalogPortfolioInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const extendTrainingPlanOperation = () =>
  ({
    name: "ExtendTrainingPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ExtendTrainingPlan",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ExtendTrainingPlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ExtendTrainingPlanRequest,
    output: ExtendTrainingPlanResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const getCandidateOperation = () =>
  ({
    name: "GetCandidate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.GetCandidate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetCandidateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCandidateRequest,
    output: GetCandidateResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const getCapacityReservationUsageOperation = () =>
  ({
    name: "GetCapacityReservationUsage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.GetCapacityReservationUsage",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetCapacityReservationUsageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCapacityReservationUsageRequest,
    output: GetCapacityReservationUsageResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const getDeviceFleetReportOperation = () =>
  ({
    name: "GetDeviceFleetReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.GetDeviceFleetReport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDeviceFleetReportRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDeviceFleetReportRequest,
    output: GetDeviceFleetReportResponse,
    errors: [],
  }) as const;

const getEndpointPolicyOperation = () =>
  ({
    name: "GetEndpointPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.GetEndpointPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetEndpointPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetEndpointPolicyRequest,
    output: GetEndpointPolicyResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const getLeaderboardOperation = () =>
  ({
    name: "GetLeaderboard",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.GetLeaderboard",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetLeaderboardRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetLeaderboardRequest,
    output: GetLeaderboardResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const getLineageGroupPolicyOperation = () =>
  ({
    name: "GetLineageGroupPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.GetLineageGroupPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetLineageGroupPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetLineageGroupPolicyRequest,
    output: GetLineageGroupPolicyResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const getModelMonitorConfigOperation = () =>
  ({
    name: "GetModelMonitorConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.GetModelMonitorConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetModelMonitorConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetModelMonitorConfigRequest,
    output: GetModelMonitorConfigResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const getModelMonitorExecutionOperation = () =>
  ({
    name: "GetModelMonitorExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.GetModelMonitorExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetModelMonitorExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetModelMonitorExecutionRequest,
    output: GetModelMonitorExecutionResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const getModelPackageGroupPolicyOperation = () =>
  ({
    name: "GetModelPackageGroupPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.GetModelPackageGroupPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetModelPackageGroupPolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetModelPackageGroupPolicyInput,
    output: GetModelPackageGroupPolicyOutput,
    errors: [],
  }) as const;

const getSagemakerServicecatalogPortfolioStatusOperation = () =>
  ({
    name: "GetSagemakerServicecatalogPortfolioStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.GetSagemakerServicecatalogPortfolioStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSagemakerServicecatalogPortfolioStatusInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSagemakerServicecatalogPortfolioStatusInput,
    output: GetSagemakerServicecatalogPortfolioStatusOutput,
    errors: [],
  }) as const;

const getScalingConfigurationRecommendationOperation = () =>
  ({
    name: "GetScalingConfigurationRecommendation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.GetScalingConfigurationRecommendation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetScalingConfigurationRecommendationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetScalingConfigurationRecommendationRequest,
    output: GetScalingConfigurationRecommendationResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const getSearchSuggestionsOperation = () =>
  ({
    name: "GetSearchSuggestions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.GetSearchSuggestions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSearchSuggestionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSearchSuggestionsRequest,
    output: GetSearchSuggestionsResponse,
    errors: [],
  }) as const;

const importHubContentOperation = () =>
  ({
    name: "ImportHubContent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ImportHubContent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ImportHubContentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ImportHubContentRequest,
    output: ImportHubContentResponse,
    errors: [
      sageMakerErrorResourceInUse,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const listAIBenchmarkJobsOperation = () =>
  ({
    name: "ListAIBenchmarkJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListAIBenchmarkJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAIBenchmarkJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAIBenchmarkJobsRequest,
    output: ListAIBenchmarkJobsResponse,
    errors: [],
  }) as const;

const listAIRecommendationJobsOperation = () =>
  ({
    name: "ListAIRecommendationJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListAIRecommendationJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAIRecommendationJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAIRecommendationJobsRequest,
    output: ListAIRecommendationJobsResponse,
    errors: [],
  }) as const;

const listAIWorkloadConfigsOperation = () =>
  ({
    name: "ListAIWorkloadConfigs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListAIWorkloadConfigs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAIWorkloadConfigsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAIWorkloadConfigsRequest,
    output: ListAIWorkloadConfigsResponse,
    errors: [],
  }) as const;

const listActionsOperation = () =>
  ({
    name: "ListActions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListActions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListActionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListActionsRequest,
    output: ListActionsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listAlgorithmsOperation = () =>
  ({
    name: "ListAlgorithms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListAlgorithms",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAlgorithmsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAlgorithmsInput,
    output: ListAlgorithmsOutput,
    errors: [],
  }) as const;

const listAliasesOperation = () =>
  ({
    name: "ListAliases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListAliases",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAliasesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAliasesRequest,
    output: ListAliasesResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listAppImageConfigsOperation = () =>
  ({
    name: "ListAppImageConfigs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListAppImageConfigs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAppImageConfigsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAppImageConfigsRequest,
    output: ListAppImageConfigsResponse,
    errors: [],
  }) as const;

const listAppsOperation = () =>
  ({
    name: "ListApps",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListApps",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAppsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAppsRequest,
    output: ListAppsResponse,
    errors: [],
  }) as const;

const listArtifactsOperation = () =>
  ({
    name: "ListArtifacts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListArtifacts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListArtifactsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListArtifactsRequest,
    output: ListArtifactsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listAssociationsOperation = () =>
  ({
    name: "ListAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAssociationsRequest,
    output: ListAssociationsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listAutoMLJobsOperation = () =>
  ({
    name: "ListAutoMLJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListAutoMLJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAutoMLJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAutoMLJobsRequest,
    output: ListAutoMLJobsResponse,
    errors: [],
  }) as const;

const listCandidatesOperation = () =>
  ({
    name: "ListCandidates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListCandidates",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCandidatesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCandidatesRequest,
    output: ListCandidatesResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listCandidatesForAutoMLJobOperation = () =>
  ({
    name: "ListCandidatesForAutoMLJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListCandidatesForAutoMLJob",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCandidatesForAutoMLJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCandidatesForAutoMLJobRequest,
    output: ListCandidatesForAutoMLJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listCapacityReservationsOperation = () =>
  ({
    name: "ListCapacityReservations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListCapacityReservations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCapacityReservationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCapacityReservationsRequest,
    output: ListCapacityReservationsResponse,
    errors: [],
  }) as const;

const listClusterEventsOperation = () =>
  ({
    name: "ListClusterEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListClusterEvents",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListClusterEventsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListClusterEventsRequest,
    output: ListClusterEventsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listClusterExtensionVersionsOperation = () =>
  ({
    name: "ListClusterExtensionVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListClusterExtensionVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListClusterExtensionVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListClusterExtensionVersionsRequest,
    output: ListClusterExtensionVersionsResponse,
    errors: [],
  }) as const;

const listClusterExtensionsOperation = () =>
  ({
    name: "ListClusterExtensions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListClusterExtensions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListClusterExtensionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListClusterExtensionsRequest,
    output: ListClusterExtensionsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listClusterNodesOperation = () =>
  ({
    name: "ListClusterNodes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListClusterNodes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListClusterNodesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListClusterNodesRequest,
    output: ListClusterNodesResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listClusterOperationsOperation = () =>
  ({
    name: "ListClusterOperations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListClusterOperations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListClusterOperationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListClusterOperationsRequest,
    output: ListClusterOperationsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listClusterSchedulerConfigsOperation = () =>
  ({
    name: "ListClusterSchedulerConfigs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListClusterSchedulerConfigs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListClusterSchedulerConfigsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListClusterSchedulerConfigsRequest,
    output: ListClusterSchedulerConfigsResponse,
    errors: [],
  }) as const;

const listClustersOperation = () =>
  ({
    name: "ListClusters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListClusters",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListClustersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListClustersRequest,
    output: ListClustersResponse,
    errors: [],
  }) as const;

const listCodeRepositoriesOperation = () =>
  ({
    name: "ListCodeRepositories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListCodeRepositories",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCodeRepositoriesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCodeRepositoriesInput,
    output: ListCodeRepositoriesOutput,
    errors: [],
  }) as const;

const listCompilationJobsOperation = () =>
  ({
    name: "ListCompilationJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListCompilationJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCompilationJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCompilationJobsRequest,
    output: ListCompilationJobsResponse,
    errors: [],
  }) as const;

const listComputeQuotasOperation = () =>
  ({
    name: "ListComputeQuotas",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListComputeQuotas",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListComputeQuotasRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListComputeQuotasRequest,
    output: ListComputeQuotasResponse,
    errors: [],
  }) as const;

const listContextsOperation = () =>
  ({
    name: "ListContexts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListContexts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListContextsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListContextsRequest,
    output: ListContextsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listDataQualityJobDefinitionsOperation = () =>
  ({
    name: "ListDataQualityJobDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListDataQualityJobDefinitions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListDataQualityJobDefinitionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDataQualityJobDefinitionsRequest,
    output: ListDataQualityJobDefinitionsResponse,
    errors: [],
  }) as const;

const listDeviceFleetsOperation = () =>
  ({
    name: "ListDeviceFleets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListDeviceFleets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListDeviceFleetsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDeviceFleetsRequest,
    output: ListDeviceFleetsResponse,
    errors: [],
  }) as const;

const listDevicesOperation = () =>
  ({
    name: "ListDevices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListDevices",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListDevicesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDevicesRequest,
    output: ListDevicesResponse,
    errors: [],
  }) as const;

const listDomainsOperation = () =>
  ({
    name: "ListDomains",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListDomains",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListDomainsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDomainsRequest,
    output: ListDomainsResponse,
    errors: [],
  }) as const;

const listEdgeDeploymentPlansOperation = () =>
  ({
    name: "ListEdgeDeploymentPlans",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListEdgeDeploymentPlans",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListEdgeDeploymentPlansRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListEdgeDeploymentPlansRequest,
    output: ListEdgeDeploymentPlansResponse,
    errors: [],
  }) as const;

const listEdgePackagingJobsOperation = () =>
  ({
    name: "ListEdgePackagingJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListEdgePackagingJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListEdgePackagingJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListEdgePackagingJobsRequest,
    output: ListEdgePackagingJobsResponse,
    errors: [],
  }) as const;

const listEndpointConfigsOperation = () =>
  ({
    name: "ListEndpointConfigs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListEndpointConfigs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListEndpointConfigsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListEndpointConfigsInput,
    output: ListEndpointConfigsOutput,
    errors: [],
  }) as const;

const listEndpointsOperation = () =>
  ({
    name: "ListEndpoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListEndpoints",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListEndpointsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListEndpointsInput,
    output: ListEndpointsOutput,
    errors: [],
  }) as const;

const listExperimentsOperation = () =>
  ({
    name: "ListExperiments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListExperiments",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListExperimentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListExperimentsRequest,
    output: ListExperimentsResponse,
    errors: [],
  }) as const;

const listFeatureGroupsOperation = () =>
  ({
    name: "ListFeatureGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListFeatureGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListFeatureGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListFeatureGroupsRequest,
    output: ListFeatureGroupsResponse,
    errors: [],
  }) as const;

const listFlowDefinitionsOperation = () =>
  ({
    name: "ListFlowDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListFlowDefinitions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListFlowDefinitionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListFlowDefinitionsRequest,
    output: ListFlowDefinitionsResponse,
    errors: [],
  }) as const;

const listGlobalInferenceGatewaysOperation = () =>
  ({
    name: "ListGlobalInferenceGateways",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListGlobalInferenceGateways",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListGlobalInferenceGatewaysRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListGlobalInferenceGatewaysRequest,
    output: ListGlobalInferenceGatewaysResponse,
    errors: [],
  }) as const;

const listHubContentVersionsOperation = () =>
  ({
    name: "ListHubContentVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListHubContentVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListHubContentVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListHubContentVersionsRequest,
    output: ListHubContentVersionsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listHubContentsOperation = () =>
  ({
    name: "ListHubContents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListHubContents",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListHubContentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListHubContentsRequest,
    output: ListHubContentsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listHubsOperation = () =>
  ({
    name: "ListHubs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListHubs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListHubsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListHubsRequest,
    output: ListHubsResponse,
    errors: [],
  }) as const;

const listHumanTaskUisOperation = () =>
  ({
    name: "ListHumanTaskUis",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListHumanTaskUis",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListHumanTaskUisRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListHumanTaskUisRequest,
    output: ListHumanTaskUisResponse,
    errors: [],
  }) as const;

const listHyperParameterTuningJobsOperation = () =>
  ({
    name: "ListHyperParameterTuningJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListHyperParameterTuningJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListHyperParameterTuningJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListHyperParameterTuningJobsRequest,
    output: ListHyperParameterTuningJobsResponse,
    errors: [],
  }) as const;

const listImageVersionsOperation = () =>
  ({
    name: "ListImageVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListImageVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListImageVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListImageVersionsRequest,
    output: ListImageVersionsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listImagesOperation = () =>
  ({
    name: "ListImages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListImages",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListImagesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListImagesRequest,
    output: ListImagesResponse,
    errors: [],
  }) as const;

const listInferenceComponentsOperation = () =>
  ({
    name: "ListInferenceComponents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListInferenceComponents",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListInferenceComponentsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListInferenceComponentsInput,
    output: ListInferenceComponentsOutput,
    errors: [],
  }) as const;

const listInferenceExperimentsOperation = () =>
  ({
    name: "ListInferenceExperiments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListInferenceExperiments",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListInferenceExperimentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListInferenceExperimentsRequest,
    output: ListInferenceExperimentsResponse,
    errors: [],
  }) as const;

const listInferenceGatewaysOperation = () =>
  ({
    name: "ListInferenceGateways",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListInferenceGateways",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListInferenceGatewaysRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListInferenceGatewaysRequest,
    output: ListInferenceGatewaysResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listInferenceRecommendationsJobStepsOperation = () =>
  ({
    name: "ListInferenceRecommendationsJobSteps",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListInferenceRecommendationsJobSteps",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListInferenceRecommendationsJobStepsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListInferenceRecommendationsJobStepsRequest,
    output: ListInferenceRecommendationsJobStepsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listInferenceRecommendationsJobsOperation = () =>
  ({
    name: "ListInferenceRecommendationsJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListInferenceRecommendationsJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListInferenceRecommendationsJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListInferenceRecommendationsJobsRequest,
    output: ListInferenceRecommendationsJobsResponse,
    errors: [],
  }) as const;

const listInferenceRoutersOperation = () =>
  ({
    name: "ListInferenceRouters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListInferenceRouters",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListInferenceRoutersInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListInferenceRoutersInput,
    output: ListInferenceRoutersOutput,
    errors: [],
  }) as const;

const listJobSchemaVersionsOperation = () =>
  ({
    name: "ListJobSchemaVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListJobSchemaVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListJobSchemaVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListJobSchemaVersionsRequest,
    output: ListJobSchemaVersionsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listJobsOperation = () =>
  ({
    name: "ListJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListJobsRequest,
    output: ListJobsResponse,
    errors: [],
  }) as const;

const listLabelingJobsOperation = () =>
  ({
    name: "ListLabelingJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListLabelingJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListLabelingJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListLabelingJobsRequest,
    output: ListLabelingJobsResponse,
    errors: [],
  }) as const;

const listLabelingJobsForWorkteamOperation = () =>
  ({
    name: "ListLabelingJobsForWorkteam",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListLabelingJobsForWorkteam",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListLabelingJobsForWorkteamRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListLabelingJobsForWorkteamRequest,
    output: ListLabelingJobsForWorkteamResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listLeaderboardsOperation = () =>
  ({
    name: "ListLeaderboards",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListLeaderboards",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListLeaderboardsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListLeaderboardsRequest,
    output: ListLeaderboardsResponse,
    errors: [],
  }) as const;

const listLineageGroupsOperation = () =>
  ({
    name: "ListLineageGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListLineageGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListLineageGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListLineageGroupsRequest,
    output: ListLineageGroupsResponse,
    errors: [],
  }) as const;

const listMlflowAppsOperation = () =>
  ({
    name: "ListMlflowApps",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListMlflowApps",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListMlflowAppsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListMlflowAppsRequest,
    output: ListMlflowAppsResponse,
    errors: [],
  }) as const;

const listMlflowTrackingServersOperation = () =>
  ({
    name: "ListMlflowTrackingServers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListMlflowTrackingServers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListMlflowTrackingServersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListMlflowTrackingServersRequest,
    output: ListMlflowTrackingServersResponse,
    errors: [],
  }) as const;

const listModelBiasJobDefinitionsOperation = () =>
  ({
    name: "ListModelBiasJobDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListModelBiasJobDefinitions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListModelBiasJobDefinitionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListModelBiasJobDefinitionsRequest,
    output: ListModelBiasJobDefinitionsResponse,
    errors: [],
  }) as const;

const listModelCardExportJobsOperation = () =>
  ({
    name: "ListModelCardExportJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListModelCardExportJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListModelCardExportJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListModelCardExportJobsRequest,
    output: ListModelCardExportJobsResponse,
    errors: [],
  }) as const;

const listModelCardVersionsOperation = () =>
  ({
    name: "ListModelCardVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListModelCardVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListModelCardVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListModelCardVersionsRequest,
    output: ListModelCardVersionsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listModelCardsOperation = () =>
  ({
    name: "ListModelCards",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListModelCards",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListModelCardsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListModelCardsRequest,
    output: ListModelCardsResponse,
    errors: [],
  }) as const;

const listModelExplainabilityJobDefinitionsOperation = () =>
  ({
    name: "ListModelExplainabilityJobDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListModelExplainabilityJobDefinitions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListModelExplainabilityJobDefinitionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListModelExplainabilityJobDefinitionsRequest,
    output: ListModelExplainabilityJobDefinitionsResponse,
    errors: [],
  }) as const;

const listModelMetadataOperation = () =>
  ({
    name: "ListModelMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListModelMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListModelMetadataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListModelMetadataRequest,
    output: ListModelMetadataResponse,
    errors: [],
  }) as const;

const listModelMonitorConfigsOperation = () =>
  ({
    name: "ListModelMonitorConfigs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListModelMonitorConfigs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListModelMonitorConfigsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListModelMonitorConfigsRequest,
    output: ListModelMonitorConfigsResponse,
    errors: [],
  }) as const;

const listModelMonitorExecutionsOperation = () =>
  ({
    name: "ListModelMonitorExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListModelMonitorExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListModelMonitorExecutionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListModelMonitorExecutionsRequest,
    output: ListModelMonitorExecutionsResponse,
    errors: [],
  }) as const;

const listModelPackageGroupsOperation = () =>
  ({
    name: "ListModelPackageGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListModelPackageGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListModelPackageGroupsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListModelPackageGroupsInput,
    output: ListModelPackageGroupsOutput,
    errors: [],
  }) as const;

const listModelPackagesOperation = () =>
  ({
    name: "ListModelPackages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListModelPackages",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListModelPackagesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListModelPackagesInput,
    output: ListModelPackagesOutput,
    errors: [],
  }) as const;

const listModelQualityJobDefinitionsOperation = () =>
  ({
    name: "ListModelQualityJobDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListModelQualityJobDefinitions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListModelQualityJobDefinitionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListModelQualityJobDefinitionsRequest,
    output: ListModelQualityJobDefinitionsResponse,
    errors: [],
  }) as const;

const listModelsOperation = () =>
  ({
    name: "ListModels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListModels",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListModelsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListModelsInput,
    output: ListModelsOutput,
    errors: [],
  }) as const;

const listMonitoringAlertHistoryOperation = () =>
  ({
    name: "ListMonitoringAlertHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListMonitoringAlertHistory",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListMonitoringAlertHistoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListMonitoringAlertHistoryRequest,
    output: ListMonitoringAlertHistoryResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listMonitoringAlertsOperation = () =>
  ({
    name: "ListMonitoringAlerts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListMonitoringAlerts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListMonitoringAlertsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListMonitoringAlertsRequest,
    output: ListMonitoringAlertsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listMonitoringExecutionsOperation = () =>
  ({
    name: "ListMonitoringExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListMonitoringExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListMonitoringExecutionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListMonitoringExecutionsRequest,
    output: ListMonitoringExecutionsResponse,
    errors: [],
  }) as const;

const listMonitoringSchedulesOperation = () =>
  ({
    name: "ListMonitoringSchedules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListMonitoringSchedules",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListMonitoringSchedulesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListMonitoringSchedulesRequest,
    output: ListMonitoringSchedulesResponse,
    errors: [],
  }) as const;

const listNotebookInstanceLifecycleConfigsOperation = () =>
  ({
    name: "ListNotebookInstanceLifecycleConfigs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListNotebookInstanceLifecycleConfigs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListNotebookInstanceLifecycleConfigsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListNotebookInstanceLifecycleConfigsInput,
    output: ListNotebookInstanceLifecycleConfigsOutput,
    errors: [],
  }) as const;

const listNotebookInstancesOperation = () =>
  ({
    name: "ListNotebookInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListNotebookInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListNotebookInstancesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListNotebookInstancesInput,
    output: ListNotebookInstancesOutput,
    errors: [],
  }) as const;

const listOptimizationJobsOperation = () =>
  ({
    name: "ListOptimizationJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListOptimizationJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListOptimizationJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListOptimizationJobsRequest,
    output: ListOptimizationJobsResponse,
    errors: [],
  }) as const;

const listPartnerAppsOperation = () =>
  ({
    name: "ListPartnerApps",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListPartnerApps",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListPartnerAppsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPartnerAppsRequest,
    output: ListPartnerAppsResponse,
    errors: [],
  }) as const;

const listPipelineExecutionStepsOperation = () =>
  ({
    name: "ListPipelineExecutionSteps",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListPipelineExecutionSteps",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListPipelineExecutionStepsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPipelineExecutionStepsRequest,
    output: ListPipelineExecutionStepsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listPipelineExecutionsOperation = () =>
  ({
    name: "ListPipelineExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListPipelineExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListPipelineExecutionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPipelineExecutionsRequest,
    output: ListPipelineExecutionsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listPipelineParametersForExecutionOperation = () =>
  ({
    name: "ListPipelineParametersForExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListPipelineParametersForExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListPipelineParametersForExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPipelineParametersForExecutionRequest,
    output: ListPipelineParametersForExecutionResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listPipelineVersionsOperation = () =>
  ({
    name: "ListPipelineVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListPipelineVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListPipelineVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPipelineVersionsRequest,
    output: ListPipelineVersionsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listPipelinesOperation = () =>
  ({
    name: "ListPipelines",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListPipelines",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListPipelinesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPipelinesRequest,
    output: ListPipelinesResponse,
    errors: [],
  }) as const;

const listProcessingJobsOperation = () =>
  ({
    name: "ListProcessingJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListProcessingJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListProcessingJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListProcessingJobsRequest,
    output: ListProcessingJobsResponse,
    errors: [],
  }) as const;

const listProjectsOperation = () =>
  ({
    name: "ListProjects",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListProjects",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListProjectsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListProjectsInput,
    output: ListProjectsOutput,
    errors: [],
  }) as const;

const listResourceCatalogsOperation = () =>
  ({
    name: "ListResourceCatalogs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListResourceCatalogs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListResourceCatalogsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListResourceCatalogsRequest,
    output: ListResourceCatalogsResponse,
    errors: [],
  }) as const;

const listSpacesOperation = () =>
  ({
    name: "ListSpaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListSpaces",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListSpacesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSpacesRequest,
    output: ListSpacesResponse,
    errors: [],
  }) as const;

const listStageDevicesOperation = () =>
  ({
    name: "ListStageDevices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListStageDevices",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListStageDevicesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListStageDevicesRequest,
    output: ListStageDevicesResponse,
    errors: [],
  }) as const;

const listStudioLifecycleConfigsOperation = () =>
  ({
    name: "ListStudioLifecycleConfigs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListStudioLifecycleConfigs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListStudioLifecycleConfigsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListStudioLifecycleConfigsRequest,
    output: ListStudioLifecycleConfigsResponse,
    errors: [sageMakerErrorResourceInUse],
  }) as const;

const listSubscribedWorkteamsOperation = () =>
  ({
    name: "ListSubscribedWorkteams",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListSubscribedWorkteams",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListSubscribedWorkteamsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSubscribedWorkteamsRequest,
    output: ListSubscribedWorkteamsResponse,
    errors: [],
  }) as const;

const listTagsOperation = () =>
  ({
    name: "ListTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListTags",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListTagsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsInput,
    output: ListTagsOutput,
    errors: [],
  }) as const;

const listTrainingJobsOperation = () =>
  ({
    name: "ListTrainingJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListTrainingJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListTrainingJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTrainingJobsRequest,
    output: ListTrainingJobsResponse,
    errors: [],
  }) as const;

const listTrainingJobsForHyperParameterTuningJobOperation = () =>
  ({
    name: "ListTrainingJobsForHyperParameterTuningJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListTrainingJobsForHyperParameterTuningJob",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListTrainingJobsForHyperParameterTuningJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTrainingJobsForHyperParameterTuningJobRequest,
    output: ListTrainingJobsForHyperParameterTuningJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listTrainingPlansOperation = () =>
  ({
    name: "ListTrainingPlans",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListTrainingPlans",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListTrainingPlansRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTrainingPlansRequest,
    output: ListTrainingPlansResponse,
    errors: [],
  }) as const;

const listTrainingSessionsOperation = () =>
  ({
    name: "ListTrainingSessions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListTrainingSessions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListTrainingSessionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTrainingSessionsRequest,
    output: ListTrainingSessionsResponse,
    errors: [],
  }) as const;

const listTransformJobsOperation = () =>
  ({
    name: "ListTransformJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListTransformJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListTransformJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTransformJobsRequest,
    output: ListTransformJobsResponse,
    errors: [],
  }) as const;

const listTrialComponentsOperation = () =>
  ({
    name: "ListTrialComponents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListTrialComponents",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListTrialComponentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTrialComponentsRequest,
    output: ListTrialComponentsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listTrialsOperation = () =>
  ({
    name: "ListTrials",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListTrials",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListTrialsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTrialsRequest,
    output: ListTrialsResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listUltraServersByReservedCapacityOperation = () =>
  ({
    name: "ListUltraServersByReservedCapacity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListUltraServersByReservedCapacity",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListUltraServersByReservedCapacityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListUltraServersByReservedCapacityRequest,
    output: ListUltraServersByReservedCapacityResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const listUserProfilesOperation = () =>
  ({
    name: "ListUserProfiles",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListUserProfiles",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListUserProfilesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListUserProfilesRequest,
    output: ListUserProfilesResponse,
    errors: [],
  }) as const;

const listWorkforcesOperation = () =>
  ({
    name: "ListWorkforces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListWorkforces",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListWorkforcesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListWorkforcesRequest,
    output: ListWorkforcesResponse,
    errors: [],
  }) as const;

const listWorkteamsOperation = () =>
  ({
    name: "ListWorkteams",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.ListWorkteams",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListWorkteamsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListWorkteamsRequest,
    output: ListWorkteamsResponse,
    errors: [],
  }) as const;

const moveClusterNodesOperation = () =>
  ({
    name: "MoveClusterNodes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.MoveClusterNodes",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: MoveClusterNodesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: MoveClusterNodesRequest,
    output: MoveClusterNodesResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const putEndpointPolicyOperation = () =>
  ({
    name: "PutEndpointPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.PutEndpointPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutEndpointPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutEndpointPolicyRequest,
    output: PutEndpointPolicyResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const putModelPackageGroupPolicyOperation = () =>
  ({
    name: "PutModelPackageGroupPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.PutModelPackageGroupPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutModelPackageGroupPolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutModelPackageGroupPolicyInput,
    output: PutModelPackageGroupPolicyOutput,
    errors: [sageMakerErrorConflictException],
  }) as const;

const queryLineageOperation = () =>
  ({
    name: "QueryLineage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.QueryLineage",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: QueryLineageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: QueryLineageRequest,
    output: QueryLineageResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const registerDevicesOperation = () =>
  ({
    name: "RegisterDevices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.RegisterDevices",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RegisterDevicesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterDevicesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const removeInferenceGatewayOperation = () =>
  ({
    name: "RemoveInferenceGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.RemoveInferenceGateway",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RemoveInferenceGatewayRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RemoveInferenceGatewayRequest,
    output: RemoveInferenceGatewayResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const renderUiTemplateOperation = () =>
  ({
    name: "RenderUiTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.RenderUiTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RenderUiTemplateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RenderUiTemplateRequest,
    output: RenderUiTemplateResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const retryPipelineExecutionOperation = () =>
  ({
    name: "RetryPipelineExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.RetryPipelineExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: RetryPipelineExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RetryPipelineExecutionRequest,
    output: RetryPipelineExecutionResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const searchOperation = () =>
  ({
    name: "Search",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.Search",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: SearchRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SearchRequest,
    output: SearchResponse,
    errors: [],
  }) as const;

const searchTrainingPlanOfferingsOperation = () =>
  ({
    name: "SearchTrainingPlanOfferings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.SearchTrainingPlanOfferings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: SearchTrainingPlanOfferingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SearchTrainingPlanOfferingsRequest,
    output: SearchTrainingPlanOfferingsResponse,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const sendPipelineExecutionStepFailureOperation = () =>
  ({
    name: "SendPipelineExecutionStepFailure",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.SendPipelineExecutionStepFailure",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: SendPipelineExecutionStepFailureRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SendPipelineExecutionStepFailureRequest,
    output: SendPipelineExecutionStepFailureResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const sendPipelineExecutionStepSuccessOperation = () =>
  ({
    name: "SendPipelineExecutionStepSuccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.SendPipelineExecutionStepSuccess",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: SendPipelineExecutionStepSuccessRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SendPipelineExecutionStepSuccessRequest,
    output: SendPipelineExecutionStepSuccessResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const startClusterHealthCheckOperation = () =>
  ({
    name: "StartClusterHealthCheck",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StartClusterHealthCheck",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartClusterHealthCheckRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartClusterHealthCheckRequest,
    output: StartClusterHealthCheckResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const startEdgeDeploymentStageOperation = () =>
  ({
    name: "StartEdgeDeploymentStage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StartEdgeDeploymentStage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartEdgeDeploymentStageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartEdgeDeploymentStageRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const startInferenceExperimentOperation = () =>
  ({
    name: "StartInferenceExperiment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StartInferenceExperiment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartInferenceExperimentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartInferenceExperimentRequest,
    output: StartInferenceExperimentResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const startMlflowTrackingServerOperation = () =>
  ({
    name: "StartMlflowTrackingServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StartMlflowTrackingServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartMlflowTrackingServerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartMlflowTrackingServerRequest,
    output: StartMlflowTrackingServerResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const startMonitoringScheduleOperation = () =>
  ({
    name: "StartMonitoringSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StartMonitoringSchedule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartMonitoringScheduleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartMonitoringScheduleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const startNotebookInstanceOperation = () =>
  ({
    name: "StartNotebookInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StartNotebookInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartNotebookInstanceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartNotebookInstanceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const startPipelineExecutionOperation = () =>
  ({
    name: "StartPipelineExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StartPipelineExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: StartPipelineExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartPipelineExecutionRequest,
    output: StartPipelineExecutionResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const startSessionOperation = () =>
  ({
    name: "StartSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StartSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartSessionRequest,
    output: StartSessionResponse,
    errors: [
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const stopAIBenchmarkJobOperation = () =>
  ({
    name: "StopAIBenchmarkJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopAIBenchmarkJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopAIBenchmarkJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopAIBenchmarkJobRequest,
    output: StopAIBenchmarkJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const stopAIRecommendationJobOperation = () =>
  ({
    name: "StopAIRecommendationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopAIRecommendationJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopAIRecommendationJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopAIRecommendationJobRequest,
    output: StopAIRecommendationJobResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const stopAutoMLJobOperation = () =>
  ({
    name: "StopAutoMLJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopAutoMLJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopAutoMLJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopAutoMLJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const stopCompilationJobOperation = () =>
  ({
    name: "StopCompilationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopCompilationJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopCompilationJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopCompilationJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const stopEdgeDeploymentStageOperation = () =>
  ({
    name: "StopEdgeDeploymentStage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopEdgeDeploymentStage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopEdgeDeploymentStageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopEdgeDeploymentStageRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const stopEdgePackagingJobOperation = () =>
  ({
    name: "StopEdgePackagingJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopEdgePackagingJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopEdgePackagingJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopEdgePackagingJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const stopHyperParameterTuningJobOperation = () =>
  ({
    name: "StopHyperParameterTuningJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopHyperParameterTuningJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopHyperParameterTuningJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopHyperParameterTuningJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const stopInferenceExperimentOperation = () =>
  ({
    name: "StopInferenceExperiment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopInferenceExperiment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopInferenceExperimentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopInferenceExperimentRequest,
    output: StopInferenceExperimentResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const stopInferenceRecommendationsJobOperation = () =>
  ({
    name: "StopInferenceRecommendationsJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopInferenceRecommendationsJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopInferenceRecommendationsJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopInferenceRecommendationsJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const stopJobOperation = () =>
  ({
    name: "StopJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const stopLabelingJobOperation = () =>
  ({
    name: "StopLabelingJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopLabelingJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopLabelingJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopLabelingJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const stopMlflowTrackingServerOperation = () =>
  ({
    name: "StopMlflowTrackingServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopMlflowTrackingServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopMlflowTrackingServerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopMlflowTrackingServerRequest,
    output: StopMlflowTrackingServerResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const stopMonitoringScheduleOperation = () =>
  ({
    name: "StopMonitoringSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopMonitoringSchedule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopMonitoringScheduleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopMonitoringScheduleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const stopNotebookInstanceOperation = () =>
  ({
    name: "StopNotebookInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopNotebookInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopNotebookInstanceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopNotebookInstanceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const stopOptimizationJobOperation = () =>
  ({
    name: "StopOptimizationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopOptimizationJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopOptimizationJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopOptimizationJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const stopPipelineExecutionOperation = () =>
  ({
    name: "StopPipelineExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopPipelineExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: StopPipelineExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopPipelineExecutionRequest,
    output: StopPipelineExecutionResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const stopProcessingJobOperation = () =>
  ({
    name: "StopProcessingJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopProcessingJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopProcessingJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopProcessingJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const stopTrainingJobOperation = () =>
  ({
    name: "StopTrainingJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopTrainingJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopTrainingJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopTrainingJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const stopTrainingSessionOperation = () =>
  ({
    name: "StopTrainingSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopTrainingSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopTrainingSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopTrainingSessionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const stopTransformJobOperation = () =>
  ({
    name: "StopTransformJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.StopTransformJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopTransformJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopTransformJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const updateActionOperation = () =>
  ({
    name: "UpdateAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateAction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateActionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateActionRequest,
    output: UpdateActionResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const updateAppImageConfigOperation = () =>
  ({
    name: "UpdateAppImageConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateAppImageConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateAppImageConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateAppImageConfigRequest,
    output: UpdateAppImageConfigResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const updateArtifactOperation = () =>
  ({
    name: "UpdateArtifact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateArtifact",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateArtifactRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateArtifactRequest,
    output: UpdateArtifactResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const updateClusterOperation = () =>
  ({
    name: "UpdateCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateClusterRequest,
    output: UpdateClusterResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const updateClusterExtensionOperation = () =>
  ({
    name: "UpdateClusterExtension",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateClusterExtension",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: UpdateClusterExtensionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateClusterExtensionRequest,
    output: UpdateClusterExtensionResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const updateClusterSchedulerConfigOperation = () =>
  ({
    name: "UpdateClusterSchedulerConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateClusterSchedulerConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateClusterSchedulerConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateClusterSchedulerConfigRequest,
    output: UpdateClusterSchedulerConfigResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const updateClusterSoftwareOperation = () =>
  ({
    name: "UpdateClusterSoftware",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateClusterSoftware",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateClusterSoftwareRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateClusterSoftwareRequest,
    output: UpdateClusterSoftwareResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const updateCodeRepositoryOperation = () =>
  ({
    name: "UpdateCodeRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateCodeRepository",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateCodeRepositoryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateCodeRepositoryInput,
    output: UpdateCodeRepositoryOutput,
    errors: [sageMakerErrorConflictException],
  }) as const;

const updateComputeQuotaOperation = () =>
  ({
    name: "UpdateComputeQuota",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateComputeQuota",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateComputeQuotaRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateComputeQuotaRequest,
    output: UpdateComputeQuotaResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const updateContextOperation = () =>
  ({
    name: "UpdateContext",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateContext",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateContextRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateContextRequest,
    output: UpdateContextResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const updateDeviceFleetOperation = () =>
  ({
    name: "UpdateDeviceFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateDeviceFleet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateDeviceFleetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDeviceFleetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceInUse],
  }) as const;

const updateDevicesOperation = () =>
  ({
    name: "UpdateDevices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateDevices",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateDevicesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDevicesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const updateDomainOperation = () =>
  ({
    name: "UpdateDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDomainRequest,
    output: UpdateDomainResponse,
    errors: [
      sageMakerErrorResourceInUse,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const updateEndpointOperation = () =>
  ({
    name: "UpdateEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateEndpointInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateEndpointInput,
    output: UpdateEndpointOutput,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const updateEndpointWeightsAndCapacitiesOperation = () =>
  ({
    name: "UpdateEndpointWeightsAndCapacities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateEndpointWeightsAndCapacities",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateEndpointWeightsAndCapacitiesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateEndpointWeightsAndCapacitiesInput,
    output: UpdateEndpointWeightsAndCapacitiesOutput,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const updateExperimentOperation = () =>
  ({
    name: "UpdateExperiment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateExperiment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateExperimentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateExperimentRequest,
    output: UpdateExperimentResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const updateFeatureGroupOperation = () =>
  ({
    name: "UpdateFeatureGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateFeatureGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateFeatureGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateFeatureGroupRequest,
    output: UpdateFeatureGroupResponse,
    errors: [
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const updateFeatureMetadataOperation = () =>
  ({
    name: "UpdateFeatureMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateFeatureMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateFeatureMetadataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateFeatureMetadataRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const updateGlobalInferenceGatewayOperation = () =>
  ({
    name: "UpdateGlobalInferenceGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateGlobalInferenceGateway",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateGlobalInferenceGatewayRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateGlobalInferenceGatewayRequest,
    output: UpdateGlobalInferenceGatewayResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const updateHubOperation = () =>
  ({
    name: "UpdateHub",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateHub",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateHubRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateHubRequest,
    output: UpdateHubResponse,
    errors: [sageMakerErrorResourceNotFound],
  }) as const;

const updateHubContentOperation = () =>
  ({
    name: "UpdateHubContent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateHubContent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateHubContentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateHubContentRequest,
    output: UpdateHubContentResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceNotFound],
  }) as const;

const updateHubContentReferenceOperation = () =>
  ({
    name: "UpdateHubContentReference",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateHubContentReference",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateHubContentReferenceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateHubContentReferenceRequest,
    output: UpdateHubContentReferenceResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceNotFound],
  }) as const;

const updateImageOperation = () =>
  ({
    name: "UpdateImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateImageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateImageRequest,
    output: UpdateImageResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceNotFound],
  }) as const;

const updateImageVersionOperation = () =>
  ({
    name: "UpdateImageVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateImageVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateImageVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateImageVersionRequest,
    output: UpdateImageVersionResponse,
    errors: [sageMakerErrorResourceInUse, sageMakerErrorResourceNotFound],
  }) as const;

const updateInferenceComponentOperation = () =>
  ({
    name: "UpdateInferenceComponent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateInferenceComponent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateInferenceComponentInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateInferenceComponentInput,
    output: UpdateInferenceComponentOutput,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const updateInferenceComponentRuntimeConfigOperation = () =>
  ({
    name: "UpdateInferenceComponentRuntimeConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateInferenceComponentRuntimeConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateInferenceComponentRuntimeConfigInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateInferenceComponentRuntimeConfigInput,
    output: UpdateInferenceComponentRuntimeConfigOutput,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const updateInferenceExperimentOperation = () =>
  ({
    name: "UpdateInferenceExperiment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateInferenceExperiment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateInferenceExperimentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateInferenceExperimentRequest,
    output: UpdateInferenceExperimentResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const updateInferenceRouterOperation = () =>
  ({
    name: "UpdateInferenceRouter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateInferenceRouter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateInferenceRouterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateInferenceRouterInput,
    output: UpdateInferenceRouterOutput,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const updateMlflowAppOperation = () =>
  ({
    name: "UpdateMlflowApp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateMlflowApp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateMlflowAppRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateMlflowAppRequest,
    output: UpdateMlflowAppResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const updateMlflowTrackingServerOperation = () =>
  ({
    name: "UpdateMlflowTrackingServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateMlflowTrackingServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateMlflowTrackingServerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateMlflowTrackingServerRequest,
    output: UpdateMlflowTrackingServerResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const updateModelCardOperation = () =>
  ({
    name: "UpdateModelCard",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateModelCard",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateModelCardRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateModelCardRequest,
    output: UpdateModelCardResponse,
    errors: [
      sageMakerErrorConflictException,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const updateModelMonitorConfigOperation = () =>
  ({
    name: "UpdateModelMonitorConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateModelMonitorConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: UpdateModelMonitorConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateModelMonitorConfigRequest,
    output: UpdateModelMonitorConfigResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const updateModelPackageOperation = () =>
  ({
    name: "UpdateModelPackage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateModelPackage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateModelPackageInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateModelPackageInput,
    output: UpdateModelPackageOutput,
    errors: [sageMakerErrorConflictException],
  }) as const;

const updateMonitoringAlertOperation = () =>
  ({
    name: "UpdateMonitoringAlert",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateMonitoringAlert",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateMonitoringAlertRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateMonitoringAlertRequest,
    output: UpdateMonitoringAlertResponse,
    errors: [
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const updateMonitoringScheduleOperation = () =>
  ({
    name: "UpdateMonitoringSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateMonitoringSchedule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateMonitoringScheduleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateMonitoringScheduleRequest,
    output: UpdateMonitoringScheduleResponse,
    errors: [
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const updateNotebookInstanceOperation = () =>
  ({
    name: "UpdateNotebookInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateNotebookInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateNotebookInstanceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateNotebookInstanceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const updateNotebookInstanceLifecycleConfigOperation = () =>
  ({
    name: "UpdateNotebookInstanceLifecycleConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateNotebookInstanceLifecycleConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateNotebookInstanceLifecycleConfigInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateNotebookInstanceLifecycleConfigInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

const updatePartnerAppOperation = () =>
  ({
    name: "UpdatePartnerApp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdatePartnerApp",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: UpdatePartnerAppRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdatePartnerAppRequest,
    output: UpdatePartnerAppResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const updatePipelineOperation = () =>
  ({
    name: "UpdatePipeline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdatePipeline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdatePipelineRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdatePipelineRequest,
    output: UpdatePipelineResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const updatePipelineExecutionOperation = () =>
  ({
    name: "UpdatePipelineExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdatePipelineExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdatePipelineExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdatePipelineExecutionRequest,
    output: UpdatePipelineExecutionResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const updatePipelineVersionOperation = () =>
  ({
    name: "UpdatePipelineVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdatePipelineVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdatePipelineVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdatePipelineVersionRequest,
    output: UpdatePipelineVersionResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const updateProjectOperation = () =>
  ({
    name: "UpdateProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateProjectInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateProjectInput,
    output: UpdateProjectOutput,
    errors: [sageMakerErrorConflictException],
  }) as const;

const updateSpaceOperation = () =>
  ({
    name: "UpdateSpace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateSpace",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateSpaceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateSpaceRequest,
    output: UpdateSpaceResponse,
    errors: [
      sageMakerErrorResourceInUse,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const updateTrainingJobOperation = () =>
  ({
    name: "UpdateTrainingJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateTrainingJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateTrainingJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateTrainingJobRequest,
    output: UpdateTrainingJobResponse,
    errors: [
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const updateTrainingPlanOperation = () =>
  ({
    name: "UpdateTrainingPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateTrainingPlan",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateTrainingPlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateTrainingPlanRequest,
    output: UpdateTrainingPlanResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const updateTrialOperation = () =>
  ({
    name: "UpdateTrial",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateTrial",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateTrialRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateTrialRequest,
    output: UpdateTrialResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const updateTrialComponentOperation = () =>
  ({
    name: "UpdateTrialComponent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateTrialComponent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateTrialComponentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateTrialComponentRequest,
    output: UpdateTrialComponentResponse,
    errors: [sageMakerErrorConflictException, sageMakerErrorResourceNotFound],
  }) as const;

const updateUserProfileOperation = () =>
  ({
    name: "UpdateUserProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateUserProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateUserProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateUserProfileRequest,
    output: UpdateUserProfileResponse,
    errors: [
      sageMakerErrorResourceInUse,
      sageMakerErrorResourceLimitExceeded,
      sageMakerErrorResourceNotFound,
    ],
  }) as const;

const updateWorkforceOperation = () =>
  ({
    name: "UpdateWorkforce",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateWorkforce",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateWorkforceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateWorkforceRequest,
    output: UpdateWorkforceResponse,
    errors: [sageMakerErrorConflictException],
  }) as const;

const updateWorkteamOperation = () =>
  ({
    name: "UpdateWorkteam",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SageMaker.UpdateWorkteam",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateWorkteamRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateWorkteamRequest,
    output: UpdateWorkteamResponse,
    errors: [sageMakerErrorResourceLimitExceeded],
  }) as const;

/** Creates an association between the source and the destination. A source can be associated with multiple destinations, and a destination can be associated with multiple sources. An association is a lineage tracking entity. For more information, see Amazon SageMaker ML Lineage Tracking. */
export const makeAddAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(addAssociationOperation()),
  );

/** Adds a candidate and its evaluation metrics to a leaderboard, or adds evaluation metrics to an existing candidate. */
export const makeAddCandidate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(addCandidateOperation()),
  );

/** Adds an in-cluster inference gateway to a global inference gateway. This operation is asynchronous: the in-cluster inference gateway starts in the `ADDING` status. To check its status, call `ListInferenceGateways`. If the in-cluster inference gateway is already in the global inference gateway, the operation succeeds and returns its current status. An in-cluster inference gateway can belong to only one global inference gateway. If it already belongs to another global inference gateway, the operation fails with `ResourceInUse`. The operation fails with `ConflictException` while another operation is in progress on the global inference gateway, or if the global inference gateway failed to create. */
export const makeAddInferenceGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(addInferenceGatewayOperation()),
  );

/** Adds or overwrites one or more tags for the specified SageMaker resource. You can add tags to notebook instances, training jobs, hyperparameter tuning jobs, batch transform jobs, models, labeling jobs, work teams, endpoint configurations, and endpoints. */
export const makeAddTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(addTagsOperation()),
  );

/** Associates a trial component with a trial. A trial component can be associated with multiple trials. To disassociate a trial component from a trial, call the DisassociateTrialComponent API. */
export const makeAssociateTrialComponent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(associateTrialComponentOperation()),
  );

/** Attaches an elastic network interface (ENI) to a node in a HyperPod cluster. */
export const makeAttachClusterNodeNetworkInterface = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      attachClusterNodeNetworkInterfaceOperation(),
    ),
  );

/** Attaches your Amazon Elastic Block Store (Amazon EBS) volume to a node in your EKS orchestrated HyperPod cluster. */
export const makeAttachClusterNodeVolume = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(attachClusterNodeVolumeOperation()),
  );

/** Adds nodes to a HyperPod cluster by incrementing the target count for one or more instance groups. This operation returns a unique NodeLogicalId for each node being added, which can be used to track the provisioning status of the node. This API provides a safer alternative to UpdateCluster for scaling operations by avoiding unintended configuration changes. */
export const makeBatchAddClusterNodes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(batchAddClusterNodesOperation()),
  );

/** Deletes specific nodes within a SageMaker HyperPod cluster. BatchDeleteClusterNodes accepts a cluster name and a list of node IDs. */
export const makeBatchDeleteClusterNodes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(batchDeleteClusterNodesOperation()),
  );

/** This action batch describes a list of versioned model packages */
export const makeBatchDescribeModelPackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(batchDescribeModelPackageOperation()),
  );

/** Reboots specific nodes within a SageMaker HyperPod cluster using a soft recovery mechanism. BatchRebootClusterNodes performs a graceful reboot of the specified nodes by calling the Amazon Elastic Compute Cloud RebootInstances API, which attempts to cleanly shut down the operating system before restarting the instance. */
export const makeBatchRebootClusterNodes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(batchRebootClusterNodesOperation()),
  );

/** Replaces specific nodes within a SageMaker HyperPod cluster with new instances. BatchReplaceClusterNodes terminates the specified instances and provisions new replacement instances with the same configuration but freshly booted. The Amazon Machine Image (AMI) and instance configuration remain the same. */
export const makeBatchReplaceClusterNodes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(batchReplaceClusterNodesOperation()),
  );

/** Creates a benchmark job that runs performance benchmarks against inference infrastructure using a predefined AI workload configuration. The benchmark job measures metrics such as latency, throughput, and cost for your generative AI inference endpoints. */
export const makeCreateAIBenchmarkJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createAIBenchmarkJobOperation()),
  );

/** Creates a recommendation job that generates intelligent optimization recommendations for generative AI inference deployments. The job analyzes your model, workload configuration, and performance targets to recommend optimal instance types, model optimization techniques (such as quantization and speculative decoding), and deployment configurations. */
export const makeCreateAIRecommendationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createAIRecommendationJobOperation()),
  );

/** Creates a reusable AI workload configuration that defines datasets, data sources, and benchmark tool settings for consistent performance testing of generative AI inference deployments on Amazon SageMaker AI. */
export const makeCreateAIWorkloadConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createAIWorkloadConfigOperation()),
  );

/** Creates an action. An action is a lineage tracking entity that represents an action or activity. For example, a model deployment or an HPO job. Generally, an action involves at least one input or output artifact. For more information, see Amazon SageMaker ML Lineage Tracking. */
export const makeCreateAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createActionOperation()),
  );

/** Create a machine learning algorithm that you can use in SageMaker and list in the Amazon Web Services Marketplace. */
export const makeCreateAlgorithm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createAlgorithmOperation()),
  );

/** Creates a running app for the specified UserProfile. This operation is automatically invoked by Amazon SageMaker AI upon access to the associated Domain, and when new kernel configurations are selected by the user. A user may have multiple Apps active simultaneously. */
export const makeCreateApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createAppOperation()),
  );

/** Creates a configuration for running a SageMaker AI image as a KernelGateway app. The configuration specifies the Amazon Elastic File System storage volume on the image, and a list of the kernels in the image. */
export const makeCreateAppImageConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createAppImageConfigOperation()),
  );

/** Creates an artifact. An artifact is a lineage tracking entity that represents a URI addressable object or data. Some examples are the S3 URI of a dataset and the ECR registry path of an image. For more information, see Amazon SageMaker ML Lineage Tracking. */
export const makeCreateArtifact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createArtifactOperation()),
  );

/** Creates an Autopilot job also referred to as Autopilot experiment or AutoML job. */
export const makeCreateAutoMLJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createAutoMLJobOperation()),
  );

/** Creates an Autopilot job also referred to as Autopilot experiment or AutoML job V2. */
export const makeCreateAutoMLJobV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createAutoMLJobV2Operation()),
  );

/** Creates an Amazon SageMaker HyperPod cluster. SageMaker HyperPod is a capability of SageMaker for creating and managing persistent clusters for developing large machine learning models, such as large language models (LLMs) and diffusion models. To learn more, see Amazon SageMaker HyperPod in the Amazon SageMaker Developer Guide. */
export const makeCreateCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createClusterOperation()),
  );

/** Installs an extension, such as sagemaker-observability, on a SageMaker HyperPod cluster orchestrated by Slurm. The cluster must have NodeProvisioningMode set to Continuous and can have only one extension with a given name. To track the installation, call DescribeClusterExtension. */
export const makeCreateClusterExtension = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createClusterExtensionOperation()),
  );

/** Create cluster policy configuration. This policy is used for task prioritization and fair-share allocation of idle compute. This helps prioritize critical workloads and distributes idle compute across entities. */
export const makeCreateClusterSchedulerConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      createClusterSchedulerConfigOperation(),
    ),
  );

/** Creates a Git repository as a resource in your SageMaker AI account. You can associate the repository with notebook instances so that you can use Git source control for the notebooks you create. The Git repository is a resource in your SageMaker AI account, so it can be associated with more than one notebook instance, and it persists independently from the lifecycle of any notebook instances it is associated with. */
export const makeCreateCodeRepository = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createCodeRepositoryOperation()),
  );

/** Starts a model compilation job. After the model has been compiled, Amazon SageMaker AI saves the resulting model artifacts to an Amazon Simple Storage Service (Amazon S3) bucket that you specify. */
export const makeCreateCompilationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createCompilationJobOperation()),
  );

/** Create compute allocation definition. This defines how compute is allocated, shared, and borrowed for specified entities. Specifically, how to lend and borrow idle compute and assign a fair-share weight to the specified entities. */
export const makeCreateComputeQuota = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createComputeQuotaOperation()),
  );

/** Creates a context. A context is a lineage tracking entity that represents a logical grouping of other tracking or experiment entities. Some examples are an endpoint and a model package. For more information, see Amazon SageMaker ML Lineage Tracking. */
export const makeCreateContext = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createContextOperation()),
  );

/** Creates a definition for a job that monitors data quality and drift. For information about model monitor, see Amazon SageMaker AI Model Monitor. */
export const makeCreateDataQualityJobDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      createDataQualityJobDefinitionOperation(),
    ),
  );

/** Creates a device fleet. Success means AWS accepted the request. */
export const makeCreateDeviceFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createDeviceFleetOperation()),
  );

/** Creates a Domain. A domain consists of an associated Amazon Elastic File System volume, a list of authorized users, and a variety of security, application, policy, and Amazon Virtual Private Cloud (VPC) configurations. Users within a domain can share notebook files and other artifacts with each other. */
export const makeCreateDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createDomainOperation()),
  );

/** Creates an edge deployment plan, consisting of multiple stages. Each stage may have a different deployment configuration and devices. */
export const makeCreateEdgeDeploymentPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createEdgeDeploymentPlanOperation()),
  );

/** Creates a new stage in an existing edge deployment plan. Success means AWS accepted the request. */
export const makeCreateEdgeDeploymentStage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createEdgeDeploymentStageOperation()),
  );

/** Starts a SageMaker Edge Manager model packaging job. Edge Manager will use the model artifacts from the Amazon Simple Storage Service bucket that you specify. After the model has been packaged, Amazon SageMaker saves the resulting artifacts to an S3 bucket that you specify. Success means AWS accepted the request. */
export const makeCreateEdgePackagingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createEdgePackagingJobOperation()),
  );

/** Creates an endpoint using the endpoint configuration specified in the request. SageMaker uses the endpoint to provision resources and deploy models. You create the endpoint configuration with the CreateEndpointConfig API. */
export const makeCreateEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createEndpointOperation()),
  );

/** Creates an endpoint configuration that SageMaker hosting services uses to deploy models. In the configuration, you identify one or more models, created using the CreateModel API, to deploy and the resources that you want SageMaker to provision. Then you call the CreateEndpoint API. */
export const makeCreateEndpointConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createEndpointConfigOperation()),
  );

/** Creates a SageMaker experiment. An experiment is a collection of trials that are observed, compared and evaluated as a group. A trial is a set of steps, called trial components, that produce a machine learning model. */
export const makeCreateExperiment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createExperimentOperation()),
  );

/** Create a new FeatureGroup. A FeatureGroup is a group of Features defined in the FeatureStore to describe a Record. */
export const makeCreateFeatureGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createFeatureGroupOperation()),
  );

/** Creates a flow definition. */
export const makeCreateFlowDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createFlowDefinitionOperation()),
  );

/** Creates a global inference gateway. This operation is asynchronous: the global inference gateway starts in the `CREATING` status. To check its status, call `DescribeGlobalInferenceGateway` until the status is `ACTIVE` or `FAILED`. The operation fails with `ResourceInUse` if the name is already in use, or if one of the in-cluster inference gateways in `Gateways` already belongs to another global inference gateway. */
export const makeCreateGlobalInferenceGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      createGlobalInferenceGatewayOperation(),
    ),
  );

/** Create a hub. */
export const makeCreateHub = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createHubOperation()),
  );

/** Creates presigned URLs for accessing hub content artifacts. This operation generates time-limited, secure URLs that allow direct download of model artifacts and associated files from Amazon SageMaker hub content, including gated models that require end-user license agreement acceptance. This call returns one page. Use createHubContentPresignedUrlsPages to read subsequent pages. */
export const makeCreateHubContentPresignedUrls = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      createHubContentPresignedUrlsOperation(),
    ),
  );

/** Create a hub content reference in order to add a model in the JumpStart public hub to a private hub. */
export const makeCreateHubContentReference = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createHubContentReferenceOperation()),
  );

/** Defines the settings you will use for the human review workflow user interface. Reviewers will see a three-panel interface with an instruction area, the item to review, and an input area. */
export const makeCreateHumanTaskUi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createHumanTaskUiOperation()),
  );

/** Starts a hyperparameter tuning job. A hyperparameter tuning job finds the best version of a model by running many training jobs on your dataset using the algorithm you choose and values for hyperparameters within ranges that you specify. It then chooses the hyperparameter values that result in a model that performs the best, as measured by an objective metric that you choose. */
export const makeCreateHyperParameterTuningJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      createHyperParameterTuningJobOperation(),
    ),
  );

/** Creates a custom SageMaker AI image. A SageMaker AI image is a set of image versions. Each image version represents a container image stored in Amazon ECR. For more information, see Bring your own SageMaker AI image. */
export const makeCreateImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createImageOperation()),
  );

/** Creates a version of the SageMaker AI image specified by ImageName. The version represents the Amazon ECR container image specified by BaseImage. */
export const makeCreateImageVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createImageVersionOperation()),
  );

/** Creates an inference component, which is a SageMaker AI hosting object that you can use to deploy a model to an endpoint. In the inference component settings, you specify the model, the endpoint, and how the model utilizes the resources that the endpoint hosts. You can optimize resource utilization by tailoring how the required CPU cores, accelerators, and memory are allocated. You can deploy multiple inference components to an endpoint, where each inference component contains one model and the resource utilization needs for that individual model. After you deploy an inference component, you can directly invoke the associated model when you use the InvokeEndpoint API action. */
export const makeCreateInferenceComponent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createInferenceComponentOperation()),
  );

/** Creates an inference experiment using the configurations specified in the request. */
export const makeCreateInferenceExperiment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createInferenceExperimentOperation()),
  );

/** Starts a recommendation job. You can create either an instance recommendation or load test job. */
export const makeCreateInferenceRecommendationsJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      createInferenceRecommendationsJobOperation(),
    ),
  );

/** Creates an inference router. An inference router is a Regional SageMaker AI resource that sends each inference request to one of the endpoints or inference components that you list for a routing target. These destinations can be in any Amazon Web Services account, and in any Amazon Web Services Region in the same partition as the router. */
export const makeCreateInferenceRouter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createInferenceRouterOperation()),
  );

/** Creates a model customization job in Amazon SageMaker. A job runs a workload based on the job category and configuration you provide. You specify the job category, a schema-versioned configuration document, and an IAM role that grants Amazon SageMaker permission to access resources on your behalf. */
export const makeCreateJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createJobOperation()),
  );

/** Creates a job that uses workers to label the data objects in your input dataset. You can use the labeled data to train machine learning models. */
export const makeCreateLabelingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createLabelingJobOperation()),
  );

/** Creates a leaderboard. A leaderboard ranks candidates, such as your models, by the evaluation metrics that you add to it with AddCandidate. */
export const makeCreateLeaderboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createLeaderboardOperation()),
  );

/** Creates an MLflow Tracking Server using a general purpose Amazon S3 bucket as the artifact store. */
export const makeCreateMlflowApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createMlflowAppOperation()),
  );

/** Creates an MLflow Tracking Server using a general purpose Amazon S3 bucket as the artifact store. For more information, see Create an MLflow Tracking Server. */
export const makeCreateMlflowTrackingServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createMlflowTrackingServerOperation()),
  );

/** Creates a model in SageMaker. In the request, you name the model and describe a primary container. For the primary container, you specify the Docker image that contains inference code, artifacts (from prior training), and a custom environment map that the inference code uses when you deploy the model for predictions. */
export const makeCreateModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createModelOperation()),
  );

/** Creates the definition for a model bias job. */
export const makeCreateModelBiasJobDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      createModelBiasJobDefinitionOperation(),
    ),
  );

/** Creates an Amazon SageMaker Model Card. */
export const makeCreateModelCard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createModelCardOperation()),
  );

/** Creates an Amazon SageMaker Model Card export job. */
export const makeCreateModelCardExportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createModelCardExportJobOperation()),
  );

/** Creates the definition for a model explainability job. */
export const makeCreateModelExplainabilityJobDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      createModelExplainabilityJobDefinitionOperation(),
    ),
  );

/** Creates a model monitor configuration. */
export const makeCreateModelMonitorConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createModelMonitorConfigOperation()),
  );

/** Creates a model package that you can use to create SageMaker models or list on Amazon Web Services Marketplace, or a versioned model that is part of a model group. Buyers can subscribe to model packages listed on Amazon Web Services Marketplace to create models in SageMaker. */
export const makeCreateModelPackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createModelPackageOperation()),
  );

/** Creates a model group. A model group contains a group of model versions. */
export const makeCreateModelPackageGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createModelPackageGroupOperation()),
  );

/** Creates a definition for a job that monitors model quality and drift. For information about model monitor, see Amazon SageMaker AI Model Monitor. */
export const makeCreateModelQualityJobDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      createModelQualityJobDefinitionOperation(),
    ),
  );

/** Creates a schedule that regularly starts Amazon SageMaker AI Processing Jobs to monitor the data captured for an Amazon SageMaker AI Endpoint. */
export const makeCreateMonitoringSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createMonitoringScheduleOperation()),
  );

/** Creates an SageMaker AI notebook instance. A notebook instance is a machine learning (ML) compute instance running on a Jupyter notebook. */
export const makeCreateNotebookInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createNotebookInstanceOperation()),
  );

/** Creates a lifecycle configuration that you can associate with a notebook instance. A lifecycle configuration is a collection of shell scripts that run when you create or start a notebook instance. */
export const makeCreateNotebookInstanceLifecycleConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      createNotebookInstanceLifecycleConfigOperation(),
    ),
  );

/** Creates a job that optimizes a model for inference performance. To create the job, you provide the location of a source model, and you provide the settings for the optimization techniques that you want the job to apply. When the job completes successfully, SageMaker uploads the new optimized model to the output destination that you specify. */
export const makeCreateOptimizationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createOptimizationJobOperation()),
  );

/** Creates an Amazon SageMaker Partner AI App. */
export const makeCreatePartnerApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createPartnerAppOperation()),
  );

/** Creates a presigned URL to access an Amazon SageMaker Partner AI App. */
export const makeCreatePartnerAppPresignedUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      createPartnerAppPresignedUrlOperation(),
    ),
  );

/** Creates a pipeline using a JSON pipeline definition. */
export const makeCreatePipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createPipelineOperation()),
  );

/** Creates a URL for a specified UserProfile in a Domain. When accessed in a web browser, the user will be automatically signed in to the domain, and granted access to all of the Apps and files associated with the Domain's Amazon Elastic File System volume. This operation can only be called when the authentication mode equals IAM. */
export const makeCreatePresignedDomainUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createPresignedDomainUrlOperation()),
  );

/** Returns a presigned URL that you can use to connect to the MLflow UI attached to your MLflow App. For more information, see Launch the MLflow UI using a presigned URL. */
export const makeCreatePresignedMlflowAppUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createPresignedMlflowAppUrlOperation()),
  );

/** Returns a presigned URL that you can use to connect to the MLflow UI attached to your tracking server. For more information, see Launch the MLflow UI using a presigned URL. */
export const makeCreatePresignedMlflowTrackingServerUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      createPresignedMlflowTrackingServerUrlOperation(),
    ),
  );

/** Returns a URL that you can use to connect to the Jupyter server from a notebook instance. In the SageMaker AI console, when you choose Open next to a notebook instance, SageMaker AI opens a new tab showing the Jupyter server home page from the notebook instance. The console uses this API to get the URL and show the page. */
export const makeCreatePresignedNotebookInstanceUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      createPresignedNotebookInstanceUrlOperation(),
    ),
  );

/** Creates a processing job. */
export const makeCreateProcessingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createProcessingJobOperation()),
  );

/** Creates a machine learning (ML) project. You can create the following types of projects: */
export const makeCreateProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createProjectOperation()),
  );

/** Creates a private space or a space used for real time collaboration in a domain. */
export const makeCreateSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createSpaceOperation()),
  );

/** Creates a new Amazon SageMaker AI Studio Lifecycle Configuration. */
export const makeCreateStudioLifecycleConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createStudioLifecycleConfigOperation()),
  );

/** Starts a model training job. After training completes, SageMaker saves the resulting model artifacts to an Amazon S3 location that you specify. */
export const makeCreateTrainingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createTrainingJobOperation()),
  );

/** Creates a new training plan in SageMaker to reserve compute capacity. */
export const makeCreateTrainingPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createTrainingPlanOperation()),
  );

/** Creates a training session in Amazon SageMaker. A training session provisions compute resources for fine-tuning a foundation model using Low-Rank Adaptation (LoRA). After the session is created, you can submit training operations and sample inference requests through the Amazon SageMaker Training Session Runtime API. */
export const makeCreateTrainingSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createTrainingSessionOperation()),
  );

/** Starts a transform job. A transform job uses a trained model to get inferences on a dataset and saves these results to an Amazon S3 location that you specify. */
export const makeCreateTransformJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createTransformJobOperation()),
  );

/** Creates an SageMaker trial. A trial is a set of steps called trial components that produce a machine learning model. A trial is part of a single SageMaker experiment. */
export const makeCreateTrial = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createTrialOperation()),
  );

/** Creates a trial component, which is a stage of a machine learning trial. A trial is composed of one or more trial components. A trial component can be used in multiple trials. */
export const makeCreateTrialComponent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createTrialComponentOperation()),
  );

/** Creates a user profile. A user profile represents a single user within a domain, and is the main way to reference a "person" for the purposes of sharing, reporting, and other user-oriented features. This entity is created when a user onboards to a domain. If an administrator invites a person by email or imports them from IAM Identity Center, a user profile is automatically created. A user profile is the primary holder of settings for an individual user and has a reference to the user's private Amazon Elastic File System home directory. */
export const makeCreateUserProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createUserProfileOperation()),
  );

/** Use this operation to create a workforce. This operation will return an error if a workforce already exists in the Amazon Web Services Region that you specify. You can only create one workforce in each Amazon Web Services Region per Amazon Web Services account. */
export const makeCreateWorkforce = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createWorkforceOperation()),
  );

/** Creates a new work team for labeling your data. A work team is defined by one or more Amazon Cognito user pools. You must first create the user pools before you can create a work team. */
export const makeCreateWorkteam = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(createWorkteamOperation()),
  );

/** Deletes the specified AI benchmark job. */
export const makeDeleteAIBenchmarkJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteAIBenchmarkJobOperation()),
  );

/** Deletes the specified AI recommendation job. */
export const makeDeleteAIRecommendationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteAIRecommendationJobOperation()),
  );

/** Deletes the specified AI workload configuration. You cannot delete a configuration that is referenced by an active benchmark job. */
export const makeDeleteAIWorkloadConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteAIWorkloadConfigOperation()),
  );

/** Deletes an action. */
export const makeDeleteAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteActionOperation()),
  );

/** Removes the specified algorithm from your account. Success means AWS accepted the request. */
export const makeDeleteAlgorithm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteAlgorithmOperation()),
  );

/** Used to stop and delete an app. Success means AWS accepted the request. */
export const makeDeleteApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteAppOperation()),
  );

/** Deletes an AppImageConfig. Success means AWS accepted the request. */
export const makeDeleteAppImageConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteAppImageConfigOperation()),
  );

/** Deletes an artifact. Either ArtifactArn or Source must be specified. */
export const makeDeleteArtifact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteArtifactOperation()),
  );

/** Deletes an association. */
export const makeDeleteAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteAssociationOperation()),
  );

/** Deletes a candidate and all of its evaluation metrics from a leaderboard. Success means AWS accepted the request. */
export const makeDeleteCandidate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteCandidateOperation()),
  );

/** Delete a SageMaker HyperPod cluster. */
export const makeDeleteCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteClusterOperation()),
  );

/** Deletes an extension from a SageMaker HyperPod cluster. SageMaker HyperPod removes the extension's software from every node in the cluster. While SageMaker HyperPod removes the extension, its status is Deleting. After SageMaker HyperPod removes the extension from all nodes, it no longer appears in ListClusterExtensions, and DescribeClusterExtension returns a ResourceNotFound error. */
export const makeDeleteClusterExtension = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteClusterExtensionOperation()),
  );

/** Deletes the cluster policy of the cluster. Success means AWS accepted the request. */
export const makeDeleteClusterSchedulerConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      deleteClusterSchedulerConfigOperation(),
    ),
  );

/** Deletes the specified Git repository from your account. Success means AWS accepted the request. */
export const makeDeleteCodeRepository = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteCodeRepositoryOperation()),
  );

/** Deletes the specified compilation job. This action deletes only the compilation job resource in Amazon SageMaker AI. It doesn't delete other resources that are related to that job, such as the model artifacts that the job creates, the compilation logs in CloudWatch, the compiled model, or the IAM role. Success means AWS accepted the request. */
export const makeDeleteCompilationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteCompilationJobOperation()),
  );

/** Deletes the compute allocation from the cluster. Success means AWS accepted the request. */
export const makeDeleteComputeQuota = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteComputeQuotaOperation()),
  );

/** Deletes an context. */
export const makeDeleteContext = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteContextOperation()),
  );

/** Deletes a data quality monitoring job definition. Success means AWS accepted the request. */
export const makeDeleteDataQualityJobDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      deleteDataQualityJobDefinitionOperation(),
    ),
  );

/** Deletes a fleet. Success means AWS accepted the request. */
export const makeDeleteDeviceFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteDeviceFleetOperation()),
  );

/** Used to delete a domain. If you onboarded with IAM mode, you will need to delete your domain to onboard again using IAM Identity Center. Use with caution. All of the members of the domain will lose access to their EFS volume, including data, notebooks, and other artifacts. Success means AWS accepted the request. */
export const makeDeleteDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteDomainOperation()),
  );

/** Deletes an edge deployment plan if (and only if) all the stages in the plan are inactive or there are no stages in the plan. Success means AWS accepted the request. */
export const makeDeleteEdgeDeploymentPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteEdgeDeploymentPlanOperation()),
  );

/** Delete a stage in an edge deployment plan if (and only if) the stage is inactive. Success means AWS accepted the request. */
export const makeDeleteEdgeDeploymentStage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteEdgeDeploymentStageOperation()),
  );

/** Deletes an endpoint. SageMaker frees up all of the resources that were deployed when the endpoint was created. Success means AWS accepted the request. */
export const makeDeleteEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteEndpointOperation()),
  );

/** Deletes an endpoint configuration. The DeleteEndpointConfig API deletes only the specified configuration. It does not delete endpoints created using the configuration. Success means AWS accepted the request. */
export const makeDeleteEndpointConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteEndpointConfigOperation()),
  );

/** Deletes the resource-based policy that is attached to an endpoint. After you delete the policy, other accounts can no longer send requests to the endpoint through an inference router. The endpoint continues to serve requests from your account. If the endpoint doesn't have a policy, the operation succeeds. Success means AWS accepted the request. */
export const makeDeleteEndpointPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteEndpointPolicyOperation()),
  );

/** Deletes an SageMaker experiment. All trials associated with the experiment must be deleted first. Use the ListTrials API to get a list of the trials associated with the experiment. */
export const makeDeleteExperiment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteExperimentOperation()),
  );

/** Delete the FeatureGroup and any data that was written to the OnlineStore of the FeatureGroup. Data cannot be accessed from the OnlineStore immediately after DeleteFeatureGroup is called. Success means AWS accepted the request. */
export const makeDeleteFeatureGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteFeatureGroupOperation()),
  );

/** Deletes the specified flow definition. Success means AWS accepted the request. */
export const makeDeleteFlowDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteFlowDefinitionOperation()),
  );

/** Delete a global inference gateway and its member inference gateways, which are then free to join another global inference gateway. Asynchronous: the global inference gateway is DELETING while its managed endpoint resources are torn down; poll DescribeGlobalInferenceGateway until it returns ResourceNotFound. Does not touch the customer's clusters. Idempotent: a Delete whose Identifier matches no global inference gateway succeeds and echoes what the Identifier says (Arn and Id for an ARN or Id, Name for a name). */
export const makeDeleteGlobalInferenceGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      deleteGlobalInferenceGatewayOperation(),
    ),
  );

/** Delete a hub. Success means AWS accepted the request. */
export const makeDeleteHub = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteHubOperation()),
  );

/** Delete the contents of a hub. Success means AWS accepted the request. */
export const makeDeleteHubContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteHubContentOperation()),
  );

/** Delete a hub content reference in order to remove a model from a private hub. Success means AWS accepted the request. */
export const makeDeleteHubContentReference = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteHubContentReferenceOperation()),
  );

/** Use this operation to delete a human task user interface (worker task template). Success means AWS accepted the request. */
export const makeDeleteHumanTaskUi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteHumanTaskUiOperation()),
  );

/** Deletes a hyperparameter tuning job. The DeleteHyperParameterTuningJob API deletes only the tuning job entry that was created in SageMaker when you called the CreateHyperParameterTuningJob API. It does not delete training jobs, artifacts, or the IAM role that you specified when creating the model. Success means AWS accepted the request. */
export const makeDeleteHyperParameterTuningJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      deleteHyperParameterTuningJobOperation(),
    ),
  );

/** Deletes a SageMaker AI image and all versions of the image. The container images aren't deleted. Success means AWS accepted the request. */
export const makeDeleteImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteImageOperation()),
  );

/** Deletes a version of a SageMaker AI image. The container image the version represents isn't deleted. Success means AWS accepted the request. */
export const makeDeleteImageVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteImageVersionOperation()),
  );

/** Deletes an inference component. Success means AWS accepted the request. */
export const makeDeleteInferenceComponent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteInferenceComponentOperation()),
  );

/** Deletes an inference experiment. */
export const makeDeleteInferenceExperiment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteInferenceExperimentOperation()),
  );

/** Deletes an inference router. The endpoints and inference components that the router sends requests to aren't deleted. Success means AWS accepted the request. */
export const makeDeleteInferenceRouter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteInferenceRouterOperation()),
  );

/** Deletes a job. This operation is idempotent. If the job is currently running, you must stop it before deleting it by calling StopJob. Success means AWS accepted the request. */
export const makeDeleteJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteJobOperation()),
  );

/** Deletes a leaderboard and its tags. Success means AWS accepted the request. */
export const makeDeleteLeaderboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteLeaderboardOperation()),
  );

/** Deletes an MLflow App. */
export const makeDeleteMlflowApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteMlflowAppOperation()),
  );

/** Deletes an MLflow Tracking Server. For more information, see Clean up MLflow resources. */
export const makeDeleteMlflowTrackingServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteMlflowTrackingServerOperation()),
  );

/** Deletes a model. The DeleteModel API deletes only the model entry that was created in SageMaker when you called the CreateModel API. It does not delete model artifacts, inference code, or the IAM role that you specified when creating the model. Success means AWS accepted the request. */
export const makeDeleteModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteModelOperation()),
  );

/** Deletes an Amazon SageMaker AI model bias job definition. Success means AWS accepted the request. */
export const makeDeleteModelBiasJobDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      deleteModelBiasJobDefinitionOperation(),
    ),
  );

/** Deletes an Amazon SageMaker Model Card. Success means AWS accepted the request. */
export const makeDeleteModelCard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteModelCardOperation()),
  );

/** Deletes an Amazon SageMaker AI model explainability job definition. Success means AWS accepted the request. */
export const makeDeleteModelExplainabilityJobDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      deleteModelExplainabilityJobDefinitionOperation(),
    ),
  );

/** Deletes a model monitor configuration. You identify the configuration by its name or Amazon Resource Name (ARN). Deletion is asynchronous: the status of the configuration changes to Deleting, and SageMaker AI removes the configuration when deletion completes. The response is empty. Success means AWS accepted the request. */
export const makeDeleteModelMonitorConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteModelMonitorConfigOperation()),
  );

/** Deletes a model package. Success means AWS accepted the request. */
export const makeDeleteModelPackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteModelPackageOperation()),
  );

/** Deletes the specified model group. Success means AWS accepted the request. */
export const makeDeleteModelPackageGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteModelPackageGroupOperation()),
  );

/** Deletes a model group resource policy. Success means AWS accepted the request. */
export const makeDeleteModelPackageGroupPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      deleteModelPackageGroupPolicyOperation(),
    ),
  );

/** Deletes the secified model quality monitoring job definition. Success means AWS accepted the request. */
export const makeDeleteModelQualityJobDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      deleteModelQualityJobDefinitionOperation(),
    ),
  );

/** Deletes a monitoring schedule. Also stops the schedule had not already been stopped. This does not delete the job execution history of the monitoring schedule. Success means AWS accepted the request. */
export const makeDeleteMonitoringSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteMonitoringScheduleOperation()),
  );

/** Deletes an SageMaker AI notebook instance. Before you can delete a notebook instance, you must call the StopNotebookInstance API. Success means AWS accepted the request. */
export const makeDeleteNotebookInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteNotebookInstanceOperation()),
  );

/** Deletes a notebook instance lifecycle configuration. Success means AWS accepted the request. */
export const makeDeleteNotebookInstanceLifecycleConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      deleteNotebookInstanceLifecycleConfigOperation(),
    ),
  );

/** Deletes an optimization job. Success means AWS accepted the request. */
export const makeDeleteOptimizationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteOptimizationJobOperation()),
  );

/** Deletes a SageMaker Partner AI App. */
export const makeDeletePartnerApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deletePartnerAppOperation()),
  );

/** Deletes a pipeline if there are no running instances of the pipeline. To delete a pipeline, you must stop all running instances of the pipeline using the StopPipelineExecution API. When you delete a pipeline, all instances of the pipeline are deleted. */
export const makeDeletePipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deletePipelineOperation()),
  );

/** Deletes a processing job. After Amazon SageMaker deletes a processing job, all of the metadata for the processing job is lost. You can delete only processing jobs that are in a terminal state (Stopped, Failed, or Completed). You cannot delete a job that is in the InProgress or Stopping state. After deleting the job, you can reuse its name to create another processing job. Success means AWS accepted the request. */
export const makeDeleteProcessingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteProcessingJobOperation()),
  );

/** Delete the specified project. Success means AWS accepted the request. */
export const makeDeleteProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteProjectOperation()),
  );

/** Used to delete a space. Success means AWS accepted the request. */
export const makeDeleteSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteSpaceOperation()),
  );

/** Deletes the Amazon SageMaker AI Studio Lifecycle Configuration. In order to delete the Lifecycle Configuration, there must be no running apps using the Lifecycle Configuration. You must also remove the Lifecycle Configuration from UserSettings in all Domains and UserProfiles. Success means AWS accepted the request. */
export const makeDeleteStudioLifecycleConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteStudioLifecycleConfigOperation()),
  );

/** Deletes the specified tags from an SageMaker resource. Success means AWS accepted the request. */
export const makeDeleteTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteTagsOperation()),
  );

/** Deletes a training job. After SageMaker deletes a training job, all of the metadata for the training job is lost. You can delete only training jobs that are in a terminal state (Stopped, Failed, or Completed) and don't retain an Available managed warm pool. You cannot delete a job that is in the InProgress or Stopping state. After deleting the job, you can reuse its name to create another training job. Success means AWS accepted the request. */
export const makeDeleteTrainingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteTrainingJobOperation()),
  );

/** Deletes a training session. You must stop a running session before deleting it. Use the StopTrainingSession operation to stop the session first. Success means AWS accepted the request. */
export const makeDeleteTrainingSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteTrainingSessionOperation()),
  );

/** Deletes the specified trial. All trial components that make up the trial must be deleted first. Use the DescribeTrialComponent API to get the list of trial components. */
export const makeDeleteTrial = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteTrialOperation()),
  );

/** Deletes the specified trial component. A trial component must be disassociated from all trials before the trial component can be deleted. To disassociate a trial component from a trial, call the DisassociateTrialComponent API. */
export const makeDeleteTrialComponent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteTrialComponentOperation()),
  );

/** Deletes a user profile. When a user profile is deleted, the user loses access to their EFS volume, including data, notebooks, and other artifacts. Success means AWS accepted the request. */
export const makeDeleteUserProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteUserProfileOperation()),
  );

/** Use this operation to delete a workforce. Success means AWS accepted the request. */
export const makeDeleteWorkforce = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteWorkforceOperation()),
  );

/** Deletes an existing work team. This operation can't be undone. */
export const makeDeleteWorkteam = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deleteWorkteamOperation()),
  );

/** Deregisters the specified devices. After you deregister a device, you will need to re-register the devices. Success means AWS accepted the request. */
export const makeDeregisterDevices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(deregisterDevicesOperation()),
  );

/** Returns details of an AI benchmark job, including its status, configuration, target endpoint, and timing information. */
export const makeDescribeAIBenchmarkJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeAIBenchmarkJobOperation()),
  );

/** Returns details of an AI recommendation job, including its status, model source, performance targets, optimization recommendations, and deployment configurations. */
export const makeDescribeAIRecommendationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeAIRecommendationJobOperation()),
  );

/** Returns details of an AI workload configuration, including the dataset configuration, benchmark tool settings, tags, and creation time. */
export const makeDescribeAIWorkloadConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeAIWorkloadConfigOperation()),
  );

/** Describes an action. */
export const makeDescribeAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeActionOperation()),
  );

/** Returns a description of the specified algorithm that is in your account. */
export const makeDescribeAlgorithm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeAlgorithmOperation()),
  );

/** Describes the app. */
export const makeDescribeApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeAppOperation()),
  );

/** Describes an AppImageConfig. */
export const makeDescribeAppImageConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeAppImageConfigOperation()),
  );

/** Describes an artifact. */
export const makeDescribeArtifact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeArtifactOperation()),
  );

/** Returns information about an AutoML job created by calling CreateAutoMLJob. */
export const makeDescribeAutoMLJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeAutoMLJobOperation()),
  );

/** Returns information about an AutoML job created by calling CreateAutoMLJobV2 or CreateAutoMLJob. */
export const makeDescribeAutoMLJobV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeAutoMLJobV2Operation()),
  );

/** Returns details about a SageMaker Capacity Reservation, such as its instance type, instance count, Availability Zone, and start and end times. */
export const makeDescribeCapacityReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeCapacityReservationOperation()),
  );

/** Retrieves information of a SageMaker HyperPod cluster. */
export const makeDescribeCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeClusterOperation()),
  );

/** Retrieves detailed information about a specific event for a given HyperPod cluster. This functionality is only supported when the NodeProvisioningMode is set to Continuous. */
export const makeDescribeClusterEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeClusterEventOperation()),
  );

/** Retrieves information about an extension installed on a SageMaker HyperPod cluster. The information includes the extension's version, configuration, and status, and a summary of how many cluster nodes are running the current version and configuration of the extension. If the extension has problems on some nodes, the response also lists the problems and how many nodes each one affects. */
export const makeDescribeClusterExtension = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeClusterExtensionOperation()),
  );

/** Retrieves information of a node (also called a instance interchangeably) of a SageMaker HyperPod cluster. */
export const makeDescribeClusterNode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeClusterNodeOperation()),
  );

/** Retrieves detailed information about a specific operation for a given HyperPod cluster, such as a scaling operation or a deep health check. Use the OperationId returned by the ListClusterOperations operation to identify the operation to describe. */
export const makeDescribeClusterOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeClusterOperationOperation()),
  );

/** Description of the cluster policy. This policy is used for task prioritization and fair-share allocation. This helps prioritize critical workloads and distributes idle compute across entities. */
export const makeDescribeClusterSchedulerConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      describeClusterSchedulerConfigOperation(),
    ),
  );

/** Gets details about the specified Git repository. */
export const makeDescribeCodeRepository = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeCodeRepositoryOperation()),
  );

/** Returns information about a model compilation job. */
export const makeDescribeCompilationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeCompilationJobOperation()),
  );

/** Description of the compute allocation definition. */
export const makeDescribeComputeQuota = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeComputeQuotaOperation()),
  );

/** Describes a context. */
export const makeDescribeContext = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeContextOperation()),
  );

/** Gets the details of a data quality monitoring job definition. */
export const makeDescribeDataQualityJobDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      describeDataQualityJobDefinitionOperation(),
    ),
  );

/** Describes the device. */
export const makeDescribeDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeDeviceOperation()),
  );

/** A description of the fleet the device belongs to. */
export const makeDescribeDeviceFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeDeviceFleetOperation()),
  );

/** The description of the domain. */
export const makeDescribeDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeDomainOperation()),
  );

/** Describes an edge deployment plan with deployment status per stage. */
export const makeDescribeEdgeDeploymentPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeEdgeDeploymentPlanOperation()),
  );

/** A description of edge packaging jobs. */
export const makeDescribeEdgePackagingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeEdgePackagingJobOperation()),
  );

/** Returns the description of an endpoint. */
export const makeDescribeEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeEndpointOperation()),
  );

/** Returns the description of an endpoint configuration created using the CreateEndpointConfig API. */
export const makeDescribeEndpointConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeEndpointConfigOperation()),
  );

/** Provides a list of an experiment's properties. */
export const makeDescribeExperiment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeExperimentOperation()),
  );

/** Use this operation to describe a FeatureGroup. The response includes information on the creation time, FeatureGroup name, the unique identifier for each FeatureGroup, and more. */
export const makeDescribeFeatureGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeFeatureGroupOperation()),
  );

/** Shows the metadata for a feature within a feature group. */
export const makeDescribeFeatureMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeFeatureMetadataOperation()),
  );

/** Returns information about the specified flow definition. */
export const makeDescribeFlowDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeFlowDefinitionOperation()),
  );

/** Retrieves information about a global inference gateway, including its status, endpoints, and routing configuration. To list the in-cluster inference gateways of the global inference gateway, use ListInferenceGateways. To read the tags of the global inference gateway, use ListTags. */
export const makeDescribeGlobalInferenceGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      describeGlobalInferenceGatewayOperation(),
    ),
  );

/** Describes a hub. */
export const makeDescribeHub = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeHubOperation()),
  );

/** Describe the content of a hub. */
export const makeDescribeHubContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeHubContentOperation()),
  );

/** Returns information about the requested human task user interface (worker task template). */
export const makeDescribeHumanTaskUi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeHumanTaskUiOperation()),
  );

/** Returns a description of a hyperparameter tuning job, depending on the fields selected. These fields can include the name, Amazon Resource Name (ARN), job status of your tuning job and more. */
export const makeDescribeHyperParameterTuningJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      describeHyperParameterTuningJobOperation(),
    ),
  );

/** Describes a SageMaker AI image. */
export const makeDescribeImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeImageOperation()),
  );

/** Describes a version of a SageMaker AI image. */
export const makeDescribeImageVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeImageVersionOperation()),
  );

/** Returns information about an inference component. */
export const makeDescribeInferenceComponent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeInferenceComponentOperation()),
  );

/** Returns details about an inference experiment. */
export const makeDescribeInferenceExperiment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeInferenceExperimentOperation()),
  );

/** Provides the results of the Inference Recommender job. One or more recommendation jobs are returned. */
export const makeDescribeInferenceRecommendationsJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      describeInferenceRecommendationsJobOperation(),
    ),
  );

/** Returns information about an inference router, including the routing status of each destination. */
export const makeDescribeInferenceRouter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeInferenceRouterOperation()),
  );

/** Returns detailed information about a job, including its current status, secondary status, configuration, and timestamps. Use SecondaryStatus for granular progress tracking and SecondaryStatusTransitions to see the full history of status changes with timestamps. */
export const makeDescribeJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeJobOperation()),
  );

/** Returns the JSON schema for a specified job category and schema version. Use this schema to validate your JobConfigDocument before calling CreateJob. If you don't specify a schema version, the latest version is returned. The schema defines required fields, allowed values, and constraints for the job configuration. */
export const makeDescribeJobSchemaVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeJobSchemaVersionOperation()),
  );

/** Gets information about a labeling job. */
export const makeDescribeLabelingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeLabelingJobOperation()),
  );

/** Provides a list of properties for the requested lineage group. For more information, see Cross-Account Lineage Tracking in the Amazon SageMaker Developer Guide. */
export const makeDescribeLineageGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeLineageGroupOperation()),
  );

/** Returns information about an MLflow App. */
export const makeDescribeMlflowApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeMlflowAppOperation()),
  );

/** Returns information about an MLflow Tracking Server. */
export const makeDescribeMlflowTrackingServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      describeMlflowTrackingServerOperation(),
    ),
  );

/** Describes a model that you created using the CreateModel API. */
export const makeDescribeModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeModelOperation()),
  );

/** Returns a description of a model bias job definition. */
export const makeDescribeModelBiasJobDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      describeModelBiasJobDefinitionOperation(),
    ),
  );

/** Describes the content, creation time, and security configuration of an Amazon SageMaker Model Card. */
export const makeDescribeModelCard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeModelCardOperation()),
  );

/** Describes an Amazon SageMaker Model Card export job. */
export const makeDescribeModelCardExportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeModelCardExportJobOperation()),
  );

/** Returns a description of a model explainability job definition. */
export const makeDescribeModelExplainabilityJobDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      describeModelExplainabilityJobDefinitionOperation(),
    ),
  );

/** Returns a description of the specified model package, which is used to create SageMaker models or list them on Amazon Web Services Marketplace. */
export const makeDescribeModelPackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeModelPackageOperation()),
  );

/** Gets a description for the specified model group. */
export const makeDescribeModelPackageGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeModelPackageGroupOperation()),
  );

/** Returns a description of a model quality job definition. */
export const makeDescribeModelQualityJobDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      describeModelQualityJobDefinitionOperation(),
    ),
  );

/** Describes the schedule for a monitoring job. */
export const makeDescribeMonitoringSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeMonitoringScheduleOperation()),
  );

/** Returns information about a notebook instance. */
export const makeDescribeNotebookInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeNotebookInstanceOperation()),
  );

/** Returns a description of a notebook instance lifecycle configuration. */
export const makeDescribeNotebookInstanceLifecycleConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      describeNotebookInstanceLifecycleConfigOperation(),
    ),
  );

/** Provides the properties of the specified optimization job. */
export const makeDescribeOptimizationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeOptimizationJobOperation()),
  );

/** Gets information about a SageMaker Partner AI App. */
export const makeDescribePartnerApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describePartnerAppOperation()),
  );

/** Describes the details of a pipeline. */
export const makeDescribePipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describePipelineOperation()),
  );

/** Describes the details of an execution's pipeline definition. */
export const makeDescribePipelineDefinitionForExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      describePipelineDefinitionForExecutionOperation(),
    ),
  );

/** Describes the details of a pipeline execution. */
export const makeDescribePipelineExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describePipelineExecutionOperation()),
  );

/** Returns a description of a processing job. */
export const makeDescribeProcessingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeProcessingJobOperation()),
  );

/** Describes the details of a project. */
export const makeDescribeProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeProjectOperation()),
  );

/** Retrieves details about a reserved capacity. */
export const makeDescribeReservedCapacity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeReservedCapacityOperation()),
  );

/** Returns the resources in your account that are associated with a SageMaker Capacity Reservation and the status of each association. Resources include SageMaker AI HyperPod clusters and SageMaker AI endpoints. This call returns one page. Use describeResourceAssociationsPages to read subsequent pages. */
export const makeDescribeResourceAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      describeResourceAssociationsOperation(),
    ),
  );

/** Describes the space. */
export const makeDescribeSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeSpaceOperation()),
  );

/** Describes the Amazon SageMaker AI Studio Lifecycle Configuration. */
export const makeDescribeStudioLifecycleConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      describeStudioLifecycleConfigOperation(),
    ),
  );

/** Gets information about a work team provided by a vendor. It returns details about the subscription with a vendor in the Amazon Web Services Marketplace. */
export const makeDescribeSubscribedWorkteam = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeSubscribedWorkteamOperation()),
  );

/** Returns information about a training job. */
export const makeDescribeTrainingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeTrainingJobOperation()),
  );

/** Retrieves detailed information about a specific training plan. */
export const makeDescribeTrainingPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeTrainingPlanOperation()),
  );

/** Retrieves the extension history for a specified training plan. The response includes details about each extension, such as the offering ID, start and end dates, status, payment status, and cost information. This call returns one page. Use describeTrainingPlanExtensionHistoryPages to read subsequent pages. */
export const makeDescribeTrainingPlanExtensionHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      describeTrainingPlanExtensionHistoryOperation(),
    ),
  );

/** Retrieves detailed information about a training session, including its current status, model configuration, Low-Rank Adaptation (LoRA) parameters, and timestamps. */
export const makeDescribeTrainingSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeTrainingSessionOperation()),
  );

/** Returns information about a transform job. */
export const makeDescribeTransformJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeTransformJobOperation()),
  );

/** Provides a list of a trial's properties. */
export const makeDescribeTrial = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeTrialOperation()),
  );

/** Provides a list of a trials component's properties. */
export const makeDescribeTrialComponent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeTrialComponentOperation()),
  );

/** Describes a user profile. For more information, see CreateUserProfile. */
export const makeDescribeUserProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeUserProfileOperation()),
  );

/** Lists private workforce information, including workforce name, Amazon Resource Name (ARN), and, if applicable, allowed IP address ranges (CIDRs). Allowable IP address ranges are the IP addresses that workers can use to access tasks. */
export const makeDescribeWorkforce = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeWorkforceOperation()),
  );

/** Gets information about a specific work team. You can see information such as the creation date, the last updated date, membership information, and the work team's Amazon Resource Name (ARN). */
export const makeDescribeWorkteam = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(describeWorkteamOperation()),
  );

/** Detaches your Amazon Elastic Block Store (Amazon EBS) volume from a node in your EKS orchestrated SageMaker HyperPod cluster. */
export const makeDetachClusterNodeVolume = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(detachClusterNodeVolumeOperation()),
  );

/** Disables using Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects. Success means AWS accepted the request. */
export const makeDisableSagemakerServicecatalogPortfolio = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      disableSagemakerServicecatalogPortfolioOperation(),
    ),
  );

/** Disassociates a trial component from a trial. This doesn't effect other trials the component is associated with. Before you can delete a component, you must disassociate the component from all trials it is associated with. To associate a trial component with a trial, call the AssociateTrialComponent API. */
export const makeDisassociateTrialComponent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(disassociateTrialComponentOperation()),
  );

/** Enables using Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects. Success means AWS accepted the request. */
export const makeEnableSagemakerServicecatalogPortfolio = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      enableSagemakerServicecatalogPortfolioOperation(),
    ),
  );

/** Extends an existing training plan by purchasing an extension offering. This allows you to add additional compute capacity time to your training plan without creating a new plan or reconfiguring your workloads. */
export const makeExtendTrainingPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(extendTrainingPlanOperation()),
  );

/** Returns information about a candidate on a leaderboard, including all of its evaluation metrics. */
export const makeGetCandidate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(getCandidateOperation()),
  );

/** Returns the number of instances in use from a SageMaker Capacity Reservation, for each account that uses them. This call returns one page. Use getCapacityReservationUsagePages to read subsequent pages. */
export const makeGetCapacityReservationUsage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(getCapacityReservationUsageOperation()),
  );

/** Describes a fleet. */
export const makeGetDeviceFleetReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(getDeviceFleetReportOperation()),
  );

/** Returns the resource-based policy that is attached to an endpoint. If the endpoint doesn't have a policy, you get a ValidationException. */
export const makeGetEndpointPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(getEndpointPolicyOperation()),
  );

/** Returns information about a leaderboard. */
export const makeGetLeaderboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(getLeaderboardOperation()),
  );

/** The resource policy for the lineage group. */
export const makeGetLineageGroupPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(getLineageGroupPolicyOperation()),
  );

/** Returns information about a model monitor configuration. You identify the configuration by its name or Amazon Resource Name (ARN). */
export const makeGetModelMonitorConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(getModelMonitorConfigOperation()),
  );

/** Returns information about one execution of a model monitor configuration. You identify the execution by the name or Amazon Resource Name (ARN) of the configuration and the time that the execution was scheduled to run. */
export const makeGetModelMonitorExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(getModelMonitorExecutionOperation()),
  );

/** Gets a resource policy that manages access for a model group. For information about resource policies, see Identity-based policies and resource-based policies in the Amazon Web Services Identity and Access Management User Guide.. */
export const makeGetModelPackageGroupPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(getModelPackageGroupPolicyOperation()),
  );

/** Gets the status of Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects. */
export const makeGetSagemakerServicecatalogPortfolioStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      getSagemakerServicecatalogPortfolioStatusOperation(),
    ),
  );

/** Starts an Amazon SageMaker Inference Recommender autoscaling recommendation job. Returns recommendations for autoscaling policies that you can apply to your SageMaker endpoint. */
export const makeGetScalingConfigurationRecommendation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      getScalingConfigurationRecommendationOperation(),
    ),
  );

/** An auto-complete API for the search functionality in the SageMaker console. It returns suggestions of possible matches for the property name to use in Search queries. Provides suggestions for HyperParameters, Tags, and Metrics. */
export const makeGetSearchSuggestions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(getSearchSuggestionsOperation()),
  );

/** Import hub content. */
export const makeImportHubContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(importHubContentOperation()),
  );

/** Returns a list of AI benchmark jobs in your account. You can filter the results by name, status, and creation time, and sort the results. The response is paginated. This call returns one page. Use listAIBenchmarkJobsPages to read subsequent pages. */
export const makeListAIBenchmarkJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listAIBenchmarkJobsOperation()),
  );

/** Returns a list of AI recommendation jobs in your account. You can filter the results by name, status, and creation time, and sort the results. The response is paginated. This call returns one page. Use listAIRecommendationJobsPages to read subsequent pages. */
export const makeListAIRecommendationJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listAIRecommendationJobsOperation()),
  );

/** Returns a list of AI workload configurations in your account. You can filter the results by name and creation time, and sort the results. The response is paginated. This call returns one page. Use listAIWorkloadConfigsPages to read subsequent pages. */
export const makeListAIWorkloadConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listAIWorkloadConfigsOperation()),
  );

/** Lists the actions in your account and their properties. This call returns one page. Use listActionsPages to read subsequent pages. */
export const makeListActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listActionsOperation()),
  );

/** Lists the machine learning algorithms that have been created. This call returns one page. Use listAlgorithmsPages to read subsequent pages. */
export const makeListAlgorithms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listAlgorithmsOperation()),
  );

/** Lists the aliases of a specified image or image version. This call returns one page. Use listAliasesPages to read subsequent pages. */
export const makeListAliases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listAliasesOperation()),
  );

/** Lists the AppImageConfigs in your account and their properties. The list can be filtered by creation time or modified time, and whether the AppImageConfig name contains a specified string. This call returns one page. Use listAppImageConfigsPages to read subsequent pages. */
export const makeListAppImageConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listAppImageConfigsOperation()),
  );

/** Lists apps. This call returns one page. Use listAppsPages to read subsequent pages. */
export const makeListApps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listAppsOperation()),
  );

/** Lists the artifacts in your account and their properties. This call returns one page. Use listArtifactsPages to read subsequent pages. */
export const makeListArtifacts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listArtifactsOperation()),
  );

/** Lists the associations in your account and their properties. This call returns one page. Use listAssociationsPages to read subsequent pages. */
export const makeListAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listAssociationsOperation()),
  );

/** Request a list of jobs. This call returns one page. Use listAutoMLJobsPages to read subsequent pages. */
export const makeListAutoMLJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listAutoMLJobsOperation()),
  );

/** Lists the candidates on a leaderboard. You can filter the candidates by dataset or by evaluation criteria, and sort them by creation time or by a metric. This call returns one page. Use listCandidatesPages to read subsequent pages. */
export const makeListCandidates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listCandidatesOperation()),
  );

/** List the candidates created for the job. This call returns one page. Use listCandidatesForAutoMLJobPages to read subsequent pages. */
export const makeListCandidatesForAutoMLJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listCandidatesForAutoMLJobOperation()),
  );

/** Lists the SageMaker Capacity Reservations in your account. This call returns one page. Use listCapacityReservationsPages to read subsequent pages. */
export const makeListCapacityReservations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listCapacityReservationsOperation()),
  );

/** Retrieves a list of event summaries for a specified HyperPod cluster. The operation supports filtering, sorting, and pagination of results. This functionality is only supported when the NodeProvisioningMode is set to Continuous. This call returns one page. Use listClusterEventsPages to read subsequent pages. */
export const makeListClusterEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listClusterEventsOperation()),
  );

/** Lists the versions of an extension that you can install on a SageMaker HyperPod cluster, from the highest version to the lowest. Use a version from this list as the ExtensionVersion in CreateClusterExtension or UpdateClusterExtension. This call returns one page. Use listClusterExtensionVersionsPages to read subsequent pages. */
export const makeListClusterExtensionVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      listClusterExtensionVersionsOperation(),
    ),
  );

/** Lists the extensions installed on a SageMaker HyperPod cluster. This call returns one page. Use listClusterExtensionsPages to read subsequent pages. */
export const makeListClusterExtensions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listClusterExtensionsOperation()),
  );

/** Retrieves the list of instances (also called nodes interchangeably) in a SageMaker HyperPod cluster. This call returns one page. Use listClusterNodesPages to read subsequent pages. */
export const makeListClusterNodes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listClusterNodesOperation()),
  );

/** Retrieves a list of operation summaries for a specified HyperPod cluster, such as scaling operations and deep health checks. The operation supports filtering, sorting, and pagination of results. This call returns one page. Use listClusterOperationsPages to read subsequent pages. */
export const makeListClusterOperations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listClusterOperationsOperation()),
  );

/** List the cluster policy configurations. This call returns one page. Use listClusterSchedulerConfigsPages to read subsequent pages. */
export const makeListClusterSchedulerConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listClusterSchedulerConfigsOperation()),
  );

/** Retrieves the list of SageMaker HyperPod clusters. This call returns one page. Use listClustersPages to read subsequent pages. */
export const makeListClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listClustersOperation()),
  );

/** Gets a list of the Git repositories in your account. This call returns one page. Use listCodeRepositoriesPages to read subsequent pages. */
export const makeListCodeRepositories = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listCodeRepositoriesOperation()),
  );

/** Lists model compilation jobs that satisfy various filters. This call returns one page. Use listCompilationJobsPages to read subsequent pages. */
export const makeListCompilationJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listCompilationJobsOperation()),
  );

/** List the resource allocation definitions. This call returns one page. Use listComputeQuotasPages to read subsequent pages. */
export const makeListComputeQuotas = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listComputeQuotasOperation()),
  );

/** Lists the contexts in your account and their properties. This call returns one page. Use listContextsPages to read subsequent pages. */
export const makeListContexts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listContextsOperation()),
  );

/** Lists the data quality job definitions in your account. This call returns one page. Use listDataQualityJobDefinitionsPages to read subsequent pages. */
export const makeListDataQualityJobDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      listDataQualityJobDefinitionsOperation(),
    ),
  );

/** Returns a list of devices in the fleet. This call returns one page. Use listDeviceFleetsPages to read subsequent pages. */
export const makeListDeviceFleets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listDeviceFleetsOperation()),
  );

/** A list of devices. This call returns one page. Use listDevicesPages to read subsequent pages. */
export const makeListDevices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listDevicesOperation()),
  );

/** Lists the domains. This call returns one page. Use listDomainsPages to read subsequent pages. */
export const makeListDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listDomainsOperation()),
  );

/** Lists all edge deployment plans. This call returns one page. Use listEdgeDeploymentPlansPages to read subsequent pages. */
export const makeListEdgeDeploymentPlans = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listEdgeDeploymentPlansOperation()),
  );

/** Returns a list of edge packaging jobs. This call returns one page. Use listEdgePackagingJobsPages to read subsequent pages. */
export const makeListEdgePackagingJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listEdgePackagingJobsOperation()),
  );

/** Lists endpoint configurations. This call returns one page. Use listEndpointConfigsPages to read subsequent pages. */
export const makeListEndpointConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listEndpointConfigsOperation()),
  );

/** Lists endpoints. This call returns one page. Use listEndpointsPages to read subsequent pages. */
export const makeListEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listEndpointsOperation()),
  );

/** Lists all the experiments in your account. The list can be filtered to show only experiments that were created in a specific time range. The list can be sorted by experiment name or creation time. This call returns one page. Use listExperimentsPages to read subsequent pages. */
export const makeListExperiments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listExperimentsOperation()),
  );

/** List FeatureGroups based on given filter and order. This call returns one page. Use listFeatureGroupsPages to read subsequent pages. */
export const makeListFeatureGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listFeatureGroupsOperation()),
  );

/** Returns information about the flow definitions in your account. This call returns one page. Use listFlowDefinitionsPages to read subsequent pages. */
export const makeListFlowDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listFlowDefinitionsOperation()),
  );

/** Lists summaries of the global inference gateways in your account. You can filter the results by status. This call returns one page. Use listGlobalInferenceGatewaysPages to read subsequent pages. */
export const makeListGlobalInferenceGateways = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listGlobalInferenceGatewaysOperation()),
  );

/** List hub content versions. */
export const makeListHubContentVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listHubContentVersionsOperation()),
  );

/** List the contents of a hub. */
export const makeListHubContents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listHubContentsOperation()),
  );

/** List all existing hubs. */
export const makeListHubs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listHubsOperation()),
  );

/** Returns information about the human task user interfaces in your account. This call returns one page. Use listHumanTaskUisPages to read subsequent pages. */
export const makeListHumanTaskUis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listHumanTaskUisOperation()),
  );

/** Gets a list of HyperParameterTuningJobSummary objects that describe the hyperparameter tuning jobs launched in your account. This call returns one page. Use listHyperParameterTuningJobsPages to read subsequent pages. */
export const makeListHyperParameterTuningJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      listHyperParameterTuningJobsOperation(),
    ),
  );

/** Lists the versions of a specified image and their properties. The list can be filtered by creation time or modified time. This call returns one page. Use listImageVersionsPages to read subsequent pages. */
export const makeListImageVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listImageVersionsOperation()),
  );

/** Lists the images in your account and their properties. The list can be filtered by creation time or modified time, and whether the image name contains a specified string. This call returns one page. Use listImagesPages to read subsequent pages. */
export const makeListImages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listImagesOperation()),
  );

/** Lists the inference components in your account and their properties. This call returns one page. Use listInferenceComponentsPages to read subsequent pages. */
export const makeListInferenceComponents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listInferenceComponentsOperation()),
  );

/** Returns the list of all inference experiments. This call returns one page. Use listInferenceExperimentsPages to read subsequent pages. */
export const makeListInferenceExperiments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listInferenceExperimentsOperation()),
  );

/** Lists the in-cluster inference gateways in a global inference gateway, in the order that they were added. Each summary includes the status of the in-cluster inference gateway and, if the status is `FAILED`, the reason for the failure. `DescribeGlobalInferenceGateway` doesn't return the in-cluster inference gateways; use this operation to list them. This call returns one page. Use listInferenceGatewaysPages to read subsequent pages. */
export const makeListInferenceGateways = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listInferenceGatewaysOperation()),
  );

/** Returns a list of the subtasks for an Inference Recommender job. This call returns one page. Use listInferenceRecommendationsJobStepsPages to read subsequent pages. */
export const makeListInferenceRecommendationsJobSteps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      listInferenceRecommendationsJobStepsOperation(),
    ),
  );

/** Lists recommendation jobs that satisfy various filters. This call returns one page. Use listInferenceRecommendationsJobsPages to read subsequent pages. */
export const makeListInferenceRecommendationsJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      listInferenceRecommendationsJobsOperation(),
    ),
  );

/** Lists the inference routers in your account in the current Amazon Web Services Region. A router that you just created might not appear in the list right away. This call returns one page. Use listInferenceRoutersPages to read subsequent pages. */
export const makeListInferenceRouters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listInferenceRoutersOperation()),
  );

/** Lists available configuration schema versions for a specified job category. Use the schema versions with DescribeJobSchemaVersion to retrieve the full schema document. This call returns one page. Use listJobSchemaVersionsPages to read subsequent pages. */
export const makeListJobSchemaVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listJobSchemaVersionsOperation()),
  );

/** Lists jobs in a specified category. You can filter results by creation time, last modified time, name, and status. Results are sorted by the field you specify in SortBy. Use pagination to retrieve large result sets efficiently. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listJobsOperation()),
  );

/** Gets a list of labeling jobs. This call returns one page. Use listLabelingJobsPages to read subsequent pages. */
export const makeListLabelingJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listLabelingJobsOperation()),
  );

/** Gets a list of labeling jobs assigned to a specified work team. This call returns one page. Use listLabelingJobsForWorkteamPages to read subsequent pages. */
export const makeListLabelingJobsForWorkteam = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listLabelingJobsForWorkteamOperation()),
  );

/** Lists the leaderboards in your account in the current Region. This call returns one page. Use listLeaderboardsPages to read subsequent pages. */
export const makeListLeaderboards = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listLeaderboardsOperation()),
  );

/** A list of lineage groups shared with your Amazon Web Services account. For more information, see Cross-Account Lineage Tracking in the Amazon SageMaker Developer Guide. This call returns one page. Use listLineageGroupsPages to read subsequent pages. */
export const makeListLineageGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listLineageGroupsOperation()),
  );

/** Lists all MLflow Apps This call returns one page. Use listMlflowAppsPages to read subsequent pages. */
export const makeListMlflowApps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listMlflowAppsOperation()),
  );

/** Lists all MLflow Tracking Servers. This call returns one page. Use listMlflowTrackingServersPages to read subsequent pages. */
export const makeListMlflowTrackingServers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listMlflowTrackingServersOperation()),
  );

/** Lists model bias jobs definitions that satisfy various filters. This call returns one page. Use listModelBiasJobDefinitionsPages to read subsequent pages. */
export const makeListModelBiasJobDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listModelBiasJobDefinitionsOperation()),
  );

/** List the export jobs for the Amazon SageMaker Model Card. This call returns one page. Use listModelCardExportJobsPages to read subsequent pages. */
export const makeListModelCardExportJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listModelCardExportJobsOperation()),
  );

/** List existing versions of an Amazon SageMaker Model Card. This call returns one page. Use listModelCardVersionsPages to read subsequent pages. */
export const makeListModelCardVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listModelCardVersionsOperation()),
  );

/** List existing model cards. This call returns one page. Use listModelCardsPages to read subsequent pages. */
export const makeListModelCards = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listModelCardsOperation()),
  );

/** Lists model explainability job definitions that satisfy various filters. This call returns one page. Use listModelExplainabilityJobDefinitionsPages to read subsequent pages. */
export const makeListModelExplainabilityJobDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      listModelExplainabilityJobDefinitionsOperation(),
    ),
  );

/** Lists the domain, framework, task, and model name of standard machine learning models found in common model zoos. This call returns one page. Use listModelMetadataPages to read subsequent pages. */
export const makeListModelMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listModelMetadataOperation()),
  );

/** Lists the model monitor configurations that are attached to a single target, a SageMaker AI endpoint or an Amazon Bedrock model, in your account. SageMaker AI lists the configurations newest first. Results are paginated. To get the next page, use NextToken. A target can have more than one configuration, so the response includes every configuration that is attached to the target that you specify. This call returns one page. Use listModelMonitorConfigsPages to read subsequent pages. */
export const makeListModelMonitorConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listModelMonitorConfigsOperation()),
  );

/** Lists the executions of a model monitor configuration, newest first. Results are paginated. To get the next page, use NextToken. This call returns one page. Use listModelMonitorExecutionsPages to read subsequent pages. */
export const makeListModelMonitorExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listModelMonitorExecutionsOperation()),
  );

/** Gets a list of the model groups in your Amazon Web Services account. This call returns one page. Use listModelPackageGroupsPages to read subsequent pages. */
export const makeListModelPackageGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listModelPackageGroupsOperation()),
  );

/** Lists the model packages that have been created. This call returns one page. Use listModelPackagesPages to read subsequent pages. */
export const makeListModelPackages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listModelPackagesOperation()),
  );

/** Gets a list of model quality monitoring job definitions in your account. This call returns one page. Use listModelQualityJobDefinitionsPages to read subsequent pages. */
export const makeListModelQualityJobDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      listModelQualityJobDefinitionsOperation(),
    ),
  );

/** Lists models created with the CreateModel API. This call returns one page. Use listModelsPages to read subsequent pages. */
export const makeListModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listModelsOperation()),
  );

/** Gets a list of past alerts in a model monitoring schedule. This call returns one page. Use listMonitoringAlertHistoryPages to read subsequent pages. */
export const makeListMonitoringAlertHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listMonitoringAlertHistoryOperation()),
  );

/** Gets the alerts for a single monitoring schedule. This call returns one page. Use listMonitoringAlertsPages to read subsequent pages. */
export const makeListMonitoringAlerts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listMonitoringAlertsOperation()),
  );

/** Returns list of all monitoring job executions. This call returns one page. Use listMonitoringExecutionsPages to read subsequent pages. */
export const makeListMonitoringExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listMonitoringExecutionsOperation()),
  );

/** Returns list of all monitoring schedules. This call returns one page. Use listMonitoringSchedulesPages to read subsequent pages. */
export const makeListMonitoringSchedules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listMonitoringSchedulesOperation()),
  );

/** Lists notebook instance lifestyle configurations created with the CreateNotebookInstanceLifecycleConfig API. This call returns one page. Use listNotebookInstanceLifecycleConfigsPages to read subsequent pages. */
export const makeListNotebookInstanceLifecycleConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      listNotebookInstanceLifecycleConfigsOperation(),
    ),
  );

/** Returns a list of the SageMaker AI notebook instances in the requester's account in an Amazon Web Services Region. This call returns one page. Use listNotebookInstancesPages to read subsequent pages. */
export const makeListNotebookInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listNotebookInstancesOperation()),
  );

/** Lists the optimization jobs in your account and their properties. This call returns one page. Use listOptimizationJobsPages to read subsequent pages. */
export const makeListOptimizationJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listOptimizationJobsOperation()),
  );

/** Lists all of the SageMaker Partner AI Apps in an account. This call returns one page. Use listPartnerAppsPages to read subsequent pages. */
export const makeListPartnerApps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listPartnerAppsOperation()),
  );

/** Gets a list of PipeLineExecutionStep objects. This call returns one page. Use listPipelineExecutionStepsPages to read subsequent pages. */
export const makeListPipelineExecutionSteps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listPipelineExecutionStepsOperation()),
  );

/** Gets a list of the pipeline executions. This call returns one page. Use listPipelineExecutionsPages to read subsequent pages. */
export const makeListPipelineExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listPipelineExecutionsOperation()),
  );

/** Gets a list of parameters for a pipeline execution. This call returns one page. Use listPipelineParametersForExecutionPages to read subsequent pages. */
export const makeListPipelineParametersForExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      listPipelineParametersForExecutionOperation(),
    ),
  );

/** Gets a list of all versions of the pipeline. This call returns one page. Use listPipelineVersionsPages to read subsequent pages. */
export const makeListPipelineVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listPipelineVersionsOperation()),
  );

/** Gets a list of pipelines. This call returns one page. Use listPipelinesPages to read subsequent pages. */
export const makeListPipelines = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listPipelinesOperation()),
  );

/** Lists processing jobs that satisfy various filters. This call returns one page. Use listProcessingJobsPages to read subsequent pages. */
export const makeListProcessingJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listProcessingJobsOperation()),
  );

/** Gets a list of the projects in an Amazon Web Services account. This call returns one page. Use listProjectsPages to read subsequent pages. */
export const makeListProjects = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listProjectsOperation()),
  );

/** Lists Amazon SageMaker Catalogs based on given filters and orders. The maximum number of ResourceCatalogs viewable is 1000. This call returns one page. Use listResourceCatalogsPages to read subsequent pages. */
export const makeListResourceCatalogs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listResourceCatalogsOperation()),
  );

/** Lists spaces. This call returns one page. Use listSpacesPages to read subsequent pages. */
export const makeListSpaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listSpacesOperation()),
  );

/** Lists devices allocated to the stage, containing detailed device information and deployment status. This call returns one page. Use listStageDevicesPages to read subsequent pages. */
export const makeListStageDevices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listStageDevicesOperation()),
  );

/** Lists the Amazon SageMaker AI Studio Lifecycle Configurations in your Amazon Web Services Account. This call returns one page. Use listStudioLifecycleConfigsPages to read subsequent pages. */
export const makeListStudioLifecycleConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listStudioLifecycleConfigsOperation()),
  );

/** Gets a list of the work teams that you are subscribed to in the Amazon Web Services Marketplace. The list may be empty if no work team satisfies the filter specified in the NameContains parameter. This call returns one page. Use listSubscribedWorkteamsPages to read subsequent pages. */
export const makeListSubscribedWorkteams = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listSubscribedWorkteamsOperation()),
  );

/** Returns the tags for the specified SageMaker resource. This call returns one page. Use listTagsPages to read subsequent pages. */
export const makeListTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listTagsOperation()),
  );

/** Lists training jobs. This call returns one page. Use listTrainingJobsPages to read subsequent pages. */
export const makeListTrainingJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listTrainingJobsOperation()),
  );

/** Gets a list of TrainingJobSummary objects that describe the training jobs that a hyperparameter tuning job launched. This call returns one page. Use listTrainingJobsForHyperParameterTuningJobPages to read subsequent pages. */
export const makeListTrainingJobsForHyperParameterTuningJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      listTrainingJobsForHyperParameterTuningJobOperation(),
    ),
  );

/** Retrieves a list of training plans for the current account. This call returns one page. Use listTrainingPlansPages to read subsequent pages. */
export const makeListTrainingPlans = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listTrainingPlansOperation()),
  );

/** Lists training sessions in your account. You can filter results by creation time, name, and status. The operation paginates results. To retrieve additional results, use the NextToken parameter. This call returns one page. Use listTrainingSessionsPages to read subsequent pages. */
export const makeListTrainingSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listTrainingSessionsOperation()),
  );

/** Lists transform jobs. This call returns one page. Use listTransformJobsPages to read subsequent pages. */
export const makeListTransformJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listTransformJobsOperation()),
  );

/** Lists the trial components in your account. You can sort the list by trial component name or creation time. You can filter the list to show only components that were created in a specific time range. You can also filter on one of the following: This call returns one page. Use listTrialComponentsPages to read subsequent pages. */
export const makeListTrialComponents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listTrialComponentsOperation()),
  );

/** Lists the trials in your account. Specify an experiment name to limit the list to the trials that are part of that experiment. Specify a trial component name to limit the list to the trials that associated with that trial component. The list can be filtered to show only trials that were created in a specific time range. The list can be sorted by trial name or creation time. This call returns one page. Use listTrialsPages to read subsequent pages. */
export const makeListTrials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listTrialsOperation()),
  );

/** Lists all UltraServers that are part of a specified reserved capacity. This call returns one page. Use listUltraServersByReservedCapacityPages to read subsequent pages. */
export const makeListUltraServersByReservedCapacity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      listUltraServersByReservedCapacityOperation(),
    ),
  );

/** Lists user profiles. This call returns one page. Use listUserProfilesPages to read subsequent pages. */
export const makeListUserProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listUserProfilesOperation()),
  );

/** Use this operation to list all private and vendor workforces in an Amazon Web Services Region. Note that you can only have one private workforce per Amazon Web Services Region. This call returns one page. Use listWorkforcesPages to read subsequent pages. */
export const makeListWorkforces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listWorkforcesOperation()),
  );

/** Gets a list of private work teams that you have defined in a region. The list may be empty if no work team satisfies the filter specified in the NameContains parameter. This call returns one page. Use listWorkteamsPages to read subsequent pages. */
export const makeListWorkteams = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(listWorkteamsOperation()),
  );

/** Moves running nodes from one instance group to another instance group. The target instance group can be in the same HyperPod cluster or in a different HyperPod cluster in the same account and Region. The underlying instances aren't terminated. */
export const makeMoveClusterNodes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(moveClusterNodesOperation()),
  );

/** Attaches a resource-based policy to an endpoint. With an endpoint policy, you can allow other Amazon Web Services accounts to send requests to your endpoint, or to inference components on it, through an inference router. The policy that you specify replaces the endpoint's existing policy, if it has one. */
export const makePutEndpointPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(putEndpointPolicyOperation()),
  );

/** Adds a resouce policy to control access to a model group. For information about resoure policies, see Identity-based policies and resource-based policies in the Amazon Web Services Identity and Access Management User Guide.. */
export const makePutModelPackageGroupPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(putModelPackageGroupPolicyOperation()),
  );

/** Use this action to inspect your lineage and discover relationships between entities. For more information, see Querying Lineage Entities in the Amazon SageMaker Developer Guide. This call returns one page. Use queryLineagePages to read subsequent pages. */
export const makeQueryLineage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(queryLineageOperation()),
  );

/** Register devices. Success means AWS accepted the request. */
export const makeRegisterDevices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(registerDevicesOperation()),
  );

/** Removes an in-cluster inference gateway from a global inference gateway. This operation is asynchronous: the in-cluster inference gateway moves to the `REMOVING` status, and then no longer appears in `ListInferenceGateways`. If the in-cluster inference gateway isn't in the global inference gateway, the operation succeeds and returns no status. The operation returns `ResourceNotFound` only if the global inference gateway doesn't exist. The operation fails with `ConflictException` while another operation is in progress on the global inference gateway. It fails with `ValidationException` if the in-cluster inference gateway is the last one, because a global inference gateway must have at least one. */
export const makeRemoveInferenceGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(removeInferenceGatewayOperation()),
  );

/** Renders the UI template so that you can preview the worker's experience. */
export const makeRenderUiTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(renderUiTemplateOperation()),
  );

/** Retry the execution of the pipeline. */
export const makeRetryPipelineExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(retryPipelineExecutionOperation()),
  );

/** Finds SageMaker resources that match a search query. Matching resources are returned as a list of SearchRecord objects in the response. You can sort the search results by any resource property in a ascending or descending order. This call returns one page. Use searchPages to read subsequent pages. */
export const makeSearch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(searchOperation()),
  );

/** Searches for available training plan offerings based on specified criteria. */
export const makeSearchTrainingPlanOfferings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(searchTrainingPlanOfferingsOperation()),
  );

/** Notifies the pipeline that the execution of a callback step failed, along with a message describing why. When a callback step is run, the pipeline generates a callback token and includes the token in a message sent to Amazon Simple Queue Service (Amazon SQS). */
export const makeSendPipelineExecutionStepFailure = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      sendPipelineExecutionStepFailureOperation(),
    ),
  );

/** Notifies the pipeline that the execution of a callback step succeeded and provides a list of the step's output parameters. When a callback step is run, the pipeline generates a callback token and includes the token in a message sent to Amazon Simple Queue Service (Amazon SQS). */
export const makeSendPipelineExecutionStepSuccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      sendPipelineExecutionStepSuccessOperation(),
    ),
  );

/** Start deep health checks for a SageMaker HyperPod cluster. You can use DescribeClusterNode API to track progress of the deep health checks. The unhealthy nodes will be automatically rebooted or replaced. Please see Resilience-related Kubernetes labels by SageMaker HyperPod for details. */
export const makeStartClusterHealthCheck = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(startClusterHealthCheckOperation()),
  );

/** Starts a stage in an edge deployment plan. Success means AWS accepted the request. */
export const makeStartEdgeDeploymentStage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(startEdgeDeploymentStageOperation()),
  );

/** Starts an inference experiment. */
export const makeStartInferenceExperiment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(startInferenceExperimentOperation()),
  );

/** Programmatically start an MLflow Tracking Server. */
export const makeStartMlflowTrackingServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(startMlflowTrackingServerOperation()),
  );

/** Starts a previously stopped monitoring schedule. Success means AWS accepted the request. */
export const makeStartMonitoringSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(startMonitoringScheduleOperation()),
  );

/** Launches an ML compute instance with the latest version of the libraries and attaches your ML storage volume. After configuring the notebook instance, SageMaker AI sets the notebook instance status to InService. A notebook instance's status must be InService before you can connect to your Jupyter notebook. Success means AWS accepted the request. */
export const makeStartNotebookInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(startNotebookInstanceOperation()),
  );

/** Starts a pipeline execution. */
export const makeStartPipelineExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(startPipelineExecutionOperation()),
  );

/** Initiates a remote connection session between a local integrated development environments (IDEs) and a remote SageMaker space. */
export const makeStartSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(startSessionOperation()),
  );

/** Stops a running AI benchmark job. */
export const makeStopAIBenchmarkJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopAIBenchmarkJobOperation()),
  );

/** Stops a running AI recommendation job. */
export const makeStopAIRecommendationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopAIRecommendationJobOperation()),
  );

/** A method for forcing a running job to shut down. Success means AWS accepted the request. */
export const makeStopAutoMLJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopAutoMLJobOperation()),
  );

/** Stops a model compilation job. Success means AWS accepted the request. */
export const makeStopCompilationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopCompilationJobOperation()),
  );

/** Stops a stage in an edge deployment plan. Success means AWS accepted the request. */
export const makeStopEdgeDeploymentStage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopEdgeDeploymentStageOperation()),
  );

/** Request to stop an edge packaging job. Success means AWS accepted the request. */
export const makeStopEdgePackagingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopEdgePackagingJobOperation()),
  );

/** Stops a running hyperparameter tuning job and all running training jobs that the tuning job launched. Success means AWS accepted the request. */
export const makeStopHyperParameterTuningJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopHyperParameterTuningJobOperation()),
  );

/** Stops an inference experiment. */
export const makeStopInferenceExperiment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopInferenceExperimentOperation()),
  );

/** Stops an Inference Recommender job. Success means AWS accepted the request. */
export const makeStopInferenceRecommendationsJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      stopInferenceRecommendationsJobOperation(),
    ),
  );

/** Stops a running job. When you call StopJob, Amazon SageMaker sets the job status to Stopping. After the job stops, the status changes to Stopped. Partial results may be available in the output location if the job was in progress. To delete a stopped job, call DeleteJob. Success means AWS accepted the request. */
export const makeStopJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopJobOperation()),
  );

/** Stops a running labeling job. A job that is stopped cannot be restarted. Any results obtained before the job is stopped are placed in the Amazon S3 output bucket. Success means AWS accepted the request. */
export const makeStopLabelingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopLabelingJobOperation()),
  );

/** Programmatically stop an MLflow Tracking Server. */
export const makeStopMlflowTrackingServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopMlflowTrackingServerOperation()),
  );

/** Stops a previously started monitoring schedule. Success means AWS accepted the request. */
export const makeStopMonitoringSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopMonitoringScheduleOperation()),
  );

/** Terminates the ML compute instance. Before terminating the instance, SageMaker AI disconnects the ML storage volume from it. SageMaker AI preserves the ML storage volume. SageMaker AI stops charging you for the ML compute instance when you call StopNotebookInstance. Success means AWS accepted the request. */
export const makeStopNotebookInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopNotebookInstanceOperation()),
  );

/** Ends a running inference optimization job. Success means AWS accepted the request. */
export const makeStopOptimizationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopOptimizationJobOperation()),
  );

/** Stops a pipeline execution. */
export const makeStopPipelineExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopPipelineExecutionOperation()),
  );

/** Stops a processing job. Success means AWS accepted the request. */
export const makeStopProcessingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopProcessingJobOperation()),
  );

/** Stops a training job. To stop a job, SageMaker sends the algorithm the SIGTERM signal, which delays job termination for 120 seconds. Algorithms might use this 120-second window to save the model artifacts, so the results of the training is not lost. Success means AWS accepted the request. */
export const makeStopTrainingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopTrainingJobOperation()),
  );

/** Stops a running training session and sets the session status to Stopping. After the session stops, the status changes to Stopped. To delete a stopped session, use the DeleteTrainingSession operation. Success means AWS accepted the request. */
export const makeStopTrainingSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopTrainingSessionOperation()),
  );

/** Stops a batch transform job. Success means AWS accepted the request. */
export const makeStopTransformJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(stopTransformJobOperation()),
  );

/** Updates an action. */
export const makeUpdateAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateActionOperation()),
  );

/** Updates the properties of an AppImageConfig. */
export const makeUpdateAppImageConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateAppImageConfigOperation()),
  );

/** Updates an artifact. */
export const makeUpdateArtifact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateArtifactOperation()),
  );

/** Updates a SageMaker HyperPod cluster. */
export const makeUpdateCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateClusterOperation()),
  );

/** Updates the configuration or the version of an extension installed on a SageMaker HyperPod cluster. SageMaker HyperPod applies the change to every node in the cluster. You can change the configuration, the version, or both in one request. */
export const makeUpdateClusterExtension = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateClusterExtensionOperation()),
  );

/** Update the cluster policy configuration. */
export const makeUpdateClusterSchedulerConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      updateClusterSchedulerConfigOperation(),
    ),
  );

/** Updates the platform software of a SageMaker HyperPod cluster for security patching. To learn how to use this API, see Update the SageMaker HyperPod platform software of a cluster. */
export const makeUpdateClusterSoftware = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateClusterSoftwareOperation()),
  );

/** Updates the specified Git repository with the specified values. */
export const makeUpdateCodeRepository = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateCodeRepositoryOperation()),
  );

/** Update the compute allocation definition. */
export const makeUpdateComputeQuota = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateComputeQuotaOperation()),
  );

/** Updates a context. */
export const makeUpdateContext = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateContextOperation()),
  );

/** Updates a fleet of devices. Success means AWS accepted the request. */
export const makeUpdateDeviceFleet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateDeviceFleetOperation()),
  );

/** Updates one or more devices in a fleet. Success means AWS accepted the request. */
export const makeUpdateDevices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateDevicesOperation()),
  );

/** Updates the default settings for new user profiles in the domain. */
export const makeUpdateDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateDomainOperation()),
  );

/** Deploys the EndpointConfig specified in the request to a new fleet of instances. SageMaker shifts endpoint traffic to the new instances with the updated endpoint configuration and then deletes the old instances using the previous EndpointConfig (there is no availability loss). For more information about how to control the update and traffic shifting process, see Update models in production. */
export const makeUpdateEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateEndpointOperation()),
  );

/** Updates variant weight of one or more variants associated with an existing endpoint, or capacity of one variant associated with an existing endpoint. When it receives the request, SageMaker sets the endpoint status to Updating. After updating the endpoint, it sets the status to InService. To check the status of an endpoint, use the DescribeEndpoint API. */
export const makeUpdateEndpointWeightsAndCapacities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      updateEndpointWeightsAndCapacitiesOperation(),
    ),
  );

/** Adds, updates, or removes the description of an experiment. Updates the display name of an experiment. */
export const makeUpdateExperiment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateExperimentOperation()),
  );

/** Updates the feature group by either adding features or updating the online store configuration. Use one of the following request parameters at a time while using the UpdateFeatureGroup API. */
export const makeUpdateFeatureGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateFeatureGroupOperation()),
  );

/** Updates the description and parameters of the feature group. Success means AWS accepted the request. */
export const makeUpdateFeatureMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateFeatureMetadataOperation()),
  );

/** Updates the routing configuration of a global inference gateway. To add or remove in-cluster inference gateways, use `AddInferenceGateway` and `RemoveInferenceGateway`. This operation is asynchronous: the global inference gateway moves to the `UPDATING` status. The operation fails with `ConflictException` while another operation is in progress on the global inference gateway. */
export const makeUpdateGlobalInferenceGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      updateGlobalInferenceGatewayOperation(),
    ),
  );

/** Update a hub. */
export const makeUpdateHub = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateHubOperation()),
  );

/** Updates SageMaker hub content (either a Model or Notebook resource). */
export const makeUpdateHubContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateHubContentOperation()),
  );

/** Updates the contents of a SageMaker hub for a ModelReference resource. A ModelReference allows you to access public SageMaker JumpStart models from within your private hub. */
export const makeUpdateHubContentReference = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateHubContentReferenceOperation()),
  );

/** Updates the properties of a SageMaker AI image. To change the image's tags, use the AddTags and DeleteTags APIs. */
export const makeUpdateImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateImageOperation()),
  );

/** Updates the properties of a SageMaker AI image version. */
export const makeUpdateImageVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateImageVersionOperation()),
  );

/** Updates an inference component. */
export const makeUpdateInferenceComponent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateInferenceComponentOperation()),
  );

/** Runtime settings for a model that is deployed with an inference component. */
export const makeUpdateInferenceComponentRuntimeConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      updateInferenceComponentRuntimeConfigOperation(),
    ),
  );

/** Updates an inference experiment that you created. The status of the inference experiment has to be either Created, Running. For more information on the status of an inference experiment, see DescribeInferenceExperiment. */
export const makeUpdateInferenceExperiment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateInferenceExperimentOperation()),
  );

/** Updates the routing targets of an inference router. The routing targets that you specify replace all of the router's existing routing targets. To change one routing target, call DescribeInferenceRouter, edit the routing targets, and send all of them. */
export const makeUpdateInferenceRouter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateInferenceRouterOperation()),
  );

/** Updates an MLflow App. */
export const makeUpdateMlflowApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateMlflowAppOperation()),
  );

/** Updates properties of an existing MLflow Tracking Server. */
export const makeUpdateMlflowTrackingServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateMlflowTrackingServerOperation()),
  );

/** Update an Amazon SageMaker Model Card. */
export const makeUpdateModelCard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateModelCardOperation()),
  );

/** Updates a model monitor configuration. Parameters that you don't specify keep their current values. If another request modifies the configuration at the same time, you get a ConflictException. */
export const makeUpdateModelMonitorConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateModelMonitorConfigOperation()),
  );

/** Updates a versioned model. */
export const makeUpdateModelPackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateModelPackageOperation()),
  );

/** Update the parameters of a model monitor alert. */
export const makeUpdateMonitoringAlert = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateMonitoringAlertOperation()),
  );

/** Updates a previously created schedule. */
export const makeUpdateMonitoringSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateMonitoringScheduleOperation()),
  );

/** Updates a notebook instance. NotebookInstance updates include upgrading or downgrading the ML compute instance used for your notebook instance to accommodate changes in your workload requirements. Success means AWS accepted the request. */
export const makeUpdateNotebookInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateNotebookInstanceOperation()),
  );

/** Updates a notebook instance lifecycle configuration created with the CreateNotebookInstanceLifecycleConfig API. Success means AWS accepted the request. */
export const makeUpdateNotebookInstanceLifecycleConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(
      updateNotebookInstanceLifecycleConfigOperation(),
    ),
  );

/** Updates all of the SageMaker Partner AI Apps in an account. */
export const makeUpdatePartnerApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updatePartnerAppOperation()),
  );

/** Updates a pipeline. */
export const makeUpdatePipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updatePipelineOperation()),
  );

/** Updates a pipeline execution. */
export const makeUpdatePipelineExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updatePipelineExecutionOperation()),
  );

/** Updates a pipeline version. */
export const makeUpdatePipelineVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updatePipelineVersionOperation()),
  );

/** Updates a machine learning (ML) project that is created from a template that sets up an ML pipeline from training to deploying an approved model. */
export const makeUpdateProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateProjectOperation()),
  );

/** Updates the settings of a space. */
export const makeUpdateSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateSpaceOperation()),
  );

/** Update a model training job to request a new Debugger profiling configuration or to change warm pool retention length. */
export const makeUpdateTrainingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateTrainingJobOperation()),
  );

/** Use this operation to update a training plan. You can update the target resources that the plan is associated with: add a target resource so that more than one type of workload can use the plan's capacity, or remove one. Specify the complete list of target resources that you want the plan to have. Your list must differ from the plan's current list by exactly one target resource. */
export const makeUpdateTrainingPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateTrainingPlanOperation()),
  );

/** Updates the display name of a trial. */
export const makeUpdateTrial = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateTrialOperation()),
  );

/** Updates one or more properties of a trial component. */
export const makeUpdateTrialComponent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateTrialComponentOperation()),
  );

/** Updates a user profile. */
export const makeUpdateUserProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateUserProfileOperation()),
  );

/** Use this operation to update your workforce. You can use this operation to require that workers use specific IP addresses to work on tasks and to update your OpenID Connect (OIDC) Identity Provider (IdP) workforce configuration. */
export const makeUpdateWorkforce = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateWorkforceOperation()),
  );

/** Updates an existing work team with new member definitions or description. */
export const makeUpdateWorkteam = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerService)(updateWorkteamOperation()),
  );

/** The makeSageMakerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSageMakerClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(sageMakerService);
  const bindOperationPages = aws.bindOperationPages(sageMakerService);
  const createHubContentPresignedUrlsOperationDefinition =
    createHubContentPresignedUrlsOperation();
  const describeResourceAssociationsOperationDefinition =
    describeResourceAssociationsOperation();
  const describeTrainingPlanExtensionHistoryOperationDefinition =
    describeTrainingPlanExtensionHistoryOperation();
  const getCapacityReservationUsageOperationDefinition =
    getCapacityReservationUsageOperation();
  const listAIBenchmarkJobsOperationDefinition = listAIBenchmarkJobsOperation();
  const listAIRecommendationJobsOperationDefinition =
    listAIRecommendationJobsOperation();
  const listAIWorkloadConfigsOperationDefinition =
    listAIWorkloadConfigsOperation();
  const listActionsOperationDefinition = listActionsOperation();
  const listAlgorithmsOperationDefinition = listAlgorithmsOperation();
  const listAliasesOperationDefinition = listAliasesOperation();
  const listAppImageConfigsOperationDefinition = listAppImageConfigsOperation();
  const listAppsOperationDefinition = listAppsOperation();
  const listArtifactsOperationDefinition = listArtifactsOperation();
  const listAssociationsOperationDefinition = listAssociationsOperation();
  const listAutoMLJobsOperationDefinition = listAutoMLJobsOperation();
  const listCandidatesOperationDefinition = listCandidatesOperation();
  const listCandidatesForAutoMLJobOperationDefinition =
    listCandidatesForAutoMLJobOperation();
  const listCapacityReservationsOperationDefinition =
    listCapacityReservationsOperation();
  const listClusterEventsOperationDefinition = listClusterEventsOperation();
  const listClusterExtensionVersionsOperationDefinition =
    listClusterExtensionVersionsOperation();
  const listClusterExtensionsOperationDefinition =
    listClusterExtensionsOperation();
  const listClusterNodesOperationDefinition = listClusterNodesOperation();
  const listClusterOperationsOperationDefinition =
    listClusterOperationsOperation();
  const listClusterSchedulerConfigsOperationDefinition =
    listClusterSchedulerConfigsOperation();
  const listClustersOperationDefinition = listClustersOperation();
  const listCodeRepositoriesOperationDefinition =
    listCodeRepositoriesOperation();
  const listCompilationJobsOperationDefinition = listCompilationJobsOperation();
  const listComputeQuotasOperationDefinition = listComputeQuotasOperation();
  const listContextsOperationDefinition = listContextsOperation();
  const listDataQualityJobDefinitionsOperationDefinition =
    listDataQualityJobDefinitionsOperation();
  const listDeviceFleetsOperationDefinition = listDeviceFleetsOperation();
  const listDevicesOperationDefinition = listDevicesOperation();
  const listDomainsOperationDefinition = listDomainsOperation();
  const listEdgeDeploymentPlansOperationDefinition =
    listEdgeDeploymentPlansOperation();
  const listEdgePackagingJobsOperationDefinition =
    listEdgePackagingJobsOperation();
  const listEndpointConfigsOperationDefinition = listEndpointConfigsOperation();
  const listEndpointsOperationDefinition = listEndpointsOperation();
  const listExperimentsOperationDefinition = listExperimentsOperation();
  const listFeatureGroupsOperationDefinition = listFeatureGroupsOperation();
  const listFlowDefinitionsOperationDefinition = listFlowDefinitionsOperation();
  const listGlobalInferenceGatewaysOperationDefinition =
    listGlobalInferenceGatewaysOperation();
  const listHumanTaskUisOperationDefinition = listHumanTaskUisOperation();
  const listHyperParameterTuningJobsOperationDefinition =
    listHyperParameterTuningJobsOperation();
  const listImageVersionsOperationDefinition = listImageVersionsOperation();
  const listImagesOperationDefinition = listImagesOperation();
  const listInferenceComponentsOperationDefinition =
    listInferenceComponentsOperation();
  const listInferenceExperimentsOperationDefinition =
    listInferenceExperimentsOperation();
  const listInferenceGatewaysOperationDefinition =
    listInferenceGatewaysOperation();
  const listInferenceRecommendationsJobStepsOperationDefinition =
    listInferenceRecommendationsJobStepsOperation();
  const listInferenceRecommendationsJobsOperationDefinition =
    listInferenceRecommendationsJobsOperation();
  const listInferenceRoutersOperationDefinition =
    listInferenceRoutersOperation();
  const listJobSchemaVersionsOperationDefinition =
    listJobSchemaVersionsOperation();
  const listJobsOperationDefinition = listJobsOperation();
  const listLabelingJobsOperationDefinition = listLabelingJobsOperation();
  const listLabelingJobsForWorkteamOperationDefinition =
    listLabelingJobsForWorkteamOperation();
  const listLeaderboardsOperationDefinition = listLeaderboardsOperation();
  const listLineageGroupsOperationDefinition = listLineageGroupsOperation();
  const listMlflowAppsOperationDefinition = listMlflowAppsOperation();
  const listMlflowTrackingServersOperationDefinition =
    listMlflowTrackingServersOperation();
  const listModelBiasJobDefinitionsOperationDefinition =
    listModelBiasJobDefinitionsOperation();
  const listModelCardExportJobsOperationDefinition =
    listModelCardExportJobsOperation();
  const listModelCardVersionsOperationDefinition =
    listModelCardVersionsOperation();
  const listModelCardsOperationDefinition = listModelCardsOperation();
  const listModelExplainabilityJobDefinitionsOperationDefinition =
    listModelExplainabilityJobDefinitionsOperation();
  const listModelMetadataOperationDefinition = listModelMetadataOperation();
  const listModelMonitorConfigsOperationDefinition =
    listModelMonitorConfigsOperation();
  const listModelMonitorExecutionsOperationDefinition =
    listModelMonitorExecutionsOperation();
  const listModelPackageGroupsOperationDefinition =
    listModelPackageGroupsOperation();
  const listModelPackagesOperationDefinition = listModelPackagesOperation();
  const listModelQualityJobDefinitionsOperationDefinition =
    listModelQualityJobDefinitionsOperation();
  const listModelsOperationDefinition = listModelsOperation();
  const listMonitoringAlertHistoryOperationDefinition =
    listMonitoringAlertHistoryOperation();
  const listMonitoringAlertsOperationDefinition =
    listMonitoringAlertsOperation();
  const listMonitoringExecutionsOperationDefinition =
    listMonitoringExecutionsOperation();
  const listMonitoringSchedulesOperationDefinition =
    listMonitoringSchedulesOperation();
  const listNotebookInstanceLifecycleConfigsOperationDefinition =
    listNotebookInstanceLifecycleConfigsOperation();
  const listNotebookInstancesOperationDefinition =
    listNotebookInstancesOperation();
  const listOptimizationJobsOperationDefinition =
    listOptimizationJobsOperation();
  const listPartnerAppsOperationDefinition = listPartnerAppsOperation();
  const listPipelineExecutionStepsOperationDefinition =
    listPipelineExecutionStepsOperation();
  const listPipelineExecutionsOperationDefinition =
    listPipelineExecutionsOperation();
  const listPipelineParametersForExecutionOperationDefinition =
    listPipelineParametersForExecutionOperation();
  const listPipelineVersionsOperationDefinition =
    listPipelineVersionsOperation();
  const listPipelinesOperationDefinition = listPipelinesOperation();
  const listProcessingJobsOperationDefinition = listProcessingJobsOperation();
  const listProjectsOperationDefinition = listProjectsOperation();
  const listResourceCatalogsOperationDefinition =
    listResourceCatalogsOperation();
  const listSpacesOperationDefinition = listSpacesOperation();
  const listStageDevicesOperationDefinition = listStageDevicesOperation();
  const listStudioLifecycleConfigsOperationDefinition =
    listStudioLifecycleConfigsOperation();
  const listSubscribedWorkteamsOperationDefinition =
    listSubscribedWorkteamsOperation();
  const listTagsOperationDefinition = listTagsOperation();
  const listTrainingJobsOperationDefinition = listTrainingJobsOperation();
  const listTrainingJobsForHyperParameterTuningJobOperationDefinition =
    listTrainingJobsForHyperParameterTuningJobOperation();
  const listTrainingPlansOperationDefinition = listTrainingPlansOperation();
  const listTrainingSessionsOperationDefinition =
    listTrainingSessionsOperation();
  const listTransformJobsOperationDefinition = listTransformJobsOperation();
  const listTrialComponentsOperationDefinition = listTrialComponentsOperation();
  const listTrialsOperationDefinition = listTrialsOperation();
  const listUltraServersByReservedCapacityOperationDefinition =
    listUltraServersByReservedCapacityOperation();
  const listUserProfilesOperationDefinition = listUserProfilesOperation();
  const listWorkforcesOperationDefinition = listWorkforcesOperation();
  const listWorkteamsOperationDefinition = listWorkteamsOperation();
  const queryLineageOperationDefinition = queryLineageOperation();
  const searchOperationDefinition = searchOperation();
  return {
    /** Creates an association between the source and the destination. A source can be associated with multiple destinations, and a destination can be associated with multiple sources. An association is a lineage tracking entity. For more information, see Amazon SageMaker ML Lineage Tracking. */
    addAssociation: bindOperation(addAssociationOperation()),
    /** Adds a candidate and its evaluation metrics to a leaderboard, or adds evaluation metrics to an existing candidate. */
    addCandidate: bindOperation(addCandidateOperation()),
    /** Adds an in-cluster inference gateway to a global inference gateway. This operation is asynchronous: the in-cluster inference gateway starts in the `ADDING` status. To check its status, call `ListInferenceGateways`. If the in-cluster inference gateway is already in the global inference gateway, the operation succeeds and returns its current status. An in-cluster inference gateway can belong to only one global inference gateway. If it already belongs to another global inference gateway, the operation fails with `ResourceInUse`. The operation fails with `ConflictException` while another operation is in progress on the global inference gateway, or if the global inference gateway failed to create. */
    addInferenceGateway: bindOperation(addInferenceGatewayOperation()),
    /** Adds or overwrites one or more tags for the specified SageMaker resource. You can add tags to notebook instances, training jobs, hyperparameter tuning jobs, batch transform jobs, models, labeling jobs, work teams, endpoint configurations, and endpoints. */
    addTags: bindOperation(addTagsOperation()),
    /** Associates a trial component with a trial. A trial component can be associated with multiple trials. To disassociate a trial component from a trial, call the DisassociateTrialComponent API. */
    associateTrialComponent: bindOperation(associateTrialComponentOperation()),
    /** Attaches an elastic network interface (ENI) to a node in a HyperPod cluster. */
    attachClusterNodeNetworkInterface: bindOperation(
      attachClusterNodeNetworkInterfaceOperation(),
    ),
    /** Attaches your Amazon Elastic Block Store (Amazon EBS) volume to a node in your EKS orchestrated HyperPod cluster. */
    attachClusterNodeVolume: bindOperation(attachClusterNodeVolumeOperation()),
    /** Adds nodes to a HyperPod cluster by incrementing the target count for one or more instance groups. This operation returns a unique NodeLogicalId for each node being added, which can be used to track the provisioning status of the node. This API provides a safer alternative to UpdateCluster for scaling operations by avoiding unintended configuration changes. */
    batchAddClusterNodes: bindOperation(batchAddClusterNodesOperation()),
    /** Deletes specific nodes within a SageMaker HyperPod cluster. BatchDeleteClusterNodes accepts a cluster name and a list of node IDs. */
    batchDeleteClusterNodes: bindOperation(batchDeleteClusterNodesOperation()),
    /** This action batch describes a list of versioned model packages */
    batchDescribeModelPackage: bindOperation(
      batchDescribeModelPackageOperation(),
    ),
    /** Reboots specific nodes within a SageMaker HyperPod cluster using a soft recovery mechanism. BatchRebootClusterNodes performs a graceful reboot of the specified nodes by calling the Amazon Elastic Compute Cloud RebootInstances API, which attempts to cleanly shut down the operating system before restarting the instance. */
    batchRebootClusterNodes: bindOperation(batchRebootClusterNodesOperation()),
    /** Replaces specific nodes within a SageMaker HyperPod cluster with new instances. BatchReplaceClusterNodes terminates the specified instances and provisions new replacement instances with the same configuration but freshly booted. The Amazon Machine Image (AMI) and instance configuration remain the same. */
    batchReplaceClusterNodes: bindOperation(
      batchReplaceClusterNodesOperation(),
    ),
    /** Creates a benchmark job that runs performance benchmarks against inference infrastructure using a predefined AI workload configuration. The benchmark job measures metrics such as latency, throughput, and cost for your generative AI inference endpoints. */
    createAIBenchmarkJob: bindOperation(createAIBenchmarkJobOperation()),
    /** Creates a recommendation job that generates intelligent optimization recommendations for generative AI inference deployments. The job analyzes your model, workload configuration, and performance targets to recommend optimal instance types, model optimization techniques (such as quantization and speculative decoding), and deployment configurations. */
    createAIRecommendationJob: bindOperation(
      createAIRecommendationJobOperation(),
    ),
    /** Creates a reusable AI workload configuration that defines datasets, data sources, and benchmark tool settings for consistent performance testing of generative AI inference deployments on Amazon SageMaker AI. */
    createAIWorkloadConfig: bindOperation(createAIWorkloadConfigOperation()),
    /** Creates an action. An action is a lineage tracking entity that represents an action or activity. For example, a model deployment or an HPO job. Generally, an action involves at least one input or output artifact. For more information, see Amazon SageMaker ML Lineage Tracking. */
    createAction: bindOperation(createActionOperation()),
    /** Create a machine learning algorithm that you can use in SageMaker and list in the Amazon Web Services Marketplace. */
    createAlgorithm: bindOperation(createAlgorithmOperation()),
    /** Creates a running app for the specified UserProfile. This operation is automatically invoked by Amazon SageMaker AI upon access to the associated Domain, and when new kernel configurations are selected by the user. A user may have multiple Apps active simultaneously. */
    createApp: bindOperation(createAppOperation()),
    /** Creates a configuration for running a SageMaker AI image as a KernelGateway app. The configuration specifies the Amazon Elastic File System storage volume on the image, and a list of the kernels in the image. */
    createAppImageConfig: bindOperation(createAppImageConfigOperation()),
    /** Creates an artifact. An artifact is a lineage tracking entity that represents a URI addressable object or data. Some examples are the S3 URI of a dataset and the ECR registry path of an image. For more information, see Amazon SageMaker ML Lineage Tracking. */
    createArtifact: bindOperation(createArtifactOperation()),
    /** Creates an Autopilot job also referred to as Autopilot experiment or AutoML job. */
    createAutoMLJob: bindOperation(createAutoMLJobOperation()),
    /** Creates an Autopilot job also referred to as Autopilot experiment or AutoML job V2. */
    createAutoMLJobV2: bindOperation(createAutoMLJobV2Operation()),
    /** Creates an Amazon SageMaker HyperPod cluster. SageMaker HyperPod is a capability of SageMaker for creating and managing persistent clusters for developing large machine learning models, such as large language models (LLMs) and diffusion models. To learn more, see Amazon SageMaker HyperPod in the Amazon SageMaker Developer Guide. */
    createCluster: bindOperation(createClusterOperation()),
    /** Installs an extension, such as sagemaker-observability, on a SageMaker HyperPod cluster orchestrated by Slurm. The cluster must have NodeProvisioningMode set to Continuous and can have only one extension with a given name. To track the installation, call DescribeClusterExtension. */
    createClusterExtension: bindOperation(createClusterExtensionOperation()),
    /** Create cluster policy configuration. This policy is used for task prioritization and fair-share allocation of idle compute. This helps prioritize critical workloads and distributes idle compute across entities. */
    createClusterSchedulerConfig: bindOperation(
      createClusterSchedulerConfigOperation(),
    ),
    /** Creates a Git repository as a resource in your SageMaker AI account. You can associate the repository with notebook instances so that you can use Git source control for the notebooks you create. The Git repository is a resource in your SageMaker AI account, so it can be associated with more than one notebook instance, and it persists independently from the lifecycle of any notebook instances it is associated with. */
    createCodeRepository: bindOperation(createCodeRepositoryOperation()),
    /** Starts a model compilation job. After the model has been compiled, Amazon SageMaker AI saves the resulting model artifacts to an Amazon Simple Storage Service (Amazon S3) bucket that you specify. */
    createCompilationJob: bindOperation(createCompilationJobOperation()),
    /** Create compute allocation definition. This defines how compute is allocated, shared, and borrowed for specified entities. Specifically, how to lend and borrow idle compute and assign a fair-share weight to the specified entities. */
    createComputeQuota: bindOperation(createComputeQuotaOperation()),
    /** Creates a context. A context is a lineage tracking entity that represents a logical grouping of other tracking or experiment entities. Some examples are an endpoint and a model package. For more information, see Amazon SageMaker ML Lineage Tracking. */
    createContext: bindOperation(createContextOperation()),
    /** Creates a definition for a job that monitors data quality and drift. For information about model monitor, see Amazon SageMaker AI Model Monitor. */
    createDataQualityJobDefinition: bindOperation(
      createDataQualityJobDefinitionOperation(),
    ),
    /** Creates a device fleet. Success means AWS accepted the request. */
    createDeviceFleet: bindOperation(createDeviceFleetOperation()),
    /** Creates a Domain. A domain consists of an associated Amazon Elastic File System volume, a list of authorized users, and a variety of security, application, policy, and Amazon Virtual Private Cloud (VPC) configurations. Users within a domain can share notebook files and other artifacts with each other. */
    createDomain: bindOperation(createDomainOperation()),
    /** Creates an edge deployment plan, consisting of multiple stages. Each stage may have a different deployment configuration and devices. */
    createEdgeDeploymentPlan: bindOperation(
      createEdgeDeploymentPlanOperation(),
    ),
    /** Creates a new stage in an existing edge deployment plan. Success means AWS accepted the request. */
    createEdgeDeploymentStage: bindOperation(
      createEdgeDeploymentStageOperation(),
    ),
    /** Starts a SageMaker Edge Manager model packaging job. Edge Manager will use the model artifacts from the Amazon Simple Storage Service bucket that you specify. After the model has been packaged, Amazon SageMaker saves the resulting artifacts to an S3 bucket that you specify. Success means AWS accepted the request. */
    createEdgePackagingJob: bindOperation(createEdgePackagingJobOperation()),
    /** Creates an endpoint using the endpoint configuration specified in the request. SageMaker uses the endpoint to provision resources and deploy models. You create the endpoint configuration with the CreateEndpointConfig API. */
    createEndpoint: bindOperation(createEndpointOperation()),
    /** Creates an endpoint configuration that SageMaker hosting services uses to deploy models. In the configuration, you identify one or more models, created using the CreateModel API, to deploy and the resources that you want SageMaker to provision. Then you call the CreateEndpoint API. */
    createEndpointConfig: bindOperation(createEndpointConfigOperation()),
    /** Creates a SageMaker experiment. An experiment is a collection of trials that are observed, compared and evaluated as a group. A trial is a set of steps, called trial components, that produce a machine learning model. */
    createExperiment: bindOperation(createExperimentOperation()),
    /** Create a new FeatureGroup. A FeatureGroup is a group of Features defined in the FeatureStore to describe a Record. */
    createFeatureGroup: bindOperation(createFeatureGroupOperation()),
    /** Creates a flow definition. */
    createFlowDefinition: bindOperation(createFlowDefinitionOperation()),
    /** Creates a global inference gateway. This operation is asynchronous: the global inference gateway starts in the `CREATING` status. To check its status, call `DescribeGlobalInferenceGateway` until the status is `ACTIVE` or `FAILED`. The operation fails with `ResourceInUse` if the name is already in use, or if one of the in-cluster inference gateways in `Gateways` already belongs to another global inference gateway. */
    createGlobalInferenceGateway: bindOperation(
      createGlobalInferenceGatewayOperation(),
    ),
    /** Create a hub. */
    createHub: bindOperation(createHubOperation()),
    /** Creates presigned URLs for accessing hub content artifacts. This operation generates time-limited, secure URLs that allow direct download of model artifacts and associated files from Amazon SageMaker hub content, including gated models that require end-user license agreement acceptance. This call returns one page. Use createHubContentPresignedUrlsPages to read subsequent pages. */
    createHubContentPresignedUrls: bindOperation(
      createHubContentPresignedUrlsOperationDefinition,
    ),
    /** Create a hub content reference in order to add a model in the JumpStart public hub to a private hub. */
    createHubContentReference: bindOperation(
      createHubContentReferenceOperation(),
    ),
    /** Defines the settings you will use for the human review workflow user interface. Reviewers will see a three-panel interface with an instruction area, the item to review, and an input area. */
    createHumanTaskUi: bindOperation(createHumanTaskUiOperation()),
    /** Starts a hyperparameter tuning job. A hyperparameter tuning job finds the best version of a model by running many training jobs on your dataset using the algorithm you choose and values for hyperparameters within ranges that you specify. It then chooses the hyperparameter values that result in a model that performs the best, as measured by an objective metric that you choose. */
    createHyperParameterTuningJob: bindOperation(
      createHyperParameterTuningJobOperation(),
    ),
    /** Creates a custom SageMaker AI image. A SageMaker AI image is a set of image versions. Each image version represents a container image stored in Amazon ECR. For more information, see Bring your own SageMaker AI image. */
    createImage: bindOperation(createImageOperation()),
    /** Creates a version of the SageMaker AI image specified by ImageName. The version represents the Amazon ECR container image specified by BaseImage. */
    createImageVersion: bindOperation(createImageVersionOperation()),
    /** Creates an inference component, which is a SageMaker AI hosting object that you can use to deploy a model to an endpoint. In the inference component settings, you specify the model, the endpoint, and how the model utilizes the resources that the endpoint hosts. You can optimize resource utilization by tailoring how the required CPU cores, accelerators, and memory are allocated. You can deploy multiple inference components to an endpoint, where each inference component contains one model and the resource utilization needs for that individual model. After you deploy an inference component, you can directly invoke the associated model when you use the InvokeEndpoint API action. */
    createInferenceComponent: bindOperation(
      createInferenceComponentOperation(),
    ),
    /** Creates an inference experiment using the configurations specified in the request. */
    createInferenceExperiment: bindOperation(
      createInferenceExperimentOperation(),
    ),
    /** Starts a recommendation job. You can create either an instance recommendation or load test job. */
    createInferenceRecommendationsJob: bindOperation(
      createInferenceRecommendationsJobOperation(),
    ),
    /** Creates an inference router. An inference router is a Regional SageMaker AI resource that sends each inference request to one of the endpoints or inference components that you list for a routing target. These destinations can be in any Amazon Web Services account, and in any Amazon Web Services Region in the same partition as the router. */
    createInferenceRouter: bindOperation(createInferenceRouterOperation()),
    /** Creates a model customization job in Amazon SageMaker. A job runs a workload based on the job category and configuration you provide. You specify the job category, a schema-versioned configuration document, and an IAM role that grants Amazon SageMaker permission to access resources on your behalf. */
    createJob: bindOperation(createJobOperation()),
    /** Creates a job that uses workers to label the data objects in your input dataset. You can use the labeled data to train machine learning models. */
    createLabelingJob: bindOperation(createLabelingJobOperation()),
    /** Creates a leaderboard. A leaderboard ranks candidates, such as your models, by the evaluation metrics that you add to it with AddCandidate. */
    createLeaderboard: bindOperation(createLeaderboardOperation()),
    /** Creates an MLflow Tracking Server using a general purpose Amazon S3 bucket as the artifact store. */
    createMlflowApp: bindOperation(createMlflowAppOperation()),
    /** Creates an MLflow Tracking Server using a general purpose Amazon S3 bucket as the artifact store. For more information, see Create an MLflow Tracking Server. */
    createMlflowTrackingServer: bindOperation(
      createMlflowTrackingServerOperation(),
    ),
    /** Creates a model in SageMaker. In the request, you name the model and describe a primary container. For the primary container, you specify the Docker image that contains inference code, artifacts (from prior training), and a custom environment map that the inference code uses when you deploy the model for predictions. */
    createModel: bindOperation(createModelOperation()),
    /** Creates the definition for a model bias job. */
    createModelBiasJobDefinition: bindOperation(
      createModelBiasJobDefinitionOperation(),
    ),
    /** Creates an Amazon SageMaker Model Card. */
    createModelCard: bindOperation(createModelCardOperation()),
    /** Creates an Amazon SageMaker Model Card export job. */
    createModelCardExportJob: bindOperation(
      createModelCardExportJobOperation(),
    ),
    /** Creates the definition for a model explainability job. */
    createModelExplainabilityJobDefinition: bindOperation(
      createModelExplainabilityJobDefinitionOperation(),
    ),
    /** Creates a model monitor configuration. */
    createModelMonitorConfig: bindOperation(
      createModelMonitorConfigOperation(),
    ),
    /** Creates a model package that you can use to create SageMaker models or list on Amazon Web Services Marketplace, or a versioned model that is part of a model group. Buyers can subscribe to model packages listed on Amazon Web Services Marketplace to create models in SageMaker. */
    createModelPackage: bindOperation(createModelPackageOperation()),
    /** Creates a model group. A model group contains a group of model versions. */
    createModelPackageGroup: bindOperation(createModelPackageGroupOperation()),
    /** Creates a definition for a job that monitors model quality and drift. For information about model monitor, see Amazon SageMaker AI Model Monitor. */
    createModelQualityJobDefinition: bindOperation(
      createModelQualityJobDefinitionOperation(),
    ),
    /** Creates a schedule that regularly starts Amazon SageMaker AI Processing Jobs to monitor the data captured for an Amazon SageMaker AI Endpoint. */
    createMonitoringSchedule: bindOperation(
      createMonitoringScheduleOperation(),
    ),
    /** Creates an SageMaker AI notebook instance. A notebook instance is a machine learning (ML) compute instance running on a Jupyter notebook. */
    createNotebookInstance: bindOperation(createNotebookInstanceOperation()),
    /** Creates a lifecycle configuration that you can associate with a notebook instance. A lifecycle configuration is a collection of shell scripts that run when you create or start a notebook instance. */
    createNotebookInstanceLifecycleConfig: bindOperation(
      createNotebookInstanceLifecycleConfigOperation(),
    ),
    /** Creates a job that optimizes a model for inference performance. To create the job, you provide the location of a source model, and you provide the settings for the optimization techniques that you want the job to apply. When the job completes successfully, SageMaker uploads the new optimized model to the output destination that you specify. */
    createOptimizationJob: bindOperation(createOptimizationJobOperation()),
    /** Creates an Amazon SageMaker Partner AI App. */
    createPartnerApp: bindOperation(createPartnerAppOperation()),
    /** Creates a presigned URL to access an Amazon SageMaker Partner AI App. */
    createPartnerAppPresignedUrl: bindOperation(
      createPartnerAppPresignedUrlOperation(),
    ),
    /** Creates a pipeline using a JSON pipeline definition. */
    createPipeline: bindOperation(createPipelineOperation()),
    /** Creates a URL for a specified UserProfile in a Domain. When accessed in a web browser, the user will be automatically signed in to the domain, and granted access to all of the Apps and files associated with the Domain's Amazon Elastic File System volume. This operation can only be called when the authentication mode equals IAM. */
    createPresignedDomainUrl: bindOperation(
      createPresignedDomainUrlOperation(),
    ),
    /** Returns a presigned URL that you can use to connect to the MLflow UI attached to your MLflow App. For more information, see Launch the MLflow UI using a presigned URL. */
    createPresignedMlflowAppUrl: bindOperation(
      createPresignedMlflowAppUrlOperation(),
    ),
    /** Returns a presigned URL that you can use to connect to the MLflow UI attached to your tracking server. For more information, see Launch the MLflow UI using a presigned URL. */
    createPresignedMlflowTrackingServerUrl: bindOperation(
      createPresignedMlflowTrackingServerUrlOperation(),
    ),
    /** Returns a URL that you can use to connect to the Jupyter server from a notebook instance. In the SageMaker AI console, when you choose Open next to a notebook instance, SageMaker AI opens a new tab showing the Jupyter server home page from the notebook instance. The console uses this API to get the URL and show the page. */
    createPresignedNotebookInstanceUrl: bindOperation(
      createPresignedNotebookInstanceUrlOperation(),
    ),
    /** Creates a processing job. */
    createProcessingJob: bindOperation(createProcessingJobOperation()),
    /** Creates a machine learning (ML) project. You can create the following types of projects: */
    createProject: bindOperation(createProjectOperation()),
    /** Creates a private space or a space used for real time collaboration in a domain. */
    createSpace: bindOperation(createSpaceOperation()),
    /** Creates a new Amazon SageMaker AI Studio Lifecycle Configuration. */
    createStudioLifecycleConfig: bindOperation(
      createStudioLifecycleConfigOperation(),
    ),
    /** Starts a model training job. After training completes, SageMaker saves the resulting model artifacts to an Amazon S3 location that you specify. */
    createTrainingJob: bindOperation(createTrainingJobOperation()),
    /** Creates a new training plan in SageMaker to reserve compute capacity. */
    createTrainingPlan: bindOperation(createTrainingPlanOperation()),
    /** Creates a training session in Amazon SageMaker. A training session provisions compute resources for fine-tuning a foundation model using Low-Rank Adaptation (LoRA). After the session is created, you can submit training operations and sample inference requests through the Amazon SageMaker Training Session Runtime API. */
    createTrainingSession: bindOperation(createTrainingSessionOperation()),
    /** Starts a transform job. A transform job uses a trained model to get inferences on a dataset and saves these results to an Amazon S3 location that you specify. */
    createTransformJob: bindOperation(createTransformJobOperation()),
    /** Creates an SageMaker trial. A trial is a set of steps called trial components that produce a machine learning model. A trial is part of a single SageMaker experiment. */
    createTrial: bindOperation(createTrialOperation()),
    /** Creates a trial component, which is a stage of a machine learning trial. A trial is composed of one or more trial components. A trial component can be used in multiple trials. */
    createTrialComponent: bindOperation(createTrialComponentOperation()),
    /** Creates a user profile. A user profile represents a single user within a domain, and is the main way to reference a "person" for the purposes of sharing, reporting, and other user-oriented features. This entity is created when a user onboards to a domain. If an administrator invites a person by email or imports them from IAM Identity Center, a user profile is automatically created. A user profile is the primary holder of settings for an individual user and has a reference to the user's private Amazon Elastic File System home directory. */
    createUserProfile: bindOperation(createUserProfileOperation()),
    /** Use this operation to create a workforce. This operation will return an error if a workforce already exists in the Amazon Web Services Region that you specify. You can only create one workforce in each Amazon Web Services Region per Amazon Web Services account. */
    createWorkforce: bindOperation(createWorkforceOperation()),
    /** Creates a new work team for labeling your data. A work team is defined by one or more Amazon Cognito user pools. You must first create the user pools before you can create a work team. */
    createWorkteam: bindOperation(createWorkteamOperation()),
    /** Deletes the specified AI benchmark job. */
    deleteAIBenchmarkJob: bindOperation(deleteAIBenchmarkJobOperation()),
    /** Deletes the specified AI recommendation job. */
    deleteAIRecommendationJob: bindOperation(
      deleteAIRecommendationJobOperation(),
    ),
    /** Deletes the specified AI workload configuration. You cannot delete a configuration that is referenced by an active benchmark job. */
    deleteAIWorkloadConfig: bindOperation(deleteAIWorkloadConfigOperation()),
    /** Deletes an action. */
    deleteAction: bindOperation(deleteActionOperation()),
    /** Removes the specified algorithm from your account. Success means AWS accepted the request. */
    deleteAlgorithm: bindOperation(deleteAlgorithmOperation()),
    /** Used to stop and delete an app. Success means AWS accepted the request. */
    deleteApp: bindOperation(deleteAppOperation()),
    /** Deletes an AppImageConfig. Success means AWS accepted the request. */
    deleteAppImageConfig: bindOperation(deleteAppImageConfigOperation()),
    /** Deletes an artifact. Either ArtifactArn or Source must be specified. */
    deleteArtifact: bindOperation(deleteArtifactOperation()),
    /** Deletes an association. */
    deleteAssociation: bindOperation(deleteAssociationOperation()),
    /** Deletes a candidate and all of its evaluation metrics from a leaderboard. Success means AWS accepted the request. */
    deleteCandidate: bindOperation(deleteCandidateOperation()),
    /** Delete a SageMaker HyperPod cluster. */
    deleteCluster: bindOperation(deleteClusterOperation()),
    /** Deletes an extension from a SageMaker HyperPod cluster. SageMaker HyperPod removes the extension's software from every node in the cluster. While SageMaker HyperPod removes the extension, its status is Deleting. After SageMaker HyperPod removes the extension from all nodes, it no longer appears in ListClusterExtensions, and DescribeClusterExtension returns a ResourceNotFound error. */
    deleteClusterExtension: bindOperation(deleteClusterExtensionOperation()),
    /** Deletes the cluster policy of the cluster. Success means AWS accepted the request. */
    deleteClusterSchedulerConfig: bindOperation(
      deleteClusterSchedulerConfigOperation(),
    ),
    /** Deletes the specified Git repository from your account. Success means AWS accepted the request. */
    deleteCodeRepository: bindOperation(deleteCodeRepositoryOperation()),
    /** Deletes the specified compilation job. This action deletes only the compilation job resource in Amazon SageMaker AI. It doesn't delete other resources that are related to that job, such as the model artifacts that the job creates, the compilation logs in CloudWatch, the compiled model, or the IAM role. Success means AWS accepted the request. */
    deleteCompilationJob: bindOperation(deleteCompilationJobOperation()),
    /** Deletes the compute allocation from the cluster. Success means AWS accepted the request. */
    deleteComputeQuota: bindOperation(deleteComputeQuotaOperation()),
    /** Deletes an context. */
    deleteContext: bindOperation(deleteContextOperation()),
    /** Deletes a data quality monitoring job definition. Success means AWS accepted the request. */
    deleteDataQualityJobDefinition: bindOperation(
      deleteDataQualityJobDefinitionOperation(),
    ),
    /** Deletes a fleet. Success means AWS accepted the request. */
    deleteDeviceFleet: bindOperation(deleteDeviceFleetOperation()),
    /** Used to delete a domain. If you onboarded with IAM mode, you will need to delete your domain to onboard again using IAM Identity Center. Use with caution. All of the members of the domain will lose access to their EFS volume, including data, notebooks, and other artifacts. Success means AWS accepted the request. */
    deleteDomain: bindOperation(deleteDomainOperation()),
    /** Deletes an edge deployment plan if (and only if) all the stages in the plan are inactive or there are no stages in the plan. Success means AWS accepted the request. */
    deleteEdgeDeploymentPlan: bindOperation(
      deleteEdgeDeploymentPlanOperation(),
    ),
    /** Delete a stage in an edge deployment plan if (and only if) the stage is inactive. Success means AWS accepted the request. */
    deleteEdgeDeploymentStage: bindOperation(
      deleteEdgeDeploymentStageOperation(),
    ),
    /** Deletes an endpoint. SageMaker frees up all of the resources that were deployed when the endpoint was created. Success means AWS accepted the request. */
    deleteEndpoint: bindOperation(deleteEndpointOperation()),
    /** Deletes an endpoint configuration. The DeleteEndpointConfig API deletes only the specified configuration. It does not delete endpoints created using the configuration. Success means AWS accepted the request. */
    deleteEndpointConfig: bindOperation(deleteEndpointConfigOperation()),
    /** Deletes the resource-based policy that is attached to an endpoint. After you delete the policy, other accounts can no longer send requests to the endpoint through an inference router. The endpoint continues to serve requests from your account. If the endpoint doesn't have a policy, the operation succeeds. Success means AWS accepted the request. */
    deleteEndpointPolicy: bindOperation(deleteEndpointPolicyOperation()),
    /** Deletes an SageMaker experiment. All trials associated with the experiment must be deleted first. Use the ListTrials API to get a list of the trials associated with the experiment. */
    deleteExperiment: bindOperation(deleteExperimentOperation()),
    /** Delete the FeatureGroup and any data that was written to the OnlineStore of the FeatureGroup. Data cannot be accessed from the OnlineStore immediately after DeleteFeatureGroup is called. Success means AWS accepted the request. */
    deleteFeatureGroup: bindOperation(deleteFeatureGroupOperation()),
    /** Deletes the specified flow definition. Success means AWS accepted the request. */
    deleteFlowDefinition: bindOperation(deleteFlowDefinitionOperation()),
    /** Delete a global inference gateway and its member inference gateways, which are then free to join another global inference gateway. Asynchronous: the global inference gateway is DELETING while its managed endpoint resources are torn down; poll DescribeGlobalInferenceGateway until it returns ResourceNotFound. Does not touch the customer's clusters. Idempotent: a Delete whose Identifier matches no global inference gateway succeeds and echoes what the Identifier says (Arn and Id for an ARN or Id, Name for a name). */
    deleteGlobalInferenceGateway: bindOperation(
      deleteGlobalInferenceGatewayOperation(),
    ),
    /** Delete a hub. Success means AWS accepted the request. */
    deleteHub: bindOperation(deleteHubOperation()),
    /** Delete the contents of a hub. Success means AWS accepted the request. */
    deleteHubContent: bindOperation(deleteHubContentOperation()),
    /** Delete a hub content reference in order to remove a model from a private hub. Success means AWS accepted the request. */
    deleteHubContentReference: bindOperation(
      deleteHubContentReferenceOperation(),
    ),
    /** Use this operation to delete a human task user interface (worker task template). Success means AWS accepted the request. */
    deleteHumanTaskUi: bindOperation(deleteHumanTaskUiOperation()),
    /** Deletes a hyperparameter tuning job. The DeleteHyperParameterTuningJob API deletes only the tuning job entry that was created in SageMaker when you called the CreateHyperParameterTuningJob API. It does not delete training jobs, artifacts, or the IAM role that you specified when creating the model. Success means AWS accepted the request. */
    deleteHyperParameterTuningJob: bindOperation(
      deleteHyperParameterTuningJobOperation(),
    ),
    /** Deletes a SageMaker AI image and all versions of the image. The container images aren't deleted. Success means AWS accepted the request. */
    deleteImage: bindOperation(deleteImageOperation()),
    /** Deletes a version of a SageMaker AI image. The container image the version represents isn't deleted. Success means AWS accepted the request. */
    deleteImageVersion: bindOperation(deleteImageVersionOperation()),
    /** Deletes an inference component. Success means AWS accepted the request. */
    deleteInferenceComponent: bindOperation(
      deleteInferenceComponentOperation(),
    ),
    /** Deletes an inference experiment. */
    deleteInferenceExperiment: bindOperation(
      deleteInferenceExperimentOperation(),
    ),
    /** Deletes an inference router. The endpoints and inference components that the router sends requests to aren't deleted. Success means AWS accepted the request. */
    deleteInferenceRouter: bindOperation(deleteInferenceRouterOperation()),
    /** Deletes a job. This operation is idempotent. If the job is currently running, you must stop it before deleting it by calling StopJob. Success means AWS accepted the request. */
    deleteJob: bindOperation(deleteJobOperation()),
    /** Deletes a leaderboard and its tags. Success means AWS accepted the request. */
    deleteLeaderboard: bindOperation(deleteLeaderboardOperation()),
    /** Deletes an MLflow App. */
    deleteMlflowApp: bindOperation(deleteMlflowAppOperation()),
    /** Deletes an MLflow Tracking Server. For more information, see Clean up MLflow resources. */
    deleteMlflowTrackingServer: bindOperation(
      deleteMlflowTrackingServerOperation(),
    ),
    /** Deletes a model. The DeleteModel API deletes only the model entry that was created in SageMaker when you called the CreateModel API. It does not delete model artifacts, inference code, or the IAM role that you specified when creating the model. Success means AWS accepted the request. */
    deleteModel: bindOperation(deleteModelOperation()),
    /** Deletes an Amazon SageMaker AI model bias job definition. Success means AWS accepted the request. */
    deleteModelBiasJobDefinition: bindOperation(
      deleteModelBiasJobDefinitionOperation(),
    ),
    /** Deletes an Amazon SageMaker Model Card. Success means AWS accepted the request. */
    deleteModelCard: bindOperation(deleteModelCardOperation()),
    /** Deletes an Amazon SageMaker AI model explainability job definition. Success means AWS accepted the request. */
    deleteModelExplainabilityJobDefinition: bindOperation(
      deleteModelExplainabilityJobDefinitionOperation(),
    ),
    /** Deletes a model monitor configuration. You identify the configuration by its name or Amazon Resource Name (ARN). Deletion is asynchronous: the status of the configuration changes to Deleting, and SageMaker AI removes the configuration when deletion completes. The response is empty. Success means AWS accepted the request. */
    deleteModelMonitorConfig: bindOperation(
      deleteModelMonitorConfigOperation(),
    ),
    /** Deletes a model package. Success means AWS accepted the request. */
    deleteModelPackage: bindOperation(deleteModelPackageOperation()),
    /** Deletes the specified model group. Success means AWS accepted the request. */
    deleteModelPackageGroup: bindOperation(deleteModelPackageGroupOperation()),
    /** Deletes a model group resource policy. Success means AWS accepted the request. */
    deleteModelPackageGroupPolicy: bindOperation(
      deleteModelPackageGroupPolicyOperation(),
    ),
    /** Deletes the secified model quality monitoring job definition. Success means AWS accepted the request. */
    deleteModelQualityJobDefinition: bindOperation(
      deleteModelQualityJobDefinitionOperation(),
    ),
    /** Deletes a monitoring schedule. Also stops the schedule had not already been stopped. This does not delete the job execution history of the monitoring schedule. Success means AWS accepted the request. */
    deleteMonitoringSchedule: bindOperation(
      deleteMonitoringScheduleOperation(),
    ),
    /** Deletes an SageMaker AI notebook instance. Before you can delete a notebook instance, you must call the StopNotebookInstance API. Success means AWS accepted the request. */
    deleteNotebookInstance: bindOperation(deleteNotebookInstanceOperation()),
    /** Deletes a notebook instance lifecycle configuration. Success means AWS accepted the request. */
    deleteNotebookInstanceLifecycleConfig: bindOperation(
      deleteNotebookInstanceLifecycleConfigOperation(),
    ),
    /** Deletes an optimization job. Success means AWS accepted the request. */
    deleteOptimizationJob: bindOperation(deleteOptimizationJobOperation()),
    /** Deletes a SageMaker Partner AI App. */
    deletePartnerApp: bindOperation(deletePartnerAppOperation()),
    /** Deletes a pipeline if there are no running instances of the pipeline. To delete a pipeline, you must stop all running instances of the pipeline using the StopPipelineExecution API. When you delete a pipeline, all instances of the pipeline are deleted. */
    deletePipeline: bindOperation(deletePipelineOperation()),
    /** Deletes a processing job. After Amazon SageMaker deletes a processing job, all of the metadata for the processing job is lost. You can delete only processing jobs that are in a terminal state (Stopped, Failed, or Completed). You cannot delete a job that is in the InProgress or Stopping state. After deleting the job, you can reuse its name to create another processing job. Success means AWS accepted the request. */
    deleteProcessingJob: bindOperation(deleteProcessingJobOperation()),
    /** Delete the specified project. Success means AWS accepted the request. */
    deleteProject: bindOperation(deleteProjectOperation()),
    /** Used to delete a space. Success means AWS accepted the request. */
    deleteSpace: bindOperation(deleteSpaceOperation()),
    /** Deletes the Amazon SageMaker AI Studio Lifecycle Configuration. In order to delete the Lifecycle Configuration, there must be no running apps using the Lifecycle Configuration. You must also remove the Lifecycle Configuration from UserSettings in all Domains and UserProfiles. Success means AWS accepted the request. */
    deleteStudioLifecycleConfig: bindOperation(
      deleteStudioLifecycleConfigOperation(),
    ),
    /** Deletes the specified tags from an SageMaker resource. Success means AWS accepted the request. */
    deleteTags: bindOperation(deleteTagsOperation()),
    /** Deletes a training job. After SageMaker deletes a training job, all of the metadata for the training job is lost. You can delete only training jobs that are in a terminal state (Stopped, Failed, or Completed) and don't retain an Available managed warm pool. You cannot delete a job that is in the InProgress or Stopping state. After deleting the job, you can reuse its name to create another training job. Success means AWS accepted the request. */
    deleteTrainingJob: bindOperation(deleteTrainingJobOperation()),
    /** Deletes a training session. You must stop a running session before deleting it. Use the StopTrainingSession operation to stop the session first. Success means AWS accepted the request. */
    deleteTrainingSession: bindOperation(deleteTrainingSessionOperation()),
    /** Deletes the specified trial. All trial components that make up the trial must be deleted first. Use the DescribeTrialComponent API to get the list of trial components. */
    deleteTrial: bindOperation(deleteTrialOperation()),
    /** Deletes the specified trial component. A trial component must be disassociated from all trials before the trial component can be deleted. To disassociate a trial component from a trial, call the DisassociateTrialComponent API. */
    deleteTrialComponent: bindOperation(deleteTrialComponentOperation()),
    /** Deletes a user profile. When a user profile is deleted, the user loses access to their EFS volume, including data, notebooks, and other artifacts. Success means AWS accepted the request. */
    deleteUserProfile: bindOperation(deleteUserProfileOperation()),
    /** Use this operation to delete a workforce. Success means AWS accepted the request. */
    deleteWorkforce: bindOperation(deleteWorkforceOperation()),
    /** Deletes an existing work team. This operation can't be undone. */
    deleteWorkteam: bindOperation(deleteWorkteamOperation()),
    /** Deregisters the specified devices. After you deregister a device, you will need to re-register the devices. Success means AWS accepted the request. */
    deregisterDevices: bindOperation(deregisterDevicesOperation()),
    /** Returns details of an AI benchmark job, including its status, configuration, target endpoint, and timing information. */
    describeAIBenchmarkJob: bindOperation(describeAIBenchmarkJobOperation()),
    /** Returns details of an AI recommendation job, including its status, model source, performance targets, optimization recommendations, and deployment configurations. */
    describeAIRecommendationJob: bindOperation(
      describeAIRecommendationJobOperation(),
    ),
    /** Returns details of an AI workload configuration, including the dataset configuration, benchmark tool settings, tags, and creation time. */
    describeAIWorkloadConfig: bindOperation(
      describeAIWorkloadConfigOperation(),
    ),
    /** Describes an action. */
    describeAction: bindOperation(describeActionOperation()),
    /** Returns a description of the specified algorithm that is in your account. */
    describeAlgorithm: bindOperation(describeAlgorithmOperation()),
    /** Describes the app. */
    describeApp: bindOperation(describeAppOperation()),
    /** Describes an AppImageConfig. */
    describeAppImageConfig: bindOperation(describeAppImageConfigOperation()),
    /** Describes an artifact. */
    describeArtifact: bindOperation(describeArtifactOperation()),
    /** Returns information about an AutoML job created by calling CreateAutoMLJob. */
    describeAutoMLJob: bindOperation(describeAutoMLJobOperation()),
    /** Returns information about an AutoML job created by calling CreateAutoMLJobV2 or CreateAutoMLJob. */
    describeAutoMLJobV2: bindOperation(describeAutoMLJobV2Operation()),
    /** Returns details about a SageMaker Capacity Reservation, such as its instance type, instance count, Availability Zone, and start and end times. */
    describeCapacityReservation: bindOperation(
      describeCapacityReservationOperation(),
    ),
    /** Retrieves information of a SageMaker HyperPod cluster. */
    describeCluster: bindOperation(describeClusterOperation()),
    /** Retrieves detailed information about a specific event for a given HyperPod cluster. This functionality is only supported when the NodeProvisioningMode is set to Continuous. */
    describeClusterEvent: bindOperation(describeClusterEventOperation()),
    /** Retrieves information about an extension installed on a SageMaker HyperPod cluster. The information includes the extension's version, configuration, and status, and a summary of how many cluster nodes are running the current version and configuration of the extension. If the extension has problems on some nodes, the response also lists the problems and how many nodes each one affects. */
    describeClusterExtension: bindOperation(
      describeClusterExtensionOperation(),
    ),
    /** Retrieves information of a node (also called a instance interchangeably) of a SageMaker HyperPod cluster. */
    describeClusterNode: bindOperation(describeClusterNodeOperation()),
    /** Retrieves detailed information about a specific operation for a given HyperPod cluster, such as a scaling operation or a deep health check. Use the OperationId returned by the ListClusterOperations operation to identify the operation to describe. */
    describeClusterOperation: bindOperation(
      describeClusterOperationOperation(),
    ),
    /** Description of the cluster policy. This policy is used for task prioritization and fair-share allocation. This helps prioritize critical workloads and distributes idle compute across entities. */
    describeClusterSchedulerConfig: bindOperation(
      describeClusterSchedulerConfigOperation(),
    ),
    /** Gets details about the specified Git repository. */
    describeCodeRepository: bindOperation(describeCodeRepositoryOperation()),
    /** Returns information about a model compilation job. */
    describeCompilationJob: bindOperation(describeCompilationJobOperation()),
    /** Description of the compute allocation definition. */
    describeComputeQuota: bindOperation(describeComputeQuotaOperation()),
    /** Describes a context. */
    describeContext: bindOperation(describeContextOperation()),
    /** Gets the details of a data quality monitoring job definition. */
    describeDataQualityJobDefinition: bindOperation(
      describeDataQualityJobDefinitionOperation(),
    ),
    /** Describes the device. */
    describeDevice: bindOperation(describeDeviceOperation()),
    /** A description of the fleet the device belongs to. */
    describeDeviceFleet: bindOperation(describeDeviceFleetOperation()),
    /** The description of the domain. */
    describeDomain: bindOperation(describeDomainOperation()),
    /** Describes an edge deployment plan with deployment status per stage. */
    describeEdgeDeploymentPlan: bindOperation(
      describeEdgeDeploymentPlanOperation(),
    ),
    /** A description of edge packaging jobs. */
    describeEdgePackagingJob: bindOperation(
      describeEdgePackagingJobOperation(),
    ),
    /** Returns the description of an endpoint. */
    describeEndpoint: bindOperation(describeEndpointOperation()),
    /** Returns the description of an endpoint configuration created using the CreateEndpointConfig API. */
    describeEndpointConfig: bindOperation(describeEndpointConfigOperation()),
    /** Provides a list of an experiment's properties. */
    describeExperiment: bindOperation(describeExperimentOperation()),
    /** Use this operation to describe a FeatureGroup. The response includes information on the creation time, FeatureGroup name, the unique identifier for each FeatureGroup, and more. */
    describeFeatureGroup: bindOperation(describeFeatureGroupOperation()),
    /** Shows the metadata for a feature within a feature group. */
    describeFeatureMetadata: bindOperation(describeFeatureMetadataOperation()),
    /** Returns information about the specified flow definition. */
    describeFlowDefinition: bindOperation(describeFlowDefinitionOperation()),
    /** Retrieves information about a global inference gateway, including its status, endpoints, and routing configuration. To list the in-cluster inference gateways of the global inference gateway, use ListInferenceGateways. To read the tags of the global inference gateway, use ListTags. */
    describeGlobalInferenceGateway: bindOperation(
      describeGlobalInferenceGatewayOperation(),
    ),
    /** Describes a hub. */
    describeHub: bindOperation(describeHubOperation()),
    /** Describe the content of a hub. */
    describeHubContent: bindOperation(describeHubContentOperation()),
    /** Returns information about the requested human task user interface (worker task template). */
    describeHumanTaskUi: bindOperation(describeHumanTaskUiOperation()),
    /** Returns a description of a hyperparameter tuning job, depending on the fields selected. These fields can include the name, Amazon Resource Name (ARN), job status of your tuning job and more. */
    describeHyperParameterTuningJob: bindOperation(
      describeHyperParameterTuningJobOperation(),
    ),
    /** Describes a SageMaker AI image. */
    describeImage: bindOperation(describeImageOperation()),
    /** Describes a version of a SageMaker AI image. */
    describeImageVersion: bindOperation(describeImageVersionOperation()),
    /** Returns information about an inference component. */
    describeInferenceComponent: bindOperation(
      describeInferenceComponentOperation(),
    ),
    /** Returns details about an inference experiment. */
    describeInferenceExperiment: bindOperation(
      describeInferenceExperimentOperation(),
    ),
    /** Provides the results of the Inference Recommender job. One or more recommendation jobs are returned. */
    describeInferenceRecommendationsJob: bindOperation(
      describeInferenceRecommendationsJobOperation(),
    ),
    /** Returns information about an inference router, including the routing status of each destination. */
    describeInferenceRouter: bindOperation(describeInferenceRouterOperation()),
    /** Returns detailed information about a job, including its current status, secondary status, configuration, and timestamps. Use SecondaryStatus for granular progress tracking and SecondaryStatusTransitions to see the full history of status changes with timestamps. */
    describeJob: bindOperation(describeJobOperation()),
    /** Returns the JSON schema for a specified job category and schema version. Use this schema to validate your JobConfigDocument before calling CreateJob. If you don't specify a schema version, the latest version is returned. The schema defines required fields, allowed values, and constraints for the job configuration. */
    describeJobSchemaVersion: bindOperation(
      describeJobSchemaVersionOperation(),
    ),
    /** Gets information about a labeling job. */
    describeLabelingJob: bindOperation(describeLabelingJobOperation()),
    /** Provides a list of properties for the requested lineage group. For more information, see Cross-Account Lineage Tracking in the Amazon SageMaker Developer Guide. */
    describeLineageGroup: bindOperation(describeLineageGroupOperation()),
    /** Returns information about an MLflow App. */
    describeMlflowApp: bindOperation(describeMlflowAppOperation()),
    /** Returns information about an MLflow Tracking Server. */
    describeMlflowTrackingServer: bindOperation(
      describeMlflowTrackingServerOperation(),
    ),
    /** Describes a model that you created using the CreateModel API. */
    describeModel: bindOperation(describeModelOperation()),
    /** Returns a description of a model bias job definition. */
    describeModelBiasJobDefinition: bindOperation(
      describeModelBiasJobDefinitionOperation(),
    ),
    /** Describes the content, creation time, and security configuration of an Amazon SageMaker Model Card. */
    describeModelCard: bindOperation(describeModelCardOperation()),
    /** Describes an Amazon SageMaker Model Card export job. */
    describeModelCardExportJob: bindOperation(
      describeModelCardExportJobOperation(),
    ),
    /** Returns a description of a model explainability job definition. */
    describeModelExplainabilityJobDefinition: bindOperation(
      describeModelExplainabilityJobDefinitionOperation(),
    ),
    /** Returns a description of the specified model package, which is used to create SageMaker models or list them on Amazon Web Services Marketplace. */
    describeModelPackage: bindOperation(describeModelPackageOperation()),
    /** Gets a description for the specified model group. */
    describeModelPackageGroup: bindOperation(
      describeModelPackageGroupOperation(),
    ),
    /** Returns a description of a model quality job definition. */
    describeModelQualityJobDefinition: bindOperation(
      describeModelQualityJobDefinitionOperation(),
    ),
    /** Describes the schedule for a monitoring job. */
    describeMonitoringSchedule: bindOperation(
      describeMonitoringScheduleOperation(),
    ),
    /** Returns information about a notebook instance. */
    describeNotebookInstance: bindOperation(
      describeNotebookInstanceOperation(),
    ),
    /** Returns a description of a notebook instance lifecycle configuration. */
    describeNotebookInstanceLifecycleConfig: bindOperation(
      describeNotebookInstanceLifecycleConfigOperation(),
    ),
    /** Provides the properties of the specified optimization job. */
    describeOptimizationJob: bindOperation(describeOptimizationJobOperation()),
    /** Gets information about a SageMaker Partner AI App. */
    describePartnerApp: bindOperation(describePartnerAppOperation()),
    /** Describes the details of a pipeline. */
    describePipeline: bindOperation(describePipelineOperation()),
    /** Describes the details of an execution's pipeline definition. */
    describePipelineDefinitionForExecution: bindOperation(
      describePipelineDefinitionForExecutionOperation(),
    ),
    /** Describes the details of a pipeline execution. */
    describePipelineExecution: bindOperation(
      describePipelineExecutionOperation(),
    ),
    /** Returns a description of a processing job. */
    describeProcessingJob: bindOperation(describeProcessingJobOperation()),
    /** Describes the details of a project. */
    describeProject: bindOperation(describeProjectOperation()),
    /** Retrieves details about a reserved capacity. */
    describeReservedCapacity: bindOperation(
      describeReservedCapacityOperation(),
    ),
    /** Returns the resources in your account that are associated with a SageMaker Capacity Reservation and the status of each association. Resources include SageMaker AI HyperPod clusters and SageMaker AI endpoints. This call returns one page. Use describeResourceAssociationsPages to read subsequent pages. */
    describeResourceAssociations: bindOperation(
      describeResourceAssociationsOperationDefinition,
    ),
    /** Describes the space. */
    describeSpace: bindOperation(describeSpaceOperation()),
    /** Describes the Amazon SageMaker AI Studio Lifecycle Configuration. */
    describeStudioLifecycleConfig: bindOperation(
      describeStudioLifecycleConfigOperation(),
    ),
    /** Gets information about a work team provided by a vendor. It returns details about the subscription with a vendor in the Amazon Web Services Marketplace. */
    describeSubscribedWorkteam: bindOperation(
      describeSubscribedWorkteamOperation(),
    ),
    /** Returns information about a training job. */
    describeTrainingJob: bindOperation(describeTrainingJobOperation()),
    /** Retrieves detailed information about a specific training plan. */
    describeTrainingPlan: bindOperation(describeTrainingPlanOperation()),
    /** Retrieves the extension history for a specified training plan. The response includes details about each extension, such as the offering ID, start and end dates, status, payment status, and cost information. This call returns one page. Use describeTrainingPlanExtensionHistoryPages to read subsequent pages. */
    describeTrainingPlanExtensionHistory: bindOperation(
      describeTrainingPlanExtensionHistoryOperationDefinition,
    ),
    /** Retrieves detailed information about a training session, including its current status, model configuration, Low-Rank Adaptation (LoRA) parameters, and timestamps. */
    describeTrainingSession: bindOperation(describeTrainingSessionOperation()),
    /** Returns information about a transform job. */
    describeTransformJob: bindOperation(describeTransformJobOperation()),
    /** Provides a list of a trial's properties. */
    describeTrial: bindOperation(describeTrialOperation()),
    /** Provides a list of a trials component's properties. */
    describeTrialComponent: bindOperation(describeTrialComponentOperation()),
    /** Describes a user profile. For more information, see CreateUserProfile. */
    describeUserProfile: bindOperation(describeUserProfileOperation()),
    /** Lists private workforce information, including workforce name, Amazon Resource Name (ARN), and, if applicable, allowed IP address ranges (CIDRs). Allowable IP address ranges are the IP addresses that workers can use to access tasks. */
    describeWorkforce: bindOperation(describeWorkforceOperation()),
    /** Gets information about a specific work team. You can see information such as the creation date, the last updated date, membership information, and the work team's Amazon Resource Name (ARN). */
    describeWorkteam: bindOperation(describeWorkteamOperation()),
    /** Detaches your Amazon Elastic Block Store (Amazon EBS) volume from a node in your EKS orchestrated SageMaker HyperPod cluster. */
    detachClusterNodeVolume: bindOperation(detachClusterNodeVolumeOperation()),
    /** Disables using Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects. Success means AWS accepted the request. */
    disableSagemakerServicecatalogPortfolio: bindOperation(
      disableSagemakerServicecatalogPortfolioOperation(),
    ),
    /** Disassociates a trial component from a trial. This doesn't effect other trials the component is associated with. Before you can delete a component, you must disassociate the component from all trials it is associated with. To associate a trial component with a trial, call the AssociateTrialComponent API. */
    disassociateTrialComponent: bindOperation(
      disassociateTrialComponentOperation(),
    ),
    /** Enables using Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects. Success means AWS accepted the request. */
    enableSagemakerServicecatalogPortfolio: bindOperation(
      enableSagemakerServicecatalogPortfolioOperation(),
    ),
    /** Extends an existing training plan by purchasing an extension offering. This allows you to add additional compute capacity time to your training plan without creating a new plan or reconfiguring your workloads. */
    extendTrainingPlan: bindOperation(extendTrainingPlanOperation()),
    /** Returns information about a candidate on a leaderboard, including all of its evaluation metrics. */
    getCandidate: bindOperation(getCandidateOperation()),
    /** Returns the number of instances in use from a SageMaker Capacity Reservation, for each account that uses them. This call returns one page. Use getCapacityReservationUsagePages to read subsequent pages. */
    getCapacityReservationUsage: bindOperation(
      getCapacityReservationUsageOperationDefinition,
    ),
    /** Describes a fleet. */
    getDeviceFleetReport: bindOperation(getDeviceFleetReportOperation()),
    /** Returns the resource-based policy that is attached to an endpoint. If the endpoint doesn't have a policy, you get a ValidationException. */
    getEndpointPolicy: bindOperation(getEndpointPolicyOperation()),
    /** Returns information about a leaderboard. */
    getLeaderboard: bindOperation(getLeaderboardOperation()),
    /** The resource policy for the lineage group. */
    getLineageGroupPolicy: bindOperation(getLineageGroupPolicyOperation()),
    /** Returns information about a model monitor configuration. You identify the configuration by its name or Amazon Resource Name (ARN). */
    getModelMonitorConfig: bindOperation(getModelMonitorConfigOperation()),
    /** Returns information about one execution of a model monitor configuration. You identify the execution by the name or Amazon Resource Name (ARN) of the configuration and the time that the execution was scheduled to run. */
    getModelMonitorExecution: bindOperation(
      getModelMonitorExecutionOperation(),
    ),
    /** Gets a resource policy that manages access for a model group. For information about resource policies, see Identity-based policies and resource-based policies in the Amazon Web Services Identity and Access Management User Guide.. */
    getModelPackageGroupPolicy: bindOperation(
      getModelPackageGroupPolicyOperation(),
    ),
    /** Gets the status of Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects. */
    getSagemakerServicecatalogPortfolioStatus: bindOperation(
      getSagemakerServicecatalogPortfolioStatusOperation(),
    ),
    /** Starts an Amazon SageMaker Inference Recommender autoscaling recommendation job. Returns recommendations for autoscaling policies that you can apply to your SageMaker endpoint. */
    getScalingConfigurationRecommendation: bindOperation(
      getScalingConfigurationRecommendationOperation(),
    ),
    /** An auto-complete API for the search functionality in the SageMaker console. It returns suggestions of possible matches for the property name to use in Search queries. Provides suggestions for HyperParameters, Tags, and Metrics. */
    getSearchSuggestions: bindOperation(getSearchSuggestionsOperation()),
    /** Import hub content. */
    importHubContent: bindOperation(importHubContentOperation()),
    /** Returns a list of AI benchmark jobs in your account. You can filter the results by name, status, and creation time, and sort the results. The response is paginated. This call returns one page. Use listAIBenchmarkJobsPages to read subsequent pages. */
    listAIBenchmarkJobs: bindOperation(listAIBenchmarkJobsOperationDefinition),
    /** Returns a list of AI recommendation jobs in your account. You can filter the results by name, status, and creation time, and sort the results. The response is paginated. This call returns one page. Use listAIRecommendationJobsPages to read subsequent pages. */
    listAIRecommendationJobs: bindOperation(
      listAIRecommendationJobsOperationDefinition,
    ),
    /** Returns a list of AI workload configurations in your account. You can filter the results by name and creation time, and sort the results. The response is paginated. This call returns one page. Use listAIWorkloadConfigsPages to read subsequent pages. */
    listAIWorkloadConfigs: bindOperation(
      listAIWorkloadConfigsOperationDefinition,
    ),
    /** Lists the actions in your account and their properties. This call returns one page. Use listActionsPages to read subsequent pages. */
    listActions: bindOperation(listActionsOperationDefinition),
    /** Lists the machine learning algorithms that have been created. This call returns one page. Use listAlgorithmsPages to read subsequent pages. */
    listAlgorithms: bindOperation(listAlgorithmsOperationDefinition),
    /** Lists the aliases of a specified image or image version. This call returns one page. Use listAliasesPages to read subsequent pages. */
    listAliases: bindOperation(listAliasesOperationDefinition),
    /** Lists the AppImageConfigs in your account and their properties. The list can be filtered by creation time or modified time, and whether the AppImageConfig name contains a specified string. This call returns one page. Use listAppImageConfigsPages to read subsequent pages. */
    listAppImageConfigs: bindOperation(listAppImageConfigsOperationDefinition),
    /** Lists apps. This call returns one page. Use listAppsPages to read subsequent pages. */
    listApps: bindOperation(listAppsOperationDefinition),
    /** Lists the artifacts in your account and their properties. This call returns one page. Use listArtifactsPages to read subsequent pages. */
    listArtifacts: bindOperation(listArtifactsOperationDefinition),
    /** Lists the associations in your account and their properties. This call returns one page. Use listAssociationsPages to read subsequent pages. */
    listAssociations: bindOperation(listAssociationsOperationDefinition),
    /** Request a list of jobs. This call returns one page. Use listAutoMLJobsPages to read subsequent pages. */
    listAutoMLJobs: bindOperation(listAutoMLJobsOperationDefinition),
    /** Lists the candidates on a leaderboard. You can filter the candidates by dataset or by evaluation criteria, and sort them by creation time or by a metric. This call returns one page. Use listCandidatesPages to read subsequent pages. */
    listCandidates: bindOperation(listCandidatesOperationDefinition),
    /** List the candidates created for the job. This call returns one page. Use listCandidatesForAutoMLJobPages to read subsequent pages. */
    listCandidatesForAutoMLJob: bindOperation(
      listCandidatesForAutoMLJobOperationDefinition,
    ),
    /** Lists the SageMaker Capacity Reservations in your account. This call returns one page. Use listCapacityReservationsPages to read subsequent pages. */
    listCapacityReservations: bindOperation(
      listCapacityReservationsOperationDefinition,
    ),
    /** Retrieves a list of event summaries for a specified HyperPod cluster. The operation supports filtering, sorting, and pagination of results. This functionality is only supported when the NodeProvisioningMode is set to Continuous. This call returns one page. Use listClusterEventsPages to read subsequent pages. */
    listClusterEvents: bindOperation(listClusterEventsOperationDefinition),
    /** Lists the versions of an extension that you can install on a SageMaker HyperPod cluster, from the highest version to the lowest. Use a version from this list as the ExtensionVersion in CreateClusterExtension or UpdateClusterExtension. This call returns one page. Use listClusterExtensionVersionsPages to read subsequent pages. */
    listClusterExtensionVersions: bindOperation(
      listClusterExtensionVersionsOperationDefinition,
    ),
    /** Lists the extensions installed on a SageMaker HyperPod cluster. This call returns one page. Use listClusterExtensionsPages to read subsequent pages. */
    listClusterExtensions: bindOperation(
      listClusterExtensionsOperationDefinition,
    ),
    /** Retrieves the list of instances (also called nodes interchangeably) in a SageMaker HyperPod cluster. This call returns one page. Use listClusterNodesPages to read subsequent pages. */
    listClusterNodes: bindOperation(listClusterNodesOperationDefinition),
    /** Retrieves a list of operation summaries for a specified HyperPod cluster, such as scaling operations and deep health checks. The operation supports filtering, sorting, and pagination of results. This call returns one page. Use listClusterOperationsPages to read subsequent pages. */
    listClusterOperations: bindOperation(
      listClusterOperationsOperationDefinition,
    ),
    /** List the cluster policy configurations. This call returns one page. Use listClusterSchedulerConfigsPages to read subsequent pages. */
    listClusterSchedulerConfigs: bindOperation(
      listClusterSchedulerConfigsOperationDefinition,
    ),
    /** Retrieves the list of SageMaker HyperPod clusters. This call returns one page. Use listClustersPages to read subsequent pages. */
    listClusters: bindOperation(listClustersOperationDefinition),
    /** Gets a list of the Git repositories in your account. This call returns one page. Use listCodeRepositoriesPages to read subsequent pages. */
    listCodeRepositories: bindOperation(
      listCodeRepositoriesOperationDefinition,
    ),
    /** Lists model compilation jobs that satisfy various filters. This call returns one page. Use listCompilationJobsPages to read subsequent pages. */
    listCompilationJobs: bindOperation(listCompilationJobsOperationDefinition),
    /** List the resource allocation definitions. This call returns one page. Use listComputeQuotasPages to read subsequent pages. */
    listComputeQuotas: bindOperation(listComputeQuotasOperationDefinition),
    /** Lists the contexts in your account and their properties. This call returns one page. Use listContextsPages to read subsequent pages. */
    listContexts: bindOperation(listContextsOperationDefinition),
    /** Lists the data quality job definitions in your account. This call returns one page. Use listDataQualityJobDefinitionsPages to read subsequent pages. */
    listDataQualityJobDefinitions: bindOperation(
      listDataQualityJobDefinitionsOperationDefinition,
    ),
    /** Returns a list of devices in the fleet. This call returns one page. Use listDeviceFleetsPages to read subsequent pages. */
    listDeviceFleets: bindOperation(listDeviceFleetsOperationDefinition),
    /** A list of devices. This call returns one page. Use listDevicesPages to read subsequent pages. */
    listDevices: bindOperation(listDevicesOperationDefinition),
    /** Lists the domains. This call returns one page. Use listDomainsPages to read subsequent pages. */
    listDomains: bindOperation(listDomainsOperationDefinition),
    /** Lists all edge deployment plans. This call returns one page. Use listEdgeDeploymentPlansPages to read subsequent pages. */
    listEdgeDeploymentPlans: bindOperation(
      listEdgeDeploymentPlansOperationDefinition,
    ),
    /** Returns a list of edge packaging jobs. This call returns one page. Use listEdgePackagingJobsPages to read subsequent pages. */
    listEdgePackagingJobs: bindOperation(
      listEdgePackagingJobsOperationDefinition,
    ),
    /** Lists endpoint configurations. This call returns one page. Use listEndpointConfigsPages to read subsequent pages. */
    listEndpointConfigs: bindOperation(listEndpointConfigsOperationDefinition),
    /** Lists endpoints. This call returns one page. Use listEndpointsPages to read subsequent pages. */
    listEndpoints: bindOperation(listEndpointsOperationDefinition),
    /** Lists all the experiments in your account. The list can be filtered to show only experiments that were created in a specific time range. The list can be sorted by experiment name or creation time. This call returns one page. Use listExperimentsPages to read subsequent pages. */
    listExperiments: bindOperation(listExperimentsOperationDefinition),
    /** List FeatureGroups based on given filter and order. This call returns one page. Use listFeatureGroupsPages to read subsequent pages. */
    listFeatureGroups: bindOperation(listFeatureGroupsOperationDefinition),
    /** Returns information about the flow definitions in your account. This call returns one page. Use listFlowDefinitionsPages to read subsequent pages. */
    listFlowDefinitions: bindOperation(listFlowDefinitionsOperationDefinition),
    /** Lists summaries of the global inference gateways in your account. You can filter the results by status. This call returns one page. Use listGlobalInferenceGatewaysPages to read subsequent pages. */
    listGlobalInferenceGateways: bindOperation(
      listGlobalInferenceGatewaysOperationDefinition,
    ),
    /** List hub content versions. */
    listHubContentVersions: bindOperation(listHubContentVersionsOperation()),
    /** List the contents of a hub. */
    listHubContents: bindOperation(listHubContentsOperation()),
    /** List all existing hubs. */
    listHubs: bindOperation(listHubsOperation()),
    /** Returns information about the human task user interfaces in your account. This call returns one page. Use listHumanTaskUisPages to read subsequent pages. */
    listHumanTaskUis: bindOperation(listHumanTaskUisOperationDefinition),
    /** Gets a list of HyperParameterTuningJobSummary objects that describe the hyperparameter tuning jobs launched in your account. This call returns one page. Use listHyperParameterTuningJobsPages to read subsequent pages. */
    listHyperParameterTuningJobs: bindOperation(
      listHyperParameterTuningJobsOperationDefinition,
    ),
    /** Lists the versions of a specified image and their properties. The list can be filtered by creation time or modified time. This call returns one page. Use listImageVersionsPages to read subsequent pages. */
    listImageVersions: bindOperation(listImageVersionsOperationDefinition),
    /** Lists the images in your account and their properties. The list can be filtered by creation time or modified time, and whether the image name contains a specified string. This call returns one page. Use listImagesPages to read subsequent pages. */
    listImages: bindOperation(listImagesOperationDefinition),
    /** Lists the inference components in your account and their properties. This call returns one page. Use listInferenceComponentsPages to read subsequent pages. */
    listInferenceComponents: bindOperation(
      listInferenceComponentsOperationDefinition,
    ),
    /** Returns the list of all inference experiments. This call returns one page. Use listInferenceExperimentsPages to read subsequent pages. */
    listInferenceExperiments: bindOperation(
      listInferenceExperimentsOperationDefinition,
    ),
    /** Lists the in-cluster inference gateways in a global inference gateway, in the order that they were added. Each summary includes the status of the in-cluster inference gateway and, if the status is `FAILED`, the reason for the failure. `DescribeGlobalInferenceGateway` doesn't return the in-cluster inference gateways; use this operation to list them. This call returns one page. Use listInferenceGatewaysPages to read subsequent pages. */
    listInferenceGateways: bindOperation(
      listInferenceGatewaysOperationDefinition,
    ),
    /** Returns a list of the subtasks for an Inference Recommender job. This call returns one page. Use listInferenceRecommendationsJobStepsPages to read subsequent pages. */
    listInferenceRecommendationsJobSteps: bindOperation(
      listInferenceRecommendationsJobStepsOperationDefinition,
    ),
    /** Lists recommendation jobs that satisfy various filters. This call returns one page. Use listInferenceRecommendationsJobsPages to read subsequent pages. */
    listInferenceRecommendationsJobs: bindOperation(
      listInferenceRecommendationsJobsOperationDefinition,
    ),
    /** Lists the inference routers in your account in the current Amazon Web Services Region. A router that you just created might not appear in the list right away. This call returns one page. Use listInferenceRoutersPages to read subsequent pages. */
    listInferenceRouters: bindOperation(
      listInferenceRoutersOperationDefinition,
    ),
    /** Lists available configuration schema versions for a specified job category. Use the schema versions with DescribeJobSchemaVersion to retrieve the full schema document. This call returns one page. Use listJobSchemaVersionsPages to read subsequent pages. */
    listJobSchemaVersions: bindOperation(
      listJobSchemaVersionsOperationDefinition,
    ),
    /** Lists jobs in a specified category. You can filter results by creation time, last modified time, name, and status. Results are sorted by the field you specify in SortBy. Use pagination to retrieve large result sets efficiently. This call returns one page. Use listJobsPages to read subsequent pages. */
    listJobs: bindOperation(listJobsOperationDefinition),
    /** Gets a list of labeling jobs. This call returns one page. Use listLabelingJobsPages to read subsequent pages. */
    listLabelingJobs: bindOperation(listLabelingJobsOperationDefinition),
    /** Gets a list of labeling jobs assigned to a specified work team. This call returns one page. Use listLabelingJobsForWorkteamPages to read subsequent pages. */
    listLabelingJobsForWorkteam: bindOperation(
      listLabelingJobsForWorkteamOperationDefinition,
    ),
    /** Lists the leaderboards in your account in the current Region. This call returns one page. Use listLeaderboardsPages to read subsequent pages. */
    listLeaderboards: bindOperation(listLeaderboardsOperationDefinition),
    /** A list of lineage groups shared with your Amazon Web Services account. For more information, see Cross-Account Lineage Tracking in the Amazon SageMaker Developer Guide. This call returns one page. Use listLineageGroupsPages to read subsequent pages. */
    listLineageGroups: bindOperation(listLineageGroupsOperationDefinition),
    /** Lists all MLflow Apps This call returns one page. Use listMlflowAppsPages to read subsequent pages. */
    listMlflowApps: bindOperation(listMlflowAppsOperationDefinition),
    /** Lists all MLflow Tracking Servers. This call returns one page. Use listMlflowTrackingServersPages to read subsequent pages. */
    listMlflowTrackingServers: bindOperation(
      listMlflowTrackingServersOperationDefinition,
    ),
    /** Lists model bias jobs definitions that satisfy various filters. This call returns one page. Use listModelBiasJobDefinitionsPages to read subsequent pages. */
    listModelBiasJobDefinitions: bindOperation(
      listModelBiasJobDefinitionsOperationDefinition,
    ),
    /** List the export jobs for the Amazon SageMaker Model Card. This call returns one page. Use listModelCardExportJobsPages to read subsequent pages. */
    listModelCardExportJobs: bindOperation(
      listModelCardExportJobsOperationDefinition,
    ),
    /** List existing versions of an Amazon SageMaker Model Card. This call returns one page. Use listModelCardVersionsPages to read subsequent pages. */
    listModelCardVersions: bindOperation(
      listModelCardVersionsOperationDefinition,
    ),
    /** List existing model cards. This call returns one page. Use listModelCardsPages to read subsequent pages. */
    listModelCards: bindOperation(listModelCardsOperationDefinition),
    /** Lists model explainability job definitions that satisfy various filters. This call returns one page. Use listModelExplainabilityJobDefinitionsPages to read subsequent pages. */
    listModelExplainabilityJobDefinitions: bindOperation(
      listModelExplainabilityJobDefinitionsOperationDefinition,
    ),
    /** Lists the domain, framework, task, and model name of standard machine learning models found in common model zoos. This call returns one page. Use listModelMetadataPages to read subsequent pages. */
    listModelMetadata: bindOperation(listModelMetadataOperationDefinition),
    /** Lists the model monitor configurations that are attached to a single target, a SageMaker AI endpoint or an Amazon Bedrock model, in your account. SageMaker AI lists the configurations newest first. Results are paginated. To get the next page, use NextToken. A target can have more than one configuration, so the response includes every configuration that is attached to the target that you specify. This call returns one page. Use listModelMonitorConfigsPages to read subsequent pages. */
    listModelMonitorConfigs: bindOperation(
      listModelMonitorConfigsOperationDefinition,
    ),
    /** Lists the executions of a model monitor configuration, newest first. Results are paginated. To get the next page, use NextToken. This call returns one page. Use listModelMonitorExecutionsPages to read subsequent pages. */
    listModelMonitorExecutions: bindOperation(
      listModelMonitorExecutionsOperationDefinition,
    ),
    /** Gets a list of the model groups in your Amazon Web Services account. This call returns one page. Use listModelPackageGroupsPages to read subsequent pages. */
    listModelPackageGroups: bindOperation(
      listModelPackageGroupsOperationDefinition,
    ),
    /** Lists the model packages that have been created. This call returns one page. Use listModelPackagesPages to read subsequent pages. */
    listModelPackages: bindOperation(listModelPackagesOperationDefinition),
    /** Gets a list of model quality monitoring job definitions in your account. This call returns one page. Use listModelQualityJobDefinitionsPages to read subsequent pages. */
    listModelQualityJobDefinitions: bindOperation(
      listModelQualityJobDefinitionsOperationDefinition,
    ),
    /** Lists models created with the CreateModel API. This call returns one page. Use listModelsPages to read subsequent pages. */
    listModels: bindOperation(listModelsOperationDefinition),
    /** Gets a list of past alerts in a model monitoring schedule. This call returns one page. Use listMonitoringAlertHistoryPages to read subsequent pages. */
    listMonitoringAlertHistory: bindOperation(
      listMonitoringAlertHistoryOperationDefinition,
    ),
    /** Gets the alerts for a single monitoring schedule. This call returns one page. Use listMonitoringAlertsPages to read subsequent pages. */
    listMonitoringAlerts: bindOperation(
      listMonitoringAlertsOperationDefinition,
    ),
    /** Returns list of all monitoring job executions. This call returns one page. Use listMonitoringExecutionsPages to read subsequent pages. */
    listMonitoringExecutions: bindOperation(
      listMonitoringExecutionsOperationDefinition,
    ),
    /** Returns list of all monitoring schedules. This call returns one page. Use listMonitoringSchedulesPages to read subsequent pages. */
    listMonitoringSchedules: bindOperation(
      listMonitoringSchedulesOperationDefinition,
    ),
    /** Lists notebook instance lifestyle configurations created with the CreateNotebookInstanceLifecycleConfig API. This call returns one page. Use listNotebookInstanceLifecycleConfigsPages to read subsequent pages. */
    listNotebookInstanceLifecycleConfigs: bindOperation(
      listNotebookInstanceLifecycleConfigsOperationDefinition,
    ),
    /** Returns a list of the SageMaker AI notebook instances in the requester's account in an Amazon Web Services Region. This call returns one page. Use listNotebookInstancesPages to read subsequent pages. */
    listNotebookInstances: bindOperation(
      listNotebookInstancesOperationDefinition,
    ),
    /** Lists the optimization jobs in your account and their properties. This call returns one page. Use listOptimizationJobsPages to read subsequent pages. */
    listOptimizationJobs: bindOperation(
      listOptimizationJobsOperationDefinition,
    ),
    /** Lists all of the SageMaker Partner AI Apps in an account. This call returns one page. Use listPartnerAppsPages to read subsequent pages. */
    listPartnerApps: bindOperation(listPartnerAppsOperationDefinition),
    /** Gets a list of PipeLineExecutionStep objects. This call returns one page. Use listPipelineExecutionStepsPages to read subsequent pages. */
    listPipelineExecutionSteps: bindOperation(
      listPipelineExecutionStepsOperationDefinition,
    ),
    /** Gets a list of the pipeline executions. This call returns one page. Use listPipelineExecutionsPages to read subsequent pages. */
    listPipelineExecutions: bindOperation(
      listPipelineExecutionsOperationDefinition,
    ),
    /** Gets a list of parameters for a pipeline execution. This call returns one page. Use listPipelineParametersForExecutionPages to read subsequent pages. */
    listPipelineParametersForExecution: bindOperation(
      listPipelineParametersForExecutionOperationDefinition,
    ),
    /** Gets a list of all versions of the pipeline. This call returns one page. Use listPipelineVersionsPages to read subsequent pages. */
    listPipelineVersions: bindOperation(
      listPipelineVersionsOperationDefinition,
    ),
    /** Gets a list of pipelines. This call returns one page. Use listPipelinesPages to read subsequent pages. */
    listPipelines: bindOperation(listPipelinesOperationDefinition),
    /** Lists processing jobs that satisfy various filters. This call returns one page. Use listProcessingJobsPages to read subsequent pages. */
    listProcessingJobs: bindOperation(listProcessingJobsOperationDefinition),
    /** Gets a list of the projects in an Amazon Web Services account. This call returns one page. Use listProjectsPages to read subsequent pages. */
    listProjects: bindOperation(listProjectsOperationDefinition),
    /** Lists Amazon SageMaker Catalogs based on given filters and orders. The maximum number of ResourceCatalogs viewable is 1000. This call returns one page. Use listResourceCatalogsPages to read subsequent pages. */
    listResourceCatalogs: bindOperation(
      listResourceCatalogsOperationDefinition,
    ),
    /** Lists spaces. This call returns one page. Use listSpacesPages to read subsequent pages. */
    listSpaces: bindOperation(listSpacesOperationDefinition),
    /** Lists devices allocated to the stage, containing detailed device information and deployment status. This call returns one page. Use listStageDevicesPages to read subsequent pages. */
    listStageDevices: bindOperation(listStageDevicesOperationDefinition),
    /** Lists the Amazon SageMaker AI Studio Lifecycle Configurations in your Amazon Web Services Account. This call returns one page. Use listStudioLifecycleConfigsPages to read subsequent pages. */
    listStudioLifecycleConfigs: bindOperation(
      listStudioLifecycleConfigsOperationDefinition,
    ),
    /** Gets a list of the work teams that you are subscribed to in the Amazon Web Services Marketplace. The list may be empty if no work team satisfies the filter specified in the NameContains parameter. This call returns one page. Use listSubscribedWorkteamsPages to read subsequent pages. */
    listSubscribedWorkteams: bindOperation(
      listSubscribedWorkteamsOperationDefinition,
    ),
    /** Returns the tags for the specified SageMaker resource. This call returns one page. Use listTagsPages to read subsequent pages. */
    listTags: bindOperation(listTagsOperationDefinition),
    /** Lists training jobs. This call returns one page. Use listTrainingJobsPages to read subsequent pages. */
    listTrainingJobs: bindOperation(listTrainingJobsOperationDefinition),
    /** Gets a list of TrainingJobSummary objects that describe the training jobs that a hyperparameter tuning job launched. This call returns one page. Use listTrainingJobsForHyperParameterTuningJobPages to read subsequent pages. */
    listTrainingJobsForHyperParameterTuningJob: bindOperation(
      listTrainingJobsForHyperParameterTuningJobOperationDefinition,
    ),
    /** Retrieves a list of training plans for the current account. This call returns one page. Use listTrainingPlansPages to read subsequent pages. */
    listTrainingPlans: bindOperation(listTrainingPlansOperationDefinition),
    /** Lists training sessions in your account. You can filter results by creation time, name, and status. The operation paginates results. To retrieve additional results, use the NextToken parameter. This call returns one page. Use listTrainingSessionsPages to read subsequent pages. */
    listTrainingSessions: bindOperation(
      listTrainingSessionsOperationDefinition,
    ),
    /** Lists transform jobs. This call returns one page. Use listTransformJobsPages to read subsequent pages. */
    listTransformJobs: bindOperation(listTransformJobsOperationDefinition),
    /** Lists the trial components in your account. You can sort the list by trial component name or creation time. You can filter the list to show only components that were created in a specific time range. You can also filter on one of the following: This call returns one page. Use listTrialComponentsPages to read subsequent pages. */
    listTrialComponents: bindOperation(listTrialComponentsOperationDefinition),
    /** Lists the trials in your account. Specify an experiment name to limit the list to the trials that are part of that experiment. Specify a trial component name to limit the list to the trials that associated with that trial component. The list can be filtered to show only trials that were created in a specific time range. The list can be sorted by trial name or creation time. This call returns one page. Use listTrialsPages to read subsequent pages. */
    listTrials: bindOperation(listTrialsOperationDefinition),
    /** Lists all UltraServers that are part of a specified reserved capacity. This call returns one page. Use listUltraServersByReservedCapacityPages to read subsequent pages. */
    listUltraServersByReservedCapacity: bindOperation(
      listUltraServersByReservedCapacityOperationDefinition,
    ),
    /** Lists user profiles. This call returns one page. Use listUserProfilesPages to read subsequent pages. */
    listUserProfiles: bindOperation(listUserProfilesOperationDefinition),
    /** Use this operation to list all private and vendor workforces in an Amazon Web Services Region. Note that you can only have one private workforce per Amazon Web Services Region. This call returns one page. Use listWorkforcesPages to read subsequent pages. */
    listWorkforces: bindOperation(listWorkforcesOperationDefinition),
    /** Gets a list of private work teams that you have defined in a region. The list may be empty if no work team satisfies the filter specified in the NameContains parameter. This call returns one page. Use listWorkteamsPages to read subsequent pages. */
    listWorkteams: bindOperation(listWorkteamsOperationDefinition),
    /** Moves running nodes from one instance group to another instance group. The target instance group can be in the same HyperPod cluster or in a different HyperPod cluster in the same account and Region. The underlying instances aren't terminated. */
    moveClusterNodes: bindOperation(moveClusterNodesOperation()),
    /** Attaches a resource-based policy to an endpoint. With an endpoint policy, you can allow other Amazon Web Services accounts to send requests to your endpoint, or to inference components on it, through an inference router. The policy that you specify replaces the endpoint's existing policy, if it has one. */
    putEndpointPolicy: bindOperation(putEndpointPolicyOperation()),
    /** Adds a resouce policy to control access to a model group. For information about resoure policies, see Identity-based policies and resource-based policies in the Amazon Web Services Identity and Access Management User Guide.. */
    putModelPackageGroupPolicy: bindOperation(
      putModelPackageGroupPolicyOperation(),
    ),
    /** Use this action to inspect your lineage and discover relationships between entities. For more information, see Querying Lineage Entities in the Amazon SageMaker Developer Guide. This call returns one page. Use queryLineagePages to read subsequent pages. */
    queryLineage: bindOperation(queryLineageOperationDefinition),
    /** Register devices. Success means AWS accepted the request. */
    registerDevices: bindOperation(registerDevicesOperation()),
    /** Removes an in-cluster inference gateway from a global inference gateway. This operation is asynchronous: the in-cluster inference gateway moves to the `REMOVING` status, and then no longer appears in `ListInferenceGateways`. If the in-cluster inference gateway isn't in the global inference gateway, the operation succeeds and returns no status. The operation returns `ResourceNotFound` only if the global inference gateway doesn't exist. The operation fails with `ConflictException` while another operation is in progress on the global inference gateway. It fails with `ValidationException` if the in-cluster inference gateway is the last one, because a global inference gateway must have at least one. */
    removeInferenceGateway: bindOperation(removeInferenceGatewayOperation()),
    /** Renders the UI template so that you can preview the worker's experience. */
    renderUiTemplate: bindOperation(renderUiTemplateOperation()),
    /** Retry the execution of the pipeline. */
    retryPipelineExecution: bindOperation(retryPipelineExecutionOperation()),
    /** Finds SageMaker resources that match a search query. Matching resources are returned as a list of SearchRecord objects in the response. You can sort the search results by any resource property in a ascending or descending order. This call returns one page. Use searchPages to read subsequent pages. */
    search: bindOperation(searchOperationDefinition),
    /** Searches for available training plan offerings based on specified criteria. */
    searchTrainingPlanOfferings: bindOperation(
      searchTrainingPlanOfferingsOperation(),
    ),
    /** Notifies the pipeline that the execution of a callback step failed, along with a message describing why. When a callback step is run, the pipeline generates a callback token and includes the token in a message sent to Amazon Simple Queue Service (Amazon SQS). */
    sendPipelineExecutionStepFailure: bindOperation(
      sendPipelineExecutionStepFailureOperation(),
    ),
    /** Notifies the pipeline that the execution of a callback step succeeded and provides a list of the step's output parameters. When a callback step is run, the pipeline generates a callback token and includes the token in a message sent to Amazon Simple Queue Service (Amazon SQS). */
    sendPipelineExecutionStepSuccess: bindOperation(
      sendPipelineExecutionStepSuccessOperation(),
    ),
    /** Start deep health checks for a SageMaker HyperPod cluster. You can use DescribeClusterNode API to track progress of the deep health checks. The unhealthy nodes will be automatically rebooted or replaced. Please see Resilience-related Kubernetes labels by SageMaker HyperPod for details. */
    startClusterHealthCheck: bindOperation(startClusterHealthCheckOperation()),
    /** Starts a stage in an edge deployment plan. Success means AWS accepted the request. */
    startEdgeDeploymentStage: bindOperation(
      startEdgeDeploymentStageOperation(),
    ),
    /** Starts an inference experiment. */
    startInferenceExperiment: bindOperation(
      startInferenceExperimentOperation(),
    ),
    /** Programmatically start an MLflow Tracking Server. */
    startMlflowTrackingServer: bindOperation(
      startMlflowTrackingServerOperation(),
    ),
    /** Starts a previously stopped monitoring schedule. Success means AWS accepted the request. */
    startMonitoringSchedule: bindOperation(startMonitoringScheduleOperation()),
    /** Launches an ML compute instance with the latest version of the libraries and attaches your ML storage volume. After configuring the notebook instance, SageMaker AI sets the notebook instance status to InService. A notebook instance's status must be InService before you can connect to your Jupyter notebook. Success means AWS accepted the request. */
    startNotebookInstance: bindOperation(startNotebookInstanceOperation()),
    /** Starts a pipeline execution. */
    startPipelineExecution: bindOperation(startPipelineExecutionOperation()),
    /** Initiates a remote connection session between a local integrated development environments (IDEs) and a remote SageMaker space. */
    startSession: bindOperation(startSessionOperation()),
    /** Stops a running AI benchmark job. */
    stopAIBenchmarkJob: bindOperation(stopAIBenchmarkJobOperation()),
    /** Stops a running AI recommendation job. */
    stopAIRecommendationJob: bindOperation(stopAIRecommendationJobOperation()),
    /** A method for forcing a running job to shut down. Success means AWS accepted the request. */
    stopAutoMLJob: bindOperation(stopAutoMLJobOperation()),
    /** Stops a model compilation job. Success means AWS accepted the request. */
    stopCompilationJob: bindOperation(stopCompilationJobOperation()),
    /** Stops a stage in an edge deployment plan. Success means AWS accepted the request. */
    stopEdgeDeploymentStage: bindOperation(stopEdgeDeploymentStageOperation()),
    /** Request to stop an edge packaging job. Success means AWS accepted the request. */
    stopEdgePackagingJob: bindOperation(stopEdgePackagingJobOperation()),
    /** Stops a running hyperparameter tuning job and all running training jobs that the tuning job launched. Success means AWS accepted the request. */
    stopHyperParameterTuningJob: bindOperation(
      stopHyperParameterTuningJobOperation(),
    ),
    /** Stops an inference experiment. */
    stopInferenceExperiment: bindOperation(stopInferenceExperimentOperation()),
    /** Stops an Inference Recommender job. Success means AWS accepted the request. */
    stopInferenceRecommendationsJob: bindOperation(
      stopInferenceRecommendationsJobOperation(),
    ),
    /** Stops a running job. When you call StopJob, Amazon SageMaker sets the job status to Stopping. After the job stops, the status changes to Stopped. Partial results may be available in the output location if the job was in progress. To delete a stopped job, call DeleteJob. Success means AWS accepted the request. */
    stopJob: bindOperation(stopJobOperation()),
    /** Stops a running labeling job. A job that is stopped cannot be restarted. Any results obtained before the job is stopped are placed in the Amazon S3 output bucket. Success means AWS accepted the request. */
    stopLabelingJob: bindOperation(stopLabelingJobOperation()),
    /** Programmatically stop an MLflow Tracking Server. */
    stopMlflowTrackingServer: bindOperation(
      stopMlflowTrackingServerOperation(),
    ),
    /** Stops a previously started monitoring schedule. Success means AWS accepted the request. */
    stopMonitoringSchedule: bindOperation(stopMonitoringScheduleOperation()),
    /** Terminates the ML compute instance. Before terminating the instance, SageMaker AI disconnects the ML storage volume from it. SageMaker AI preserves the ML storage volume. SageMaker AI stops charging you for the ML compute instance when you call StopNotebookInstance. Success means AWS accepted the request. */
    stopNotebookInstance: bindOperation(stopNotebookInstanceOperation()),
    /** Ends a running inference optimization job. Success means AWS accepted the request. */
    stopOptimizationJob: bindOperation(stopOptimizationJobOperation()),
    /** Stops a pipeline execution. */
    stopPipelineExecution: bindOperation(stopPipelineExecutionOperation()),
    /** Stops a processing job. Success means AWS accepted the request. */
    stopProcessingJob: bindOperation(stopProcessingJobOperation()),
    /** Stops a training job. To stop a job, SageMaker sends the algorithm the SIGTERM signal, which delays job termination for 120 seconds. Algorithms might use this 120-second window to save the model artifacts, so the results of the training is not lost. Success means AWS accepted the request. */
    stopTrainingJob: bindOperation(stopTrainingJobOperation()),
    /** Stops a running training session and sets the session status to Stopping. After the session stops, the status changes to Stopped. To delete a stopped session, use the DeleteTrainingSession operation. Success means AWS accepted the request. */
    stopTrainingSession: bindOperation(stopTrainingSessionOperation()),
    /** Stops a batch transform job. Success means AWS accepted the request. */
    stopTransformJob: bindOperation(stopTransformJobOperation()),
    /** Updates an action. */
    updateAction: bindOperation(updateActionOperation()),
    /** Updates the properties of an AppImageConfig. */
    updateAppImageConfig: bindOperation(updateAppImageConfigOperation()),
    /** Updates an artifact. */
    updateArtifact: bindOperation(updateArtifactOperation()),
    /** Updates a SageMaker HyperPod cluster. */
    updateCluster: bindOperation(updateClusterOperation()),
    /** Updates the configuration or the version of an extension installed on a SageMaker HyperPod cluster. SageMaker HyperPod applies the change to every node in the cluster. You can change the configuration, the version, or both in one request. */
    updateClusterExtension: bindOperation(updateClusterExtensionOperation()),
    /** Update the cluster policy configuration. */
    updateClusterSchedulerConfig: bindOperation(
      updateClusterSchedulerConfigOperation(),
    ),
    /** Updates the platform software of a SageMaker HyperPod cluster for security patching. To learn how to use this API, see Update the SageMaker HyperPod platform software of a cluster. */
    updateClusterSoftware: bindOperation(updateClusterSoftwareOperation()),
    /** Updates the specified Git repository with the specified values. */
    updateCodeRepository: bindOperation(updateCodeRepositoryOperation()),
    /** Update the compute allocation definition. */
    updateComputeQuota: bindOperation(updateComputeQuotaOperation()),
    /** Updates a context. */
    updateContext: bindOperation(updateContextOperation()),
    /** Updates a fleet of devices. Success means AWS accepted the request. */
    updateDeviceFleet: bindOperation(updateDeviceFleetOperation()),
    /** Updates one or more devices in a fleet. Success means AWS accepted the request. */
    updateDevices: bindOperation(updateDevicesOperation()),
    /** Updates the default settings for new user profiles in the domain. */
    updateDomain: bindOperation(updateDomainOperation()),
    /** Deploys the EndpointConfig specified in the request to a new fleet of instances. SageMaker shifts endpoint traffic to the new instances with the updated endpoint configuration and then deletes the old instances using the previous EndpointConfig (there is no availability loss). For more information about how to control the update and traffic shifting process, see Update models in production. */
    updateEndpoint: bindOperation(updateEndpointOperation()),
    /** Updates variant weight of one or more variants associated with an existing endpoint, or capacity of one variant associated with an existing endpoint. When it receives the request, SageMaker sets the endpoint status to Updating. After updating the endpoint, it sets the status to InService. To check the status of an endpoint, use the DescribeEndpoint API. */
    updateEndpointWeightsAndCapacities: bindOperation(
      updateEndpointWeightsAndCapacitiesOperation(),
    ),
    /** Adds, updates, or removes the description of an experiment. Updates the display name of an experiment. */
    updateExperiment: bindOperation(updateExperimentOperation()),
    /** Updates the feature group by either adding features or updating the online store configuration. Use one of the following request parameters at a time while using the UpdateFeatureGroup API. */
    updateFeatureGroup: bindOperation(updateFeatureGroupOperation()),
    /** Updates the description and parameters of the feature group. Success means AWS accepted the request. */
    updateFeatureMetadata: bindOperation(updateFeatureMetadataOperation()),
    /** Updates the routing configuration of a global inference gateway. To add or remove in-cluster inference gateways, use `AddInferenceGateway` and `RemoveInferenceGateway`. This operation is asynchronous: the global inference gateway moves to the `UPDATING` status. The operation fails with `ConflictException` while another operation is in progress on the global inference gateway. */
    updateGlobalInferenceGateway: bindOperation(
      updateGlobalInferenceGatewayOperation(),
    ),
    /** Update a hub. */
    updateHub: bindOperation(updateHubOperation()),
    /** Updates SageMaker hub content (either a Model or Notebook resource). */
    updateHubContent: bindOperation(updateHubContentOperation()),
    /** Updates the contents of a SageMaker hub for a ModelReference resource. A ModelReference allows you to access public SageMaker JumpStart models from within your private hub. */
    updateHubContentReference: bindOperation(
      updateHubContentReferenceOperation(),
    ),
    /** Updates the properties of a SageMaker AI image. To change the image's tags, use the AddTags and DeleteTags APIs. */
    updateImage: bindOperation(updateImageOperation()),
    /** Updates the properties of a SageMaker AI image version. */
    updateImageVersion: bindOperation(updateImageVersionOperation()),
    /** Updates an inference component. */
    updateInferenceComponent: bindOperation(
      updateInferenceComponentOperation(),
    ),
    /** Runtime settings for a model that is deployed with an inference component. */
    updateInferenceComponentRuntimeConfig: bindOperation(
      updateInferenceComponentRuntimeConfigOperation(),
    ),
    /** Updates an inference experiment that you created. The status of the inference experiment has to be either Created, Running. For more information on the status of an inference experiment, see DescribeInferenceExperiment. */
    updateInferenceExperiment: bindOperation(
      updateInferenceExperimentOperation(),
    ),
    /** Updates the routing targets of an inference router. The routing targets that you specify replace all of the router's existing routing targets. To change one routing target, call DescribeInferenceRouter, edit the routing targets, and send all of them. */
    updateInferenceRouter: bindOperation(updateInferenceRouterOperation()),
    /** Updates an MLflow App. */
    updateMlflowApp: bindOperation(updateMlflowAppOperation()),
    /** Updates properties of an existing MLflow Tracking Server. */
    updateMlflowTrackingServer: bindOperation(
      updateMlflowTrackingServerOperation(),
    ),
    /** Update an Amazon SageMaker Model Card. */
    updateModelCard: bindOperation(updateModelCardOperation()),
    /** Updates a model monitor configuration. Parameters that you don't specify keep their current values. If another request modifies the configuration at the same time, you get a ConflictException. */
    updateModelMonitorConfig: bindOperation(
      updateModelMonitorConfigOperation(),
    ),
    /** Updates a versioned model. */
    updateModelPackage: bindOperation(updateModelPackageOperation()),
    /** Update the parameters of a model monitor alert. */
    updateMonitoringAlert: bindOperation(updateMonitoringAlertOperation()),
    /** Updates a previously created schedule. */
    updateMonitoringSchedule: bindOperation(
      updateMonitoringScheduleOperation(),
    ),
    /** Updates a notebook instance. NotebookInstance updates include upgrading or downgrading the ML compute instance used for your notebook instance to accommodate changes in your workload requirements. Success means AWS accepted the request. */
    updateNotebookInstance: bindOperation(updateNotebookInstanceOperation()),
    /** Updates a notebook instance lifecycle configuration created with the CreateNotebookInstanceLifecycleConfig API. Success means AWS accepted the request. */
    updateNotebookInstanceLifecycleConfig: bindOperation(
      updateNotebookInstanceLifecycleConfigOperation(),
    ),
    /** Updates all of the SageMaker Partner AI Apps in an account. */
    updatePartnerApp: bindOperation(updatePartnerAppOperation()),
    /** Updates a pipeline. */
    updatePipeline: bindOperation(updatePipelineOperation()),
    /** Updates a pipeline execution. */
    updatePipelineExecution: bindOperation(updatePipelineExecutionOperation()),
    /** Updates a pipeline version. */
    updatePipelineVersion: bindOperation(updatePipelineVersionOperation()),
    /** Updates a machine learning (ML) project that is created from a template that sets up an ML pipeline from training to deploying an approved model. */
    updateProject: bindOperation(updateProjectOperation()),
    /** Updates the settings of a space. */
    updateSpace: bindOperation(updateSpaceOperation()),
    /** Update a model training job to request a new Debugger profiling configuration or to change warm pool retention length. */
    updateTrainingJob: bindOperation(updateTrainingJobOperation()),
    /** Use this operation to update a training plan. You can update the target resources that the plan is associated with: add a target resource so that more than one type of workload can use the plan's capacity, or remove one. Specify the complete list of target resources that you want the plan to have. Your list must differ from the plan's current list by exactly one target resource. */
    updateTrainingPlan: bindOperation(updateTrainingPlanOperation()),
    /** Updates the display name of a trial. */
    updateTrial: bindOperation(updateTrialOperation()),
    /** Updates one or more properties of a trial component. */
    updateTrialComponent: bindOperation(updateTrialComponentOperation()),
    /** Updates a user profile. */
    updateUserProfile: bindOperation(updateUserProfileOperation()),
    /** Use this operation to update your workforce. You can use this operation to require that workers use specific IP addresses to work on tasks and to update your OpenID Connect (OIDC) Identity Provider (IdP) workforce configuration. */
    updateWorkforce: bindOperation(updateWorkforceOperation()),
    /** Updates an existing work team with new member definitions or description. */
    updateWorkteam: bindOperation(updateWorkteamOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    createHubContentPresignedUrlsPages: bindOperationPages(
      createHubContentPresignedUrlsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeResourceAssociationsPages: bindOperationPages(
      describeResourceAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTrainingPlanExtensionHistoryPages: bindOperationPages(
      describeTrainingPlanExtensionHistoryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getCapacityReservationUsagePages: bindOperationPages(
      getCapacityReservationUsageOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAIBenchmarkJobsPages: bindOperationPages(
      listAIBenchmarkJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAIRecommendationJobsPages: bindOperationPages(
      listAIRecommendationJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAIWorkloadConfigsPages: bindOperationPages(
      listAIWorkloadConfigsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listActionsPages: bindOperationPages(listActionsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAlgorithmsPages: bindOperationPages(listAlgorithmsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAliasesPages: bindOperationPages(listAliasesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAppImageConfigsPages: bindOperationPages(
      listAppImageConfigsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAppsPages: bindOperationPages(listAppsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listArtifactsPages: bindOperationPages(listArtifactsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAssociationsPages: bindOperationPages(
      listAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAutoMLJobsPages: bindOperationPages(listAutoMLJobsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCandidatesPages: bindOperationPages(listCandidatesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCandidatesForAutoMLJobPages: bindOperationPages(
      listCandidatesForAutoMLJobOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCapacityReservationsPages: bindOperationPages(
      listCapacityReservationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClusterEventsPages: bindOperationPages(
      listClusterEventsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClusterExtensionVersionsPages: bindOperationPages(
      listClusterExtensionVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClusterExtensionsPages: bindOperationPages(
      listClusterExtensionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClusterNodesPages: bindOperationPages(
      listClusterNodesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClusterOperationsPages: bindOperationPages(
      listClusterOperationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClusterSchedulerConfigsPages: bindOperationPages(
      listClusterSchedulerConfigsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClustersPages: bindOperationPages(listClustersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCodeRepositoriesPages: bindOperationPages(
      listCodeRepositoriesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCompilationJobsPages: bindOperationPages(
      listCompilationJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listComputeQuotasPages: bindOperationPages(
      listComputeQuotasOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listContextsPages: bindOperationPages(listContextsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDataQualityJobDefinitionsPages: bindOperationPages(
      listDataQualityJobDefinitionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDeviceFleetsPages: bindOperationPages(
      listDeviceFleetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDevicesPages: bindOperationPages(listDevicesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDomainsPages: bindOperationPages(listDomainsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEdgeDeploymentPlansPages: bindOperationPages(
      listEdgeDeploymentPlansOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEdgePackagingJobsPages: bindOperationPages(
      listEdgePackagingJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEndpointConfigsPages: bindOperationPages(
      listEndpointConfigsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEndpointsPages: bindOperationPages(listEndpointsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listExperimentsPages: bindOperationPages(
      listExperimentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFeatureGroupsPages: bindOperationPages(
      listFeatureGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFlowDefinitionsPages: bindOperationPages(
      listFlowDefinitionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGlobalInferenceGatewaysPages: bindOperationPages(
      listGlobalInferenceGatewaysOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listHumanTaskUisPages: bindOperationPages(
      listHumanTaskUisOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listHyperParameterTuningJobsPages: bindOperationPages(
      listHyperParameterTuningJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImageVersionsPages: bindOperationPages(
      listImageVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImagesPages: bindOperationPages(listImagesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInferenceComponentsPages: bindOperationPages(
      listInferenceComponentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInferenceExperimentsPages: bindOperationPages(
      listInferenceExperimentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInferenceGatewaysPages: bindOperationPages(
      listInferenceGatewaysOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInferenceRecommendationsJobStepsPages: bindOperationPages(
      listInferenceRecommendationsJobStepsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInferenceRecommendationsJobsPages: bindOperationPages(
      listInferenceRecommendationsJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInferenceRoutersPages: bindOperationPages(
      listInferenceRoutersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listJobSchemaVersionsPages: bindOperationPages(
      listJobSchemaVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listJobsPages: bindOperationPages(listJobsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLabelingJobsPages: bindOperationPages(
      listLabelingJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLabelingJobsForWorkteamPages: bindOperationPages(
      listLabelingJobsForWorkteamOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLeaderboardsPages: bindOperationPages(
      listLeaderboardsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLineageGroupsPages: bindOperationPages(
      listLineageGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMlflowAppsPages: bindOperationPages(listMlflowAppsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMlflowTrackingServersPages: bindOperationPages(
      listMlflowTrackingServersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listModelBiasJobDefinitionsPages: bindOperationPages(
      listModelBiasJobDefinitionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listModelCardExportJobsPages: bindOperationPages(
      listModelCardExportJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listModelCardVersionsPages: bindOperationPages(
      listModelCardVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listModelCardsPages: bindOperationPages(listModelCardsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listModelExplainabilityJobDefinitionsPages: bindOperationPages(
      listModelExplainabilityJobDefinitionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listModelMetadataPages: bindOperationPages(
      listModelMetadataOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listModelMonitorConfigsPages: bindOperationPages(
      listModelMonitorConfigsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listModelMonitorExecutionsPages: bindOperationPages(
      listModelMonitorExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listModelPackageGroupsPages: bindOperationPages(
      listModelPackageGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listModelPackagesPages: bindOperationPages(
      listModelPackagesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listModelQualityJobDefinitionsPages: bindOperationPages(
      listModelQualityJobDefinitionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listModelsPages: bindOperationPages(listModelsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMonitoringAlertHistoryPages: bindOperationPages(
      listMonitoringAlertHistoryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMonitoringAlertsPages: bindOperationPages(
      listMonitoringAlertsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMonitoringExecutionsPages: bindOperationPages(
      listMonitoringExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMonitoringSchedulesPages: bindOperationPages(
      listMonitoringSchedulesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNotebookInstanceLifecycleConfigsPages: bindOperationPages(
      listNotebookInstanceLifecycleConfigsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNotebookInstancesPages: bindOperationPages(
      listNotebookInstancesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOptimizationJobsPages: bindOperationPages(
      listOptimizationJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPartnerAppsPages: bindOperationPages(
      listPartnerAppsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPipelineExecutionStepsPages: bindOperationPages(
      listPipelineExecutionStepsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPipelineExecutionsPages: bindOperationPages(
      listPipelineExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPipelineParametersForExecutionPages: bindOperationPages(
      listPipelineParametersForExecutionOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPipelineVersionsPages: bindOperationPages(
      listPipelineVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPipelinesPages: bindOperationPages(listPipelinesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProcessingJobsPages: bindOperationPages(
      listProcessingJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProjectsPages: bindOperationPages(listProjectsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceCatalogsPages: bindOperationPages(
      listResourceCatalogsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSpacesPages: bindOperationPages(listSpacesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStageDevicesPages: bindOperationPages(
      listStageDevicesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStudioLifecycleConfigsPages: bindOperationPages(
      listStudioLifecycleConfigsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSubscribedWorkteamsPages: bindOperationPages(
      listSubscribedWorkteamsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTagsPages: bindOperationPages(listTagsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTrainingJobsPages: bindOperationPages(
      listTrainingJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTrainingJobsForHyperParameterTuningJobPages: bindOperationPages(
      listTrainingJobsForHyperParameterTuningJobOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTrainingPlansPages: bindOperationPages(
      listTrainingPlansOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTrainingSessionsPages: bindOperationPages(
      listTrainingSessionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTransformJobsPages: bindOperationPages(
      listTransformJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTrialComponentsPages: bindOperationPages(
      listTrialComponentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTrialsPages: bindOperationPages(listTrialsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUltraServersByReservedCapacityPages: bindOperationPages(
      listUltraServersByReservedCapacityOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUserProfilesPages: bindOperationPages(
      listUserProfilesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkforcesPages: bindOperationPages(listWorkforcesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkteamsPages: bindOperationPages(listWorkteamsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    queryLineagePages: bindOperationPages(queryLineageOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchPages: bindOperationPages(searchOperationDefinition),
  };
});
