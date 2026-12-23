import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  AlreadyExistsException,
  AssociateGlossaryTermsRequest,
  AssociateGlossaryTermsResponse,
  BatchCreatePartitionRequest,
  BatchCreatePartitionResponse,
  BatchDeleteConnectionRequest,
  BatchDeleteConnectionResponse,
  BatchDeletePartitionRequest,
  BatchDeletePartitionResponse,
  BatchDeleteTableRequest,
  BatchDeleteTableResponse,
  BatchDeleteTableVersionRequest,
  BatchDeleteTableVersionResponse,
  BatchGetBlueprintsRequest,
  BatchGetBlueprintsResponse,
  BatchGetCrawlersRequest,
  BatchGetCrawlersResponse,
  BatchGetCustomEntityTypesRequest,
  BatchGetCustomEntityTypesResponse,
  BatchGetDataQualityResultRequest,
  BatchGetDataQualityResultResponse,
  BatchGetDataQualityResultV2Request,
  BatchGetDataQualityResultV2Response,
  BatchGetDataQualityRulesetEvaluationRunRequest,
  BatchGetDataQualityRulesetEvaluationRunResponse,
  BatchGetDevEndpointsRequest,
  BatchGetDevEndpointsResponse,
  BatchGetIterableFormsRequest,
  BatchGetIterableFormsResponse,
  BatchGetJobsRequest,
  BatchGetJobsResponse,
  BatchGetPartitionRequest,
  BatchGetPartitionResponse,
  BatchGetTableOptimizerRequest,
  BatchGetTableOptimizerResponse,
  BatchGetTriggersRequest,
  BatchGetTriggersResponse,
  BatchGetWorkflowsRequest,
  BatchGetWorkflowsResponse,
  BatchPutDataQualityStatisticAnnotationRequest,
  BatchPutDataQualityStatisticAnnotationResponse,
  BatchStopJobRunRequest,
  BatchStopJobRunResponse,
  BatchUpdatePartitionRequest,
  BatchUpdatePartitionResponse,
  CancelDataQualityRuleRecommendationRunRequest,
  CancelDataQualityRulesetEvaluationRunRequest,
  CancelMLTaskRunRequest,
  CancelMLTaskRunResponse,
  CancelStatementRequest,
  CheckSchemaVersionValidityInput,
  CheckSchemaVersionValidityResponse,
  ColumnStatisticsTaskNotRunningException,
  ColumnStatisticsTaskRunningException,
  ColumnStatisticsTaskStoppingException,
  ConcurrentModificationException,
  ConcurrentRunsExceededException,
  ConditionCheckFailureException,
  ConflictException,
  CrawlerNotRunningException,
  CrawlerRunningException,
  CrawlerStoppingException,
  CreateBlueprintRequest,
  CreateBlueprintResponse,
  CreateCatalogRequest,
  CreateClassifierRequest,
  CreateColumnStatisticsTaskSettingsRequest,
  CreateConnectionRequest,
  CreateConnectionResponse,
  CreateCrawlerRequest,
  CreateCustomEntityTypeRequest,
  CreateCustomEntityTypeResponse,
  CreateDatabaseRequest,
  CreateDataQualityEvaluationConfigRequest,
  CreateDataQualityEvaluationConfigResponse,
  CreateDataQualityRulesetRequest,
  CreateDataQualityRulesetResponse,
  CreateDevEndpointRequest,
  CreateDevEndpointResponse,
  CreateGlossaryRequest,
  CreateGlossaryResponse,
  CreateGlossaryTermRequest,
  CreateGlossaryTermResponse,
  CreateGlueIdentityCenterConfigurationRequest,
  CreateGlueIdentityCenterConfigurationResponse,
  CreateIntegrationRequest,
  CreateIntegrationResourcePropertyRequest,
  CreateIntegrationResourcePropertyResponse,
  CreateIntegrationResponse,
  CreateIntegrationTablePropertiesRequest,
  CreateJobRequest,
  CreateJobResponse,
  CreateMLTransformRequest,
  CreateMLTransformResponse,
  CreatePartitionIndexRequest,
  CreatePartitionRequest,
  CreateRegistryInput,
  CreateRegistryResponse,
  CreateSchemaInput,
  CreateSchemaResponse,
  CreateScriptRequest,
  CreateScriptResponse,
  CreateSecurityConfigurationRequest,
  CreateSecurityConfigurationResponse,
  CreateSessionRequest,
  CreateSessionResponse,
  CreateTableOptimizerRequest,
  CreateTableRequest,
  CreateTriggerRequest,
  CreateTriggerResponse,
  CreateUsageProfileRequest,
  CreateUsageProfileResponse,
  CreateUserDefinedFunctionRequest,
  CreateWorkflowRequest,
  CreateWorkflowResponse,
  DeleteAssetRequest,
  DeleteAttachmentRequest,
  DeleteAttachmentResponse,
  DeleteBlueprintRequest,
  DeleteBlueprintResponse,
  DeleteCatalogRequest,
  DeleteClassifierRequest,
  DeleteColumnStatisticsForPartitionRequest,
  DeleteColumnStatisticsForTableRequest,
  DeleteColumnStatisticsTaskSettingsRequest,
  DeleteConnectionRequest,
  DeleteConnectionTypeRequest,
  DeleteCrawlerRequest,
  DeleteCustomEntityTypeRequest,
  DeleteCustomEntityTypeResponse,
  DeleteDatabaseRequest,
  DeleteDataQualityEvaluationConfigRequest,
  DeleteDataQualityRulesetRequest,
  DeleteDevEndpointRequest,
  DeleteFormTypeRequest,
  DeleteGlossaryRequest,
  DeleteGlossaryTermRequest,
  DeleteGlueIdentityCenterConfigurationRequest,
  DeleteIntegrationRequest,
  DeleteIntegrationResourcePropertyRequest,
  DeleteIntegrationResponse,
  DeleteIntegrationTablePropertiesRequest,
  DeleteJobRequest,
  DeleteJobResponse,
  DeleteMLTransformRequest,
  DeleteMLTransformResponse,
  DeletePartitionIndexRequest,
  DeletePartitionRequest,
  DeleteRegistryInput,
  DeleteRegistryResponse,
  DeleteResourcePolicyRequest,
  DeleteSchemaInput,
  DeleteSchemaResponse,
  DeleteSchemaVersionsInput,
  DeleteSchemaVersionsResponse,
  DeleteSecurityConfigurationRequest,
  DeleteSessionRequest,
  DeleteSessionResponse,
  DeleteTableOptimizerRequest,
  DeleteTableRequest,
  DeleteTableVersionRequest,
  DeleteTriggerRequest,
  DeleteTriggerResponse,
  DeleteUsageProfileRequest,
  DeleteUserDefinedFunctionRequest,
  DeleteWorkflowRequest,
  DeleteWorkflowResponse,
  DescribeConnectionTypeRequest,
  DescribeConnectionTypeResponse,
  DescribeEntityRequest,
  DescribeEntityResponse,
  DescribeInboundIntegrationsRequest,
  DescribeInboundIntegrationsResponse,
  DescribeIntegrationsRequest,
  DescribeIntegrationsResponse,
  DisassociateGlossaryTermsRequest,
  DisassociateGlossaryTermsResponse,
  EntityNotFoundException,
  FederatedResourceAlreadyExistsException,
  FederationSourceException,
  FederationSourceRetryableException,
  GetAssetInput,
  GetAssetOutput,
  GetAssetTypeRequest,
  GetAssetTypeResponse,
  GetBlueprintRequest,
  GetBlueprintResponse,
  GetBlueprintRunRequest,
  GetBlueprintRunResponse,
  GetBlueprintRunsRequest,
  GetBlueprintRunsResponse,
  GetCatalogDiscoveryInput,
  GetCatalogDiscoveryOutput,
  GetCatalogImportStatusRequest,
  GetCatalogImportStatusResponse,
  GetCatalogRequest,
  GetCatalogResponse,
  GetCatalogsRequest,
  GetCatalogsResponse,
  GetClassifierRequest,
  GetClassifierResponse,
  GetClassifiersRequest,
  GetClassifiersResponse,
  GetColumnStatisticsForPartitionRequest,
  GetColumnStatisticsForPartitionResponse,
  GetColumnStatisticsForTableRequest,
  GetColumnStatisticsForTableResponse,
  GetColumnStatisticsTaskRunRequest,
  GetColumnStatisticsTaskRunResponse,
  GetColumnStatisticsTaskRunsRequest,
  GetColumnStatisticsTaskRunsResponse,
  GetColumnStatisticsTaskSettingsRequest,
  GetColumnStatisticsTaskSettingsResponse,
  GetConnectionRequest,
  GetConnectionResponse,
  GetConnectionsRequest,
  GetConnectionsResponse,
  GetCrawlerMetricsRequest,
  GetCrawlerMetricsResponse,
  GetCrawlerRequest,
  GetCrawlerResponse,
  GetCrawlersRequest,
  GetCrawlersResponse,
  GetCustomEntityTypeRequest,
  GetCustomEntityTypeResponse,
  GetDashboardUrlRequest,
  GetDashboardUrlResponse,
  GetDatabaseRequest,
  GetDatabaseResponse,
  GetDatabasesRequest,
  GetDatabasesResponse,
  GetDataCatalogEncryptionSettingsRequest,
  GetDataCatalogEncryptionSettingsResponse,
  GetDataCatalogExportConfigurationInput,
  GetDataCatalogExportConfigurationOutput,
  GetDataflowGraphRequest,
  GetDataflowGraphResponse,
  GetDataQualityEvaluationConfigRequest,
  GetDataQualityEvaluationConfigResponse,
  GetDataQualityModelRequest,
  GetDataQualityModelResponse,
  GetDataQualityModelResultRequest,
  GetDataQualityModelResultResponse,
  GetDataQualityResultRequest,
  GetDataQualityResultResponse,
  GetDataQualityResultV2Request,
  GetDataQualityResultV2Response,
  GetDataQualityRuleRecommendationRunRequest,
  GetDataQualityRuleRecommendationRunResponse,
  GetDataQualityRulesetEvaluationRunRequest,
  GetDataQualityRulesetEvaluationRunResponse,
  GetDataQualityRulesetRequest,
  GetDataQualityRulesetResponse,
  GetDevEndpointRequest,
  GetDevEndpointResponse,
  GetDevEndpointsRequest,
  GetDevEndpointsResponse,
  GetEntityRecordsRequest,
  GetEntityRecordsResponse,
  GetFormTypeRequest,
  GetFormTypeResponse,
  GetGlossaryRequest,
  GetGlossaryResponse,
  GetGlossaryTermRequest,
  GetGlossaryTermResponse,
  GetGlueIdentityCenterConfigurationRequest,
  GetGlueIdentityCenterConfigurationResponse,
  GetIntegrationResourcePropertyRequest,
  GetIntegrationResourcePropertyResponse,
  GetIntegrationTablePropertiesRequest,
  GetIntegrationTablePropertiesResponse,
  GetJobBookmarkRequest,
  GetJobBookmarkResponse,
  GetJobRequest,
  GetJobResponse,
  GetJobRunRequest,
  GetJobRunResponse,
  GetJobRunsRequest,
  GetJobRunsResponse,
  GetJobsRequest,
  GetJobsResponse,
  GetJobUpgradeAnalysisRequest,
  GetJobUpgradeAnalysisResponse,
  GetLineageNodeRequest,
  GetLineageNodeResponse,
  GetMappingRequest,
  GetMappingResponse,
  GetMaterializedViewRefreshTaskRunRequest,
  GetMaterializedViewRefreshTaskRunResponse,
  GetMLTaskRunRequest,
  GetMLTaskRunResponse,
  GetMLTaskRunsRequest,
  GetMLTaskRunsResponse,
  GetMLTransformRequest,
  GetMLTransformResponse,
  GetMLTransformsRequest,
  GetMLTransformsResponse,
  GetPartitionIndexesRequest,
  GetPartitionIndexesResponse,
  GetPartitionRequest,
  GetPartitionResponse,
  GetPartitionsRequest,
  GetPartitionsResponse,
  GetPlanRequest,
  GetPlanResponse,
  GetRegistryInput,
  GetRegistryResponse,
  GetResourcePoliciesRequest,
  GetResourcePoliciesResponse,
  GetResourcePolicyRequest,
  GetResourcePolicyResponse,
  GetSchemaByDefinitionInput,
  GetSchemaByDefinitionResponse,
  GetSchemaInput,
  GetSchemaResponse,
  GetSchemaVersionInput,
  GetSchemaVersionResponse,
  GetSchemaVersionsDiffInput,
  GetSchemaVersionsDiffResponse,
  GetSecurityConfigurationRequest,
  GetSecurityConfigurationResponse,
  GetSecurityConfigurationsRequest,
  GetSecurityConfigurationsResponse,
  GetSessionEndpointRequest,
  GetSessionEndpointResponse,
  GetSessionRequest,
  GetSessionResponse,
  GetStatementRequest,
  GetStatementResponse,
  GetSystemLogsForJobRunRequest,
  GetSystemLogsForJobRunResponse,
  GetSystemLogsForSessionRequest,
  GetSystemLogsForSessionResponse,
  GetSystemTableRequest,
  GetSystemTableResponse,
  GetTableOptimizerRequest,
  GetTableOptimizerResponse,
  GetTableRequest,
  GetTableResponse,
  GetTablesRequest,
  GetTablesResponse,
  GetTableVersionRequest,
  GetTableVersionResponse,
  GetTableVersionsRequest,
  GetTableVersionsResponse,
  GetTagsRequest,
  GetTagsResponse,
  GetTriggerRequest,
  GetTriggerResponse,
  GetTriggersRequest,
  GetTriggersResponse,
  GetUnfilteredPartitionMetadataRequest,
  GetUnfilteredPartitionMetadataResponse,
  GetUnfilteredPartitionsMetadataRequest,
  GetUnfilteredPartitionsMetadataResponse,
  GetUnfilteredTableMetadataRequest,
  GetUnfilteredTableMetadataResponse,
  GetUsageProfileRequest,
  GetUsageProfileResponse,
  GetUserDefinedFunctionRequest,
  GetUserDefinedFunctionResponse,
  GetUserDefinedFunctionsRequest,
  GetUserDefinedFunctionsResponse,
  GetWorkflowRequest,
  GetWorkflowResponse,
  GetWorkflowRunPropertiesRequest,
  GetWorkflowRunPropertiesResponse,
  GetWorkflowRunRequest,
  GetWorkflowRunResponse,
  GetWorkflowRunsRequest,
  GetWorkflowRunsResponse,
  GlueEncryptionException,
  IdempotentParameterMismatchException,
  IllegalBlueprintStateException,
  IllegalSessionStateException,
  IllegalWorkflowStateException,
  ImportCatalogToGlueRequest,
  IntegrationConflictOperationFault,
  IntegrationNotFoundFault,
  IntegrationQuotaExceededFault,
  InternalServerException,
  InternalServiceException,
  InvalidInputException,
  InvalidIntegrationStateFault,
  InvalidStateException,
  KMSKeyNotAccessibleFault,
  ListAssetTypesRequest,
  ListAssetTypesResponse,
  ListBlueprintsRequest,
  ListBlueprintsResponse,
  ListColumnStatisticsTaskRunsRequest,
  ListColumnStatisticsTaskRunsResponse,
  ListConnectionTypesRequest,
  ListConnectionTypesResponse,
  ListCrawlersRequest,
  ListCrawlersResponse,
  ListCrawlsRequest,
  ListCrawlsResponse,
  ListCustomEntityTypesRequest,
  ListCustomEntityTypesResponse,
  ListDataQualityEvaluationConfigsRequest,
  ListDataQualityEvaluationConfigsResponse,
  ListDataQualityResultsRequest,
  ListDataQualityResultsResponse,
  ListDataQualityResultsV2Request,
  ListDataQualityResultsV2Response,
  ListDataQualityRuleRecommendationRunsRequest,
  ListDataQualityRuleRecommendationRunsResponse,
  ListDataQualityRulesetEvaluationRunsRequest,
  ListDataQualityRulesetEvaluationRunsResponse,
  ListDataQualityRulesetsRequest,
  ListDataQualityRulesetsResponse,
  ListDataQualityStatisticAnnotationsRequest,
  ListDataQualityStatisticAnnotationsResponse,
  ListDataQualityStatisticsRequest,
  ListDataQualityStatisticsResponse,
  ListDevEndpointsRequest,
  ListDevEndpointsResponse,
  ListEntitiesRequest,
  ListEntitiesResponse,
  ListFormTypesRequest,
  ListFormTypesResponse,
  ListGlossariesRequest,
  ListGlossariesResponse,
  ListGlossaryTermsRequest,
  ListGlossaryTermsResponse,
  ListIntegrationResourcePropertiesRequest,
  ListIntegrationResourcePropertiesResponse,
  ListIntegrationTablePropertiesRequest,
  ListIntegrationTablePropertiesResponse,
  ListIterableFormsRequest,
  ListIterableFormsResponse,
  ListJobsRequest,
  ListJobsResponse,
  ListMaterializedViewRefreshTaskRunsRequest,
  ListMaterializedViewRefreshTaskRunsResponse,
  ListMLTransformsRequest,
  ListMLTransformsResponse,
  ListRegistriesInput,
  ListRegistriesResponse,
  ListSchemasInput,
  ListSchemasResponse,
  ListSchemaVersionsInput,
  ListSchemaVersionsResponse,
  ListSessionsRequest,
  ListSessionsResponse,
  ListStatementsRequest,
  ListStatementsResponse,
  ListTableOptimizerRunsRequest,
  ListTableOptimizerRunsResponse,
  ListTriggersRequest,
  ListTriggersResponse,
  ListUsageProfilesRequest,
  ListUsageProfilesResponse,
  ListWorkflowsRequest,
  ListWorkflowsResponse,
  MaterializedViewRefreshTaskNotRunningException,
  MaterializedViewRefreshTaskRunningException,
  MaterializedViewRefreshTaskStoppingException,
  MLTransformNotReadyException,
  ModifyIntegrationRequest,
  ModifyIntegrationResponse,
  NoScheduleException,
  OperationNotSupportedException,
  OperationTimeoutException,
  PermissionTypeMismatchException,
  PostLineageEventRequest,
  PublishDataQualityResultV2Request,
  PublishDataQualityResultV2Response,
  PutAssetRequest,
  PutAssetResponse,
  PutAttachmentRequest,
  PutAttachmentResponse,
  PutCatalogDiscoveryInput,
  PutCatalogDiscoveryOutput,
  PutDataCatalogEncryptionSettingsRequest,
  PutDataCatalogExportConfigurationInput,
  PutDataCatalogExportConfigurationOutput,
  PutDataQualityProfileAnnotationRequest,
  PutFormTypeRequest,
  PutFormTypeResponse,
  PutResourcePolicyRequest,
  PutResourcePolicyResponse,
  PutSchemaVersionMetadataInput,
  PutSchemaVersionMetadataResponse,
  PutWorkflowRunPropertiesRequest,
  QuerySchemaVersionMetadataInput,
  QuerySchemaVersionMetadataResponse,
  RegisterConnectionTypeRequest,
  RegisterConnectionTypeResponse,
  RegisterSchemaVersionInput,
  RegisterSchemaVersionResponse,
  RemoveSchemaVersionMetadataInput,
  RemoveSchemaVersionMetadataResponse,
  ResetJobBookmarkRequest,
  ResetJobBookmarkResponse,
  ResourceNotFoundException,
  ResourceNotReadyException,
  ResourceNumberLimitExceededException,
  ResumeWorkflowRunRequest,
  ResumeWorkflowRunResponse,
  RunStatementRequest,
  RunStatementResponse,
  SchedulerNotRunningException,
  SchedulerRunningException,
  SchedulerTransitioningException,
  SearchAssetsInput,
  SearchAssetsOutput,
  SearchTablesRequest,
  SearchTablesResponse,
  SessionBusyException,
  StartBlueprintRunRequest,
  StartBlueprintRunResponse,
  StartColumnStatisticsTaskRunRequest,
  StartColumnStatisticsTaskRunResponse,
  StartColumnStatisticsTaskRunScheduleRequest,
  StartCrawlerRequest,
  StartCrawlerScheduleRequest,
  StartDataQualityRuleRecommendationRunRequest,
  StartDataQualityRuleRecommendationRunResponse,
  StartDataQualityRulesetEvaluationRunRequest,
  StartDataQualityRulesetEvaluationRunResponse,
  StartExportLabelsTaskRunRequest,
  StartExportLabelsTaskRunResponse,
  StartImportLabelsTaskRunRequest,
  StartImportLabelsTaskRunResponse,
  StartJobRunRequest,
  StartJobRunResponse,
  StartJobUpgradeAnalysisRequest,
  StartJobUpgradeAnalysisResponse,
  StartMaterializedViewRefreshTaskRunRequest,
  StartMaterializedViewRefreshTaskRunResponse,
  StartMLEvaluationTaskRunRequest,
  StartMLEvaluationTaskRunResponse,
  StartMLLabelingSetGenerationTaskRunRequest,
  StartMLLabelingSetGenerationTaskRunResponse,
  StartTriggerRequest,
  StartTriggerResponse,
  StartWorkflowRunRequest,
  StartWorkflowRunResponse,
  StopColumnStatisticsTaskRunRequest,
  StopColumnStatisticsTaskRunScheduleRequest,
  StopCrawlerRequest,
  StopCrawlerScheduleRequest,
  StopJobUpgradeAnalysisRequest,
  StopMaterializedViewRefreshTaskRunRequest,
  StopSessionRequest,
  StopSessionResponse,
  StopTriggerRequest,
  StopTriggerResponse,
  StopWorkflowRunRequest,
  TagResourceRequest,
  TargetResourceNotFound,
  TestConnectionRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateAssetRequest,
  UpdateAssetResponse,
  UpdateBlueprintRequest,
  UpdateBlueprintResponse,
  UpdateCatalogRequest,
  UpdateClassifierRequest,
  UpdateColumnStatisticsForPartitionRequest,
  UpdateColumnStatisticsForPartitionResponse,
  UpdateColumnStatisticsForTableRequest,
  UpdateColumnStatisticsForTableResponse,
  UpdateColumnStatisticsTaskSettingsRequest,
  UpdateConnectionRequest,
  UpdateCrawlerRequest,
  UpdateCrawlerScheduleRequest,
  UpdateDatabaseRequest,
  UpdateDataQualityEvaluationConfigRequest,
  UpdateDataQualityEvaluationConfigResponse,
  UpdateDataQualityRulesetRequest,
  UpdateDataQualityRulesetResponse,
  UpdateDevEndpointRequest,
  UpdateGlossaryRequest,
  UpdateGlossaryResponse,
  UpdateGlossaryTermRequest,
  UpdateGlossaryTermResponse,
  UpdateGlueIdentityCenterConfigurationRequest,
  UpdateIntegrationResourcePropertyRequest,
  UpdateIntegrationResourcePropertyResponse,
  UpdateIntegrationTablePropertiesRequest,
  UpdateJobFromSourceControlRequest,
  UpdateJobFromSourceControlResponse,
  UpdateJobRequest,
  UpdateJobResponse,
  UpdateMLTransformRequest,
  UpdateMLTransformResponse,
  UpdatePartitionRequest,
  UpdateRegistryInput,
  UpdateRegistryResponse,
  UpdateSchemaInput,
  UpdateSchemaResponse,
  UpdateSourceControlFromJobRequest,
  UpdateSourceControlFromJobResponse,
  UpdateSystemTableRequest,
  UpdateTableOptimizerRequest,
  UpdateTableRequest,
  UpdateTriggerRequest,
  UpdateTriggerResponse,
  UpdateUsageProfileRequest,
  UpdateUsageProfileResponse,
  UpdateUserDefinedFunctionRequest,
  UpdateWorkflowRequest,
  UpdateWorkflowResponse,
  ValidationException,
  VersionMismatchException,
} from "./schemas.js";

export const glueService: AwsServiceDefinition = {
  service: "com.amazonaws.glue#AWSGlue",
  version: "2017-03-31",
  protocol: "awsJson1_1",
  signingName: "glue",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://glue.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://glue.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://glue.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://glue.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://glue.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://glue.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://glue-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://glue-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://glue-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://glue-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://glue-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://glue-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://glue.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://glue.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://glue.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://glue.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://glue.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://glue.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://glue-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://glue-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://glue-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://glue-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://glue-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://glue-fips.{region}.api.amazonwebservices.eu",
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

const glueErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const glueErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: ConcurrentModificationException,
};

const glueErrorEntityNotFoundException = {
  name: "EntityNotFoundException",
  retryable: null,
  schema: EntityNotFoundException,
};

const glueErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: InvalidInputException,
};

const glueErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const glueErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: null,
  schema: InternalServiceException,
};

const glueErrorAlreadyExistsException = {
  name: "AlreadyExistsException",
  retryable: null,
  schema: AlreadyExistsException,
};

const glueErrorGlueEncryptionException = {
  name: "GlueEncryptionException",
  retryable: null,
  schema: GlueEncryptionException,
};

const glueErrorOperationTimeoutException = {
  name: "OperationTimeoutException",
  retryable: null,
  schema: OperationTimeoutException,
};

const glueErrorResourceNumberLimitExceededException = {
  name: "ResourceNumberLimitExceededException",
  retryable: null,
  schema: ResourceNumberLimitExceededException,
};

const glueErrorResourceNotReadyException = {
  name: "ResourceNotReadyException",
  retryable: null,
  schema: ResourceNotReadyException,
};

const glueErrorFederationSourceException = {
  name: "FederationSourceException",
  retryable: null,
  schema: FederationSourceException,
};

const glueErrorFederationSourceRetryableException = {
  name: "FederationSourceRetryableException",
  retryable: null,
  schema: FederationSourceRetryableException,
};

const glueErrorInvalidStateException = {
  name: "InvalidStateException",
  retryable: null,
  schema: InvalidStateException,
};

const glueErrorIllegalSessionStateException = {
  name: "IllegalSessionStateException",
  retryable: null,
  schema: IllegalSessionStateException,
};

const glueErrorFederatedResourceAlreadyExistsException = {
  name: "FederatedResourceAlreadyExistsException",
  retryable: null,
  schema: FederatedResourceAlreadyExistsException,
};

const glueErrorColumnStatisticsTaskRunningException = {
  name: "ColumnStatisticsTaskRunningException",
  retryable: null,
  schema: ColumnStatisticsTaskRunningException,
};

const glueErrorIdempotentParameterMismatchException = {
  name: "IdempotentParameterMismatchException",
  retryable: null,
  schema: IdempotentParameterMismatchException,
};

const glueErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const glueErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const glueErrorKMSKeyNotAccessibleFault = {
  name: "KMSKeyNotAccessibleFault",
  retryable: null,
  schema: KMSKeyNotAccessibleFault,
};

const glueErrorIntegrationQuotaExceededFault = {
  name: "IntegrationQuotaExceededFault",
  retryable: null,
  schema: IntegrationQuotaExceededFault,
};

const glueErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const glueErrorIntegrationConflictOperationFault = {
  name: "IntegrationConflictOperationFault",
  retryable: null,
  schema: IntegrationConflictOperationFault,
};

const glueErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const glueErrorOperationNotSupportedException = {
  name: "OperationNotSupportedException",
  retryable: null,
  schema: OperationNotSupportedException,
};

const glueErrorCrawlerRunningException = {
  name: "CrawlerRunningException",
  retryable: null,
  schema: CrawlerRunningException,
};

const glueErrorSchedulerTransitioningException = {
  name: "SchedulerTransitioningException",
  retryable: null,
  schema: SchedulerTransitioningException,
};

const glueErrorInvalidIntegrationStateFault = {
  name: "InvalidIntegrationStateFault",
  retryable: null,
  schema: InvalidIntegrationStateFault,
};

const glueErrorIntegrationNotFoundFault = {
  name: "IntegrationNotFoundFault",
  retryable: null,
  schema: IntegrationNotFoundFault,
};

const glueErrorConditionCheckFailureException = {
  name: "ConditionCheckFailureException",
  retryable: null,
  schema: ConditionCheckFailureException,
};

const glueErrorTargetResourceNotFound = {
  name: "TargetResourceNotFound",
  retryable: null,
  schema: TargetResourceNotFound,
};

const glueErrorPermissionTypeMismatchException = {
  name: "PermissionTypeMismatchException",
  retryable: null,
  schema: PermissionTypeMismatchException,
};

const glueErrorConcurrentRunsExceededException = {
  name: "ConcurrentRunsExceededException",
  retryable: null,
  schema: ConcurrentRunsExceededException,
};

const glueErrorIllegalWorkflowStateException = {
  name: "IllegalWorkflowStateException",
  retryable: null,
  schema: IllegalWorkflowStateException,
};

const glueErrorSessionBusyException = {
  name: "SessionBusyException",
  retryable: null,
  schema: SessionBusyException,
};

const glueErrorIllegalBlueprintStateException = {
  name: "IllegalBlueprintStateException",
  retryable: null,
  schema: IllegalBlueprintStateException,
};

const glueErrorNoScheduleException = {
  name: "NoScheduleException",
  retryable: null,
  schema: NoScheduleException,
};

const glueErrorSchedulerRunningException = {
  name: "SchedulerRunningException",
  retryable: null,
  schema: SchedulerRunningException,
};

const glueErrorMLTransformNotReadyException = {
  name: "MLTransformNotReadyException",
  retryable: null,
  schema: MLTransformNotReadyException,
};

const glueErrorMaterializedViewRefreshTaskRunningException = {
  name: "MaterializedViewRefreshTaskRunningException",
  retryable: null,
  schema: MaterializedViewRefreshTaskRunningException,
};

const glueErrorColumnStatisticsTaskNotRunningException = {
  name: "ColumnStatisticsTaskNotRunningException",
  retryable: null,
  schema: ColumnStatisticsTaskNotRunningException,
};

const glueErrorColumnStatisticsTaskStoppingException = {
  name: "ColumnStatisticsTaskStoppingException",
  retryable: null,
  schema: ColumnStatisticsTaskStoppingException,
};

const glueErrorCrawlerNotRunningException = {
  name: "CrawlerNotRunningException",
  retryable: null,
  schema: CrawlerNotRunningException,
};

const glueErrorCrawlerStoppingException = {
  name: "CrawlerStoppingException",
  retryable: null,
  schema: CrawlerStoppingException,
};

const glueErrorSchedulerNotRunningException = {
  name: "SchedulerNotRunningException",
  retryable: null,
  schema: SchedulerNotRunningException,
};

const glueErrorMaterializedViewRefreshTaskNotRunningException = {
  name: "MaterializedViewRefreshTaskNotRunningException",
  retryable: null,
  schema: MaterializedViewRefreshTaskNotRunningException,
};

const glueErrorMaterializedViewRefreshTaskStoppingException = {
  name: "MaterializedViewRefreshTaskStoppingException",
  retryable: null,
  schema: MaterializedViewRefreshTaskStoppingException,
};

const glueErrorVersionMismatchException = {
  name: "VersionMismatchException",
  retryable: null,
  schema: VersionMismatchException,
};

const associateGlossaryTermsOperation = () =>
  ({
    name: "AssociateGlossaryTerms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.AssociateGlossaryTerms",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: AssociateGlossaryTermsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateGlossaryTermsRequest,
    output: AssociateGlossaryTermsResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchCreatePartitionOperation = () =>
  ({
    name: "BatchCreatePartition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchCreatePartition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchCreatePartitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchCreatePartitionRequest,
    output: BatchCreatePartitionResponse,
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchDeleteConnectionOperation = () =>
  ({
    name: "BatchDeleteConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchDeleteConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchDeleteConnectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchDeleteConnectionRequest,
    output: BatchDeleteConnectionResponse,
    errors: [
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchDeletePartitionOperation = () =>
  ({
    name: "BatchDeletePartition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchDeletePartition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchDeletePartitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchDeletePartitionRequest,
    output: BatchDeletePartitionResponse,
    errors: [
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchDeleteTableOperation = () =>
  ({
    name: "BatchDeleteTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchDeleteTable",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchDeleteTableRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchDeleteTableRequest,
    output: BatchDeleteTableResponse,
    errors: [
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNotReadyException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchDeleteTableVersionOperation = () =>
  ({
    name: "BatchDeleteTableVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchDeleteTableVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchDeleteTableVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchDeleteTableVersionRequest,
    output: BatchDeleteTableVersionResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchGetBlueprintsOperation = () =>
  ({
    name: "BatchGetBlueprints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchGetBlueprints",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetBlueprintsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetBlueprintsRequest,
    output: BatchGetBlueprintsResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchGetCrawlersOperation = () =>
  ({
    name: "BatchGetCrawlers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchGetCrawlers",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetCrawlersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetCrawlersRequest,
    output: BatchGetCrawlersResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const batchGetCustomEntityTypesOperation = () =>
  ({
    name: "BatchGetCustomEntityTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchGetCustomEntityTypes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetCustomEntityTypesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetCustomEntityTypesRequest,
    output: BatchGetCustomEntityTypesResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchGetDataQualityResultOperation = () =>
  ({
    name: "BatchGetDataQualityResult",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchGetDataQualityResult",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetDataQualityResultRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetDataQualityResultRequest,
    output: BatchGetDataQualityResultResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchGetDataQualityResultV2Operation = () =>
  ({
    name: "BatchGetDataQualityResultV2",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchGetDataQualityResultV2",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetDataQualityResultV2Request.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetDataQualityResultV2Request,
    output: BatchGetDataQualityResultV2Response,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchGetDataQualityRulesetEvaluationRunOperation = () =>
  ({
    name: "BatchGetDataQualityRulesetEvaluationRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchGetDataQualityRulesetEvaluationRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetDataQualityRulesetEvaluationRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetDataQualityRulesetEvaluationRunRequest,
    output: BatchGetDataQualityRulesetEvaluationRunResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchGetDevEndpointsOperation = () =>
  ({
    name: "BatchGetDevEndpoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchGetDevEndpoints",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetDevEndpointsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetDevEndpointsRequest,
    output: BatchGetDevEndpointsResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchGetIterableFormsOperation = () =>
  ({
    name: "BatchGetIterableForms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchGetIterableForms",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetIterableFormsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetIterableFormsRequest,
    output: BatchGetIterableFormsResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchGetJobsOperation = () =>
  ({
    name: "BatchGetJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchGetJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetJobsRequest,
    output: BatchGetJobsResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchGetPartitionOperation = () =>
  ({
    name: "BatchGetPartition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchGetPartition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetPartitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetPartitionRequest,
    output: BatchGetPartitionResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorFederationSourceRetryableException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorInvalidStateException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchGetTableOptimizerOperation = () =>
  ({
    name: "BatchGetTableOptimizer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchGetTableOptimizer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetTableOptimizerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetTableOptimizerRequest,
    output: BatchGetTableOptimizerResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchGetTriggersOperation = () =>
  ({
    name: "BatchGetTriggers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchGetTriggers",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetTriggersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetTriggersRequest,
    output: BatchGetTriggersResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchGetWorkflowsOperation = () =>
  ({
    name: "BatchGetWorkflows",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchGetWorkflows",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetWorkflowsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetWorkflowsRequest,
    output: BatchGetWorkflowsResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchPutDataQualityStatisticAnnotationOperation = () =>
  ({
    name: "BatchPutDataQualityStatisticAnnotation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchPutDataQualityStatisticAnnotation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchPutDataQualityStatisticAnnotationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchPutDataQualityStatisticAnnotationRequest,
    output: BatchPutDataQualityStatisticAnnotationResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchStopJobRunOperation = () =>
  ({
    name: "BatchStopJobRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchStopJobRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchStopJobRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchStopJobRunRequest,
    output: BatchStopJobRunResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const batchUpdatePartitionOperation = () =>
  ({
    name: "BatchUpdatePartition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.BatchUpdatePartition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchUpdatePartitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchUpdatePartitionRequest,
    output: BatchUpdatePartitionResponse,
    errors: [
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const cancelDataQualityRuleRecommendationRunOperation = () =>
  ({
    name: "CancelDataQualityRuleRecommendationRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CancelDataQualityRuleRecommendationRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CancelDataQualityRuleRecommendationRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CancelDataQualityRuleRecommendationRunRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const cancelDataQualityRulesetEvaluationRunOperation = () =>
  ({
    name: "CancelDataQualityRulesetEvaluationRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CancelDataQualityRulesetEvaluationRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CancelDataQualityRulesetEvaluationRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CancelDataQualityRulesetEvaluationRunRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const cancelMLTaskRunOperation = () =>
  ({
    name: "CancelMLTaskRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CancelMLTaskRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CancelMLTaskRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CancelMLTaskRunRequest,
    output: CancelMLTaskRunResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const cancelStatementOperation = () =>
  ({
    name: "CancelStatement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CancelStatement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CancelStatementRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CancelStatementRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorIllegalSessionStateException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const checkSchemaVersionValidityOperation = () =>
  ({
    name: "CheckSchemaVersionValidity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CheckSchemaVersionValidity",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CheckSchemaVersionValidityInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CheckSchemaVersionValidityInput,
    output: CheckSchemaVersionValidityResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorInvalidInputException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createBlueprintOperation = () =>
  ({
    name: "CreateBlueprint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateBlueprint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateBlueprintRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateBlueprintRequest,
    output: CreateBlueprintResponse,
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createCatalogOperation = () =>
  ({
    name: "CreateCatalog",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateCatalog",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateCatalogRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCatalogRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorAlreadyExistsException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorFederatedResourceAlreadyExistsException,
      glueErrorFederationSourceException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createClassifierOperation = () =>
  ({
    name: "CreateClassifier",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateClassifier",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateClassifierRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateClassifierRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const createColumnStatisticsTaskSettingsOperation = () =>
  ({
    name: "CreateColumnStatisticsTaskSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateColumnStatisticsTaskSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateColumnStatisticsTaskSettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateColumnStatisticsTaskSettingsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorAlreadyExistsException,
      glueErrorColumnStatisticsTaskRunningException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
    ],
  }) as const;

const createConnectionOperation = () =>
  ({
    name: "CreateConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateConnectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateConnectionRequest,
    output: CreateConnectionResponse,
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
    ],
  }) as const;

const createCrawlerOperation = () =>
  ({
    name: "CreateCrawler",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateCrawler",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateCrawlerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCrawlerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
    ],
  }) as const;

const createCustomEntityTypeOperation = () =>
  ({
    name: "CreateCustomEntityType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateCustomEntityType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateCustomEntityTypeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCustomEntityTypeRequest,
    output: CreateCustomEntityTypeResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorAlreadyExistsException,
      glueErrorIdempotentParameterMismatchException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createDataQualityEvaluationConfigOperation = () =>
  ({
    name: "CreateDataQualityEvaluationConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateDataQualityEvaluationConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateDataQualityEvaluationConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDataQualityEvaluationConfigRequest,
    output: CreateDataQualityEvaluationConfigResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorAlreadyExistsException,
      glueErrorEntityNotFoundException,
      glueErrorIdempotentParameterMismatchException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createDataQualityRulesetOperation = () =>
  ({
    name: "CreateDataQualityRuleset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateDataQualityRuleset",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateDataQualityRulesetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDataQualityRulesetRequest,
    output: CreateDataQualityRulesetResponse,
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createDatabaseOperation = () =>
  ({
    name: "CreateDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateDatabase",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateDatabaseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDatabaseRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorConcurrentModificationException,
      glueErrorFederatedResourceAlreadyExistsException,
      glueErrorFederationSourceException,
      glueErrorFederationSourceRetryableException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createDevEndpointOperation = () =>
  ({
    name: "CreateDevEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateDevEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateDevEndpointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDevEndpointRequest,
    output: CreateDevEndpointResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorAlreadyExistsException,
      glueErrorIdempotentParameterMismatchException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorValidationException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createGlossaryOperation = () =>
  ({
    name: "CreateGlossary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateGlossary",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateGlossaryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateGlossaryRequest,
    output: CreateGlossaryResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorAlreadyExistsException,
      glueErrorConcurrentModificationException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createGlossaryTermOperation = () =>
  ({
    name: "CreateGlossaryTerm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateGlossaryTerm",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateGlossaryTermRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateGlossaryTermRequest,
    output: CreateGlossaryTermResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorAlreadyExistsException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createGlueIdentityCenterConfigurationOperation = () =>
  ({
    name: "CreateGlueIdentityCenterConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateGlueIdentityCenterConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateGlueIdentityCenterConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateGlueIdentityCenterConfigurationRequest,
    output: CreateGlueIdentityCenterConfigurationResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorAlreadyExistsException,
      glueErrorConcurrentModificationException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createIntegrationOperation = () =>
  ({
    name: "CreateIntegration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateIntegration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateIntegrationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateIntegrationRequest,
    output: CreateIntegrationResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConflictException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorKMSKeyNotAccessibleFault,
      glueErrorResourceNumberLimitExceededException,
      glueErrorValidationException,
      glueErrorIntegrationQuotaExceededFault,
      glueErrorResourceNotFoundException,
      glueErrorIntegrationConflictOperationFault,
      glueErrorInternalServerException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createIntegrationResourcePropertyOperation = () =>
  ({
    name: "CreateIntegrationResourceProperty",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateIntegrationResourceProperty",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateIntegrationResourcePropertyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateIntegrationResourcePropertyRequest,
    output: CreateIntegrationResourcePropertyResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConflictException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorValidationException,
      glueErrorResourceNotFoundException,
      glueErrorInternalServerException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createIntegrationTablePropertiesOperation = () =>
  ({
    name: "CreateIntegrationTableProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateIntegrationTableProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateIntegrationTablePropertiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateIntegrationTablePropertiesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorValidationException,
      glueErrorResourceNotFoundException,
      glueErrorInternalServerException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createJobOperation = () =>
  ({
    name: "CreateJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateJob",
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
      glueErrorAlreadyExistsException,
      glueErrorConcurrentModificationException,
      glueErrorIdempotentParameterMismatchException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createMLTransformOperation = () =>
  ({
    name: "CreateMLTransform",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateMLTransform",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateMLTransformRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateMLTransformRequest,
    output: CreateMLTransformResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorAlreadyExistsException,
      glueErrorIdempotentParameterMismatchException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createPartitionOperation = () =>
  ({
    name: "CreatePartition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreatePartition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreatePartitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePartitionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createPartitionIndexOperation = () =>
  ({
    name: "CreatePartitionIndex",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreatePartitionIndex",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreatePartitionIndexRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePartitionIndexRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createRegistryOperation = () =>
  ({
    name: "CreateRegistry",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateRegistry",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateRegistryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateRegistryInput,
    output: CreateRegistryResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorAlreadyExistsException,
      glueErrorConcurrentModificationException,
      glueErrorInvalidInputException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createSchemaOperation = () =>
  ({
    name: "CreateSchema",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateSchema",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateSchemaInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateSchemaInput,
    output: CreateSchemaResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorAlreadyExistsException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createScriptOperation = () =>
  ({
    name: "CreateScript",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateScript",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateScriptRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateScriptRequest,
    output: CreateScriptResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createSecurityConfigurationOperation = () =>
  ({
    name: "CreateSecurityConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateSecurityConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateSecurityConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateSecurityConfigurationRequest,
    output: CreateSecurityConfigurationResponse,
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createSessionOperation = () =>
  ({
    name: "CreateSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateSessionRequest,
    output: CreateSessionResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorAlreadyExistsException,
      glueErrorIdempotentParameterMismatchException,
      glueErrorInvalidInputException,
      glueErrorOperationNotSupportedException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorValidationException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createTableOperation = () =>
  ({
    name: "CreateTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateTable",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateTableRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateTableRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorFederationSourceRetryableException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNotReadyException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createTableOptimizerOperation = () =>
  ({
    name: "CreateTableOptimizer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateTableOptimizer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateTableOptimizerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateTableOptimizerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorAlreadyExistsException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorValidationException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createTriggerOperation = () =>
  ({
    name: "CreateTrigger",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateTrigger",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateTriggerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateTriggerRequest,
    output: CreateTriggerResponse,
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorIdempotentParameterMismatchException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createUsageProfileOperation = () =>
  ({
    name: "CreateUsageProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateUsageProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateUsageProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateUsageProfileRequest,
    output: CreateUsageProfileResponse,
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorInvalidInputException,
      glueErrorOperationNotSupportedException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createUserDefinedFunctionOperation = () =>
  ({
    name: "CreateUserDefinedFunction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateUserDefinedFunction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateUserDefinedFunctionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateUserDefinedFunctionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const createWorkflowOperation = () =>
  ({
    name: "CreateWorkflow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.CreateWorkflow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateWorkflowRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateWorkflowRequest,
    output: CreateWorkflowResponse,
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorConcurrentModificationException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteAssetOperation = () =>
  ({
    name: "DeleteAsset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteAsset",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteAssetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAssetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteAttachmentOperation = () =>
  ({
    name: "DeleteAttachment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteAttachment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteAttachmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAttachmentRequest,
    output: DeleteAttachmentResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteBlueprintOperation = () =>
  ({
    name: "DeleteBlueprint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteBlueprint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteBlueprintRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteBlueprintRequest,
    output: DeleteBlueprintResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteCatalogOperation = () =>
  ({
    name: "DeleteCatalog",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteCatalog",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteCatalogRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCatalogRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteClassifierOperation = () =>
  ({
    name: "DeleteClassifier",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteClassifier",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteClassifierRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteClassifierRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const deleteColumnStatisticsForPartitionOperation = () =>
  ({
    name: "DeleteColumnStatisticsForPartition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteColumnStatisticsForPartition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteColumnStatisticsForPartitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteColumnStatisticsForPartitionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteColumnStatisticsForTableOperation = () =>
  ({
    name: "DeleteColumnStatisticsForTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteColumnStatisticsForTable",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteColumnStatisticsForTableRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteColumnStatisticsForTableRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteColumnStatisticsTaskSettingsOperation = () =>
  ({
    name: "DeleteColumnStatisticsTaskSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteColumnStatisticsTaskSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteColumnStatisticsTaskSettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteColumnStatisticsTaskSettingsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const deleteConnectionOperation = () =>
  ({
    name: "DeleteConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteConnectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteConnectionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const deleteConnectionTypeOperation = () =>
  ({
    name: "DeleteConnectionType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteConnectionType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteConnectionTypeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteConnectionTypeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorValidationException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteCrawlerOperation = () =>
  ({
    name: "DeleteCrawler",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteCrawler",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteCrawlerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCrawlerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorCrawlerRunningException,
      glueErrorEntityNotFoundException,
      glueErrorOperationTimeoutException,
      glueErrorSchedulerTransitioningException,
    ],
  }) as const;

const deleteCustomEntityTypeOperation = () =>
  ({
    name: "DeleteCustomEntityType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteCustomEntityType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteCustomEntityTypeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCustomEntityTypeRequest,
    output: DeleteCustomEntityTypeResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteDataQualityEvaluationConfigOperation = () =>
  ({
    name: "DeleteDataQualityEvaluationConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteDataQualityEvaluationConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteDataQualityEvaluationConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDataQualityEvaluationConfigRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteDataQualityRulesetOperation = () =>
  ({
    name: "DeleteDataQualityRuleset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteDataQualityRuleset",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteDataQualityRulesetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDataQualityRulesetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteDatabaseOperation = () =>
  ({
    name: "DeleteDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteDatabase",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteDatabaseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDatabaseRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorFederationSourceRetryableException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteDevEndpointOperation = () =>
  ({
    name: "DeleteDevEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteDevEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteDevEndpointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDevEndpointRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteFormTypeOperation = () =>
  ({
    name: "DeleteFormType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteFormType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteFormTypeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteFormTypeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorConflictException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteGlossaryOperation = () =>
  ({
    name: "DeleteGlossary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteGlossary",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteGlossaryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteGlossaryRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorConflictException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteGlossaryTermOperation = () =>
  ({
    name: "DeleteGlossaryTerm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteGlossaryTerm",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteGlossaryTermRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteGlossaryTermRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorConflictException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteGlueIdentityCenterConfigurationOperation = () =>
  ({
    name: "DeleteGlueIdentityCenterConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteGlueIdentityCenterConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteGlueIdentityCenterConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteGlueIdentityCenterConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteIntegrationOperation = () =>
  ({
    name: "DeleteIntegration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteIntegration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteIntegrationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteIntegrationRequest,
    output: DeleteIntegrationResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConflictException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorInvalidIntegrationStateFault,
      glueErrorInvalidStateException,
      glueErrorValidationException,
      glueErrorIntegrationNotFoundFault,
      glueErrorIntegrationConflictOperationFault,
      glueErrorInternalServerException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteIntegrationResourcePropertyOperation = () =>
  ({
    name: "DeleteIntegrationResourceProperty",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteIntegrationResourceProperty",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteIntegrationResourcePropertyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteIntegrationResourcePropertyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorValidationException,
      glueErrorResourceNotFoundException,
      glueErrorInternalServerException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteIntegrationTablePropertiesOperation = () =>
  ({
    name: "DeleteIntegrationTableProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteIntegrationTableProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteIntegrationTablePropertiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteIntegrationTablePropertiesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorValidationException,
      glueErrorResourceNotFoundException,
      glueErrorInternalServerException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteJobOperation = () =>
  ({
    name: "DeleteJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteJob",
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
    output: DeleteJobResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteMLTransformOperation = () =>
  ({
    name: "DeleteMLTransform",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteMLTransform",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteMLTransformRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteMLTransformRequest,
    output: DeleteMLTransformResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deletePartitionOperation = () =>
  ({
    name: "DeletePartition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeletePartition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeletePartitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeletePartitionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deletePartitionIndexOperation = () =>
  ({
    name: "DeletePartitionIndex",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeletePartitionIndex",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeletePartitionIndexRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeletePartitionIndexRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorConflictException,
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteRegistryOperation = () =>
  ({
    name: "DeleteRegistry",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteRegistry",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteRegistryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteRegistryInput,
    output: DeleteRegistryResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteResourcePolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorConditionCheckFailureException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteSchemaOperation = () =>
  ({
    name: "DeleteSchema",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteSchema",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteSchemaInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteSchemaInput,
    output: DeleteSchemaResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
    ],
  }) as const;

const deleteSchemaVersionsOperation = () =>
  ({
    name: "DeleteSchemaVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteSchemaVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteSchemaVersionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteSchemaVersionsInput,
    output: DeleteSchemaVersionsResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
    ],
  }) as const;

const deleteSecurityConfigurationOperation = () =>
  ({
    name: "DeleteSecurityConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteSecurityConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteSecurityConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteSecurityConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteSessionOperation = () =>
  ({
    name: "DeleteSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteSessionRequest,
    output: DeleteSessionResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorIllegalSessionStateException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteTableOperation = () =>
  ({
    name: "DeleteTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteTable",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteTableRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteTableRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorFederationSourceRetryableException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNotReadyException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteTableOptimizerOperation = () =>
  ({
    name: "DeleteTableOptimizer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteTableOptimizer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteTableOptimizerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteTableOptimizerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteTableVersionOperation = () =>
  ({
    name: "DeleteTableVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteTableVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteTableVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteTableVersionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteTriggerOperation = () =>
  ({
    name: "DeleteTrigger",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteTrigger",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteTriggerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteTriggerRequest,
    output: DeleteTriggerResponse,
    errors: [
      glueErrorConcurrentModificationException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteUsageProfileOperation = () =>
  ({
    name: "DeleteUsageProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteUsageProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteUsageProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteUsageProfileRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationNotSupportedException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteUserDefinedFunctionOperation = () =>
  ({
    name: "DeleteUserDefinedFunction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteUserDefinedFunction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteUserDefinedFunctionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteUserDefinedFunctionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const deleteWorkflowOperation = () =>
  ({
    name: "DeleteWorkflow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DeleteWorkflow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteWorkflowRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteWorkflowRequest,
    output: DeleteWorkflowResponse,
    errors: [
      glueErrorConcurrentModificationException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const describeConnectionTypeOperation = () =>
  ({
    name: "DescribeConnectionType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DescribeConnectionType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeConnectionTypeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeConnectionTypeRequest,
    output: DescribeConnectionTypeResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorInvalidInputException,
      glueErrorValidationException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const describeEntityOperation = () =>
  ({
    name: "DescribeEntity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DescribeEntity",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeEntityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEntityRequest,
    output: DescribeEntityResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorValidationException,
    ],
  }) as const;

const describeInboundIntegrationsOperation = () =>
  ({
    name: "DescribeInboundIntegrations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DescribeInboundIntegrations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeInboundIntegrationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeInboundIntegrationsRequest,
    output: DescribeInboundIntegrationsResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationNotSupportedException,
      glueErrorValidationException,
      glueErrorIntegrationNotFoundFault,
      glueErrorTargetResourceNotFound,
      glueErrorInternalServerException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const describeIntegrationsOperation = () =>
  ({
    name: "DescribeIntegrations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DescribeIntegrations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeIntegrationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeIntegrationsRequest,
    output: DescribeIntegrationsResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorValidationException,
      glueErrorIntegrationNotFoundFault,
      glueErrorInternalServerException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const disassociateGlossaryTermsOperation = () =>
  ({
    name: "DisassociateGlossaryTerms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.DisassociateGlossaryTerms",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: DisassociateGlossaryTermsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateGlossaryTermsRequest,
    output: DisassociateGlossaryTermsResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getAssetOperation = () =>
  ({
    name: "GetAsset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetAsset",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetAssetInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAssetInput,
    output: GetAssetOutput,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getAssetTypeOperation = () =>
  ({
    name: "GetAssetType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetAssetType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetAssetTypeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAssetTypeRequest,
    output: GetAssetTypeResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getBlueprintOperation = () =>
  ({
    name: "GetBlueprint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetBlueprint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetBlueprintRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetBlueprintRequest,
    output: GetBlueprintResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getBlueprintRunOperation = () =>
  ({
    name: "GetBlueprintRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetBlueprintRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetBlueprintRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetBlueprintRunRequest,
    output: GetBlueprintRunResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getBlueprintRunsOperation = () =>
  ({
    name: "GetBlueprintRuns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetBlueprintRuns",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetBlueprintRunsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetBlueprintRunsRequest,
    output: GetBlueprintRunsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getCatalogOperation = () =>
  ({
    name: "GetCatalog",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetCatalog",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetCatalogRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCatalogRequest,
    output: GetCatalogResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorFederationSourceRetryableException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getCatalogDiscoveryOperation = () =>
  ({
    name: "GetCatalogDiscovery",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetCatalogDiscovery",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetCatalogDiscoveryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCatalogDiscoveryInput,
    output: GetCatalogDiscoveryOutput,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getCatalogImportStatusOperation = () =>
  ({
    name: "GetCatalogImportStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetCatalogImportStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetCatalogImportStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCatalogImportStatusRequest,
    output: GetCatalogImportStatusResponse,
    errors: [
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getCatalogsOperation = () =>
  ({
    name: "GetCatalogs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetCatalogs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetCatalogsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCatalogsRequest,
    output: GetCatalogsResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorFederationSourceRetryableException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getClassifierOperation = () =>
  ({
    name: "GetClassifier",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetClassifier",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetClassifierRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetClassifierRequest,
    output: GetClassifierResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const getClassifiersOperation = () =>
  ({
    name: "GetClassifiers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetClassifiers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetClassifiersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetClassifiersRequest,
    output: GetClassifiersResponse,
    errors: [glueErrorOperationTimeoutException],
  }) as const;

const getColumnStatisticsForPartitionOperation = () =>
  ({
    name: "GetColumnStatisticsForPartition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetColumnStatisticsForPartition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetColumnStatisticsForPartitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetColumnStatisticsForPartitionRequest,
    output: GetColumnStatisticsForPartitionResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getColumnStatisticsForTableOperation = () =>
  ({
    name: "GetColumnStatisticsForTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetColumnStatisticsForTable",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetColumnStatisticsForTableRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetColumnStatisticsForTableRequest,
    output: GetColumnStatisticsForTableResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getColumnStatisticsTaskRunOperation = () =>
  ({
    name: "GetColumnStatisticsTaskRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetColumnStatisticsTaskRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetColumnStatisticsTaskRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetColumnStatisticsTaskRunRequest,
    output: GetColumnStatisticsTaskRunResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const getColumnStatisticsTaskRunsOperation = () =>
  ({
    name: "GetColumnStatisticsTaskRuns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetColumnStatisticsTaskRuns",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetColumnStatisticsTaskRunsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetColumnStatisticsTaskRunsRequest,
    output: GetColumnStatisticsTaskRunsResponse,
    errors: [glueErrorOperationTimeoutException],
  }) as const;

const getColumnStatisticsTaskSettingsOperation = () =>
  ({
    name: "GetColumnStatisticsTaskSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetColumnStatisticsTaskSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetColumnStatisticsTaskSettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetColumnStatisticsTaskSettingsRequest,
    output: GetColumnStatisticsTaskSettingsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const getConnectionOperation = () =>
  ({
    name: "GetConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetConnectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetConnectionRequest,
    output: GetConnectionResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const getConnectionsOperation = () =>
  ({
    name: "GetConnections",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetConnections",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetConnectionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetConnectionsRequest,
    output: GetConnectionsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const getCrawlerOperation = () =>
  ({
    name: "GetCrawler",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetCrawler",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetCrawlerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCrawlerRequest,
    output: GetCrawlerResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const getCrawlerMetricsOperation = () =>
  ({
    name: "GetCrawlerMetrics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetCrawlerMetrics",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetCrawlerMetricsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCrawlerMetricsRequest,
    output: GetCrawlerMetricsResponse,
    errors: [glueErrorOperationTimeoutException],
  }) as const;

const getCrawlersOperation = () =>
  ({
    name: "GetCrawlers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetCrawlers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetCrawlersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCrawlersRequest,
    output: GetCrawlersResponse,
    errors: [glueErrorOperationTimeoutException],
  }) as const;

const getCustomEntityTypeOperation = () =>
  ({
    name: "GetCustomEntityType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetCustomEntityType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetCustomEntityTypeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCustomEntityTypeRequest,
    output: GetCustomEntityTypeResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getDashboardUrlOperation = () =>
  ({
    name: "GetDashboardUrl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetDashboardUrl",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDashboardUrlRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDashboardUrlRequest,
    output: GetDashboardUrlResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationNotSupportedException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getDataCatalogEncryptionSettingsOperation = () =>
  ({
    name: "GetDataCatalogEncryptionSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetDataCatalogEncryptionSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDataCatalogEncryptionSettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDataCatalogEncryptionSettingsRequest,
    output: GetDataCatalogEncryptionSettingsResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getDataCatalogExportConfigurationOperation = () =>
  ({
    name: "GetDataCatalogExportConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetDataCatalogExportConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDataCatalogExportConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDataCatalogExportConfigurationInput,
    output: GetDataCatalogExportConfigurationOutput,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getDataQualityEvaluationConfigOperation = () =>
  ({
    name: "GetDataQualityEvaluationConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetDataQualityEvaluationConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDataQualityEvaluationConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDataQualityEvaluationConfigRequest,
    output: GetDataQualityEvaluationConfigResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getDataQualityModelOperation = () =>
  ({
    name: "GetDataQualityModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetDataQualityModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDataQualityModelRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDataQualityModelRequest,
    output: GetDataQualityModelResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getDataQualityModelResultOperation = () =>
  ({
    name: "GetDataQualityModelResult",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetDataQualityModelResult",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDataQualityModelResultRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDataQualityModelResultRequest,
    output: GetDataQualityModelResultResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getDataQualityResultOperation = () =>
  ({
    name: "GetDataQualityResult",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetDataQualityResult",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDataQualityResultRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDataQualityResultRequest,
    output: GetDataQualityResultResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getDataQualityResultV2Operation = () =>
  ({
    name: "GetDataQualityResultV2",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetDataQualityResultV2",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDataQualityResultV2Request.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDataQualityResultV2Request,
    output: GetDataQualityResultV2Response,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getDataQualityRuleRecommendationRunOperation = () =>
  ({
    name: "GetDataQualityRuleRecommendationRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetDataQualityRuleRecommendationRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDataQualityRuleRecommendationRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDataQualityRuleRecommendationRunRequest,
    output: GetDataQualityRuleRecommendationRunResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getDataQualityRulesetOperation = () =>
  ({
    name: "GetDataQualityRuleset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetDataQualityRuleset",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDataQualityRulesetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDataQualityRulesetRequest,
    output: GetDataQualityRulesetResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getDataQualityRulesetEvaluationRunOperation = () =>
  ({
    name: "GetDataQualityRulesetEvaluationRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetDataQualityRulesetEvaluationRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDataQualityRulesetEvaluationRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDataQualityRulesetEvaluationRunRequest,
    output: GetDataQualityRulesetEvaluationRunResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getDatabaseOperation = () =>
  ({
    name: "GetDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetDatabase",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDatabaseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDatabaseRequest,
    output: GetDatabaseResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorFederationSourceRetryableException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getDatabasesOperation = () =>
  ({
    name: "GetDatabases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetDatabases",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetDatabasesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDatabasesRequest,
    output: GetDatabasesResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorFederationSourceRetryableException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getDataflowGraphOperation = () =>
  ({
    name: "GetDataflowGraph",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetDataflowGraph",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDataflowGraphRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDataflowGraphRequest,
    output: GetDataflowGraphResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getDevEndpointOperation = () =>
  ({
    name: "GetDevEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetDevEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDevEndpointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDevEndpointRequest,
    output: GetDevEndpointResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getDevEndpointsOperation = () =>
  ({
    name: "GetDevEndpoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetDevEndpoints",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetDevEndpointsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDevEndpointsRequest,
    output: GetDevEndpointsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getEntityRecordsOperation = () =>
  ({
    name: "GetEntityRecords",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetEntityRecords",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetEntityRecordsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetEntityRecordsRequest,
    output: GetEntityRecordsResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorValidationException,
    ],
  }) as const;

const getFormTypeOperation = () =>
  ({
    name: "GetFormType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetFormType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetFormTypeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetFormTypeRequest,
    output: GetFormTypeResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getGlossaryOperation = () =>
  ({
    name: "GetGlossary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetGlossary",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetGlossaryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetGlossaryRequest,
    output: GetGlossaryResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getGlossaryTermOperation = () =>
  ({
    name: "GetGlossaryTerm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetGlossaryTerm",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetGlossaryTermRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetGlossaryTermRequest,
    output: GetGlossaryTermResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getGlueIdentityCenterConfigurationOperation = () =>
  ({
    name: "GetGlueIdentityCenterConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetGlueIdentityCenterConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetGlueIdentityCenterConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetGlueIdentityCenterConfigurationRequest,
    output: GetGlueIdentityCenterConfigurationResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getIntegrationResourcePropertyOperation = () =>
  ({
    name: "GetIntegrationResourceProperty",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetIntegrationResourceProperty",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetIntegrationResourcePropertyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetIntegrationResourcePropertyRequest,
    output: GetIntegrationResourcePropertyResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorValidationException,
      glueErrorResourceNotFoundException,
      glueErrorInternalServerException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getIntegrationTablePropertiesOperation = () =>
  ({
    name: "GetIntegrationTableProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetIntegrationTableProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetIntegrationTablePropertiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetIntegrationTablePropertiesRequest,
    output: GetIntegrationTablePropertiesResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorValidationException,
      glueErrorResourceNotFoundException,
      glueErrorInternalServerException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getJobOperation = () =>
  ({
    name: "GetJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetJobRequest,
    output: GetJobResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getJobBookmarkOperation = () =>
  ({
    name: "GetJobBookmark",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetJobBookmark",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetJobBookmarkRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetJobBookmarkRequest,
    output: GetJobBookmarkResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorValidationException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getJobRunOperation = () =>
  ({
    name: "GetJobRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetJobRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetJobRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetJobRunRequest,
    output: GetJobRunResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getJobRunsOperation = () =>
  ({
    name: "GetJobRuns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetJobRuns",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetJobRunsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetJobRunsRequest,
    output: GetJobRunsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getJobUpgradeAnalysisOperation = () =>
  ({
    name: "GetJobUpgradeAnalysis",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetJobUpgradeAnalysis",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetJobUpgradeAnalysisRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetJobUpgradeAnalysisRequest,
    output: GetJobUpgradeAnalysisResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationNotSupportedException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getJobsOperation = () =>
  ({
    name: "GetJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetJobsRequest,
    output: GetJobsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getLineageNodeOperation = () =>
  ({
    name: "GetLineageNode",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetLineageNode",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetLineageNodeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetLineageNodeRequest,
    output: GetLineageNodeResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getMLTaskRunOperation = () =>
  ({
    name: "GetMLTaskRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetMLTaskRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetMLTaskRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetMLTaskRunRequest,
    output: GetMLTaskRunResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getMLTaskRunsOperation = () =>
  ({
    name: "GetMLTaskRuns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetMLTaskRuns",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetMLTaskRunsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetMLTaskRunsRequest,
    output: GetMLTaskRunsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getMLTransformOperation = () =>
  ({
    name: "GetMLTransform",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetMLTransform",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetMLTransformRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetMLTransformRequest,
    output: GetMLTransformResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getMLTransformsOperation = () =>
  ({
    name: "GetMLTransforms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetMLTransforms",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetMLTransformsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetMLTransformsRequest,
    output: GetMLTransformsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getMappingOperation = () =>
  ({
    name: "GetMapping",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetMapping",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetMappingRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetMappingRequest,
    output: GetMappingResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getMaterializedViewRefreshTaskRunOperation = () =>
  ({
    name: "GetMaterializedViewRefreshTaskRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetMaterializedViewRefreshTaskRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetMaterializedViewRefreshTaskRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetMaterializedViewRefreshTaskRunRequest,
    output: GetMaterializedViewRefreshTaskRunResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const getPartitionOperation = () =>
  ({
    name: "GetPartition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetPartition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetPartitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetPartitionRequest,
    output: GetPartitionResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorFederationSourceRetryableException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getPartitionIndexesOperation = () =>
  ({
    name: "GetPartitionIndexes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetPartitionIndexes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetPartitionIndexesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetPartitionIndexesRequest,
    output: GetPartitionIndexesResponse,
    errors: [
      glueErrorConflictException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getPartitionsOperation = () =>
  ({
    name: "GetPartitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetPartitions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetPartitionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetPartitionsRequest,
    output: GetPartitionsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorFederationSourceRetryableException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorInvalidStateException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNotReadyException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getPlanOperation = () =>
  ({
    name: "GetPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetPlan",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetPlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetPlanRequest,
    output: GetPlanResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getRegistryOperation = () =>
  ({
    name: "GetRegistry",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetRegistry",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetRegistryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRegistryInput,
    output: GetRegistryResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getResourcePoliciesOperation = () =>
  ({
    name: "GetResourcePolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetResourcePolicies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetResourcePoliciesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetResourcePoliciesRequest,
    output: GetResourcePoliciesResponse,
    errors: [
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetResourcePolicyRequest,
    output: GetResourcePolicyResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getSchemaOperation = () =>
  ({
    name: "GetSchema",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetSchema",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSchemaInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSchemaInput,
    output: GetSchemaResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getSchemaByDefinitionOperation = () =>
  ({
    name: "GetSchemaByDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetSchemaByDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSchemaByDefinitionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSchemaByDefinitionInput,
    output: GetSchemaByDefinitionResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getSchemaVersionOperation = () =>
  ({
    name: "GetSchemaVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetSchemaVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSchemaVersionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSchemaVersionInput,
    output: GetSchemaVersionResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getSchemaVersionsDiffOperation = () =>
  ({
    name: "GetSchemaVersionsDiff",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetSchemaVersionsDiff",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSchemaVersionsDiffInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSchemaVersionsDiffInput,
    output: GetSchemaVersionsDiffResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getSecurityConfigurationOperation = () =>
  ({
    name: "GetSecurityConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetSecurityConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSecurityConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSecurityConfigurationRequest,
    output: GetSecurityConfigurationResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getSecurityConfigurationsOperation = () =>
  ({
    name: "GetSecurityConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetSecurityConfigurations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetSecurityConfigurationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSecurityConfigurationsRequest,
    output: GetSecurityConfigurationsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getSessionOperation = () =>
  ({
    name: "GetSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSessionRequest,
    output: GetSessionResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getSessionEndpointOperation = () =>
  ({
    name: "GetSessionEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetSessionEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSessionEndpointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSessionEndpointRequest,
    output: GetSessionEndpointResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorIllegalSessionStateException,
      glueErrorInvalidInputException,
      glueErrorOperationNotSupportedException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getStatementOperation = () =>
  ({
    name: "GetStatement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetStatement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetStatementRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetStatementRequest,
    output: GetStatementResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorIllegalSessionStateException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getSystemLogsForJobRunOperation = () =>
  ({
    name: "GetSystemLogsForJobRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetSystemLogsForJobRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSystemLogsForJobRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSystemLogsForJobRunRequest,
    output: GetSystemLogsForJobRunResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getSystemLogsForSessionOperation = () =>
  ({
    name: "GetSystemLogsForSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetSystemLogsForSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSystemLogsForSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSystemLogsForSessionRequest,
    output: GetSystemLogsForSessionResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getSystemTableOperation = () =>
  ({
    name: "GetSystemTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetSystemTable",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSystemTableRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSystemTableRequest,
    output: GetSystemTableResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorInvalidInputException,
      glueErrorOperationNotSupportedException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getTableOperation = () =>
  ({
    name: "GetTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetTable",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetTableRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetTableRequest,
    output: GetTableResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorFederationSourceRetryableException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNotReadyException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getTableOptimizerOperation = () =>
  ({
    name: "GetTableOptimizer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetTableOptimizer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetTableOptimizerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetTableOptimizerRequest,
    output: GetTableOptimizerResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getTableVersionOperation = () =>
  ({
    name: "GetTableVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetTableVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetTableVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetTableVersionRequest,
    output: GetTableVersionResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getTableVersionsOperation = () =>
  ({
    name: "GetTableVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetTableVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetTableVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetTableVersionsRequest,
    output: GetTableVersionsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getTablesOperation = () =>
  ({
    name: "GetTables",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetTables",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetTablesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetTablesRequest,
    output: GetTablesResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorFederationSourceRetryableException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getTagsOperation = () =>
  ({
    name: "GetTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetTagsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetTagsRequest,
    output: GetTagsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getTriggerOperation = () =>
  ({
    name: "GetTrigger",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetTrigger",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetTriggerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetTriggerRequest,
    output: GetTriggerResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getTriggersOperation = () =>
  ({
    name: "GetTriggers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetTriggers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetTriggersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetTriggersRequest,
    output: GetTriggersResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getUnfilteredPartitionMetadataOperation = () =>
  ({
    name: "GetUnfilteredPartitionMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetUnfilteredPartitionMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetUnfilteredPartitionMetadataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetUnfilteredPartitionMetadataRequest,
    output: GetUnfilteredPartitionMetadataResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorFederationSourceRetryableException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorPermissionTypeMismatchException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getUnfilteredPartitionsMetadataOperation = () =>
  ({
    name: "GetUnfilteredPartitionsMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetUnfilteredPartitionsMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetUnfilteredPartitionsMetadataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetUnfilteredPartitionsMetadataRequest,
    output: GetUnfilteredPartitionsMetadataResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorFederationSourceRetryableException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorPermissionTypeMismatchException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getUnfilteredTableMetadataOperation = () =>
  ({
    name: "GetUnfilteredTableMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetUnfilteredTableMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetUnfilteredTableMetadataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetUnfilteredTableMetadataRequest,
    output: GetUnfilteredTableMetadataResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorFederationSourceRetryableException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorPermissionTypeMismatchException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getUsageProfileOperation = () =>
  ({
    name: "GetUsageProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetUsageProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetUsageProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetUsageProfileRequest,
    output: GetUsageProfileResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationNotSupportedException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getUserDefinedFunctionOperation = () =>
  ({
    name: "GetUserDefinedFunction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetUserDefinedFunction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetUserDefinedFunctionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetUserDefinedFunctionRequest,
    output: GetUserDefinedFunctionResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getUserDefinedFunctionsOperation = () =>
  ({
    name: "GetUserDefinedFunctions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetUserDefinedFunctions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetUserDefinedFunctionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetUserDefinedFunctionsRequest,
    output: GetUserDefinedFunctionsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getWorkflowOperation = () =>
  ({
    name: "GetWorkflow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetWorkflow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetWorkflowRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetWorkflowRequest,
    output: GetWorkflowResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getWorkflowRunOperation = () =>
  ({
    name: "GetWorkflowRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetWorkflowRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetWorkflowRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetWorkflowRunRequest,
    output: GetWorkflowRunResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getWorkflowRunPropertiesOperation = () =>
  ({
    name: "GetWorkflowRunProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetWorkflowRunProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetWorkflowRunPropertiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetWorkflowRunPropertiesRequest,
    output: GetWorkflowRunPropertiesResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const getWorkflowRunsOperation = () =>
  ({
    name: "GetWorkflowRuns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.GetWorkflowRuns",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetWorkflowRunsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetWorkflowRunsRequest,
    output: GetWorkflowRunsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const importCatalogToGlueOperation = () =>
  ({
    name: "ImportCatalogToGlue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ImportCatalogToGlue",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ImportCatalogToGlueRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ImportCatalogToGlueRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listAssetTypesOperation = () =>
  ({
    name: "ListAssetTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListAssetTypes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAssetTypesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAssetTypesRequest,
    output: ListAssetTypesResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listBlueprintsOperation = () =>
  ({
    name: "ListBlueprints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListBlueprints",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListBlueprintsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListBlueprintsRequest,
    output: ListBlueprintsResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listColumnStatisticsTaskRunsOperation = () =>
  ({
    name: "ListColumnStatisticsTaskRuns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListColumnStatisticsTaskRuns",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListColumnStatisticsTaskRunsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListColumnStatisticsTaskRunsRequest,
    output: ListColumnStatisticsTaskRunsResponse,
    errors: [glueErrorOperationTimeoutException],
  }) as const;

const listConnectionTypesOperation = () =>
  ({
    name: "ListConnectionTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListConnectionTypes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListConnectionTypesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListConnectionTypesRequest,
    output: ListConnectionTypesResponse,
    errors: [glueErrorAccessDeniedException, glueErrorInternalServiceException],
  }) as const;

const listCrawlersOperation = () =>
  ({
    name: "ListCrawlers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListCrawlers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCrawlersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCrawlersRequest,
    output: ListCrawlersResponse,
    errors: [glueErrorOperationTimeoutException],
  }) as const;

const listCrawlsOperation = () =>
  ({
    name: "ListCrawls",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListCrawls",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListCrawlsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCrawlsRequest,
    output: ListCrawlsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const listCustomEntityTypesOperation = () =>
  ({
    name: "ListCustomEntityTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListCustomEntityTypes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCustomEntityTypesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCustomEntityTypesRequest,
    output: ListCustomEntityTypesResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listDataQualityEvaluationConfigsOperation = () =>
  ({
    name: "ListDataQualityEvaluationConfigs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListDataQualityEvaluationConfigs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListDataQualityEvaluationConfigsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDataQualityEvaluationConfigsRequest,
    output: ListDataQualityEvaluationConfigsResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listDataQualityResultsOperation = () =>
  ({
    name: "ListDataQualityResults",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListDataQualityResults",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListDataQualityResultsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDataQualityResultsRequest,
    output: ListDataQualityResultsResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listDataQualityResultsV2Operation = () =>
  ({
    name: "ListDataQualityResultsV2",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListDataQualityResultsV2",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListDataQualityResultsV2Request.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDataQualityResultsV2Request,
    output: ListDataQualityResultsV2Response,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listDataQualityRuleRecommendationRunsOperation = () =>
  ({
    name: "ListDataQualityRuleRecommendationRuns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListDataQualityRuleRecommendationRuns",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListDataQualityRuleRecommendationRunsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDataQualityRuleRecommendationRunsRequest,
    output: ListDataQualityRuleRecommendationRunsResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listDataQualityRulesetEvaluationRunsOperation = () =>
  ({
    name: "ListDataQualityRulesetEvaluationRuns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListDataQualityRulesetEvaluationRuns",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListDataQualityRulesetEvaluationRunsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDataQualityRulesetEvaluationRunsRequest,
    output: ListDataQualityRulesetEvaluationRunsResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listDataQualityRulesetsOperation = () =>
  ({
    name: "ListDataQualityRulesets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListDataQualityRulesets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListDataQualityRulesetsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDataQualityRulesetsRequest,
    output: ListDataQualityRulesetsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listDataQualityStatisticAnnotationsOperation = () =>
  ({
    name: "ListDataQualityStatisticAnnotations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListDataQualityStatisticAnnotations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListDataQualityStatisticAnnotationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDataQualityStatisticAnnotationsRequest,
    output: ListDataQualityStatisticAnnotationsResponse,
    errors: [glueErrorInvalidInputException, glueErrorInternalServiceException],
  }) as const;

const listDataQualityStatisticsOperation = () =>
  ({
    name: "ListDataQualityStatistics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListDataQualityStatistics",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListDataQualityStatisticsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDataQualityStatisticsRequest,
    output: ListDataQualityStatisticsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listDevEndpointsOperation = () =>
  ({
    name: "ListDevEndpoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListDevEndpoints",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListDevEndpointsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDevEndpointsRequest,
    output: ListDevEndpointsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listEntitiesOperation = () =>
  ({
    name: "ListEntities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListEntities",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListEntitiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListEntitiesRequest,
    output: ListEntitiesResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorValidationException,
    ],
  }) as const;

const listFormTypesOperation = () =>
  ({
    name: "ListFormTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListFormTypes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListFormTypesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListFormTypesRequest,
    output: ListFormTypesResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listGlossariesOperation = () =>
  ({
    name: "ListGlossaries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListGlossaries",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListGlossariesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListGlossariesRequest,
    output: ListGlossariesResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listGlossaryTermsOperation = () =>
  ({
    name: "ListGlossaryTerms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListGlossaryTerms",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListGlossaryTermsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListGlossaryTermsRequest,
    output: ListGlossaryTermsResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listIntegrationResourcePropertiesOperation = () =>
  ({
    name: "ListIntegrationResourceProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListIntegrationResourceProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListIntegrationResourcePropertiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListIntegrationResourcePropertiesRequest,
    output: ListIntegrationResourcePropertiesResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorValidationException,
      glueErrorResourceNotFoundException,
      glueErrorInternalServerException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listIntegrationTablePropertiesOperation = () =>
  ({
    name: "ListIntegrationTableProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListIntegrationTableProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListIntegrationTablePropertiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListIntegrationTablePropertiesRequest,
    output: ListIntegrationTablePropertiesResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorValidationException,
      glueErrorResourceNotFoundException,
      glueErrorInternalServerException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listIterableFormsOperation = () =>
  ({
    name: "ListIterableForms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListIterableForms",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListIterableFormsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListIterableFormsRequest,
    output: ListIterableFormsResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listJobsOperation = () =>
  ({
    name: "ListJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListJobs",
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
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listMLTransformsOperation = () =>
  ({
    name: "ListMLTransforms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListMLTransforms",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListMLTransformsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListMLTransformsRequest,
    output: ListMLTransformsResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listMaterializedViewRefreshTaskRunsOperation = () =>
  ({
    name: "ListMaterializedViewRefreshTaskRuns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListMaterializedViewRefreshTaskRuns",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListMaterializedViewRefreshTaskRunsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListMaterializedViewRefreshTaskRunsRequest,
    output: ListMaterializedViewRefreshTaskRunsResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const listRegistriesOperation = () =>
  ({
    name: "ListRegistries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListRegistries",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListRegistriesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListRegistriesInput,
    output: ListRegistriesResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorInvalidInputException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listSchemaVersionsOperation = () =>
  ({
    name: "ListSchemaVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListSchemaVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListSchemaVersionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSchemaVersionsInput,
    output: ListSchemaVersionsResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listSchemasOperation = () =>
  ({
    name: "ListSchemas",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListSchemas",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListSchemasInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSchemasInput,
    output: ListSchemasResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listSessionsOperation = () =>
  ({
    name: "ListSessions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListSessions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListSessionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSessionsRequest,
    output: ListSessionsResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listStatementsOperation = () =>
  ({
    name: "ListStatements",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListStatements",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListStatementsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListStatementsRequest,
    output: ListStatementsResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorIllegalSessionStateException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listTableOptimizerRunsOperation = () =>
  ({
    name: "ListTableOptimizerRuns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListTableOptimizerRuns",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListTableOptimizerRunsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTableOptimizerRunsRequest,
    output: ListTableOptimizerRunsResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorValidationException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listTriggersOperation = () =>
  ({
    name: "ListTriggers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListTriggers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListTriggersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTriggersRequest,
    output: ListTriggersResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listUsageProfilesOperation = () =>
  ({
    name: "ListUsageProfiles",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListUsageProfiles",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListUsageProfilesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListUsageProfilesRequest,
    output: ListUsageProfilesResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationNotSupportedException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const listWorkflowsOperation = () =>
  ({
    name: "ListWorkflows",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ListWorkflows",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListWorkflowsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListWorkflowsRequest,
    output: ListWorkflowsResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const modifyIntegrationOperation = () =>
  ({
    name: "ModifyIntegration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ModifyIntegration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ModifyIntegrationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ModifyIntegrationRequest,
    output: ModifyIntegrationResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConflictException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorInvalidIntegrationStateFault,
      glueErrorInvalidStateException,
      glueErrorValidationException,
      glueErrorIntegrationNotFoundFault,
      glueErrorIntegrationConflictOperationFault,
      glueErrorInternalServerException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const postLineageEventOperation = () =>
  ({
    name: "PostLineageEvent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.PostLineageEvent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PostLineageEventRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PostLineageEventRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConflictException,
      glueErrorInvalidInputException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const publishDataQualityResultV2Operation = () =>
  ({
    name: "PublishDataQualityResultV2",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.PublishDataQualityResultV2",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: PublishDataQualityResultV2Request.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PublishDataQualityResultV2Request,
    output: PublishDataQualityResultV2Response,
    errors: [
      glueErrorIdempotentParameterMismatchException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const putAssetOperation = () =>
  ({
    name: "PutAsset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.PutAsset",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: PutAssetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutAssetRequest,
    output: PutAssetResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const putAttachmentOperation = () =>
  ({
    name: "PutAttachment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.PutAttachment",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: PutAttachmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutAttachmentRequest,
    output: PutAttachmentResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const putCatalogDiscoveryOperation = () =>
  ({
    name: "PutCatalogDiscovery",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.PutCatalogDiscovery",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutCatalogDiscoveryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutCatalogDiscoveryInput,
    output: PutCatalogDiscoveryOutput,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConflictException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const putDataCatalogEncryptionSettingsOperation = () =>
  ({
    name: "PutDataCatalogEncryptionSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.PutDataCatalogEncryptionSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutDataCatalogEncryptionSettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutDataCatalogEncryptionSettingsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const putDataCatalogExportConfigurationOperation = () =>
  ({
    name: "PutDataCatalogExportConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.PutDataCatalogExportConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: PutDataCatalogExportConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutDataCatalogExportConfigurationInput,
    output: PutDataCatalogExportConfigurationOutput,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConflictException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const putDataQualityProfileAnnotationOperation = () =>
  ({
    name: "PutDataQualityProfileAnnotation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.PutDataQualityProfileAnnotation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutDataQualityProfileAnnotationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutDataQualityProfileAnnotationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const putFormTypeOperation = () =>
  ({
    name: "PutFormType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.PutFormType",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: PutFormTypeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutFormTypeRequest,
    output: PutFormTypeResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.PutResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutResourcePolicyRequest,
    output: PutResourcePolicyResponse,
    errors: [
      glueErrorConditionCheckFailureException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const putSchemaVersionMetadataOperation = () =>
  ({
    name: "PutSchemaVersionMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.PutSchemaVersionMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutSchemaVersionMetadataInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutSchemaVersionMetadataInput,
    output: PutSchemaVersionMetadataResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorAlreadyExistsException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorResourceNumberLimitExceededException,
    ],
  }) as const;

const putWorkflowRunPropertiesOperation = () =>
  ({
    name: "PutWorkflowRunProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.PutWorkflowRunProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutWorkflowRunPropertiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutWorkflowRunPropertiesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const querySchemaVersionMetadataOperation = () =>
  ({
    name: "QuerySchemaVersionMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.QuerySchemaVersionMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: QuerySchemaVersionMetadataInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: QuerySchemaVersionMetadataInput,
    output: QuerySchemaVersionMetadataResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
    ],
  }) as const;

const registerConnectionTypeOperation = () =>
  ({
    name: "RegisterConnectionType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.RegisterConnectionType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RegisterConnectionTypeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterConnectionTypeRequest,
    output: RegisterConnectionTypeResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorValidationException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const registerSchemaVersionOperation = () =>
  ({
    name: "RegisterSchemaVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.RegisterSchemaVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RegisterSchemaVersionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterSchemaVersionInput,
    output: RegisterSchemaVersionResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const removeSchemaVersionMetadataOperation = () =>
  ({
    name: "RemoveSchemaVersionMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.RemoveSchemaVersionMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RemoveSchemaVersionMetadataInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RemoveSchemaVersionMetadataInput,
    output: RemoveSchemaVersionMetadataResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
    ],
  }) as const;

const resetJobBookmarkOperation = () =>
  ({
    name: "ResetJobBookmark",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ResetJobBookmark",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ResetJobBookmarkRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ResetJobBookmarkRequest,
    output: ResetJobBookmarkResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const resumeWorkflowRunOperation = () =>
  ({
    name: "ResumeWorkflowRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.ResumeWorkflowRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ResumeWorkflowRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ResumeWorkflowRunRequest,
    output: ResumeWorkflowRunResponse,
    errors: [
      glueErrorConcurrentRunsExceededException,
      glueErrorEntityNotFoundException,
      glueErrorIllegalWorkflowStateException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const runStatementOperation = () =>
  ({
    name: "RunStatement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.RunStatement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RunStatementRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RunStatementRequest,
    output: RunStatementResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorIllegalSessionStateException,
      glueErrorInvalidInputException,
      glueErrorOperationNotSupportedException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorSessionBusyException,
      glueErrorValidationException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const searchAssetsOperation = () =>
  ({
    name: "SearchAssets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.SearchAssets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: SearchAssetsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SearchAssetsInput,
    output: SearchAssetsOutput,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const searchTablesOperation = () =>
  ({
    name: "SearchTables",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.SearchTables",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: SearchTablesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SearchTablesRequest,
    output: SearchTablesResponse,
    errors: [
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const startBlueprintRunOperation = () =>
  ({
    name: "StartBlueprintRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StartBlueprintRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartBlueprintRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartBlueprintRunRequest,
    output: StartBlueprintRunResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorIllegalBlueprintStateException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const startColumnStatisticsTaskRunOperation = () =>
  ({
    name: "StartColumnStatisticsTaskRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StartColumnStatisticsTaskRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartColumnStatisticsTaskRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartColumnStatisticsTaskRunRequest,
    output: StartColumnStatisticsTaskRunResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorColumnStatisticsTaskRunningException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
    ],
  }) as const;

const startColumnStatisticsTaskRunScheduleOperation = () =>
  ({
    name: "StartColumnStatisticsTaskRunSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StartColumnStatisticsTaskRunSchedule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartColumnStatisticsTaskRunScheduleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartColumnStatisticsTaskRunScheduleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const startCrawlerOperation = () =>
  ({
    name: "StartCrawler",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StartCrawler",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartCrawlerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartCrawlerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorCrawlerRunningException,
      glueErrorEntityNotFoundException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const startCrawlerScheduleOperation = () =>
  ({
    name: "StartCrawlerSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StartCrawlerSchedule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartCrawlerScheduleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartCrawlerScheduleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorNoScheduleException,
      glueErrorOperationTimeoutException,
      glueErrorSchedulerRunningException,
      glueErrorSchedulerTransitioningException,
    ],
  }) as const;

const startDataQualityRuleRecommendationRunOperation = () =>
  ({
    name: "StartDataQualityRuleRecommendationRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StartDataQualityRuleRecommendationRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartDataQualityRuleRecommendationRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartDataQualityRuleRecommendationRunRequest,
    output: StartDataQualityRuleRecommendationRunResponse,
    errors: [
      glueErrorConflictException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const startDataQualityRulesetEvaluationRunOperation = () =>
  ({
    name: "StartDataQualityRulesetEvaluationRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StartDataQualityRulesetEvaluationRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartDataQualityRulesetEvaluationRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartDataQualityRulesetEvaluationRunRequest,
    output: StartDataQualityRulesetEvaluationRunResponse,
    errors: [
      glueErrorConflictException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const startExportLabelsTaskRunOperation = () =>
  ({
    name: "StartExportLabelsTaskRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StartExportLabelsTaskRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartExportLabelsTaskRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartExportLabelsTaskRunRequest,
    output: StartExportLabelsTaskRunResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const startImportLabelsTaskRunOperation = () =>
  ({
    name: "StartImportLabelsTaskRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StartImportLabelsTaskRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartImportLabelsTaskRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartImportLabelsTaskRunRequest,
    output: StartImportLabelsTaskRunResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const startJobRunOperation = () =>
  ({
    name: "StartJobRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StartJobRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartJobRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartJobRunRequest,
    output: StartJobRunResponse,
    errors: [
      glueErrorConcurrentRunsExceededException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const startJobUpgradeAnalysisOperation = () =>
  ({
    name: "StartJobUpgradeAnalysis",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StartJobUpgradeAnalysis",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartJobUpgradeAnalysisRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartJobUpgradeAnalysisRequest,
    output: StartJobUpgradeAnalysisResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationNotSupportedException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorValidationException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const startMLEvaluationTaskRunOperation = () =>
  ({
    name: "StartMLEvaluationTaskRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StartMLEvaluationTaskRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartMLEvaluationTaskRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartMLEvaluationTaskRunRequest,
    output: StartMLEvaluationTaskRunResponse,
    errors: [
      glueErrorConcurrentRunsExceededException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorMLTransformNotReadyException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const startMLLabelingSetGenerationTaskRunOperation = () =>
  ({
    name: "StartMLLabelingSetGenerationTaskRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StartMLLabelingSetGenerationTaskRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartMLLabelingSetGenerationTaskRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartMLLabelingSetGenerationTaskRunRequest,
    output: StartMLLabelingSetGenerationTaskRunResponse,
    errors: [
      glueErrorConcurrentRunsExceededException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const startMaterializedViewRefreshTaskRunOperation = () =>
  ({
    name: "StartMaterializedViewRefreshTaskRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StartMaterializedViewRefreshTaskRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartMaterializedViewRefreshTaskRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartMaterializedViewRefreshTaskRunRequest,
    output: StartMaterializedViewRefreshTaskRunResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorMaterializedViewRefreshTaskRunningException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
    ],
  }) as const;

const startTriggerOperation = () =>
  ({
    name: "StartTrigger",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StartTrigger",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartTriggerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartTriggerRequest,
    output: StartTriggerResponse,
    errors: [
      glueErrorConcurrentRunsExceededException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const startWorkflowRunOperation = () =>
  ({
    name: "StartWorkflowRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StartWorkflowRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartWorkflowRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartWorkflowRunRequest,
    output: StartWorkflowRunResponse,
    errors: [
      glueErrorConcurrentRunsExceededException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const stopColumnStatisticsTaskRunOperation = () =>
  ({
    name: "StopColumnStatisticsTaskRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StopColumnStatisticsTaskRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopColumnStatisticsTaskRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopColumnStatisticsTaskRunRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorColumnStatisticsTaskNotRunningException,
      glueErrorColumnStatisticsTaskStoppingException,
      glueErrorEntityNotFoundException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const stopColumnStatisticsTaskRunScheduleOperation = () =>
  ({
    name: "StopColumnStatisticsTaskRunSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StopColumnStatisticsTaskRunSchedule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopColumnStatisticsTaskRunScheduleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopColumnStatisticsTaskRunScheduleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const stopCrawlerOperation = () =>
  ({
    name: "StopCrawler",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StopCrawler",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopCrawlerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopCrawlerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorCrawlerNotRunningException,
      glueErrorCrawlerStoppingException,
      glueErrorEntityNotFoundException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const stopCrawlerScheduleOperation = () =>
  ({
    name: "StopCrawlerSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StopCrawlerSchedule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopCrawlerScheduleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopCrawlerScheduleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorOperationTimeoutException,
      glueErrorSchedulerNotRunningException,
      glueErrorSchedulerTransitioningException,
    ],
  }) as const;

const stopJobUpgradeAnalysisOperation = () =>
  ({
    name: "StopJobUpgradeAnalysis",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StopJobUpgradeAnalysis",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopJobUpgradeAnalysisRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopJobUpgradeAnalysisRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationNotSupportedException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const stopMaterializedViewRefreshTaskRunOperation = () =>
  ({
    name: "StopMaterializedViewRefreshTaskRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StopMaterializedViewRefreshTaskRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopMaterializedViewRefreshTaskRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopMaterializedViewRefreshTaskRunRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorInvalidInputException,
      glueErrorMaterializedViewRefreshTaskNotRunningException,
      glueErrorMaterializedViewRefreshTaskStoppingException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const stopSessionOperation = () =>
  ({
    name: "StopSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StopSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopSessionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopSessionRequest,
    output: StopSessionResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorIllegalSessionStateException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const stopTriggerOperation = () =>
  ({
    name: "StopTrigger",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StopTrigger",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopTriggerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopTriggerRequest,
    output: StopTriggerResponse,
    errors: [
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const stopWorkflowRunOperation = () =>
  ({
    name: "StopWorkflowRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.StopWorkflowRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopWorkflowRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopWorkflowRunRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorIllegalWorkflowStateException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const testConnectionOperation = () =>
  ({
    name: "TestConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.TestConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: TestConnectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TestConnectionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConflictException,
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateAssetOperation = () =>
  ({
    name: "UpdateAsset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateAsset",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: UpdateAssetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateAssetRequest,
    output: UpdateAssetResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateBlueprintOperation = () =>
  ({
    name: "UpdateBlueprint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateBlueprint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateBlueprintRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateBlueprintRequest,
    output: UpdateBlueprintResponse,
    errors: [
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorIllegalBlueprintStateException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateCatalogOperation = () =>
  ({
    name: "UpdateCatalog",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateCatalog",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateCatalogRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateCatalogRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateClassifierOperation = () =>
  ({
    name: "UpdateClassifier",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateClassifier",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateClassifierRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateClassifierRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorVersionMismatchException,
    ],
  }) as const;

const updateColumnStatisticsForPartitionOperation = () =>
  ({
    name: "UpdateColumnStatisticsForPartition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateColumnStatisticsForPartition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateColumnStatisticsForPartitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateColumnStatisticsForPartitionRequest,
    output: UpdateColumnStatisticsForPartitionResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateColumnStatisticsForTableOperation = () =>
  ({
    name: "UpdateColumnStatisticsForTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateColumnStatisticsForTable",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateColumnStatisticsForTableRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateColumnStatisticsForTableRequest,
    output: UpdateColumnStatisticsForTableResponse,
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateColumnStatisticsTaskSettingsOperation = () =>
  ({
    name: "UpdateColumnStatisticsTaskSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateColumnStatisticsTaskSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateColumnStatisticsTaskSettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateColumnStatisticsTaskSettingsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorVersionMismatchException,
    ],
  }) as const;

const updateConnectionOperation = () =>
  ({
    name: "UpdateConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateConnectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateConnectionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
    ],
  }) as const;

const updateCrawlerOperation = () =>
  ({
    name: "UpdateCrawler",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateCrawler",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateCrawlerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateCrawlerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorCrawlerRunningException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorVersionMismatchException,
    ],
  }) as const;

const updateCrawlerScheduleOperation = () =>
  ({
    name: "UpdateCrawlerSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateCrawlerSchedule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateCrawlerScheduleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateCrawlerScheduleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorSchedulerTransitioningException,
      glueErrorVersionMismatchException,
    ],
  }) as const;

const updateDataQualityEvaluationConfigOperation = () =>
  ({
    name: "UpdateDataQualityEvaluationConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateDataQualityEvaluationConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateDataQualityEvaluationConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDataQualityEvaluationConfigRequest,
    output: UpdateDataQualityEvaluationConfigResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateDataQualityRulesetOperation = () =>
  ({
    name: "UpdateDataQualityRuleset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateDataQualityRuleset",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateDataQualityRulesetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDataQualityRulesetRequest,
    output: UpdateDataQualityRulesetResponse,
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorEntityNotFoundException,
      glueErrorIdempotentParameterMismatchException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateDatabaseOperation = () =>
  ({
    name: "UpdateDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateDatabase",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateDatabaseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDatabaseRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorFederationSourceRetryableException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateDevEndpointOperation = () =>
  ({
    name: "UpdateDevEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateDevEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateDevEndpointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDevEndpointRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorValidationException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateGlossaryOperation = () =>
  ({
    name: "UpdateGlossary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateGlossary",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: UpdateGlossaryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateGlossaryRequest,
    output: UpdateGlossaryResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorAlreadyExistsException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateGlossaryTermOperation = () =>
  ({
    name: "UpdateGlossaryTerm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateGlossaryTerm",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: UpdateGlossaryTermRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateGlossaryTermRequest,
    output: UpdateGlossaryTermResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorAlreadyExistsException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateGlueIdentityCenterConfigurationOperation = () =>
  ({
    name: "UpdateGlueIdentityCenterConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateGlueIdentityCenterConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateGlueIdentityCenterConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateGlueIdentityCenterConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateIntegrationResourcePropertyOperation = () =>
  ({
    name: "UpdateIntegrationResourceProperty",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateIntegrationResourceProperty",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateIntegrationResourcePropertyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateIntegrationResourcePropertyRequest,
    output: UpdateIntegrationResourcePropertyResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorValidationException,
      glueErrorResourceNotFoundException,
      glueErrorInternalServerException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateIntegrationTablePropertiesOperation = () =>
  ({
    name: "UpdateIntegrationTableProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateIntegrationTableProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateIntegrationTablePropertiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateIntegrationTablePropertiesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorValidationException,
      glueErrorResourceNotFoundException,
      glueErrorInternalServerException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateJobOperation = () =>
  ({
    name: "UpdateJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateJobRequest,
    output: UpdateJobResponse,
    errors: [
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateJobFromSourceControlOperation = () =>
  ({
    name: "UpdateJobFromSourceControl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateJobFromSourceControl",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateJobFromSourceControlRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateJobFromSourceControlRequest,
    output: UpdateJobFromSourceControlResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorAlreadyExistsException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorValidationException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateMLTransformOperation = () =>
  ({
    name: "UpdateMLTransform",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateMLTransform",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateMLTransformRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateMLTransformRequest,
    output: UpdateMLTransformResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updatePartitionOperation = () =>
  ({
    name: "UpdatePartition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdatePartition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdatePartitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdatePartitionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateRegistryOperation = () =>
  ({
    name: "UpdateRegistry",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateRegistry",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateRegistryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateRegistryInput,
    output: UpdateRegistryResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateSchemaOperation = () =>
  ({
    name: "UpdateSchema",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateSchema",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateSchemaInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateSchemaInput,
    output: UpdateSchemaResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateSourceControlFromJobOperation = () =>
  ({
    name: "UpdateSourceControlFromJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateSourceControlFromJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateSourceControlFromJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateSourceControlFromJobRequest,
    output: UpdateSourceControlFromJobResponse,
    errors: [
      glueErrorAccessDeniedException,
      glueErrorAlreadyExistsException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorValidationException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateSystemTableOperation = () =>
  ({
    name: "UpdateSystemTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateSystemTable",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateSystemTableRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateSystemTableRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorInvalidInputException,
      glueErrorOperationNotSupportedException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorThrottlingException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateTableOperation = () =>
  ({
    name: "UpdateTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateTable",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateTableRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateTableRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAlreadyExistsException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorFederationSourceException,
      glueErrorFederationSourceRetryableException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorResourceNotReadyException,
      glueErrorResourceNumberLimitExceededException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateTableOptimizerOperation = () =>
  ({
    name: "UpdateTableOptimizer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateTableOptimizer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateTableOptimizerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateTableOptimizerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorAccessDeniedException,
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorThrottlingException,
      glueErrorValidationException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateTriggerOperation = () =>
  ({
    name: "UpdateTrigger",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateTrigger",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateTriggerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateTriggerRequest,
    output: UpdateTriggerResponse,
    errors: [
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateUsageProfileOperation = () =>
  ({
    name: "UpdateUsageProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateUsageProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateUsageProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateUsageProfileRequest,
    output: UpdateUsageProfileResponse,
    errors: [
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationNotSupportedException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateUserDefinedFunctionOperation = () =>
  ({
    name: "UpdateUserDefinedFunction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateUserDefinedFunction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateUserDefinedFunctionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateUserDefinedFunctionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      glueErrorEntityNotFoundException,
      glueErrorGlueEncryptionException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

const updateWorkflowOperation = () =>
  ({
    name: "UpdateWorkflow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSGlue.UpdateWorkflow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateWorkflowRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateWorkflowRequest,
    output: UpdateWorkflowResponse,
    errors: [
      glueErrorConcurrentModificationException,
      glueErrorEntityNotFoundException,
      glueErrorInvalidInputException,
      glueErrorOperationTimeoutException,
      glueErrorInternalServiceException,
    ],
  }) as const;

/** Associates one or more glossary terms with an asset in Glue Data Catalog. */
export const makeAssociateGlossaryTerms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(associateGlossaryTermsOperation()),
  );

/** Creates one or more partitions in a batch operation. */
export const makeBatchCreatePartition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchCreatePartitionOperation()),
  );

/** Deletes a list of connection definitions from the Data Catalog. */
export const makeBatchDeleteConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchDeleteConnectionOperation()),
  );

/** Deletes one or more partitions in a batch operation. */
export const makeBatchDeletePartition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchDeletePartitionOperation()),
  );

/** Deletes multiple tables at once. */
export const makeBatchDeleteTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchDeleteTableOperation()),
  );

/** Deletes a specified batch of versions of a table. */
export const makeBatchDeleteTableVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchDeleteTableVersionOperation()),
  );

/** Retrieves information about a list of blueprints. */
export const makeBatchGetBlueprints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchGetBlueprintsOperation()),
  );

/** Returns a list of resource metadata for a given list of crawler names. After calling the ListCrawlers operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags. */
export const makeBatchGetCrawlers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchGetCrawlersOperation()),
  );

/** Retrieves the details for the custom patterns specified by a list of names. */
export const makeBatchGetCustomEntityTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchGetCustomEntityTypesOperation()),
  );

/** Retrieves a list of data quality results for the specified result IDs. */
export const makeBatchGetDataQualityResult = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchGetDataQualityResultOperation()),
  );

/** Retrieves a list of data quality results for the specified result IDs. You can specify up to 100 result IDs in a single request. */
export const makeBatchGetDataQualityResultV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchGetDataQualityResultV2Operation()),
  );

/** Retrieves the details of multiple evaluation runs in a single request. */
export const makeBatchGetDataQualityRulesetEvaluationRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      batchGetDataQualityRulesetEvaluationRunOperation(),
    ),
  );

/** Returns a list of resource metadata for a given list of development endpoint names. After calling the ListDevEndpoints operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags. */
export const makeBatchGetDevEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchGetDevEndpointsOperation()),
  );

/** Retrieves multiple items from an iterable form on an asset in Glue Data Catalog in a single request. */
export const makeBatchGetIterableForms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchGetIterableFormsOperation()),
  );

/** Returns a list of resource metadata for a given list of job names. After calling the ListJobs operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags. */
export const makeBatchGetJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchGetJobsOperation()),
  );

/** Retrieves partitions in a batch request. */
export const makeBatchGetPartition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchGetPartitionOperation()),
  );

/** Returns the configuration for the specified table optimizers. */
export const makeBatchGetTableOptimizer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchGetTableOptimizerOperation()),
  );

/** Returns a list of resource metadata for a given list of trigger names. After calling the ListTriggers operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags. */
export const makeBatchGetTriggers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchGetTriggersOperation()),
  );

/** Returns a list of resource metadata for a given list of workflow names. After calling the ListWorkflows operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags. */
export const makeBatchGetWorkflows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchGetWorkflowsOperation()),
  );

/** Annotate datapoints over time for a specific data quality statistic. The API requires both profileID and statisticID as part of the InclusionAnnotation input. The API only works for a single statisticId across multiple profiles. */
export const makeBatchPutDataQualityStatisticAnnotation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      batchPutDataQualityStatisticAnnotationOperation(),
    ),
  );

/** Stops one or more job runs for a specified job definition. */
export const makeBatchStopJobRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchStopJobRunOperation()),
  );

/** Updates one or more partitions in a batch operation. */
export const makeBatchUpdatePartition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(batchUpdatePartitionOperation()),
  );

/** Cancels the specified recommendation run that was being used to generate rules. Success means AWS accepted the request. */
export const makeCancelDataQualityRuleRecommendationRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      cancelDataQualityRuleRecommendationRunOperation(),
    ),
  );

/** Cancels a run where a ruleset is being evaluated against a data source. Success means AWS accepted the request. */
export const makeCancelDataQualityRulesetEvaluationRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      cancelDataQualityRulesetEvaluationRunOperation(),
    ),
  );

/** Cancels (stops) a task run. Machine learning task runs are asynchronous tasks that Glue runs on your behalf as part of various machine learning workflows. You can cancel a machine learning task run at any time by calling CancelMLTaskRun with a task run's parent transform's TransformID and the task run's TaskRunId. */
export const makeCancelMLTaskRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(cancelMLTaskRunOperation()),
  );

/** Cancels the statement. Success means AWS accepted the request. */
export const makeCancelStatement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(cancelStatementOperation()),
  );

/** Validates the supplied schema. This call has no side effects, it simply validates using the supplied schema using DataFormat as the format. Since it does not take a schema set name, no compatibility checks are performed. */
export const makeCheckSchemaVersionValidity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(checkSchemaVersionValidityOperation()),
  );

/** Registers a blueprint with Glue. */
export const makeCreateBlueprint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createBlueprintOperation()),
  );

/** Creates a new catalog in the Glue Data Catalog. Success means AWS accepted the request. */
export const makeCreateCatalog = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createCatalogOperation()),
  );

/** Creates a classifier in the user's account. This can be a GrokClassifier, an XMLClassifier, a JsonClassifier, or a CsvClassifier, depending on which field of the request is present. Success means AWS accepted the request. */
export const makeCreateClassifier = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createClassifierOperation()),
  );

/** Creates settings for a column statistics task. Success means AWS accepted the request. */
export const makeCreateColumnStatisticsTaskSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      createColumnStatisticsTaskSettingsOperation(),
    ),
  );

/** Creates a connection definition in the Data Catalog. */
export const makeCreateConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createConnectionOperation()),
  );

/** Creates a new crawler with specified targets, role, configuration, and optional schedule. At least one crawl target must be specified, in the s3Targets field, the jdbcTargets field, or the DynamoDBTargets field. Success means AWS accepted the request. */
export const makeCreateCrawler = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createCrawlerOperation()),
  );

/** Creates a custom pattern that is used to detect sensitive data across the columns and rows of your structured data. */
export const makeCreateCustomEntityType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createCustomEntityTypeOperation()),
  );

/** Creates a data quality evaluation configuration, which evaluates the data quality of a collection of tables in the Glue Data Catalog once, on a schedule, or when table metadata changes. A configuration applies to a catalog, a database, or a single table, and evaluates every table in scope, including tables added later, without per-table setup. */
export const makeCreateDataQualityEvaluationConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      createDataQualityEvaluationConfigOperation(),
    ),
  );

/** Creates a data quality ruleset with DQDL rules applied to a specified Glue table. */
export const makeCreateDataQualityRuleset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createDataQualityRulesetOperation()),
  );

/** Creates a new database in a Data Catalog. Success means AWS accepted the request. */
export const makeCreateDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createDatabaseOperation()),
  );

/** Creates a new development endpoint. */
export const makeCreateDevEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createDevEndpointOperation()),
  );

/** Creates a business glossary in Glue Data Catalog. A glossary is a container for glossary terms that define business concepts. */
export const makeCreateGlossary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createGlossaryOperation()),
  );

/** Creates a glossary term within a business glossary in Glue Data Catalog. */
export const makeCreateGlossaryTerm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createGlossaryTermOperation()),
  );

/** Creates a new Glue Identity Center configuration to enable integration between Glue and Amazon Web Services IAM Identity Center for authentication and authorization. */
export const makeCreateGlueIdentityCenterConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      createGlueIdentityCenterConfigurationOperation(),
    ),
  );

/** Creates a Zero-ETL integration in the caller's account between two resources with Amazon Resource Names (ARNs): the SourceArn and TargetArn. */
export const makeCreateIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createIntegrationOperation()),
  );

/** This API can be used for setting up the ResourceProperty of the Glue connection (for the source) or Glue database ARN (for the target). These properties can include the role to access the connection or database. To set both source and target properties the same API needs to be invoked with the Glue connection ARN as ResourceArn with SourceProcessingProperties and the Glue database ARN as ResourceArn with TargetProcessingProperties respectively. */
export const makeCreateIntegrationResourceProperty = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      createIntegrationResourcePropertyOperation(),
    ),
  );

/** This API is used to provide optional override properties for the the tables that need to be replicated. These properties can include properties for filtering and partitioning for the source and target tables. To set both source and target properties the same API need to be invoked with the Glue connection ARN as ResourceArn with SourceTableConfig, and the Glue database ARN as ResourceArn with TargetTableConfig respectively. Success means AWS accepted the request. */
export const makeCreateIntegrationTableProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createIntegrationTablePropertiesOperation()),
  );

/** Creates a new job definition. */
export const makeCreateJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createJobOperation()),
  );

/** Creates an Glue machine learning transform. This operation creates the transform and all the necessary parameters to train it. */
export const makeCreateMLTransform = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createMLTransformOperation()),
  );

/** Creates a new partition. Success means AWS accepted the request. */
export const makeCreatePartition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createPartitionOperation()),
  );

/** Creates a specified partition index in an existing table. Success means AWS accepted the request. */
export const makeCreatePartitionIndex = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createPartitionIndexOperation()),
  );

/** Creates a new registry which may be used to hold a collection of schemas. */
export const makeCreateRegistry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createRegistryOperation()),
  );

/** Creates a new schema set and registers the schema definition. Returns an error if the schema set already exists without actually registering the version. */
export const makeCreateSchema = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createSchemaOperation()),
  );

/** Transforms a directed acyclic graph (DAG) into code. */
export const makeCreateScript = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createScriptOperation()),
  );

/** Creates a new security configuration. A security configuration is a set of security properties that can be used by Glue. You can use a security configuration to encrypt data at rest. For information about using security configurations in Glue, see Encrypting Data Written by Crawlers, Jobs, and Development Endpoints. */
export const makeCreateSecurityConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createSecurityConfigurationOperation()),
  );

/** Creates a new session. */
export const makeCreateSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createSessionOperation()),
  );

/** Creates a new table definition in the Data Catalog. Success means AWS accepted the request. */
export const makeCreateTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createTableOperation()),
  );

/** Creates a new table optimizer for a specific function. Success means AWS accepted the request. */
export const makeCreateTableOptimizer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createTableOptimizerOperation()),
  );

/** Creates a new trigger. */
export const makeCreateTrigger = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createTriggerOperation()),
  );

/** Creates an Glue usage profile. */
export const makeCreateUsageProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createUsageProfileOperation()),
  );

/** Creates a new function definition in the Data Catalog. Success means AWS accepted the request. */
export const makeCreateUserDefinedFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createUserDefinedFunctionOperation()),
  );

/** Creates a new workflow. */
export const makeCreateWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(createWorkflowOperation()),
  );

/** Deletes an asset from Glue Data Catalog. Success means AWS accepted the request. */
export const makeDeleteAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteAssetOperation()),
  );

/** Deletes a form attachment from an asset in Glue Data Catalog. */
export const makeDeleteAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteAttachmentOperation()),
  );

/** Deletes an existing blueprint. */
export const makeDeleteBlueprint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteBlueprintOperation()),
  );

/** Removes the specified catalog from the Glue Data Catalog. Success means AWS accepted the request. */
export const makeDeleteCatalog = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteCatalogOperation()),
  );

/** Removes a classifier from the Data Catalog. Success means AWS accepted the request. */
export const makeDeleteClassifier = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteClassifierOperation()),
  );

/** Delete the partition column statistics of a column. Success means AWS accepted the request. */
export const makeDeleteColumnStatisticsForPartition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      deleteColumnStatisticsForPartitionOperation(),
    ),
  );

/** Retrieves table statistics of columns. Success means AWS accepted the request. */
export const makeDeleteColumnStatisticsForTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteColumnStatisticsForTableOperation()),
  );

/** Deletes settings for a column statistics task. Success means AWS accepted the request. */
export const makeDeleteColumnStatisticsTaskSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      deleteColumnStatisticsTaskSettingsOperation(),
    ),
  );

/** Deletes a connection from the Data Catalog. Success means AWS accepted the request. */
export const makeDeleteConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteConnectionOperation()),
  );

/** Deletes a custom connection type in Glue. Success means AWS accepted the request. */
export const makeDeleteConnectionType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteConnectionTypeOperation()),
  );

/** Removes a specified crawler from the Glue Data Catalog, unless the crawler state is RUNNING. Success means AWS accepted the request. */
export const makeDeleteCrawler = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteCrawlerOperation()),
  );

/** Deletes a custom pattern by specifying its name. */
export const makeDeleteCustomEntityType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteCustomEntityTypeOperation()),
  );

/** Deletes a data quality evaluation configuration. Success means AWS accepted the request. */
export const makeDeleteDataQualityEvaluationConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      deleteDataQualityEvaluationConfigOperation(),
    ),
  );

/** Deletes a data quality ruleset. Success means AWS accepted the request. */
export const makeDeleteDataQualityRuleset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteDataQualityRulesetOperation()),
  );

/** Removes a specified database from a Data Catalog. Success means AWS accepted the request. */
export const makeDeleteDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteDatabaseOperation()),
  );

/** Deletes a specified development endpoint. Success means AWS accepted the request. */
export const makeDeleteDevEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteDevEndpointOperation()),
  );

/** Deletes a form type from Glue Data Catalog. A form type cannot be deleted if it is still referenced by an asset type. Success means AWS accepted the request. */
export const makeDeleteFormType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteFormTypeOperation()),
  );

/** Deletes a business glossary from Glue Data Catalog. A glossary cannot be deleted if it still contains glossary terms. Success means AWS accepted the request. */
export const makeDeleteGlossary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteGlossaryOperation()),
  );

/** Deletes a glossary term from Glue Data Catalog. Success means AWS accepted the request. */
export const makeDeleteGlossaryTerm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteGlossaryTermOperation()),
  );

/** Deletes the existing Glue Identity Center configuration, removing the integration between Glue and Amazon Web Services IAM Identity Center. Success means AWS accepted the request. */
export const makeDeleteGlueIdentityCenterConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      deleteGlueIdentityCenterConfigurationOperation(),
    ),
  );

/** Deletes the specified Zero-ETL integration. */
export const makeDeleteIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteIntegrationOperation()),
  );

/** This API is used for deleting the ResourceProperty of the Glue connection (for the source) or Glue database ARN (for the target). Success means AWS accepted the request. */
export const makeDeleteIntegrationResourceProperty = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      deleteIntegrationResourcePropertyOperation(),
    ),
  );

/** Deletes the table properties that have been created for the tables that need to be replicated. Success means AWS accepted the request. */
export const makeDeleteIntegrationTableProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteIntegrationTablePropertiesOperation()),
  );

/** Deletes a specified job definition. If the job definition is not found, no exception is thrown. */
export const makeDeleteJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteJobOperation()),
  );

/** Deletes an Glue machine learning transform. Machine learning transforms are a special type of transform that use machine learning to learn the details of the transformation to be performed by learning from examples provided by humans. These transformations are then saved by Glue. If you no longer need a transform, you can delete it by calling DeleteMLTransforms. However, any Glue jobs that still reference the deleted transform will no longer succeed. */
export const makeDeleteMLTransform = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteMLTransformOperation()),
  );

/** Deletes a specified partition. Success means AWS accepted the request. */
export const makeDeletePartition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deletePartitionOperation()),
  );

/** Deletes a specified partition index from an existing table. Success means AWS accepted the request. */
export const makeDeletePartitionIndex = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deletePartitionIndexOperation()),
  );

/** Delete the entire registry including schema and all of its versions. To get the status of the delete operation, you can call the GetRegistry API after the asynchronous call. Deleting a registry will deactivate all online operations for the registry such as the UpdateRegistry, CreateSchema, UpdateSchema, and RegisterSchemaVersion APIs. */
export const makeDeleteRegistry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteRegistryOperation()),
  );

/** Deletes a specified policy. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteResourcePolicyOperation()),
  );

/** Deletes the entire schema set, including the schema set and all of its versions. To get the status of the delete operation, you can call GetSchema API after the asynchronous call. Deleting a registry will deactivate all online operations for the schema, such as the GetSchemaByDefinition, and RegisterSchemaVersion APIs. */
export const makeDeleteSchema = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteSchemaOperation()),
  );

/** Remove versions from the specified schema. A version number or range may be supplied. If the compatibility mode forbids deleting of a version that is necessary, such as BACKWARDS_FULL, an error is returned. Calling the GetSchemaVersions API after this call will list the status of the deleted versions. */
export const makeDeleteSchemaVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteSchemaVersionsOperation()),
  );

/** Deletes a specified security configuration. Success means AWS accepted the request. */
export const makeDeleteSecurityConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteSecurityConfigurationOperation()),
  );

/** Deletes the session. */
export const makeDeleteSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteSessionOperation()),
  );

/** Removes a table definition from the Data Catalog. Success means AWS accepted the request. */
export const makeDeleteTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteTableOperation()),
  );

/** Deletes an optimizer and all associated metadata for a table. The optimization will no longer be performed on the table. Success means AWS accepted the request. */
export const makeDeleteTableOptimizer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteTableOptimizerOperation()),
  );

/** Deletes a specified version of a table. Success means AWS accepted the request. */
export const makeDeleteTableVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteTableVersionOperation()),
  );

/** Deletes a specified trigger. If the trigger is not found, no exception is thrown. */
export const makeDeleteTrigger = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteTriggerOperation()),
  );

/** Deletes the Glue specified usage profile. Success means AWS accepted the request. */
export const makeDeleteUsageProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteUsageProfileOperation()),
  );

/** Deletes an existing function definition from the Data Catalog. Success means AWS accepted the request. */
export const makeDeleteUserDefinedFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteUserDefinedFunctionOperation()),
  );

/** Deletes a workflow. */
export const makeDeleteWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(deleteWorkflowOperation()),
  );

/** The DescribeConnectionType API provides full details of the supported options for a given connection type in Glue. The response includes authentication configuration details that show supported authentication types and properties, and RestConfiguration for custom REST-based connection types registered via RegisterConnectionType. */
export const makeDescribeConnectionType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(describeConnectionTypeOperation()),
  );

/** Provides details regarding the entity used with the connection type, with a description of the data model for each field in the selected entity. This call returns one page. Use describeEntityPages to read subsequent pages. */
export const makeDescribeEntity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(describeEntityOperation()),
  );

/** Returns a list of inbound integrations for the specified integration. */
export const makeDescribeInboundIntegrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(describeInboundIntegrationsOperation()),
  );

/** The API is used to retrieve a list of integrations. */
export const makeDescribeIntegrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(describeIntegrationsOperation()),
  );

/** Removes the association of one or more glossary terms from an asset in Glue Data Catalog. */
export const makeDisassociateGlossaryTerms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(disassociateGlossaryTermsOperation()),
  );

/** Retrieves the metadata for an asset in Glue Data Catalog, including its forms, additional attachments, and associated glossary terms. */
export const makeGetAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getAssetOperation()),
  );

/** Retrieves an asset type in Glue Data Catalog by its identifier. */
export const makeGetAssetType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getAssetTypeOperation()),
  );

/** Retrieves the details of a blueprint. */
export const makeGetBlueprint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getBlueprintOperation()),
  );

/** Retrieves the details of a blueprint run. */
export const makeGetBlueprintRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getBlueprintRunOperation()),
  );

/** Retrieves the details of blueprint runs for a specified blueprint. This call returns one page. Use getBlueprintRunsPages to read subsequent pages. */
export const makeGetBlueprintRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getBlueprintRunsOperation()),
  );

/** The name of the Catalog to retrieve. This should be all lowercase. */
export const makeGetCatalog = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getCatalogOperation()),
  );

/** Retrieves the catalog discovery mode for the Glue Data Catalog in your account, and any problems with the last change to it. */
export const makeGetCatalogDiscovery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getCatalogDiscoveryOperation()),
  );

/** Retrieves the status of a migration operation. */
export const makeGetCatalogImportStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getCatalogImportStatusOperation()),
  );

/** Retrieves all catalogs defined in a catalog in the Glue Data Catalog. For a Redshift-federated catalog use case, this operation returns the list of catalogs mapped to Redshift databases in the Redshift namespace catalog. */
export const makeGetCatalogs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getCatalogsOperation()),
  );

/** Retrieve a classifier by name. */
export const makeGetClassifier = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getClassifierOperation()),
  );

/** Lists all classifier objects in the Data Catalog. This call returns one page. Use getClassifiersPages to read subsequent pages. */
export const makeGetClassifiers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getClassifiersOperation()),
  );

/** Retrieves partition statistics of columns. */
export const makeGetColumnStatisticsForPartition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getColumnStatisticsForPartitionOperation()),
  );

/** Retrieves table statistics of columns. */
export const makeGetColumnStatisticsForTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getColumnStatisticsForTableOperation()),
  );

/** Get the associated metadata/information for a task run, given a task run ID. */
export const makeGetColumnStatisticsTaskRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getColumnStatisticsTaskRunOperation()),
  );

/** Retrieves information about all runs associated with the specified table. This call returns one page. Use getColumnStatisticsTaskRunsPages to read subsequent pages. */
export const makeGetColumnStatisticsTaskRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getColumnStatisticsTaskRunsOperation()),
  );

/** Gets settings for a column statistics task. */
export const makeGetColumnStatisticsTaskSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getColumnStatisticsTaskSettingsOperation()),
  );

/** Retrieves a connection definition from the Data Catalog. */
export const makeGetConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getConnectionOperation()),
  );

/** Retrieves a list of connection definitions from the Data Catalog. This call returns one page. Use getConnectionsPages to read subsequent pages. */
export const makeGetConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getConnectionsOperation()),
  );

/** Retrieves metadata for a specified crawler. */
export const makeGetCrawler = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getCrawlerOperation()),
  );

/** Retrieves metrics about specified crawlers. This call returns one page. Use getCrawlerMetricsPages to read subsequent pages. */
export const makeGetCrawlerMetrics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getCrawlerMetricsOperation()),
  );

/** Retrieves metadata for all crawlers defined in the customer account. This call returns one page. Use getCrawlersPages to read subsequent pages. */
export const makeGetCrawlers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getCrawlersOperation()),
  );

/** Retrieves the details of a custom pattern by specifying its name. */
export const makeGetCustomEntityType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getCustomEntityTypeOperation()),
  );

/** Retrieves the URL for the Spark monitoring dashboard for a Glue resource. */
export const makeGetDashboardUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getDashboardUrlOperation()),
  );

/** Retrieves the security configuration for a specified catalog. */
export const makeGetDataCatalogEncryptionSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getDataCatalogEncryptionSettingsOperation()),
  );

/** Retrieves the current export configuration for the Glue Data Catalog. The export configuration controls whether catalog metadata is exported to S3 Tables. */
export const makeGetDataCatalogExportConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      getDataCatalogExportConfigurationOperation(),
    ),
  );

/** Retrieves a data quality evaluation configuration. */
export const makeGetDataQualityEvaluationConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getDataQualityEvaluationConfigOperation()),
  );

/** Retrieve the training status of the model along with more information (CompletedOn, StartedOn, FailureReason). */
export const makeGetDataQualityModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getDataQualityModelOperation()),
  );

/** Retrieve a statistic's predictions for a given Profile ID. */
export const makeGetDataQualityModelResult = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getDataQualityModelResultOperation()),
  );

/** Retrieves the result of a data quality rule evaluation. */
export const makeGetDataQualityResult = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getDataQualityResultOperation()),
  );

/** Retrieves the result of a data quality rule evaluation published from any supported data platform. */
export const makeGetDataQualityResultV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getDataQualityResultV2Operation()),
  );

/** Gets the specified recommendation run that was used to generate rules. */
export const makeGetDataQualityRuleRecommendationRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      getDataQualityRuleRecommendationRunOperation(),
    ),
  );

/** Returns an existing ruleset by identifier or name. */
export const makeGetDataQualityRuleset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getDataQualityRulesetOperation()),
  );

/** Retrieves a specific run where a ruleset is evaluated against a data source. */
export const makeGetDataQualityRulesetEvaluationRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      getDataQualityRulesetEvaluationRunOperation(),
    ),
  );

/** Retrieves the definition of a specified database. */
export const makeGetDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getDatabaseOperation()),
  );

/** Retrieves all databases defined in a given Data Catalog. This call returns one page. Use getDatabasesPages to read subsequent pages. */
export const makeGetDatabases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getDatabasesOperation()),
  );

/** Transforms a Python script into a directed acyclic graph (DAG). */
export const makeGetDataflowGraph = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getDataflowGraphOperation()),
  );

/** Retrieves information about a specified development endpoint. */
export const makeGetDevEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getDevEndpointOperation()),
  );

/** Retrieves all the development endpoints in this Amazon Web Services account. This call returns one page. Use getDevEndpointsPages to read subsequent pages. */
export const makeGetDevEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getDevEndpointsOperation()),
  );

/** This API is used to query preview data from a given connection type or from a native Amazon S3 based Glue Data Catalog. */
export const makeGetEntityRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getEntityRecordsOperation()),
  );

/** Retrieves a form type in Glue Data Catalog by its identifier. */
export const makeGetFormType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getFormTypeOperation()),
  );

/** Retrieves a business glossary in Glue Data Catalog by its identifier. */
export const makeGetGlossary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getGlossaryOperation()),
  );

/** Retrieves a glossary term in Glue Data Catalog by its identifier. */
export const makeGetGlossaryTerm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getGlossaryTermOperation()),
  );

/** Retrieves the current Glue Identity Center configuration details, including the associated Identity Center instance and application information. */
export const makeGetGlueIdentityCenterConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      getGlueIdentityCenterConfigurationOperation(),
    ),
  );

/** This API is used for fetching the ResourceProperty of the Glue connection (for the source) or Glue database ARN (for the target) */
export const makeGetIntegrationResourceProperty = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getIntegrationResourcePropertyOperation()),
  );

/** This API is used to retrieve optional override properties for the tables that need to be replicated. These properties can include properties for filtering and partition for source and target tables. */
export const makeGetIntegrationTableProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getIntegrationTablePropertiesOperation()),
  );

/** Retrieves an existing job definition. */
export const makeGetJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getJobOperation()),
  );

/** Returns information on a job bookmark entry. */
export const makeGetJobBookmark = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getJobBookmarkOperation()),
  );

/** Retrieves the metadata for a given job run. Job run history is accessible for 365 days for your workflow and job run. */
export const makeGetJobRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getJobRunOperation()),
  );

/** Retrieves metadata for all runs of a given job definition. This call returns one page. Use getJobRunsPages to read subsequent pages. */
export const makeGetJobRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getJobRunsOperation()),
  );

/** Retrieves the current status and results of an upgrade analysis. */
export const makeGetJobUpgradeAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getJobUpgradeAnalysisOperation()),
  );

/** Retrieves all current job definitions. This call returns one page. Use getJobsPages to read subsequent pages. */
export const makeGetJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getJobsOperation()),
  );

/** Retrieves a lineage node from the Glue Data Catalog, with the nodes immediately upstream and downstream of it. A node represents one dataset or one run in the lineage graph. */
export const makeGetLineageNode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getLineageNodeOperation()),
  );

/** Gets details for a specific task run on a machine learning transform. Machine learning task runs are asynchronous tasks that Glue runs on your behalf as part of various machine learning workflows. You can check the stats of any task run by calling GetMLTaskRun with the TaskRunID and its parent transform's TransformID. */
export const makeGetMLTaskRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getMLTaskRunOperation()),
  );

/** Gets a list of runs for a machine learning transform. Machine learning task runs are asynchronous tasks that Glue runs on your behalf as part of various machine learning workflows. You can get a sortable, filterable list of machine learning task runs by calling GetMLTaskRuns with their parent transform's TransformID and other optional parameters as documented in this section. This call returns one page. Use getMLTaskRunsPages to read subsequent pages. */
export const makeGetMLTaskRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getMLTaskRunsOperation()),
  );

/** Gets an Glue machine learning transform artifact and all its corresponding metadata. Machine learning transforms are a special type of transform that use machine learning to learn the details of the transformation to be performed by learning from examples provided by humans. These transformations are then saved by Glue. You can retrieve their metadata by calling GetMLTransform. */
export const makeGetMLTransform = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getMLTransformOperation()),
  );

/** Gets a sortable, filterable list of existing Glue machine learning transforms. Machine learning transforms are a special type of transform that use machine learning to learn the details of the transformation to be performed by learning from examples provided by humans. These transformations are then saved by Glue, and you can retrieve their metadata by calling GetMLTransforms. This call returns one page. Use getMLTransformsPages to read subsequent pages. */
export const makeGetMLTransforms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getMLTransformsOperation()),
  );

/** Creates mappings. */
export const makeGetMapping = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getMappingOperation()),
  );

/** Get the associated metadata/information for a task run, given a task run ID. */
export const makeGetMaterializedViewRefreshTaskRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      getMaterializedViewRefreshTaskRunOperation(),
    ),
  );

/** Retrieves information about a specified partition. */
export const makeGetPartition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getPartitionOperation()),
  );

/** Retrieves the partition indexes associated with a table. This call returns one page. Use getPartitionIndexesPages to read subsequent pages. */
export const makeGetPartitionIndexes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getPartitionIndexesOperation()),
  );

/** Retrieves information about the partitions in a table. This call returns one page. Use getPartitionsPages to read subsequent pages. */
export const makeGetPartitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getPartitionsOperation()),
  );

/** Gets code to perform a specified mapping. */
export const makeGetPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getPlanOperation()),
  );

/** Describes the specified registry in detail. */
export const makeGetRegistry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getRegistryOperation()),
  );

/** Retrieves the resource policies set on individual resources by Resource Access Manager during cross-account permission grants. Also retrieves the Data Catalog resource policy. This call returns one page. Use getResourcePoliciesPages to read subsequent pages. */
export const makeGetResourcePolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getResourcePoliciesOperation()),
  );

/** Retrieves a specified resource policy. */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getResourcePolicyOperation()),
  );

/** Describes the specified schema in detail. */
export const makeGetSchema = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getSchemaOperation()),
  );

/** Retrieves a schema by the SchemaDefinition. The schema definition is sent to the Schema Registry, canonicalized, and hashed. If the hash is matched within the scope of the SchemaName or ARN (or the default registry, if none is supplied), that schema’s metadata is returned. Otherwise, a 404 or NotFound error is returned. Schema versions in Deleted statuses will not be included in the results. */
export const makeGetSchemaByDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getSchemaByDefinitionOperation()),
  );

/** Get the specified schema by its unique ID assigned when a version of the schema is created or registered. Schema versions in Deleted status will not be included in the results. */
export const makeGetSchemaVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getSchemaVersionOperation()),
  );

/** Fetches the schema version difference in the specified difference type between two stored schema versions in the Schema Registry. */
export const makeGetSchemaVersionsDiff = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getSchemaVersionsDiffOperation()),
  );

/** Retrieves a specified security configuration. */
export const makeGetSecurityConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getSecurityConfigurationOperation()),
  );

/** Retrieves a list of all security configurations. This call returns one page. Use getSecurityConfigurationsPages to read subsequent pages. */
export const makeGetSecurityConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getSecurityConfigurationsOperation()),
  );

/** Retrieves the session. */
export const makeGetSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getSessionOperation()),
  );

/** Returns the Spark Connect endpoint URL and authentication token for an interactive session. */
export const makeGetSessionEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getSessionEndpointOperation()),
  );

/** Retrieves the statement. */
export const makeGetStatement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getStatementOperation()),
  );

/** Retrieves the system logs for a job run. */
export const makeGetSystemLogsForJobRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getSystemLogsForJobRunOperation()),
  );

/** Retrieves the system logs for an interactive session. */
export const makeGetSystemLogsForSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getSystemLogsForSessionOperation()),
  );

/** Retrieves the status and configuration of a single Glue system table for the account in the current Region. */
export const makeGetSystemTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getSystemTableOperation()),
  );

/** Retrieves the Table definition in a Data Catalog for a specified table. */
export const makeGetTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getTableOperation()),
  );

/** Returns the configuration of all optimizers associated with a specified table. */
export const makeGetTableOptimizer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getTableOptimizerOperation()),
  );

/** Retrieves a specified version of a table. */
export const makeGetTableVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getTableVersionOperation()),
  );

/** Retrieves a list of strings that identify available versions of a specified table. This call returns one page. Use getTableVersionsPages to read subsequent pages. */
export const makeGetTableVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getTableVersionsOperation()),
  );

/** Retrieves the definitions of some or all of the tables in a given Database. This call returns one page. Use getTablesPages to read subsequent pages. */
export const makeGetTables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getTablesOperation()),
  );

/** Retrieves a list of tags associated with a resource. */
export const makeGetTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getTagsOperation()),
  );

/** Retrieves the definition of a trigger. */
export const makeGetTrigger = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getTriggerOperation()),
  );

/** Gets all the triggers associated with a job. This call returns one page. Use getTriggersPages to read subsequent pages. */
export const makeGetTriggers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getTriggersOperation()),
  );

/** Retrieves partition metadata from the Data Catalog that contains unfiltered metadata. */
export const makeGetUnfilteredPartitionMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getUnfilteredPartitionMetadataOperation()),
  );

/** Retrieves partition metadata from the Data Catalog that contains unfiltered metadata. This call returns one page. Use getUnfilteredPartitionsMetadataPages to read subsequent pages. */
export const makeGetUnfilteredPartitionsMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getUnfilteredPartitionsMetadataOperation()),
  );

/** Allows a third-party analytical engine to retrieve unfiltered table metadata from the Data Catalog. */
export const makeGetUnfilteredTableMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getUnfilteredTableMetadataOperation()),
  );

/** Retrieves information about the specified Glue usage profile. */
export const makeGetUsageProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getUsageProfileOperation()),
  );

/** Retrieves a specified function definition from the Data Catalog. */
export const makeGetUserDefinedFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getUserDefinedFunctionOperation()),
  );

/** Retrieves multiple function definitions from the Data Catalog. This call returns one page. Use getUserDefinedFunctionsPages to read subsequent pages. */
export const makeGetUserDefinedFunctions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getUserDefinedFunctionsOperation()),
  );

/** Retrieves resource metadata for a workflow. */
export const makeGetWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getWorkflowOperation()),
  );

/** Retrieves the metadata for a given workflow run. Job run history is accessible for 90 days for your workflow and job run. */
export const makeGetWorkflowRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getWorkflowRunOperation()),
  );

/** Retrieves the workflow run properties which were set during the run. */
export const makeGetWorkflowRunProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getWorkflowRunPropertiesOperation()),
  );

/** Retrieves metadata for all runs of a given workflow. This call returns one page. Use getWorkflowRunsPages to read subsequent pages. */
export const makeGetWorkflowRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(getWorkflowRunsOperation()),
  );

/** Imports an existing Amazon Athena Data Catalog to Glue. Success means AWS accepted the request. */
export const makeImportCatalogToGlue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(importCatalogToGlueOperation()),
  );

/** Lists the asset types defined in Glue Data Catalog. This call returns one page. Use listAssetTypesPages to read subsequent pages. */
export const makeListAssetTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listAssetTypesOperation()),
  );

/** Lists all the blueprint names in an account. This call returns one page. Use listBlueprintsPages to read subsequent pages. */
export const makeListBlueprints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listBlueprintsOperation()),
  );

/** List all task runs for a particular account. This call returns one page. Use listColumnStatisticsTaskRunsPages to read subsequent pages. */
export const makeListColumnStatisticsTaskRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listColumnStatisticsTaskRunsOperation()),
  );

/** The ListConnectionTypes API provides a discovery mechanism to learn available connection types in Glue. The response contains a list of connection types with high-level details of what is supported for each connection type, including both built-in connection types and custom connection types registered via RegisterConnectionType. The connection types listed are the set of supported options for the ConnectionType value in the CreateConnection API. This call returns one page. Use listConnectionTypesPages to read subsequent pages. */
export const makeListConnectionTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listConnectionTypesOperation()),
  );

/** Retrieves the names of all crawler resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names. This call returns one page. Use listCrawlersPages to read subsequent pages. */
export const makeListCrawlers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listCrawlersOperation()),
  );

/** Returns all the crawls of a specified crawler. Returns only the crawls that have occurred since the launch date of the crawler history feature, and only retains up to 12 months of crawls. Older crawls will not be returned. */
export const makeListCrawls = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listCrawlsOperation()),
  );

/** Lists all the custom patterns that have been created. This call returns one page. Use listCustomEntityTypesPages to read subsequent pages. */
export const makeListCustomEntityTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listCustomEntityTypesOperation()),
  );

/** Lists the data quality evaluation configurations in your account, optionally filtered by level. This call returns one page. Use listDataQualityEvaluationConfigsPages to read subsequent pages. */
export const makeListDataQualityEvaluationConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listDataQualityEvaluationConfigsOperation()),
  );

/** Returns all data quality execution results for your account. This call returns one page. Use listDataQualityResultsPages to read subsequent pages. */
export const makeListDataQualityResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listDataQualityResultsOperation()),
  );

/** Returns a paginated list of data quality execution results for your account, filtered by the specified criteria. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listDataQualityResultsV2Pages to read subsequent pages. */
export const makeListDataQualityResultsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listDataQualityResultsV2Operation()),
  );

/** Lists the recommendation runs meeting the filter criteria. This call returns one page. Use listDataQualityRuleRecommendationRunsPages to read subsequent pages. */
export const makeListDataQualityRuleRecommendationRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      listDataQualityRuleRecommendationRunsOperation(),
    ),
  );

/** Lists all the runs meeting the filter criteria, where a ruleset is evaluated against a data source. This call returns one page. Use listDataQualityRulesetEvaluationRunsPages to read subsequent pages. */
export const makeListDataQualityRulesetEvaluationRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      listDataQualityRulesetEvaluationRunsOperation(),
    ),
  );

/** Returns a paginated list of rulesets for the specified list of Glue tables. This call returns one page. Use listDataQualityRulesetsPages to read subsequent pages. */
export const makeListDataQualityRulesets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listDataQualityRulesetsOperation()),
  );

/** Retrieve annotations for a data quality statistic. */
export const makeListDataQualityStatisticAnnotations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      listDataQualityStatisticAnnotationsOperation(),
    ),
  );

/** Retrieves a list of data quality statistics. */
export const makeListDataQualityStatistics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listDataQualityStatisticsOperation()),
  );

/** Retrieves the names of all DevEndpoint resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names. This call returns one page. Use listDevEndpointsPages to read subsequent pages. */
export const makeListDevEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listDevEndpointsOperation()),
  );

/** Returns the available entities supported by the connection type. This call returns one page. Use listEntitiesPages to read subsequent pages. */
export const makeListEntities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listEntitiesOperation()),
  );

/** Lists the form types defined in Glue Data Catalog. This call returns one page. Use listFormTypesPages to read subsequent pages. */
export const makeListFormTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listFormTypesOperation()),
  );

/** Lists business glossaries in Glue Data Catalog. This call returns one page. Use listGlossariesPages to read subsequent pages. */
export const makeListGlossaries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listGlossariesOperation()),
  );

/** Lists glossary terms within a business glossary in Glue Data Catalog. This call returns one page. Use listGlossaryTermsPages to read subsequent pages. */
export const makeListGlossaryTerms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listGlossaryTermsOperation()),
  );

/** List integration resource properties for a single customer. It supports the filters, maxRecords and markers. */
export const makeListIntegrationResourceProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      listIntegrationResourcePropertiesOperation(),
    ),
  );

/** Lists the integration table properties in your account. This operation supports filtering and pagination. */
export const makeListIntegrationTableProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listIntegrationTablePropertiesOperation()),
  );

/** Lists the items in an iterable form on an asset in Glue Data Catalog. For example, lists the columns of a table asset. This call returns one page. Use listIterableFormsPages to read subsequent pages. */
export const makeListIterableForms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listIterableFormsOperation()),
  );

/** Retrieves the names of all job resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listJobsOperation()),
  );

/** Retrieves a sortable, filterable list of existing Glue machine learning transforms in this Amazon Web Services account, or the resources with the specified tag. This operation takes the optional Tags field, which you can use as a filter of the responses so that tagged resources can be retrieved as a group. If you choose to use tag filtering, only resources with the tags are retrieved. This call returns one page. Use listMLTransformsPages to read subsequent pages. */
export const makeListMLTransforms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listMLTransformsOperation()),
  );

/** List all task runs for a particular account. This call returns one page. Use listMaterializedViewRefreshTaskRunsPages to read subsequent pages. */
export const makeListMaterializedViewRefreshTaskRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      listMaterializedViewRefreshTaskRunsOperation(),
    ),
  );

/** Returns a list of registries that you have created, with minimal registry information. Registries in the Deleting status will not be included in the results. Empty results will be returned if there are no registries available. This call returns one page. Use listRegistriesPages to read subsequent pages. */
export const makeListRegistries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listRegistriesOperation()),
  );

/** Returns a list of schema versions that you have created, with minimal information. Schema versions in Deleted status will not be included in the results. Empty results will be returned if there are no schema versions available. This call returns one page. Use listSchemaVersionsPages to read subsequent pages. */
export const makeListSchemaVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listSchemaVersionsOperation()),
  );

/** Returns a list of schemas with minimal details. Schemas in Deleting status will not be included in the results. Empty results will be returned if there are no schemas available. This call returns one page. Use listSchemasPages to read subsequent pages. */
export const makeListSchemas = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listSchemasOperation()),
  );

/** Retrieve a list of sessions. This call returns one page. Use listSessionsPages to read subsequent pages. */
export const makeListSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listSessionsOperation()),
  );

/** Lists statements for the session. */
export const makeListStatements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listStatementsOperation()),
  );

/** Lists the history of previous optimizer runs for a specific table. This call returns one page. Use listTableOptimizerRunsPages to read subsequent pages. */
export const makeListTableOptimizerRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listTableOptimizerRunsOperation()),
  );

/** Retrieves the names of all trigger resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names. This call returns one page. Use listTriggersPages to read subsequent pages. */
export const makeListTriggers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listTriggersOperation()),
  );

/** List all the Glue usage profiles. This call returns one page. Use listUsageProfilesPages to read subsequent pages. */
export const makeListUsageProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listUsageProfilesOperation()),
  );

/** Lists names of workflows created in the account. This call returns one page. Use listWorkflowsPages to read subsequent pages. */
export const makeListWorkflows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(listWorkflowsOperation()),
  );

/** Modifies a Zero-ETL integration in the caller's account. */
export const makeModifyIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(modifyIntegrationOperation()),
  );

/** Publishes a lineage event to the Glue Data Catalog. The event describes a run and the datasets that it reads and writes. Glue uses the event to build the lineage graph that you retrieve with GetLineageNode. Success means AWS accepted the request. */
export const makePostLineageEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(postLineageEventOperation()),
  );

/** This operation is intended for internal use. Do not call it directly. */
export const makePublishDataQualityResultV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(publishDataQualityResultV2Operation()),
  );

/** Creates or updates an asset in Glue Data Catalog. If the asset already exists, this operation updates it; otherwise, a new asset is created. */
export const makePutAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(putAssetOperation()),
  );

/** Attaches a form to an asset or an iterable form item in Glue Data Catalog. If an attachment with the same name already exists, it is overwritten. */
export const makePutAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(putAttachmentOperation()),
  );

/** Turns business context and search on or off for the Glue Data Catalog in your account. Set Mode to OPTED_IN to turn it on, or to OPTED_OUT to turn it off. */
export const makePutCatalogDiscovery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(putCatalogDiscoveryOperation()),
  );

/** Sets the security configuration for a specified catalog. After the configuration has been set, the specified encryption is applied to every catalog write thereafter. Success means AWS accepted the request. */
export const makePutDataCatalogEncryptionSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(putDataCatalogEncryptionSettingsOperation()),
  );

/** Creates or updates the export configuration for the Glue Data Catalog. Use this operation to enable or disable the export of catalog metadata to S3 Tables. */
export const makePutDataCatalogExportConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      putDataCatalogExportConfigurationOperation(),
    ),
  );

/** Annotate all datapoints for a Profile. Success means AWS accepted the request. */
export const makePutDataQualityProfileAnnotation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(putDataQualityProfileAnnotationOperation()),
  );

/** Creates or updates a form type in Glue Data Catalog. A form type defines the schema for structured metadata that can be attached to assets. */
export const makePutFormType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(putFormTypeOperation()),
  );

/** Sets the Data Catalog resource policy for access control. */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(putResourcePolicyOperation()),
  );

/** Puts the metadata key value pair for a specified schema version ID. A maximum of 10 key value pairs will be allowed per schema version. They can be added over one or more calls. */
export const makePutSchemaVersionMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(putSchemaVersionMetadataOperation()),
  );

/** Puts the specified workflow run properties for the given workflow run. If a property already exists for the specified run, then it overrides the value otherwise adds the property to existing properties. Success means AWS accepted the request. */
export const makePutWorkflowRunProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(putWorkflowRunPropertiesOperation()),
  );

/** Queries for the schema version metadata information. */
export const makeQuerySchemaVersionMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(querySchemaVersionMetadataOperation()),
  );

/** Registers a custom connection type in Glue based on the configuration provided. This operation enables customers to configure custom connectors for any data source with REST-based APIs, eliminating the need for building custom Lambda connectors. */
export const makeRegisterConnectionType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(registerConnectionTypeOperation()),
  );

/** Adds a new version to the existing schema. Returns an error if new version of schema does not meet the compatibility requirements of the schema set. This API will not create a new schema set and will return a 404 error if the schema set is not already present in the Schema Registry. */
export const makeRegisterSchemaVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(registerSchemaVersionOperation()),
  );

/** Removes a key value pair from the schema version metadata for the specified schema version ID. */
export const makeRemoveSchemaVersionMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(removeSchemaVersionMetadataOperation()),
  );

/** Resets a bookmark entry. */
export const makeResetJobBookmark = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(resetJobBookmarkOperation()),
  );

/** Restarts selected nodes of a previous partially completed workflow run and resumes the workflow run. The selected nodes and all nodes that are downstream from the selected nodes are run. */
export const makeResumeWorkflowRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(resumeWorkflowRunOperation()),
  );

/** Executes the statement. */
export const makeRunStatement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(runStatementOperation()),
  );

/** Searches for assets in Glue Data Catalog using full-text search, filters, and sorting. Returns matching assets with relevance-ranked results. This call returns one page. Use searchAssetsPages to read subsequent pages. */
export const makeSearchAssets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(searchAssetsOperation()),
  );

/** Searches a set of tables based on properties in the table metadata as well as on the parent database. You can search against text or filter conditions. This call returns one page. Use searchTablesPages to read subsequent pages. */
export const makeSearchTables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(searchTablesOperation()),
  );

/** Starts a new run of the specified blueprint. */
export const makeStartBlueprintRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(startBlueprintRunOperation()),
  );

/** Starts a column statistics task run, for a specified table and columns. */
export const makeStartColumnStatisticsTaskRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(startColumnStatisticsTaskRunOperation()),
  );

/** Starts a column statistics task run schedule. Success means AWS accepted the request. */
export const makeStartColumnStatisticsTaskRunSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      startColumnStatisticsTaskRunScheduleOperation(),
    ),
  );

/** Starts a crawl using the specified crawler, regardless of what is scheduled. If the crawler is already running, returns a CrawlerRunningException. Success means AWS accepted the request. */
export const makeStartCrawler = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(startCrawlerOperation()),
  );

/** Changes the schedule state of the specified crawler to SCHEDULED, unless the crawler is already running or the schedule state is already SCHEDULED. Success means AWS accepted the request. */
export const makeStartCrawlerSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(startCrawlerScheduleOperation()),
  );

/** Starts a recommendation run that is used to generate rules when you don't know what rules to write. Glue Data Quality analyzes the data and comes up with recommendations for a potential ruleset. You can then triage the ruleset and modify the generated ruleset to your liking. */
export const makeStartDataQualityRuleRecommendationRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      startDataQualityRuleRecommendationRunOperation(),
    ),
  );

/** Once you have a ruleset definition (either recommended or your own), you call this operation to evaluate the ruleset against a data source (Glue table). The evaluation computes results which you can retrieve with the GetDataQualityResult API. */
export const makeStartDataQualityRulesetEvaluationRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      startDataQualityRulesetEvaluationRunOperation(),
    ),
  );

/** Begins an asynchronous task to export all labeled data for a particular transform. This task is the only label-related API call that is not part of the typical active learning workflow. You typically use StartExportLabelsTaskRun when you want to work with all of your existing labels at the same time, such as when you want to remove or change labels that were previously submitted as truth. This API operation accepts the TransformId whose labels you want to export and an Amazon Simple Storage Service (Amazon S3) path to export the labels to. The operation returns a TaskRunId. You can check on the status of your task run by calling the GetMLTaskRun API. */
export const makeStartExportLabelsTaskRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(startExportLabelsTaskRunOperation()),
  );

/** Enables you to provide additional labels (examples of truth) to be used to teach the machine learning transform and improve its quality. This API operation is generally used as part of the active learning workflow that starts with the StartMLLabelingSetGenerationTaskRun call and that ultimately results in improving the quality of your machine learning transform. */
export const makeStartImportLabelsTaskRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(startImportLabelsTaskRunOperation()),
  );

/** Starts a job run using a job definition. */
export const makeStartJobRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(startJobRunOperation()),
  );

/** Resumes an analysis that is waiting for upgrade consent. */
export const makeStartJobUpgradeAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(startJobUpgradeAnalysisOperation()),
  );

/** Starts a task to estimate the quality of the transform. */
export const makeStartMLEvaluationTaskRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(startMLEvaluationTaskRunOperation()),
  );

/** Starts the active learning workflow for your machine learning transform to improve the transform's quality by generating label sets and adding labels. */
export const makeStartMLLabelingSetGenerationTaskRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      startMLLabelingSetGenerationTaskRunOperation(),
    ),
  );

/** Starts a materialized view refresh task run for a specified materialized view. */
export const makeStartMaterializedViewRefreshTaskRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      startMaterializedViewRefreshTaskRunOperation(),
    ),
  );

/** Starts an existing trigger. See Triggering Jobs for information about how different types of trigger are started. */
export const makeStartTrigger = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(startTriggerOperation()),
  );

/** Starts a new run of the specified workflow. */
export const makeStartWorkflowRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(startWorkflowRunOperation()),
  );

/** Stops a task run for the specified table. Success means AWS accepted the request. */
export const makeStopColumnStatisticsTaskRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(stopColumnStatisticsTaskRunOperation()),
  );

/** Stops a column statistics task run schedule. Success means AWS accepted the request. */
export const makeStopColumnStatisticsTaskRunSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      stopColumnStatisticsTaskRunScheduleOperation(),
    ),
  );

/** If the specified crawler is running, stops the crawl. Success means AWS accepted the request. */
export const makeStopCrawler = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(stopCrawlerOperation()),
  );

/** Sets the schedule state of the specified crawler to NOT_SCHEDULED, but does not stop the crawler if it is already running. Success means AWS accepted the request. */
export const makeStopCrawlerSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(stopCrawlerScheduleOperation()),
  );

/** Stops an in-progress upgrade analysis. Success means AWS accepted the request. */
export const makeStopJobUpgradeAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(stopJobUpgradeAnalysisOperation()),
  );

/** Stops a materialized view refresh task run for a specified materialized view. Success means AWS accepted the request. */
export const makeStopMaterializedViewRefreshTaskRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      stopMaterializedViewRefreshTaskRunOperation(),
    ),
  );

/** Stops the session. */
export const makeStopSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(stopSessionOperation()),
  );

/** Stops a specified trigger. */
export const makeStopTrigger = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(stopTriggerOperation()),
  );

/** Stops the execution of the specified workflow run. Success means AWS accepted the request. */
export const makeStopWorkflowRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(stopWorkflowRunOperation()),
  );

/** Adds tags to a resource. A tag is a label you can assign to an Amazon Web Services resource. In Glue, you can tag only certain resources. For information about what resources you can tag, see Amazon Web Services Tags in Glue. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(tagResourceOperation()),
  );

/** Tests a connection to a service to validate the service credentials that you provide. Success means AWS accepted the request. */
export const makeTestConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(testConnectionOperation()),
  );

/** Removes tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(untagResourceOperation()),
  );

/** Updates the name and description of an existing asset in Glue Data Catalog. Only the fields that you provide are updated. */
export const makeUpdateAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateAssetOperation()),
  );

/** Updates a registered blueprint. */
export const makeUpdateBlueprint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateBlueprintOperation()),
  );

/** Updates an existing catalog's properties in the Glue Data Catalog. Success means AWS accepted the request. */
export const makeUpdateCatalog = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateCatalogOperation()),
  );

/** Modifies an existing classifier (a GrokClassifier, an XMLClassifier, a JsonClassifier, or a CsvClassifier, depending on which field is present). Success means AWS accepted the request. */
export const makeUpdateClassifier = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateClassifierOperation()),
  );

/** Creates or updates partition statistics of columns. */
export const makeUpdateColumnStatisticsForPartition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      updateColumnStatisticsForPartitionOperation(),
    ),
  );

/** Creates or updates table statistics of columns. */
export const makeUpdateColumnStatisticsForTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateColumnStatisticsForTableOperation()),
  );

/** Updates settings for a column statistics task. Success means AWS accepted the request. */
export const makeUpdateColumnStatisticsTaskSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      updateColumnStatisticsTaskSettingsOperation(),
    ),
  );

/** Updates a connection definition in the Data Catalog. Success means AWS accepted the request. */
export const makeUpdateConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateConnectionOperation()),
  );

/** Updates a crawler. If a crawler is running, you must stop it using StopCrawler before updating it. Success means AWS accepted the request. */
export const makeUpdateCrawler = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateCrawlerOperation()),
  );

/** Updates the schedule of a crawler using a cron expression. Success means AWS accepted the request. */
export const makeUpdateCrawlerSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateCrawlerScheduleOperation()),
  );

/** Updates a data quality evaluation configuration. Fields that you don't specify keep their current values. */
export const makeUpdateDataQualityEvaluationConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      updateDataQualityEvaluationConfigOperation(),
    ),
  );

/** Updates the specified data quality ruleset. */
export const makeUpdateDataQualityRuleset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateDataQualityRulesetOperation()),
  );

/** Updates an existing database definition in a Data Catalog. Success means AWS accepted the request. */
export const makeUpdateDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateDatabaseOperation()),
  );

/** Updates a specified development endpoint. Success means AWS accepted the request. */
export const makeUpdateDevEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateDevEndpointOperation()),
  );

/** Updates a business glossary in Glue Data Catalog. */
export const makeUpdateGlossary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateGlossaryOperation()),
  );

/** Updates a glossary term in Glue Data Catalog. */
export const makeUpdateGlossaryTerm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateGlossaryTermOperation()),
  );

/** Updates the existing Glue Identity Center configuration, allowing modification of scopes and permissions for the integration. Success means AWS accepted the request. */
export const makeUpdateGlueIdentityCenterConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      updateGlueIdentityCenterConfigurationOperation(),
    ),
  );

/** This API can be used for updating the ResourceProperty of the Glue connection (for the source) or Glue database ARN (for the target). These properties can include the role to access the connection or database. Since the same resource can be used across multiple integrations, updating resource properties will impact all the integrations using it. */
export const makeUpdateIntegrationResourceProperty = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(
      updateIntegrationResourcePropertyOperation(),
    ),
  );

/** This API is used to provide optional override properties for the tables that need to be replicated. These properties can include properties for filtering and partitioning for the source and target tables. To set both source and target properties the same API need to be invoked with the Glue connection ARN as ResourceArn with SourceTableConfig, and the Glue database ARN as ResourceArn with TargetTableConfig respectively. Success means AWS accepted the request. */
export const makeUpdateIntegrationTableProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateIntegrationTablePropertiesOperation()),
  );

/** Updates an existing job definition. The previous job definition is completely overwritten by this information. */
export const makeUpdateJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateJobOperation()),
  );

/** Synchronizes a job from the source control repository. This operation takes the job artifacts that are located in the remote repository and updates the Glue internal stores with these artifacts. */
export const makeUpdateJobFromSourceControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateJobFromSourceControlOperation()),
  );

/** Updates an existing machine learning transform. Call this operation to tune the algorithm parameters to achieve better results. */
export const makeUpdateMLTransform = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateMLTransformOperation()),
  );

/** Updates a partition. Success means AWS accepted the request. */
export const makeUpdatePartition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updatePartitionOperation()),
  );

/** Updates an existing registry which is used to hold a collection of schemas. The updated properties relate to the registry, and do not modify any of the schemas within the registry. */
export const makeUpdateRegistry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateRegistryOperation()),
  );

/** Updates the description, compatibility setting, or version checkpoint for a schema set. */
export const makeUpdateSchema = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateSchemaOperation()),
  );

/** Synchronizes a job to the source control repository. This operation takes the job artifacts from the Glue internal stores and makes a commit to the remote repository that is configured on the job. */
export const makeUpdateSourceControlFromJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateSourceControlFromJobOperation()),
  );

/** Updates the status of a single Glue system table for the account in the current Region. Provisioning happens asynchronously; use GetSystemTable to retrieve the resulting state of the table. Success means AWS accepted the request. */
export const makeUpdateSystemTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateSystemTableOperation()),
  );

/** Updates a metadata table in the Data Catalog. Success means AWS accepted the request. */
export const makeUpdateTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateTableOperation()),
  );

/** Updates the configuration for an existing table optimizer. Success means AWS accepted the request. */
export const makeUpdateTableOptimizer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateTableOptimizerOperation()),
  );

/** Updates a trigger definition. */
export const makeUpdateTrigger = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateTriggerOperation()),
  );

/** Update an Glue usage profile. */
export const makeUpdateUsageProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateUsageProfileOperation()),
  );

/** Updates an existing function definition in the Data Catalog. Success means AWS accepted the request. */
export const makeUpdateUserDefinedFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateUserDefinedFunctionOperation()),
  );

/** Updates an existing workflow. */
export const makeUpdateWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(glueService)(updateWorkflowOperation()),
  );

/** The makeGlueClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeGlueClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(glueService);
  const bindOperationPages = aws.bindOperationPages(glueService);
  const describeEntityOperationDefinition = describeEntityOperation();
  const getBlueprintRunsOperationDefinition = getBlueprintRunsOperation();
  const getClassifiersOperationDefinition = getClassifiersOperation();
  const getColumnStatisticsTaskRunsOperationDefinition =
    getColumnStatisticsTaskRunsOperation();
  const getConnectionsOperationDefinition = getConnectionsOperation();
  const getCrawlerMetricsOperationDefinition = getCrawlerMetricsOperation();
  const getCrawlersOperationDefinition = getCrawlersOperation();
  const getDatabasesOperationDefinition = getDatabasesOperation();
  const getDevEndpointsOperationDefinition = getDevEndpointsOperation();
  const getJobRunsOperationDefinition = getJobRunsOperation();
  const getJobsOperationDefinition = getJobsOperation();
  const getMLTaskRunsOperationDefinition = getMLTaskRunsOperation();
  const getMLTransformsOperationDefinition = getMLTransformsOperation();
  const getPartitionIndexesOperationDefinition = getPartitionIndexesOperation();
  const getPartitionsOperationDefinition = getPartitionsOperation();
  const getResourcePoliciesOperationDefinition = getResourcePoliciesOperation();
  const getSecurityConfigurationsOperationDefinition =
    getSecurityConfigurationsOperation();
  const getTableVersionsOperationDefinition = getTableVersionsOperation();
  const getTablesOperationDefinition = getTablesOperation();
  const getTriggersOperationDefinition = getTriggersOperation();
  const getUnfilteredPartitionsMetadataOperationDefinition =
    getUnfilteredPartitionsMetadataOperation();
  const getUserDefinedFunctionsOperationDefinition =
    getUserDefinedFunctionsOperation();
  const getWorkflowRunsOperationDefinition = getWorkflowRunsOperation();
  const listAssetTypesOperationDefinition = listAssetTypesOperation();
  const listBlueprintsOperationDefinition = listBlueprintsOperation();
  const listColumnStatisticsTaskRunsOperationDefinition =
    listColumnStatisticsTaskRunsOperation();
  const listConnectionTypesOperationDefinition = listConnectionTypesOperation();
  const listCrawlersOperationDefinition = listCrawlersOperation();
  const listCustomEntityTypesOperationDefinition =
    listCustomEntityTypesOperation();
  const listDataQualityEvaluationConfigsOperationDefinition =
    listDataQualityEvaluationConfigsOperation();
  const listDataQualityResultsOperationDefinition =
    listDataQualityResultsOperation();
  const listDataQualityResultsV2OperationDefinition =
    listDataQualityResultsV2Operation();
  const listDataQualityRuleRecommendationRunsOperationDefinition =
    listDataQualityRuleRecommendationRunsOperation();
  const listDataQualityRulesetEvaluationRunsOperationDefinition =
    listDataQualityRulesetEvaluationRunsOperation();
  const listDataQualityRulesetsOperationDefinition =
    listDataQualityRulesetsOperation();
  const listDevEndpointsOperationDefinition = listDevEndpointsOperation();
  const listEntitiesOperationDefinition = listEntitiesOperation();
  const listFormTypesOperationDefinition = listFormTypesOperation();
  const listGlossariesOperationDefinition = listGlossariesOperation();
  const listGlossaryTermsOperationDefinition = listGlossaryTermsOperation();
  const listIterableFormsOperationDefinition = listIterableFormsOperation();
  const listJobsOperationDefinition = listJobsOperation();
  const listMLTransformsOperationDefinition = listMLTransformsOperation();
  const listMaterializedViewRefreshTaskRunsOperationDefinition =
    listMaterializedViewRefreshTaskRunsOperation();
  const listRegistriesOperationDefinition = listRegistriesOperation();
  const listSchemaVersionsOperationDefinition = listSchemaVersionsOperation();
  const listSchemasOperationDefinition = listSchemasOperation();
  const listSessionsOperationDefinition = listSessionsOperation();
  const listTableOptimizerRunsOperationDefinition =
    listTableOptimizerRunsOperation();
  const listTriggersOperationDefinition = listTriggersOperation();
  const listUsageProfilesOperationDefinition = listUsageProfilesOperation();
  const listWorkflowsOperationDefinition = listWorkflowsOperation();
  const searchAssetsOperationDefinition = searchAssetsOperation();
  const searchTablesOperationDefinition = searchTablesOperation();
  return {
    /** Associates one or more glossary terms with an asset in Glue Data Catalog. */
    associateGlossaryTerms: bindOperation(associateGlossaryTermsOperation()),
    /** Creates one or more partitions in a batch operation. */
    batchCreatePartition: bindOperation(batchCreatePartitionOperation()),
    /** Deletes a list of connection definitions from the Data Catalog. */
    batchDeleteConnection: bindOperation(batchDeleteConnectionOperation()),
    /** Deletes one or more partitions in a batch operation. */
    batchDeletePartition: bindOperation(batchDeletePartitionOperation()),
    /** Deletes multiple tables at once. */
    batchDeleteTable: bindOperation(batchDeleteTableOperation()),
    /** Deletes a specified batch of versions of a table. */
    batchDeleteTableVersion: bindOperation(batchDeleteTableVersionOperation()),
    /** Retrieves information about a list of blueprints. */
    batchGetBlueprints: bindOperation(batchGetBlueprintsOperation()),
    /** Returns a list of resource metadata for a given list of crawler names. After calling the ListCrawlers operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags. */
    batchGetCrawlers: bindOperation(batchGetCrawlersOperation()),
    /** Retrieves the details for the custom patterns specified by a list of names. */
    batchGetCustomEntityTypes: bindOperation(
      batchGetCustomEntityTypesOperation(),
    ),
    /** Retrieves a list of data quality results for the specified result IDs. */
    batchGetDataQualityResult: bindOperation(
      batchGetDataQualityResultOperation(),
    ),
    /** Retrieves a list of data quality results for the specified result IDs. You can specify up to 100 result IDs in a single request. */
    batchGetDataQualityResultV2: bindOperation(
      batchGetDataQualityResultV2Operation(),
    ),
    /** Retrieves the details of multiple evaluation runs in a single request. */
    batchGetDataQualityRulesetEvaluationRun: bindOperation(
      batchGetDataQualityRulesetEvaluationRunOperation(),
    ),
    /** Returns a list of resource metadata for a given list of development endpoint names. After calling the ListDevEndpoints operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags. */
    batchGetDevEndpoints: bindOperation(batchGetDevEndpointsOperation()),
    /** Retrieves multiple items from an iterable form on an asset in Glue Data Catalog in a single request. */
    batchGetIterableForms: bindOperation(batchGetIterableFormsOperation()),
    /** Returns a list of resource metadata for a given list of job names. After calling the ListJobs operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags. */
    batchGetJobs: bindOperation(batchGetJobsOperation()),
    /** Retrieves partitions in a batch request. */
    batchGetPartition: bindOperation(batchGetPartitionOperation()),
    /** Returns the configuration for the specified table optimizers. */
    batchGetTableOptimizer: bindOperation(batchGetTableOptimizerOperation()),
    /** Returns a list of resource metadata for a given list of trigger names. After calling the ListTriggers operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags. */
    batchGetTriggers: bindOperation(batchGetTriggersOperation()),
    /** Returns a list of resource metadata for a given list of workflow names. After calling the ListWorkflows operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags. */
    batchGetWorkflows: bindOperation(batchGetWorkflowsOperation()),
    /** Annotate datapoints over time for a specific data quality statistic. The API requires both profileID and statisticID as part of the InclusionAnnotation input. The API only works for a single statisticId across multiple profiles. */
    batchPutDataQualityStatisticAnnotation: bindOperation(
      batchPutDataQualityStatisticAnnotationOperation(),
    ),
    /** Stops one or more job runs for a specified job definition. */
    batchStopJobRun: bindOperation(batchStopJobRunOperation()),
    /** Updates one or more partitions in a batch operation. */
    batchUpdatePartition: bindOperation(batchUpdatePartitionOperation()),
    /** Cancels the specified recommendation run that was being used to generate rules. Success means AWS accepted the request. */
    cancelDataQualityRuleRecommendationRun: bindOperation(
      cancelDataQualityRuleRecommendationRunOperation(),
    ),
    /** Cancels a run where a ruleset is being evaluated against a data source. Success means AWS accepted the request. */
    cancelDataQualityRulesetEvaluationRun: bindOperation(
      cancelDataQualityRulesetEvaluationRunOperation(),
    ),
    /** Cancels (stops) a task run. Machine learning task runs are asynchronous tasks that Glue runs on your behalf as part of various machine learning workflows. You can cancel a machine learning task run at any time by calling CancelMLTaskRun with a task run's parent transform's TransformID and the task run's TaskRunId. */
    cancelMLTaskRun: bindOperation(cancelMLTaskRunOperation()),
    /** Cancels the statement. Success means AWS accepted the request. */
    cancelStatement: bindOperation(cancelStatementOperation()),
    /** Validates the supplied schema. This call has no side effects, it simply validates using the supplied schema using DataFormat as the format. Since it does not take a schema set name, no compatibility checks are performed. */
    checkSchemaVersionValidity: bindOperation(
      checkSchemaVersionValidityOperation(),
    ),
    /** Registers a blueprint with Glue. */
    createBlueprint: bindOperation(createBlueprintOperation()),
    /** Creates a new catalog in the Glue Data Catalog. Success means AWS accepted the request. */
    createCatalog: bindOperation(createCatalogOperation()),
    /** Creates a classifier in the user's account. This can be a GrokClassifier, an XMLClassifier, a JsonClassifier, or a CsvClassifier, depending on which field of the request is present. Success means AWS accepted the request. */
    createClassifier: bindOperation(createClassifierOperation()),
    /** Creates settings for a column statistics task. Success means AWS accepted the request. */
    createColumnStatisticsTaskSettings: bindOperation(
      createColumnStatisticsTaskSettingsOperation(),
    ),
    /** Creates a connection definition in the Data Catalog. */
    createConnection: bindOperation(createConnectionOperation()),
    /** Creates a new crawler with specified targets, role, configuration, and optional schedule. At least one crawl target must be specified, in the s3Targets field, the jdbcTargets field, or the DynamoDBTargets field. Success means AWS accepted the request. */
    createCrawler: bindOperation(createCrawlerOperation()),
    /** Creates a custom pattern that is used to detect sensitive data across the columns and rows of your structured data. */
    createCustomEntityType: bindOperation(createCustomEntityTypeOperation()),
    /** Creates a data quality evaluation configuration, which evaluates the data quality of a collection of tables in the Glue Data Catalog once, on a schedule, or when table metadata changes. A configuration applies to a catalog, a database, or a single table, and evaluates every table in scope, including tables added later, without per-table setup. */
    createDataQualityEvaluationConfig: bindOperation(
      createDataQualityEvaluationConfigOperation(),
    ),
    /** Creates a data quality ruleset with DQDL rules applied to a specified Glue table. */
    createDataQualityRuleset: bindOperation(
      createDataQualityRulesetOperation(),
    ),
    /** Creates a new database in a Data Catalog. Success means AWS accepted the request. */
    createDatabase: bindOperation(createDatabaseOperation()),
    /** Creates a new development endpoint. */
    createDevEndpoint: bindOperation(createDevEndpointOperation()),
    /** Creates a business glossary in Glue Data Catalog. A glossary is a container for glossary terms that define business concepts. */
    createGlossary: bindOperation(createGlossaryOperation()),
    /** Creates a glossary term within a business glossary in Glue Data Catalog. */
    createGlossaryTerm: bindOperation(createGlossaryTermOperation()),
    /** Creates a new Glue Identity Center configuration to enable integration between Glue and Amazon Web Services IAM Identity Center for authentication and authorization. */
    createGlueIdentityCenterConfiguration: bindOperation(
      createGlueIdentityCenterConfigurationOperation(),
    ),
    /** Creates a Zero-ETL integration in the caller's account between two resources with Amazon Resource Names (ARNs): the SourceArn and TargetArn. */
    createIntegration: bindOperation(createIntegrationOperation()),
    /** This API can be used for setting up the ResourceProperty of the Glue connection (for the source) or Glue database ARN (for the target). These properties can include the role to access the connection or database. To set both source and target properties the same API needs to be invoked with the Glue connection ARN as ResourceArn with SourceProcessingProperties and the Glue database ARN as ResourceArn with TargetProcessingProperties respectively. */
    createIntegrationResourceProperty: bindOperation(
      createIntegrationResourcePropertyOperation(),
    ),
    /** This API is used to provide optional override properties for the the tables that need to be replicated. These properties can include properties for filtering and partitioning for the source and target tables. To set both source and target properties the same API need to be invoked with the Glue connection ARN as ResourceArn with SourceTableConfig, and the Glue database ARN as ResourceArn with TargetTableConfig respectively. Success means AWS accepted the request. */
    createIntegrationTableProperties: bindOperation(
      createIntegrationTablePropertiesOperation(),
    ),
    /** Creates a new job definition. */
    createJob: bindOperation(createJobOperation()),
    /** Creates an Glue machine learning transform. This operation creates the transform and all the necessary parameters to train it. */
    createMLTransform: bindOperation(createMLTransformOperation()),
    /** Creates a new partition. Success means AWS accepted the request. */
    createPartition: bindOperation(createPartitionOperation()),
    /** Creates a specified partition index in an existing table. Success means AWS accepted the request. */
    createPartitionIndex: bindOperation(createPartitionIndexOperation()),
    /** Creates a new registry which may be used to hold a collection of schemas. */
    createRegistry: bindOperation(createRegistryOperation()),
    /** Creates a new schema set and registers the schema definition. Returns an error if the schema set already exists without actually registering the version. */
    createSchema: bindOperation(createSchemaOperation()),
    /** Transforms a directed acyclic graph (DAG) into code. */
    createScript: bindOperation(createScriptOperation()),
    /** Creates a new security configuration. A security configuration is a set of security properties that can be used by Glue. You can use a security configuration to encrypt data at rest. For information about using security configurations in Glue, see Encrypting Data Written by Crawlers, Jobs, and Development Endpoints. */
    createSecurityConfiguration: bindOperation(
      createSecurityConfigurationOperation(),
    ),
    /** Creates a new session. */
    createSession: bindOperation(createSessionOperation()),
    /** Creates a new table definition in the Data Catalog. Success means AWS accepted the request. */
    createTable: bindOperation(createTableOperation()),
    /** Creates a new table optimizer for a specific function. Success means AWS accepted the request. */
    createTableOptimizer: bindOperation(createTableOptimizerOperation()),
    /** Creates a new trigger. */
    createTrigger: bindOperation(createTriggerOperation()),
    /** Creates an Glue usage profile. */
    createUsageProfile: bindOperation(createUsageProfileOperation()),
    /** Creates a new function definition in the Data Catalog. Success means AWS accepted the request. */
    createUserDefinedFunction: bindOperation(
      createUserDefinedFunctionOperation(),
    ),
    /** Creates a new workflow. */
    createWorkflow: bindOperation(createWorkflowOperation()),
    /** Deletes an asset from Glue Data Catalog. Success means AWS accepted the request. */
    deleteAsset: bindOperation(deleteAssetOperation()),
    /** Deletes a form attachment from an asset in Glue Data Catalog. */
    deleteAttachment: bindOperation(deleteAttachmentOperation()),
    /** Deletes an existing blueprint. */
    deleteBlueprint: bindOperation(deleteBlueprintOperation()),
    /** Removes the specified catalog from the Glue Data Catalog. Success means AWS accepted the request. */
    deleteCatalog: bindOperation(deleteCatalogOperation()),
    /** Removes a classifier from the Data Catalog. Success means AWS accepted the request. */
    deleteClassifier: bindOperation(deleteClassifierOperation()),
    /** Delete the partition column statistics of a column. Success means AWS accepted the request. */
    deleteColumnStatisticsForPartition: bindOperation(
      deleteColumnStatisticsForPartitionOperation(),
    ),
    /** Retrieves table statistics of columns. Success means AWS accepted the request. */
    deleteColumnStatisticsForTable: bindOperation(
      deleteColumnStatisticsForTableOperation(),
    ),
    /** Deletes settings for a column statistics task. Success means AWS accepted the request. */
    deleteColumnStatisticsTaskSettings: bindOperation(
      deleteColumnStatisticsTaskSettingsOperation(),
    ),
    /** Deletes a connection from the Data Catalog. Success means AWS accepted the request. */
    deleteConnection: bindOperation(deleteConnectionOperation()),
    /** Deletes a custom connection type in Glue. Success means AWS accepted the request. */
    deleteConnectionType: bindOperation(deleteConnectionTypeOperation()),
    /** Removes a specified crawler from the Glue Data Catalog, unless the crawler state is RUNNING. Success means AWS accepted the request. */
    deleteCrawler: bindOperation(deleteCrawlerOperation()),
    /** Deletes a custom pattern by specifying its name. */
    deleteCustomEntityType: bindOperation(deleteCustomEntityTypeOperation()),
    /** Deletes a data quality evaluation configuration. Success means AWS accepted the request. */
    deleteDataQualityEvaluationConfig: bindOperation(
      deleteDataQualityEvaluationConfigOperation(),
    ),
    /** Deletes a data quality ruleset. Success means AWS accepted the request. */
    deleteDataQualityRuleset: bindOperation(
      deleteDataQualityRulesetOperation(),
    ),
    /** Removes a specified database from a Data Catalog. Success means AWS accepted the request. */
    deleteDatabase: bindOperation(deleteDatabaseOperation()),
    /** Deletes a specified development endpoint. Success means AWS accepted the request. */
    deleteDevEndpoint: bindOperation(deleteDevEndpointOperation()),
    /** Deletes a form type from Glue Data Catalog. A form type cannot be deleted if it is still referenced by an asset type. Success means AWS accepted the request. */
    deleteFormType: bindOperation(deleteFormTypeOperation()),
    /** Deletes a business glossary from Glue Data Catalog. A glossary cannot be deleted if it still contains glossary terms. Success means AWS accepted the request. */
    deleteGlossary: bindOperation(deleteGlossaryOperation()),
    /** Deletes a glossary term from Glue Data Catalog. Success means AWS accepted the request. */
    deleteGlossaryTerm: bindOperation(deleteGlossaryTermOperation()),
    /** Deletes the existing Glue Identity Center configuration, removing the integration between Glue and Amazon Web Services IAM Identity Center. Success means AWS accepted the request. */
    deleteGlueIdentityCenterConfiguration: bindOperation(
      deleteGlueIdentityCenterConfigurationOperation(),
    ),
    /** Deletes the specified Zero-ETL integration. */
    deleteIntegration: bindOperation(deleteIntegrationOperation()),
    /** This API is used for deleting the ResourceProperty of the Glue connection (for the source) or Glue database ARN (for the target). Success means AWS accepted the request. */
    deleteIntegrationResourceProperty: bindOperation(
      deleteIntegrationResourcePropertyOperation(),
    ),
    /** Deletes the table properties that have been created for the tables that need to be replicated. Success means AWS accepted the request. */
    deleteIntegrationTableProperties: bindOperation(
      deleteIntegrationTablePropertiesOperation(),
    ),
    /** Deletes a specified job definition. If the job definition is not found, no exception is thrown. */
    deleteJob: bindOperation(deleteJobOperation()),
    /** Deletes an Glue machine learning transform. Machine learning transforms are a special type of transform that use machine learning to learn the details of the transformation to be performed by learning from examples provided by humans. These transformations are then saved by Glue. If you no longer need a transform, you can delete it by calling DeleteMLTransforms. However, any Glue jobs that still reference the deleted transform will no longer succeed. */
    deleteMLTransform: bindOperation(deleteMLTransformOperation()),
    /** Deletes a specified partition. Success means AWS accepted the request. */
    deletePartition: bindOperation(deletePartitionOperation()),
    /** Deletes a specified partition index from an existing table. Success means AWS accepted the request. */
    deletePartitionIndex: bindOperation(deletePartitionIndexOperation()),
    /** Delete the entire registry including schema and all of its versions. To get the status of the delete operation, you can call the GetRegistry API after the asynchronous call. Deleting a registry will deactivate all online operations for the registry such as the UpdateRegistry, CreateSchema, UpdateSchema, and RegisterSchemaVersion APIs. */
    deleteRegistry: bindOperation(deleteRegistryOperation()),
    /** Deletes a specified policy. Success means AWS accepted the request. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
    /** Deletes the entire schema set, including the schema set and all of its versions. To get the status of the delete operation, you can call GetSchema API after the asynchronous call. Deleting a registry will deactivate all online operations for the schema, such as the GetSchemaByDefinition, and RegisterSchemaVersion APIs. */
    deleteSchema: bindOperation(deleteSchemaOperation()),
    /** Remove versions from the specified schema. A version number or range may be supplied. If the compatibility mode forbids deleting of a version that is necessary, such as BACKWARDS_FULL, an error is returned. Calling the GetSchemaVersions API after this call will list the status of the deleted versions. */
    deleteSchemaVersions: bindOperation(deleteSchemaVersionsOperation()),
    /** Deletes a specified security configuration. Success means AWS accepted the request. */
    deleteSecurityConfiguration: bindOperation(
      deleteSecurityConfigurationOperation(),
    ),
    /** Deletes the session. */
    deleteSession: bindOperation(deleteSessionOperation()),
    /** Removes a table definition from the Data Catalog. Success means AWS accepted the request. */
    deleteTable: bindOperation(deleteTableOperation()),
    /** Deletes an optimizer and all associated metadata for a table. The optimization will no longer be performed on the table. Success means AWS accepted the request. */
    deleteTableOptimizer: bindOperation(deleteTableOptimizerOperation()),
    /** Deletes a specified version of a table. Success means AWS accepted the request. */
    deleteTableVersion: bindOperation(deleteTableVersionOperation()),
    /** Deletes a specified trigger. If the trigger is not found, no exception is thrown. */
    deleteTrigger: bindOperation(deleteTriggerOperation()),
    /** Deletes the Glue specified usage profile. Success means AWS accepted the request. */
    deleteUsageProfile: bindOperation(deleteUsageProfileOperation()),
    /** Deletes an existing function definition from the Data Catalog. Success means AWS accepted the request. */
    deleteUserDefinedFunction: bindOperation(
      deleteUserDefinedFunctionOperation(),
    ),
    /** Deletes a workflow. */
    deleteWorkflow: bindOperation(deleteWorkflowOperation()),
    /** The DescribeConnectionType API provides full details of the supported options for a given connection type in Glue. The response includes authentication configuration details that show supported authentication types and properties, and RestConfiguration for custom REST-based connection types registered via RegisterConnectionType. */
    describeConnectionType: bindOperation(describeConnectionTypeOperation()),
    /** Provides details regarding the entity used with the connection type, with a description of the data model for each field in the selected entity. This call returns one page. Use describeEntityPages to read subsequent pages. */
    describeEntity: bindOperation(describeEntityOperationDefinition),
    /** Returns a list of inbound integrations for the specified integration. */
    describeInboundIntegrations: bindOperation(
      describeInboundIntegrationsOperation(),
    ),
    /** The API is used to retrieve a list of integrations. */
    describeIntegrations: bindOperation(describeIntegrationsOperation()),
    /** Removes the association of one or more glossary terms from an asset in Glue Data Catalog. */
    disassociateGlossaryTerms: bindOperation(
      disassociateGlossaryTermsOperation(),
    ),
    /** Retrieves the metadata for an asset in Glue Data Catalog, including its forms, additional attachments, and associated glossary terms. */
    getAsset: bindOperation(getAssetOperation()),
    /** Retrieves an asset type in Glue Data Catalog by its identifier. */
    getAssetType: bindOperation(getAssetTypeOperation()),
    /** Retrieves the details of a blueprint. */
    getBlueprint: bindOperation(getBlueprintOperation()),
    /** Retrieves the details of a blueprint run. */
    getBlueprintRun: bindOperation(getBlueprintRunOperation()),
    /** Retrieves the details of blueprint runs for a specified blueprint. This call returns one page. Use getBlueprintRunsPages to read subsequent pages. */
    getBlueprintRuns: bindOperation(getBlueprintRunsOperationDefinition),
    /** The name of the Catalog to retrieve. This should be all lowercase. */
    getCatalog: bindOperation(getCatalogOperation()),
    /** Retrieves the catalog discovery mode for the Glue Data Catalog in your account, and any problems with the last change to it. */
    getCatalogDiscovery: bindOperation(getCatalogDiscoveryOperation()),
    /** Retrieves the status of a migration operation. */
    getCatalogImportStatus: bindOperation(getCatalogImportStatusOperation()),
    /** Retrieves all catalogs defined in a catalog in the Glue Data Catalog. For a Redshift-federated catalog use case, this operation returns the list of catalogs mapped to Redshift databases in the Redshift namespace catalog. */
    getCatalogs: bindOperation(getCatalogsOperation()),
    /** Retrieve a classifier by name. */
    getClassifier: bindOperation(getClassifierOperation()),
    /** Lists all classifier objects in the Data Catalog. This call returns one page. Use getClassifiersPages to read subsequent pages. */
    getClassifiers: bindOperation(getClassifiersOperationDefinition),
    /** Retrieves partition statistics of columns. */
    getColumnStatisticsForPartition: bindOperation(
      getColumnStatisticsForPartitionOperation(),
    ),
    /** Retrieves table statistics of columns. */
    getColumnStatisticsForTable: bindOperation(
      getColumnStatisticsForTableOperation(),
    ),
    /** Get the associated metadata/information for a task run, given a task run ID. */
    getColumnStatisticsTaskRun: bindOperation(
      getColumnStatisticsTaskRunOperation(),
    ),
    /** Retrieves information about all runs associated with the specified table. This call returns one page. Use getColumnStatisticsTaskRunsPages to read subsequent pages. */
    getColumnStatisticsTaskRuns: bindOperation(
      getColumnStatisticsTaskRunsOperationDefinition,
    ),
    /** Gets settings for a column statistics task. */
    getColumnStatisticsTaskSettings: bindOperation(
      getColumnStatisticsTaskSettingsOperation(),
    ),
    /** Retrieves a connection definition from the Data Catalog. */
    getConnection: bindOperation(getConnectionOperation()),
    /** Retrieves a list of connection definitions from the Data Catalog. This call returns one page. Use getConnectionsPages to read subsequent pages. */
    getConnections: bindOperation(getConnectionsOperationDefinition),
    /** Retrieves metadata for a specified crawler. */
    getCrawler: bindOperation(getCrawlerOperation()),
    /** Retrieves metrics about specified crawlers. This call returns one page. Use getCrawlerMetricsPages to read subsequent pages. */
    getCrawlerMetrics: bindOperation(getCrawlerMetricsOperationDefinition),
    /** Retrieves metadata for all crawlers defined in the customer account. This call returns one page. Use getCrawlersPages to read subsequent pages. */
    getCrawlers: bindOperation(getCrawlersOperationDefinition),
    /** Retrieves the details of a custom pattern by specifying its name. */
    getCustomEntityType: bindOperation(getCustomEntityTypeOperation()),
    /** Retrieves the URL for the Spark monitoring dashboard for a Glue resource. */
    getDashboardUrl: bindOperation(getDashboardUrlOperation()),
    /** Retrieves the security configuration for a specified catalog. */
    getDataCatalogEncryptionSettings: bindOperation(
      getDataCatalogEncryptionSettingsOperation(),
    ),
    /** Retrieves the current export configuration for the Glue Data Catalog. The export configuration controls whether catalog metadata is exported to S3 Tables. */
    getDataCatalogExportConfiguration: bindOperation(
      getDataCatalogExportConfigurationOperation(),
    ),
    /** Retrieves a data quality evaluation configuration. */
    getDataQualityEvaluationConfig: bindOperation(
      getDataQualityEvaluationConfigOperation(),
    ),
    /** Retrieve the training status of the model along with more information (CompletedOn, StartedOn, FailureReason). */
    getDataQualityModel: bindOperation(getDataQualityModelOperation()),
    /** Retrieve a statistic's predictions for a given Profile ID. */
    getDataQualityModelResult: bindOperation(
      getDataQualityModelResultOperation(),
    ),
    /** Retrieves the result of a data quality rule evaluation. */
    getDataQualityResult: bindOperation(getDataQualityResultOperation()),
    /** Retrieves the result of a data quality rule evaluation published from any supported data platform. */
    getDataQualityResultV2: bindOperation(getDataQualityResultV2Operation()),
    /** Gets the specified recommendation run that was used to generate rules. */
    getDataQualityRuleRecommendationRun: bindOperation(
      getDataQualityRuleRecommendationRunOperation(),
    ),
    /** Returns an existing ruleset by identifier or name. */
    getDataQualityRuleset: bindOperation(getDataQualityRulesetOperation()),
    /** Retrieves a specific run where a ruleset is evaluated against a data source. */
    getDataQualityRulesetEvaluationRun: bindOperation(
      getDataQualityRulesetEvaluationRunOperation(),
    ),
    /** Retrieves the definition of a specified database. */
    getDatabase: bindOperation(getDatabaseOperation()),
    /** Retrieves all databases defined in a given Data Catalog. This call returns one page. Use getDatabasesPages to read subsequent pages. */
    getDatabases: bindOperation(getDatabasesOperationDefinition),
    /** Transforms a Python script into a directed acyclic graph (DAG). */
    getDataflowGraph: bindOperation(getDataflowGraphOperation()),
    /** Retrieves information about a specified development endpoint. */
    getDevEndpoint: bindOperation(getDevEndpointOperation()),
    /** Retrieves all the development endpoints in this Amazon Web Services account. This call returns one page. Use getDevEndpointsPages to read subsequent pages. */
    getDevEndpoints: bindOperation(getDevEndpointsOperationDefinition),
    /** This API is used to query preview data from a given connection type or from a native Amazon S3 based Glue Data Catalog. */
    getEntityRecords: bindOperation(getEntityRecordsOperation()),
    /** Retrieves a form type in Glue Data Catalog by its identifier. */
    getFormType: bindOperation(getFormTypeOperation()),
    /** Retrieves a business glossary in Glue Data Catalog by its identifier. */
    getGlossary: bindOperation(getGlossaryOperation()),
    /** Retrieves a glossary term in Glue Data Catalog by its identifier. */
    getGlossaryTerm: bindOperation(getGlossaryTermOperation()),
    /** Retrieves the current Glue Identity Center configuration details, including the associated Identity Center instance and application information. */
    getGlueIdentityCenterConfiguration: bindOperation(
      getGlueIdentityCenterConfigurationOperation(),
    ),
    /** This API is used for fetching the ResourceProperty of the Glue connection (for the source) or Glue database ARN (for the target) */
    getIntegrationResourceProperty: bindOperation(
      getIntegrationResourcePropertyOperation(),
    ),
    /** This API is used to retrieve optional override properties for the tables that need to be replicated. These properties can include properties for filtering and partition for source and target tables. */
    getIntegrationTableProperties: bindOperation(
      getIntegrationTablePropertiesOperation(),
    ),
    /** Retrieves an existing job definition. */
    getJob: bindOperation(getJobOperation()),
    /** Returns information on a job bookmark entry. */
    getJobBookmark: bindOperation(getJobBookmarkOperation()),
    /** Retrieves the metadata for a given job run. Job run history is accessible for 365 days for your workflow and job run. */
    getJobRun: bindOperation(getJobRunOperation()),
    /** Retrieves metadata for all runs of a given job definition. This call returns one page. Use getJobRunsPages to read subsequent pages. */
    getJobRuns: bindOperation(getJobRunsOperationDefinition),
    /** Retrieves the current status and results of an upgrade analysis. */
    getJobUpgradeAnalysis: bindOperation(getJobUpgradeAnalysisOperation()),
    /** Retrieves all current job definitions. This call returns one page. Use getJobsPages to read subsequent pages. */
    getJobs: bindOperation(getJobsOperationDefinition),
    /** Retrieves a lineage node from the Glue Data Catalog, with the nodes immediately upstream and downstream of it. A node represents one dataset or one run in the lineage graph. */
    getLineageNode: bindOperation(getLineageNodeOperation()),
    /** Gets details for a specific task run on a machine learning transform. Machine learning task runs are asynchronous tasks that Glue runs on your behalf as part of various machine learning workflows. You can check the stats of any task run by calling GetMLTaskRun with the TaskRunID and its parent transform's TransformID. */
    getMLTaskRun: bindOperation(getMLTaskRunOperation()),
    /** Gets a list of runs for a machine learning transform. Machine learning task runs are asynchronous tasks that Glue runs on your behalf as part of various machine learning workflows. You can get a sortable, filterable list of machine learning task runs by calling GetMLTaskRuns with their parent transform's TransformID and other optional parameters as documented in this section. This call returns one page. Use getMLTaskRunsPages to read subsequent pages. */
    getMLTaskRuns: bindOperation(getMLTaskRunsOperationDefinition),
    /** Gets an Glue machine learning transform artifact and all its corresponding metadata. Machine learning transforms are a special type of transform that use machine learning to learn the details of the transformation to be performed by learning from examples provided by humans. These transformations are then saved by Glue. You can retrieve their metadata by calling GetMLTransform. */
    getMLTransform: bindOperation(getMLTransformOperation()),
    /** Gets a sortable, filterable list of existing Glue machine learning transforms. Machine learning transforms are a special type of transform that use machine learning to learn the details of the transformation to be performed by learning from examples provided by humans. These transformations are then saved by Glue, and you can retrieve their metadata by calling GetMLTransforms. This call returns one page. Use getMLTransformsPages to read subsequent pages. */
    getMLTransforms: bindOperation(getMLTransformsOperationDefinition),
    /** Creates mappings. */
    getMapping: bindOperation(getMappingOperation()),
    /** Get the associated metadata/information for a task run, given a task run ID. */
    getMaterializedViewRefreshTaskRun: bindOperation(
      getMaterializedViewRefreshTaskRunOperation(),
    ),
    /** Retrieves information about a specified partition. */
    getPartition: bindOperation(getPartitionOperation()),
    /** Retrieves the partition indexes associated with a table. This call returns one page. Use getPartitionIndexesPages to read subsequent pages. */
    getPartitionIndexes: bindOperation(getPartitionIndexesOperationDefinition),
    /** Retrieves information about the partitions in a table. This call returns one page. Use getPartitionsPages to read subsequent pages. */
    getPartitions: bindOperation(getPartitionsOperationDefinition),
    /** Gets code to perform a specified mapping. */
    getPlan: bindOperation(getPlanOperation()),
    /** Describes the specified registry in detail. */
    getRegistry: bindOperation(getRegistryOperation()),
    /** Retrieves the resource policies set on individual resources by Resource Access Manager during cross-account permission grants. Also retrieves the Data Catalog resource policy. This call returns one page. Use getResourcePoliciesPages to read subsequent pages. */
    getResourcePolicies: bindOperation(getResourcePoliciesOperationDefinition),
    /** Retrieves a specified resource policy. */
    getResourcePolicy: bindOperation(getResourcePolicyOperation()),
    /** Describes the specified schema in detail. */
    getSchema: bindOperation(getSchemaOperation()),
    /** Retrieves a schema by the SchemaDefinition. The schema definition is sent to the Schema Registry, canonicalized, and hashed. If the hash is matched within the scope of the SchemaName or ARN (or the default registry, if none is supplied), that schema’s metadata is returned. Otherwise, a 404 or NotFound error is returned. Schema versions in Deleted statuses will not be included in the results. */
    getSchemaByDefinition: bindOperation(getSchemaByDefinitionOperation()),
    /** Get the specified schema by its unique ID assigned when a version of the schema is created or registered. Schema versions in Deleted status will not be included in the results. */
    getSchemaVersion: bindOperation(getSchemaVersionOperation()),
    /** Fetches the schema version difference in the specified difference type between two stored schema versions in the Schema Registry. */
    getSchemaVersionsDiff: bindOperation(getSchemaVersionsDiffOperation()),
    /** Retrieves a specified security configuration. */
    getSecurityConfiguration: bindOperation(
      getSecurityConfigurationOperation(),
    ),
    /** Retrieves a list of all security configurations. This call returns one page. Use getSecurityConfigurationsPages to read subsequent pages. */
    getSecurityConfigurations: bindOperation(
      getSecurityConfigurationsOperationDefinition,
    ),
    /** Retrieves the session. */
    getSession: bindOperation(getSessionOperation()),
    /** Returns the Spark Connect endpoint URL and authentication token for an interactive session. */
    getSessionEndpoint: bindOperation(getSessionEndpointOperation()),
    /** Retrieves the statement. */
    getStatement: bindOperation(getStatementOperation()),
    /** Retrieves the system logs for a job run. */
    getSystemLogsForJobRun: bindOperation(getSystemLogsForJobRunOperation()),
    /** Retrieves the system logs for an interactive session. */
    getSystemLogsForSession: bindOperation(getSystemLogsForSessionOperation()),
    /** Retrieves the status and configuration of a single Glue system table for the account in the current Region. */
    getSystemTable: bindOperation(getSystemTableOperation()),
    /** Retrieves the Table definition in a Data Catalog for a specified table. */
    getTable: bindOperation(getTableOperation()),
    /** Returns the configuration of all optimizers associated with a specified table. */
    getTableOptimizer: bindOperation(getTableOptimizerOperation()),
    /** Retrieves a specified version of a table. */
    getTableVersion: bindOperation(getTableVersionOperation()),
    /** Retrieves a list of strings that identify available versions of a specified table. This call returns one page. Use getTableVersionsPages to read subsequent pages. */
    getTableVersions: bindOperation(getTableVersionsOperationDefinition),
    /** Retrieves the definitions of some or all of the tables in a given Database. This call returns one page. Use getTablesPages to read subsequent pages. */
    getTables: bindOperation(getTablesOperationDefinition),
    /** Retrieves a list of tags associated with a resource. */
    getTags: bindOperation(getTagsOperation()),
    /** Retrieves the definition of a trigger. */
    getTrigger: bindOperation(getTriggerOperation()),
    /** Gets all the triggers associated with a job. This call returns one page. Use getTriggersPages to read subsequent pages. */
    getTriggers: bindOperation(getTriggersOperationDefinition),
    /** Retrieves partition metadata from the Data Catalog that contains unfiltered metadata. */
    getUnfilteredPartitionMetadata: bindOperation(
      getUnfilteredPartitionMetadataOperation(),
    ),
    /** Retrieves partition metadata from the Data Catalog that contains unfiltered metadata. This call returns one page. Use getUnfilteredPartitionsMetadataPages to read subsequent pages. */
    getUnfilteredPartitionsMetadata: bindOperation(
      getUnfilteredPartitionsMetadataOperationDefinition,
    ),
    /** Allows a third-party analytical engine to retrieve unfiltered table metadata from the Data Catalog. */
    getUnfilteredTableMetadata: bindOperation(
      getUnfilteredTableMetadataOperation(),
    ),
    /** Retrieves information about the specified Glue usage profile. */
    getUsageProfile: bindOperation(getUsageProfileOperation()),
    /** Retrieves a specified function definition from the Data Catalog. */
    getUserDefinedFunction: bindOperation(getUserDefinedFunctionOperation()),
    /** Retrieves multiple function definitions from the Data Catalog. This call returns one page. Use getUserDefinedFunctionsPages to read subsequent pages. */
    getUserDefinedFunctions: bindOperation(
      getUserDefinedFunctionsOperationDefinition,
    ),
    /** Retrieves resource metadata for a workflow. */
    getWorkflow: bindOperation(getWorkflowOperation()),
    /** Retrieves the metadata for a given workflow run. Job run history is accessible for 90 days for your workflow and job run. */
    getWorkflowRun: bindOperation(getWorkflowRunOperation()),
    /** Retrieves the workflow run properties which were set during the run. */
    getWorkflowRunProperties: bindOperation(
      getWorkflowRunPropertiesOperation(),
    ),
    /** Retrieves metadata for all runs of a given workflow. This call returns one page. Use getWorkflowRunsPages to read subsequent pages. */
    getWorkflowRuns: bindOperation(getWorkflowRunsOperationDefinition),
    /** Imports an existing Amazon Athena Data Catalog to Glue. Success means AWS accepted the request. */
    importCatalogToGlue: bindOperation(importCatalogToGlueOperation()),
    /** Lists the asset types defined in Glue Data Catalog. This call returns one page. Use listAssetTypesPages to read subsequent pages. */
    listAssetTypes: bindOperation(listAssetTypesOperationDefinition),
    /** Lists all the blueprint names in an account. This call returns one page. Use listBlueprintsPages to read subsequent pages. */
    listBlueprints: bindOperation(listBlueprintsOperationDefinition),
    /** List all task runs for a particular account. This call returns one page. Use listColumnStatisticsTaskRunsPages to read subsequent pages. */
    listColumnStatisticsTaskRuns: bindOperation(
      listColumnStatisticsTaskRunsOperationDefinition,
    ),
    /** The ListConnectionTypes API provides a discovery mechanism to learn available connection types in Glue. The response contains a list of connection types with high-level details of what is supported for each connection type, including both built-in connection types and custom connection types registered via RegisterConnectionType. The connection types listed are the set of supported options for the ConnectionType value in the CreateConnection API. This call returns one page. Use listConnectionTypesPages to read subsequent pages. */
    listConnectionTypes: bindOperation(listConnectionTypesOperationDefinition),
    /** Retrieves the names of all crawler resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names. This call returns one page. Use listCrawlersPages to read subsequent pages. */
    listCrawlers: bindOperation(listCrawlersOperationDefinition),
    /** Returns all the crawls of a specified crawler. Returns only the crawls that have occurred since the launch date of the crawler history feature, and only retains up to 12 months of crawls. Older crawls will not be returned. */
    listCrawls: bindOperation(listCrawlsOperation()),
    /** Lists all the custom patterns that have been created. This call returns one page. Use listCustomEntityTypesPages to read subsequent pages. */
    listCustomEntityTypes: bindOperation(
      listCustomEntityTypesOperationDefinition,
    ),
    /** Lists the data quality evaluation configurations in your account, optionally filtered by level. This call returns one page. Use listDataQualityEvaluationConfigsPages to read subsequent pages. */
    listDataQualityEvaluationConfigs: bindOperation(
      listDataQualityEvaluationConfigsOperationDefinition,
    ),
    /** Returns all data quality execution results for your account. This call returns one page. Use listDataQualityResultsPages to read subsequent pages. */
    listDataQualityResults: bindOperation(
      listDataQualityResultsOperationDefinition,
    ),
    /** Returns a paginated list of data quality execution results for your account, filtered by the specified criteria. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listDataQualityResultsV2Pages to read subsequent pages. */
    listDataQualityResultsV2: bindOperation(
      listDataQualityResultsV2OperationDefinition,
    ),
    /** Lists the recommendation runs meeting the filter criteria. This call returns one page. Use listDataQualityRuleRecommendationRunsPages to read subsequent pages. */
    listDataQualityRuleRecommendationRuns: bindOperation(
      listDataQualityRuleRecommendationRunsOperationDefinition,
    ),
    /** Lists all the runs meeting the filter criteria, where a ruleset is evaluated against a data source. This call returns one page. Use listDataQualityRulesetEvaluationRunsPages to read subsequent pages. */
    listDataQualityRulesetEvaluationRuns: bindOperation(
      listDataQualityRulesetEvaluationRunsOperationDefinition,
    ),
    /** Returns a paginated list of rulesets for the specified list of Glue tables. This call returns one page. Use listDataQualityRulesetsPages to read subsequent pages. */
    listDataQualityRulesets: bindOperation(
      listDataQualityRulesetsOperationDefinition,
    ),
    /** Retrieve annotations for a data quality statistic. */
    listDataQualityStatisticAnnotations: bindOperation(
      listDataQualityStatisticAnnotationsOperation(),
    ),
    /** Retrieves a list of data quality statistics. */
    listDataQualityStatistics: bindOperation(
      listDataQualityStatisticsOperation(),
    ),
    /** Retrieves the names of all DevEndpoint resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names. This call returns one page. Use listDevEndpointsPages to read subsequent pages. */
    listDevEndpoints: bindOperation(listDevEndpointsOperationDefinition),
    /** Returns the available entities supported by the connection type. This call returns one page. Use listEntitiesPages to read subsequent pages. */
    listEntities: bindOperation(listEntitiesOperationDefinition),
    /** Lists the form types defined in Glue Data Catalog. This call returns one page. Use listFormTypesPages to read subsequent pages. */
    listFormTypes: bindOperation(listFormTypesOperationDefinition),
    /** Lists business glossaries in Glue Data Catalog. This call returns one page. Use listGlossariesPages to read subsequent pages. */
    listGlossaries: bindOperation(listGlossariesOperationDefinition),
    /** Lists glossary terms within a business glossary in Glue Data Catalog. This call returns one page. Use listGlossaryTermsPages to read subsequent pages. */
    listGlossaryTerms: bindOperation(listGlossaryTermsOperationDefinition),
    /** List integration resource properties for a single customer. It supports the filters, maxRecords and markers. */
    listIntegrationResourceProperties: bindOperation(
      listIntegrationResourcePropertiesOperation(),
    ),
    /** Lists the integration table properties in your account. This operation supports filtering and pagination. */
    listIntegrationTableProperties: bindOperation(
      listIntegrationTablePropertiesOperation(),
    ),
    /** Lists the items in an iterable form on an asset in Glue Data Catalog. For example, lists the columns of a table asset. This call returns one page. Use listIterableFormsPages to read subsequent pages. */
    listIterableForms: bindOperation(listIterableFormsOperationDefinition),
    /** Retrieves the names of all job resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names. This call returns one page. Use listJobsPages to read subsequent pages. */
    listJobs: bindOperation(listJobsOperationDefinition),
    /** Retrieves a sortable, filterable list of existing Glue machine learning transforms in this Amazon Web Services account, or the resources with the specified tag. This operation takes the optional Tags field, which you can use as a filter of the responses so that tagged resources can be retrieved as a group. If you choose to use tag filtering, only resources with the tags are retrieved. This call returns one page. Use listMLTransformsPages to read subsequent pages. */
    listMLTransforms: bindOperation(listMLTransformsOperationDefinition),
    /** List all task runs for a particular account. This call returns one page. Use listMaterializedViewRefreshTaskRunsPages to read subsequent pages. */
    listMaterializedViewRefreshTaskRuns: bindOperation(
      listMaterializedViewRefreshTaskRunsOperationDefinition,
    ),
    /** Returns a list of registries that you have created, with minimal registry information. Registries in the Deleting status will not be included in the results. Empty results will be returned if there are no registries available. This call returns one page. Use listRegistriesPages to read subsequent pages. */
    listRegistries: bindOperation(listRegistriesOperationDefinition),
    /** Returns a list of schema versions that you have created, with minimal information. Schema versions in Deleted status will not be included in the results. Empty results will be returned if there are no schema versions available. This call returns one page. Use listSchemaVersionsPages to read subsequent pages. */
    listSchemaVersions: bindOperation(listSchemaVersionsOperationDefinition),
    /** Returns a list of schemas with minimal details. Schemas in Deleting status will not be included in the results. Empty results will be returned if there are no schemas available. This call returns one page. Use listSchemasPages to read subsequent pages. */
    listSchemas: bindOperation(listSchemasOperationDefinition),
    /** Retrieve a list of sessions. This call returns one page. Use listSessionsPages to read subsequent pages. */
    listSessions: bindOperation(listSessionsOperationDefinition),
    /** Lists statements for the session. */
    listStatements: bindOperation(listStatementsOperation()),
    /** Lists the history of previous optimizer runs for a specific table. This call returns one page. Use listTableOptimizerRunsPages to read subsequent pages. */
    listTableOptimizerRuns: bindOperation(
      listTableOptimizerRunsOperationDefinition,
    ),
    /** Retrieves the names of all trigger resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names. This call returns one page. Use listTriggersPages to read subsequent pages. */
    listTriggers: bindOperation(listTriggersOperationDefinition),
    /** List all the Glue usage profiles. This call returns one page. Use listUsageProfilesPages to read subsequent pages. */
    listUsageProfiles: bindOperation(listUsageProfilesOperationDefinition),
    /** Lists names of workflows created in the account. This call returns one page. Use listWorkflowsPages to read subsequent pages. */
    listWorkflows: bindOperation(listWorkflowsOperationDefinition),
    /** Modifies a Zero-ETL integration in the caller's account. */
    modifyIntegration: bindOperation(modifyIntegrationOperation()),
    /** Publishes a lineage event to the Glue Data Catalog. The event describes a run and the datasets that it reads and writes. Glue uses the event to build the lineage graph that you retrieve with GetLineageNode. Success means AWS accepted the request. */
    postLineageEvent: bindOperation(postLineageEventOperation()),
    /** This operation is intended for internal use. Do not call it directly. */
    publishDataQualityResultV2: bindOperation(
      publishDataQualityResultV2Operation(),
    ),
    /** Creates or updates an asset in Glue Data Catalog. If the asset already exists, this operation updates it; otherwise, a new asset is created. */
    putAsset: bindOperation(putAssetOperation()),
    /** Attaches a form to an asset or an iterable form item in Glue Data Catalog. If an attachment with the same name already exists, it is overwritten. */
    putAttachment: bindOperation(putAttachmentOperation()),
    /** Turns business context and search on or off for the Glue Data Catalog in your account. Set Mode to OPTED_IN to turn it on, or to OPTED_OUT to turn it off. */
    putCatalogDiscovery: bindOperation(putCatalogDiscoveryOperation()),
    /** Sets the security configuration for a specified catalog. After the configuration has been set, the specified encryption is applied to every catalog write thereafter. Success means AWS accepted the request. */
    putDataCatalogEncryptionSettings: bindOperation(
      putDataCatalogEncryptionSettingsOperation(),
    ),
    /** Creates or updates the export configuration for the Glue Data Catalog. Use this operation to enable or disable the export of catalog metadata to S3 Tables. */
    putDataCatalogExportConfiguration: bindOperation(
      putDataCatalogExportConfigurationOperation(),
    ),
    /** Annotate all datapoints for a Profile. Success means AWS accepted the request. */
    putDataQualityProfileAnnotation: bindOperation(
      putDataQualityProfileAnnotationOperation(),
    ),
    /** Creates or updates a form type in Glue Data Catalog. A form type defines the schema for structured metadata that can be attached to assets. */
    putFormType: bindOperation(putFormTypeOperation()),
    /** Sets the Data Catalog resource policy for access control. */
    putResourcePolicy: bindOperation(putResourcePolicyOperation()),
    /** Puts the metadata key value pair for a specified schema version ID. A maximum of 10 key value pairs will be allowed per schema version. They can be added over one or more calls. */
    putSchemaVersionMetadata: bindOperation(
      putSchemaVersionMetadataOperation(),
    ),
    /** Puts the specified workflow run properties for the given workflow run. If a property already exists for the specified run, then it overrides the value otherwise adds the property to existing properties. Success means AWS accepted the request. */
    putWorkflowRunProperties: bindOperation(
      putWorkflowRunPropertiesOperation(),
    ),
    /** Queries for the schema version metadata information. */
    querySchemaVersionMetadata: bindOperation(
      querySchemaVersionMetadataOperation(),
    ),
    /** Registers a custom connection type in Glue based on the configuration provided. This operation enables customers to configure custom connectors for any data source with REST-based APIs, eliminating the need for building custom Lambda connectors. */
    registerConnectionType: bindOperation(registerConnectionTypeOperation()),
    /** Adds a new version to the existing schema. Returns an error if new version of schema does not meet the compatibility requirements of the schema set. This API will not create a new schema set and will return a 404 error if the schema set is not already present in the Schema Registry. */
    registerSchemaVersion: bindOperation(registerSchemaVersionOperation()),
    /** Removes a key value pair from the schema version metadata for the specified schema version ID. */
    removeSchemaVersionMetadata: bindOperation(
      removeSchemaVersionMetadataOperation(),
    ),
    /** Resets a bookmark entry. */
    resetJobBookmark: bindOperation(resetJobBookmarkOperation()),
    /** Restarts selected nodes of a previous partially completed workflow run and resumes the workflow run. The selected nodes and all nodes that are downstream from the selected nodes are run. */
    resumeWorkflowRun: bindOperation(resumeWorkflowRunOperation()),
    /** Executes the statement. */
    runStatement: bindOperation(runStatementOperation()),
    /** Searches for assets in Glue Data Catalog using full-text search, filters, and sorting. Returns matching assets with relevance-ranked results. This call returns one page. Use searchAssetsPages to read subsequent pages. */
    searchAssets: bindOperation(searchAssetsOperationDefinition),
    /** Searches a set of tables based on properties in the table metadata as well as on the parent database. You can search against text or filter conditions. This call returns one page. Use searchTablesPages to read subsequent pages. */
    searchTables: bindOperation(searchTablesOperationDefinition),
    /** Starts a new run of the specified blueprint. */
    startBlueprintRun: bindOperation(startBlueprintRunOperation()),
    /** Starts a column statistics task run, for a specified table and columns. */
    startColumnStatisticsTaskRun: bindOperation(
      startColumnStatisticsTaskRunOperation(),
    ),
    /** Starts a column statistics task run schedule. Success means AWS accepted the request. */
    startColumnStatisticsTaskRunSchedule: bindOperation(
      startColumnStatisticsTaskRunScheduleOperation(),
    ),
    /** Starts a crawl using the specified crawler, regardless of what is scheduled. If the crawler is already running, returns a CrawlerRunningException. Success means AWS accepted the request. */
    startCrawler: bindOperation(startCrawlerOperation()),
    /** Changes the schedule state of the specified crawler to SCHEDULED, unless the crawler is already running or the schedule state is already SCHEDULED. Success means AWS accepted the request. */
    startCrawlerSchedule: bindOperation(startCrawlerScheduleOperation()),
    /** Starts a recommendation run that is used to generate rules when you don't know what rules to write. Glue Data Quality analyzes the data and comes up with recommendations for a potential ruleset. You can then triage the ruleset and modify the generated ruleset to your liking. */
    startDataQualityRuleRecommendationRun: bindOperation(
      startDataQualityRuleRecommendationRunOperation(),
    ),
    /** Once you have a ruleset definition (either recommended or your own), you call this operation to evaluate the ruleset against a data source (Glue table). The evaluation computes results which you can retrieve with the GetDataQualityResult API. */
    startDataQualityRulesetEvaluationRun: bindOperation(
      startDataQualityRulesetEvaluationRunOperation(),
    ),
    /** Begins an asynchronous task to export all labeled data for a particular transform. This task is the only label-related API call that is not part of the typical active learning workflow. You typically use StartExportLabelsTaskRun when you want to work with all of your existing labels at the same time, such as when you want to remove or change labels that were previously submitted as truth. This API operation accepts the TransformId whose labels you want to export and an Amazon Simple Storage Service (Amazon S3) path to export the labels to. The operation returns a TaskRunId. You can check on the status of your task run by calling the GetMLTaskRun API. */
    startExportLabelsTaskRun: bindOperation(
      startExportLabelsTaskRunOperation(),
    ),
    /** Enables you to provide additional labels (examples of truth) to be used to teach the machine learning transform and improve its quality. This API operation is generally used as part of the active learning workflow that starts with the StartMLLabelingSetGenerationTaskRun call and that ultimately results in improving the quality of your machine learning transform. */
    startImportLabelsTaskRun: bindOperation(
      startImportLabelsTaskRunOperation(),
    ),
    /** Starts a job run using a job definition. */
    startJobRun: bindOperation(startJobRunOperation()),
    /** Resumes an analysis that is waiting for upgrade consent. */
    startJobUpgradeAnalysis: bindOperation(startJobUpgradeAnalysisOperation()),
    /** Starts a task to estimate the quality of the transform. */
    startMLEvaluationTaskRun: bindOperation(
      startMLEvaluationTaskRunOperation(),
    ),
    /** Starts the active learning workflow for your machine learning transform to improve the transform's quality by generating label sets and adding labels. */
    startMLLabelingSetGenerationTaskRun: bindOperation(
      startMLLabelingSetGenerationTaskRunOperation(),
    ),
    /** Starts a materialized view refresh task run for a specified materialized view. */
    startMaterializedViewRefreshTaskRun: bindOperation(
      startMaterializedViewRefreshTaskRunOperation(),
    ),
    /** Starts an existing trigger. See Triggering Jobs for information about how different types of trigger are started. */
    startTrigger: bindOperation(startTriggerOperation()),
    /** Starts a new run of the specified workflow. */
    startWorkflowRun: bindOperation(startWorkflowRunOperation()),
    /** Stops a task run for the specified table. Success means AWS accepted the request. */
    stopColumnStatisticsTaskRun: bindOperation(
      stopColumnStatisticsTaskRunOperation(),
    ),
    /** Stops a column statistics task run schedule. Success means AWS accepted the request. */
    stopColumnStatisticsTaskRunSchedule: bindOperation(
      stopColumnStatisticsTaskRunScheduleOperation(),
    ),
    /** If the specified crawler is running, stops the crawl. Success means AWS accepted the request. */
    stopCrawler: bindOperation(stopCrawlerOperation()),
    /** Sets the schedule state of the specified crawler to NOT_SCHEDULED, but does not stop the crawler if it is already running. Success means AWS accepted the request. */
    stopCrawlerSchedule: bindOperation(stopCrawlerScheduleOperation()),
    /** Stops an in-progress upgrade analysis. Success means AWS accepted the request. */
    stopJobUpgradeAnalysis: bindOperation(stopJobUpgradeAnalysisOperation()),
    /** Stops a materialized view refresh task run for a specified materialized view. Success means AWS accepted the request. */
    stopMaterializedViewRefreshTaskRun: bindOperation(
      stopMaterializedViewRefreshTaskRunOperation(),
    ),
    /** Stops the session. */
    stopSession: bindOperation(stopSessionOperation()),
    /** Stops a specified trigger. */
    stopTrigger: bindOperation(stopTriggerOperation()),
    /** Stops the execution of the specified workflow run. Success means AWS accepted the request. */
    stopWorkflowRun: bindOperation(stopWorkflowRunOperation()),
    /** Adds tags to a resource. A tag is a label you can assign to an Amazon Web Services resource. In Glue, you can tag only certain resources. For information about what resources you can tag, see Amazon Web Services Tags in Glue. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Tests a connection to a service to validate the service credentials that you provide. Success means AWS accepted the request. */
    testConnection: bindOperation(testConnectionOperation()),
    /** Removes tags from a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the name and description of an existing asset in Glue Data Catalog. Only the fields that you provide are updated. */
    updateAsset: bindOperation(updateAssetOperation()),
    /** Updates a registered blueprint. */
    updateBlueprint: bindOperation(updateBlueprintOperation()),
    /** Updates an existing catalog's properties in the Glue Data Catalog. Success means AWS accepted the request. */
    updateCatalog: bindOperation(updateCatalogOperation()),
    /** Modifies an existing classifier (a GrokClassifier, an XMLClassifier, a JsonClassifier, or a CsvClassifier, depending on which field is present). Success means AWS accepted the request. */
    updateClassifier: bindOperation(updateClassifierOperation()),
    /** Creates or updates partition statistics of columns. */
    updateColumnStatisticsForPartition: bindOperation(
      updateColumnStatisticsForPartitionOperation(),
    ),
    /** Creates or updates table statistics of columns. */
    updateColumnStatisticsForTable: bindOperation(
      updateColumnStatisticsForTableOperation(),
    ),
    /** Updates settings for a column statistics task. Success means AWS accepted the request. */
    updateColumnStatisticsTaskSettings: bindOperation(
      updateColumnStatisticsTaskSettingsOperation(),
    ),
    /** Updates a connection definition in the Data Catalog. Success means AWS accepted the request. */
    updateConnection: bindOperation(updateConnectionOperation()),
    /** Updates a crawler. If a crawler is running, you must stop it using StopCrawler before updating it. Success means AWS accepted the request. */
    updateCrawler: bindOperation(updateCrawlerOperation()),
    /** Updates the schedule of a crawler using a cron expression. Success means AWS accepted the request. */
    updateCrawlerSchedule: bindOperation(updateCrawlerScheduleOperation()),
    /** Updates a data quality evaluation configuration. Fields that you don't specify keep their current values. */
    updateDataQualityEvaluationConfig: bindOperation(
      updateDataQualityEvaluationConfigOperation(),
    ),
    /** Updates the specified data quality ruleset. */
    updateDataQualityRuleset: bindOperation(
      updateDataQualityRulesetOperation(),
    ),
    /** Updates an existing database definition in a Data Catalog. Success means AWS accepted the request. */
    updateDatabase: bindOperation(updateDatabaseOperation()),
    /** Updates a specified development endpoint. Success means AWS accepted the request. */
    updateDevEndpoint: bindOperation(updateDevEndpointOperation()),
    /** Updates a business glossary in Glue Data Catalog. */
    updateGlossary: bindOperation(updateGlossaryOperation()),
    /** Updates a glossary term in Glue Data Catalog. */
    updateGlossaryTerm: bindOperation(updateGlossaryTermOperation()),
    /** Updates the existing Glue Identity Center configuration, allowing modification of scopes and permissions for the integration. Success means AWS accepted the request. */
    updateGlueIdentityCenterConfiguration: bindOperation(
      updateGlueIdentityCenterConfigurationOperation(),
    ),
    /** This API can be used for updating the ResourceProperty of the Glue connection (for the source) or Glue database ARN (for the target). These properties can include the role to access the connection or database. Since the same resource can be used across multiple integrations, updating resource properties will impact all the integrations using it. */
    updateIntegrationResourceProperty: bindOperation(
      updateIntegrationResourcePropertyOperation(),
    ),
    /** This API is used to provide optional override properties for the tables that need to be replicated. These properties can include properties for filtering and partitioning for the source and target tables. To set both source and target properties the same API need to be invoked with the Glue connection ARN as ResourceArn with SourceTableConfig, and the Glue database ARN as ResourceArn with TargetTableConfig respectively. Success means AWS accepted the request. */
    updateIntegrationTableProperties: bindOperation(
      updateIntegrationTablePropertiesOperation(),
    ),
    /** Updates an existing job definition. The previous job definition is completely overwritten by this information. */
    updateJob: bindOperation(updateJobOperation()),
    /** Synchronizes a job from the source control repository. This operation takes the job artifacts that are located in the remote repository and updates the Glue internal stores with these artifacts. */
    updateJobFromSourceControl: bindOperation(
      updateJobFromSourceControlOperation(),
    ),
    /** Updates an existing machine learning transform. Call this operation to tune the algorithm parameters to achieve better results. */
    updateMLTransform: bindOperation(updateMLTransformOperation()),
    /** Updates a partition. Success means AWS accepted the request. */
    updatePartition: bindOperation(updatePartitionOperation()),
    /** Updates an existing registry which is used to hold a collection of schemas. The updated properties relate to the registry, and do not modify any of the schemas within the registry. */
    updateRegistry: bindOperation(updateRegistryOperation()),
    /** Updates the description, compatibility setting, or version checkpoint for a schema set. */
    updateSchema: bindOperation(updateSchemaOperation()),
    /** Synchronizes a job to the source control repository. This operation takes the job artifacts from the Glue internal stores and makes a commit to the remote repository that is configured on the job. */
    updateSourceControlFromJob: bindOperation(
      updateSourceControlFromJobOperation(),
    ),
    /** Updates the status of a single Glue system table for the account in the current Region. Provisioning happens asynchronously; use GetSystemTable to retrieve the resulting state of the table. Success means AWS accepted the request. */
    updateSystemTable: bindOperation(updateSystemTableOperation()),
    /** Updates a metadata table in the Data Catalog. Success means AWS accepted the request. */
    updateTable: bindOperation(updateTableOperation()),
    /** Updates the configuration for an existing table optimizer. Success means AWS accepted the request. */
    updateTableOptimizer: bindOperation(updateTableOptimizerOperation()),
    /** Updates a trigger definition. */
    updateTrigger: bindOperation(updateTriggerOperation()),
    /** Update an Glue usage profile. */
    updateUsageProfile: bindOperation(updateUsageProfileOperation()),
    /** Updates an existing function definition in the Data Catalog. Success means AWS accepted the request. */
    updateUserDefinedFunction: bindOperation(
      updateUserDefinedFunctionOperation(),
    ),
    /** Updates an existing workflow. */
    updateWorkflow: bindOperation(updateWorkflowOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEntityPages: bindOperationPages(describeEntityOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getBlueprintRunsPages: bindOperationPages(
      getBlueprintRunsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getClassifiersPages: bindOperationPages(getClassifiersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getColumnStatisticsTaskRunsPages: bindOperationPages(
      getColumnStatisticsTaskRunsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getConnectionsPages: bindOperationPages(getConnectionsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getCrawlerMetricsPages: bindOperationPages(
      getCrawlerMetricsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getCrawlersPages: bindOperationPages(getCrawlersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getDatabasesPages: bindOperationPages(getDatabasesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getDevEndpointsPages: bindOperationPages(
      getDevEndpointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getJobRunsPages: bindOperationPages(getJobRunsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getJobsPages: bindOperationPages(getJobsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getMLTaskRunsPages: bindOperationPages(getMLTaskRunsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getMLTransformsPages: bindOperationPages(
      getMLTransformsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getPartitionIndexesPages: bindOperationPages(
      getPartitionIndexesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getPartitionsPages: bindOperationPages(getPartitionsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getResourcePoliciesPages: bindOperationPages(
      getResourcePoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getSecurityConfigurationsPages: bindOperationPages(
      getSecurityConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getTableVersionsPages: bindOperationPages(
      getTableVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getTablesPages: bindOperationPages(getTablesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getTriggersPages: bindOperationPages(getTriggersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getUnfilteredPartitionsMetadataPages: bindOperationPages(
      getUnfilteredPartitionsMetadataOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getUserDefinedFunctionsPages: bindOperationPages(
      getUserDefinedFunctionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getWorkflowRunsPages: bindOperationPages(
      getWorkflowRunsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAssetTypesPages: bindOperationPages(listAssetTypesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBlueprintsPages: bindOperationPages(listBlueprintsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listColumnStatisticsTaskRunsPages: bindOperationPages(
      listColumnStatisticsTaskRunsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listConnectionTypesPages: bindOperationPages(
      listConnectionTypesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCrawlersPages: bindOperationPages(listCrawlersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCustomEntityTypesPages: bindOperationPages(
      listCustomEntityTypesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDataQualityEvaluationConfigsPages: bindOperationPages(
      listDataQualityEvaluationConfigsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDataQualityResultsPages: bindOperationPages(
      listDataQualityResultsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDataQualityResultsV2Pages: bindOperationPages(
      listDataQualityResultsV2OperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDataQualityRuleRecommendationRunsPages: bindOperationPages(
      listDataQualityRuleRecommendationRunsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDataQualityRulesetEvaluationRunsPages: bindOperationPages(
      listDataQualityRulesetEvaluationRunsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDataQualityRulesetsPages: bindOperationPages(
      listDataQualityRulesetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDevEndpointsPages: bindOperationPages(
      listDevEndpointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEntitiesPages: bindOperationPages(listEntitiesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFormTypesPages: bindOperationPages(listFormTypesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGlossariesPages: bindOperationPages(listGlossariesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGlossaryTermsPages: bindOperationPages(
      listGlossaryTermsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIterableFormsPages: bindOperationPages(
      listIterableFormsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listJobsPages: bindOperationPages(listJobsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMLTransformsPages: bindOperationPages(
      listMLTransformsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMaterializedViewRefreshTaskRunsPages: bindOperationPages(
      listMaterializedViewRefreshTaskRunsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRegistriesPages: bindOperationPages(listRegistriesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSchemaVersionsPages: bindOperationPages(
      listSchemaVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSchemasPages: bindOperationPages(listSchemasOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSessionsPages: bindOperationPages(listSessionsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTableOptimizerRunsPages: bindOperationPages(
      listTableOptimizerRunsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTriggersPages: bindOperationPages(listTriggersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUsageProfilesPages: bindOperationPages(
      listUsageProfilesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkflowsPages: bindOperationPages(listWorkflowsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchAssetsPages: bindOperationPages(searchAssetsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchTablesPages: bindOperationPages(searchTablesOperationDefinition),
  };
});
