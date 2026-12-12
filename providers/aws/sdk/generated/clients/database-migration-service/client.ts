import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedFault as Schemas_AccessDeniedFault,
  AddTagsToResourceMessage as Schemas_AddTagsToResourceMessage,
  ApplyPendingMaintenanceActionMessage as Schemas_ApplyPendingMaintenanceActionMessage,
  ApplyPendingMaintenanceActionResponse as Schemas_ApplyPendingMaintenanceActionResponse,
  BatchStartRecommendationsRequest as Schemas_BatchStartRecommendationsRequest,
  BatchStartRecommendationsResponse as Schemas_BatchStartRecommendationsResponse,
  CancelMetadataModelConversionMessage as Schemas_CancelMetadataModelConversionMessage,
  CancelMetadataModelConversionResponse as Schemas_CancelMetadataModelConversionResponse,
  CancelMetadataModelCreationMessage as Schemas_CancelMetadataModelCreationMessage,
  CancelMetadataModelCreationResponse as Schemas_CancelMetadataModelCreationResponse,
  CancelReplicationTaskAssessmentRunMessage as Schemas_CancelReplicationTaskAssessmentRunMessage,
  CancelReplicationTaskAssessmentRunResponse as Schemas_CancelReplicationTaskAssessmentRunResponse,
  CollectorNotFoundFault as Schemas_CollectorNotFoundFault,
  CreateDataMigrationMessage as Schemas_CreateDataMigrationMessage,
  CreateDataMigrationResponse as Schemas_CreateDataMigrationResponse,
  CreateDataProviderMessage as Schemas_CreateDataProviderMessage,
  CreateDataProviderResponse as Schemas_CreateDataProviderResponse,
  CreateEndpointMessage as Schemas_CreateEndpointMessage,
  CreateEndpointResponse as Schemas_CreateEndpointResponse,
  CreateEventSubscriptionMessage as Schemas_CreateEventSubscriptionMessage,
  CreateEventSubscriptionResponse as Schemas_CreateEventSubscriptionResponse,
  CreateFleetAdvisorCollectorRequest as Schemas_CreateFleetAdvisorCollectorRequest,
  CreateFleetAdvisorCollectorResponse as Schemas_CreateFleetAdvisorCollectorResponse,
  CreateInstanceProfileMessage as Schemas_CreateInstanceProfileMessage,
  CreateInstanceProfileResponse as Schemas_CreateInstanceProfileResponse,
  CreateMigrationProjectMessage as Schemas_CreateMigrationProjectMessage,
  CreateMigrationProjectResponse as Schemas_CreateMigrationProjectResponse,
  CreateReplicationConfigMessage as Schemas_CreateReplicationConfigMessage,
  CreateReplicationConfigResponse as Schemas_CreateReplicationConfigResponse,
  CreateReplicationInstanceMessage as Schemas_CreateReplicationInstanceMessage,
  CreateReplicationInstanceResponse as Schemas_CreateReplicationInstanceResponse,
  CreateReplicationSubnetGroupMessage as Schemas_CreateReplicationSubnetGroupMessage,
  CreateReplicationSubnetGroupResponse as Schemas_CreateReplicationSubnetGroupResponse,
  CreateReplicationTaskMessage as Schemas_CreateReplicationTaskMessage,
  CreateReplicationTaskResponse as Schemas_CreateReplicationTaskResponse,
  DeleteCertificateMessage as Schemas_DeleteCertificateMessage,
  DeleteCertificateResponse as Schemas_DeleteCertificateResponse,
  DeleteCollectorRequest as Schemas_DeleteCollectorRequest,
  DeleteConnectionMessage as Schemas_DeleteConnectionMessage,
  DeleteConnectionResponse as Schemas_DeleteConnectionResponse,
  DeleteDataMigrationMessage as Schemas_DeleteDataMigrationMessage,
  DeleteDataMigrationResponse as Schemas_DeleteDataMigrationResponse,
  DeleteDataProviderMessage as Schemas_DeleteDataProviderMessage,
  DeleteDataProviderResponse as Schemas_DeleteDataProviderResponse,
  DeleteEndpointMessage as Schemas_DeleteEndpointMessage,
  DeleteEndpointResponse as Schemas_DeleteEndpointResponse,
  DeleteEventSubscriptionMessage as Schemas_DeleteEventSubscriptionMessage,
  DeleteEventSubscriptionResponse as Schemas_DeleteEventSubscriptionResponse,
  DeleteFleetAdvisorDatabasesRequest as Schemas_DeleteFleetAdvisorDatabasesRequest,
  DeleteFleetAdvisorDatabasesResponse as Schemas_DeleteFleetAdvisorDatabasesResponse,
  DeleteInstanceProfileMessage as Schemas_DeleteInstanceProfileMessage,
  DeleteInstanceProfileResponse as Schemas_DeleteInstanceProfileResponse,
  DeleteMigrationProjectMessage as Schemas_DeleteMigrationProjectMessage,
  DeleteMigrationProjectResponse as Schemas_DeleteMigrationProjectResponse,
  DeleteReplicationConfigMessage as Schemas_DeleteReplicationConfigMessage,
  DeleteReplicationConfigResponse as Schemas_DeleteReplicationConfigResponse,
  DeleteReplicationInstanceMessage as Schemas_DeleteReplicationInstanceMessage,
  DeleteReplicationInstanceResponse as Schemas_DeleteReplicationInstanceResponse,
  DeleteReplicationSubnetGroupMessage as Schemas_DeleteReplicationSubnetGroupMessage,
  DeleteReplicationTaskAssessmentRunMessage as Schemas_DeleteReplicationTaskAssessmentRunMessage,
  DeleteReplicationTaskAssessmentRunResponse as Schemas_DeleteReplicationTaskAssessmentRunResponse,
  DeleteReplicationTaskMessage as Schemas_DeleteReplicationTaskMessage,
  DeleteReplicationTaskResponse as Schemas_DeleteReplicationTaskResponse,
  DescribeAccountAttributesMessage as Schemas_DescribeAccountAttributesMessage,
  DescribeAccountAttributesResponse as Schemas_DescribeAccountAttributesResponse,
  DescribeApplicableIndividualAssessmentsMessage as Schemas_DescribeApplicableIndividualAssessmentsMessage,
  DescribeApplicableIndividualAssessmentsResponse as Schemas_DescribeApplicableIndividualAssessmentsResponse,
  DescribeCertificatesMessage as Schemas_DescribeCertificatesMessage,
  DescribeCertificatesResponse as Schemas_DescribeCertificatesResponse,
  DescribeConnectionsMessage as Schemas_DescribeConnectionsMessage,
  DescribeConnectionsResponse as Schemas_DescribeConnectionsResponse,
  DescribeConversionConfigurationMessage as Schemas_DescribeConversionConfigurationMessage,
  DescribeConversionConfigurationResponse as Schemas_DescribeConversionConfigurationResponse,
  DescribeDataMigrationsMessage as Schemas_DescribeDataMigrationsMessage,
  DescribeDataMigrationsResponse as Schemas_DescribeDataMigrationsResponse,
  DescribeDataProvidersMessage as Schemas_DescribeDataProvidersMessage,
  DescribeDataProvidersResponse as Schemas_DescribeDataProvidersResponse,
  DescribeEndpointSettingsMessage as Schemas_DescribeEndpointSettingsMessage,
  DescribeEndpointSettingsResponse as Schemas_DescribeEndpointSettingsResponse,
  DescribeEndpointsMessage as Schemas_DescribeEndpointsMessage,
  DescribeEndpointsResponse as Schemas_DescribeEndpointsResponse,
  DescribeEndpointTypesMessage as Schemas_DescribeEndpointTypesMessage,
  DescribeEndpointTypesResponse as Schemas_DescribeEndpointTypesResponse,
  DescribeEngineVersionsMessage as Schemas_DescribeEngineVersionsMessage,
  DescribeEngineVersionsResponse as Schemas_DescribeEngineVersionsResponse,
  DescribeEventCategoriesMessage as Schemas_DescribeEventCategoriesMessage,
  DescribeEventCategoriesResponse as Schemas_DescribeEventCategoriesResponse,
  DescribeEventSubscriptionsMessage as Schemas_DescribeEventSubscriptionsMessage,
  DescribeEventSubscriptionsResponse as Schemas_DescribeEventSubscriptionsResponse,
  DescribeEventsMessage as Schemas_DescribeEventsMessage,
  DescribeEventsResponse as Schemas_DescribeEventsResponse,
  DescribeExtensionPackAssociationsMessage as Schemas_DescribeExtensionPackAssociationsMessage,
  DescribeExtensionPackAssociationsResponse as Schemas_DescribeExtensionPackAssociationsResponse,
  DescribeFleetAdvisorCollectorsRequest as Schemas_DescribeFleetAdvisorCollectorsRequest,
  DescribeFleetAdvisorCollectorsResponse as Schemas_DescribeFleetAdvisorCollectorsResponse,
  DescribeFleetAdvisorDatabasesRequest as Schemas_DescribeFleetAdvisorDatabasesRequest,
  DescribeFleetAdvisorDatabasesResponse as Schemas_DescribeFleetAdvisorDatabasesResponse,
  DescribeFleetAdvisorLsaAnalysisRequest as Schemas_DescribeFleetAdvisorLsaAnalysisRequest,
  DescribeFleetAdvisorLsaAnalysisResponse as Schemas_DescribeFleetAdvisorLsaAnalysisResponse,
  DescribeFleetAdvisorSchemaObjectSummaryRequest as Schemas_DescribeFleetAdvisorSchemaObjectSummaryRequest,
  DescribeFleetAdvisorSchemaObjectSummaryResponse as Schemas_DescribeFleetAdvisorSchemaObjectSummaryResponse,
  DescribeFleetAdvisorSchemasRequest as Schemas_DescribeFleetAdvisorSchemasRequest,
  DescribeFleetAdvisorSchemasResponse as Schemas_DescribeFleetAdvisorSchemasResponse,
  DescribeInstanceProfilesMessage as Schemas_DescribeInstanceProfilesMessage,
  DescribeInstanceProfilesResponse as Schemas_DescribeInstanceProfilesResponse,
  DescribeMetadataModelAssessmentsMessage as Schemas_DescribeMetadataModelAssessmentsMessage,
  DescribeMetadataModelAssessmentsResponse as Schemas_DescribeMetadataModelAssessmentsResponse,
  DescribeMetadataModelChildrenMessage as Schemas_DescribeMetadataModelChildrenMessage,
  DescribeMetadataModelChildrenResponse as Schemas_DescribeMetadataModelChildrenResponse,
  DescribeMetadataModelConversionsMessage as Schemas_DescribeMetadataModelConversionsMessage,
  DescribeMetadataModelConversionsResponse as Schemas_DescribeMetadataModelConversionsResponse,
  DescribeMetadataModelCreationsMessage as Schemas_DescribeMetadataModelCreationsMessage,
  DescribeMetadataModelCreationsResponse as Schemas_DescribeMetadataModelCreationsResponse,
  DescribeMetadataModelExportsAsScriptMessage as Schemas_DescribeMetadataModelExportsAsScriptMessage,
  DescribeMetadataModelExportsAsScriptResponse as Schemas_DescribeMetadataModelExportsAsScriptResponse,
  DescribeMetadataModelExportsToTargetMessage as Schemas_DescribeMetadataModelExportsToTargetMessage,
  DescribeMetadataModelExportsToTargetResponse as Schemas_DescribeMetadataModelExportsToTargetResponse,
  DescribeMetadataModelImportsMessage as Schemas_DescribeMetadataModelImportsMessage,
  DescribeMetadataModelImportsResponse as Schemas_DescribeMetadataModelImportsResponse,
  DescribeMetadataModelMessage as Schemas_DescribeMetadataModelMessage,
  DescribeMetadataModelResponse as Schemas_DescribeMetadataModelResponse,
  DescribeMigrationProjectsMessage as Schemas_DescribeMigrationProjectsMessage,
  DescribeMigrationProjectsResponse as Schemas_DescribeMigrationProjectsResponse,
  DescribeOrderableReplicationInstancesMessage as Schemas_DescribeOrderableReplicationInstancesMessage,
  DescribeOrderableReplicationInstancesResponse as Schemas_DescribeOrderableReplicationInstancesResponse,
  DescribePendingMaintenanceActionsMessage as Schemas_DescribePendingMaintenanceActionsMessage,
  DescribePendingMaintenanceActionsResponse as Schemas_DescribePendingMaintenanceActionsResponse,
  DescribeRecommendationLimitationsRequest as Schemas_DescribeRecommendationLimitationsRequest,
  DescribeRecommendationLimitationsResponse as Schemas_DescribeRecommendationLimitationsResponse,
  DescribeRecommendationsRequest as Schemas_DescribeRecommendationsRequest,
  DescribeRecommendationsResponse as Schemas_DescribeRecommendationsResponse,
  DescribeRefreshSchemasStatusMessage as Schemas_DescribeRefreshSchemasStatusMessage,
  DescribeRefreshSchemasStatusResponse as Schemas_DescribeRefreshSchemasStatusResponse,
  DescribeReplicationConfigsMessage as Schemas_DescribeReplicationConfigsMessage,
  DescribeReplicationConfigsResponse as Schemas_DescribeReplicationConfigsResponse,
  DescribeReplicationInstancesMessage as Schemas_DescribeReplicationInstancesMessage,
  DescribeReplicationInstancesResponse as Schemas_DescribeReplicationInstancesResponse,
  DescribeReplicationInstanceTaskLogsMessage as Schemas_DescribeReplicationInstanceTaskLogsMessage,
  DescribeReplicationInstanceTaskLogsResponse as Schemas_DescribeReplicationInstanceTaskLogsResponse,
  DescribeReplicationSubnetGroupsMessage as Schemas_DescribeReplicationSubnetGroupsMessage,
  DescribeReplicationSubnetGroupsResponse as Schemas_DescribeReplicationSubnetGroupsResponse,
  DescribeReplicationsMessage as Schemas_DescribeReplicationsMessage,
  DescribeReplicationsResponse as Schemas_DescribeReplicationsResponse,
  DescribeReplicationTableStatisticsMessage as Schemas_DescribeReplicationTableStatisticsMessage,
  DescribeReplicationTableStatisticsResponse as Schemas_DescribeReplicationTableStatisticsResponse,
  DescribeReplicationTaskAssessmentResultsMessage as Schemas_DescribeReplicationTaskAssessmentResultsMessage,
  DescribeReplicationTaskAssessmentResultsResponse as Schemas_DescribeReplicationTaskAssessmentResultsResponse,
  DescribeReplicationTaskAssessmentRunsMessage as Schemas_DescribeReplicationTaskAssessmentRunsMessage,
  DescribeReplicationTaskAssessmentRunsResponse as Schemas_DescribeReplicationTaskAssessmentRunsResponse,
  DescribeReplicationTaskIndividualAssessmentsMessage as Schemas_DescribeReplicationTaskIndividualAssessmentsMessage,
  DescribeReplicationTaskIndividualAssessmentsResponse as Schemas_DescribeReplicationTaskIndividualAssessmentsResponse,
  DescribeReplicationTasksMessage as Schemas_DescribeReplicationTasksMessage,
  DescribeReplicationTasksResponse as Schemas_DescribeReplicationTasksResponse,
  DescribeSchemasMessage as Schemas_DescribeSchemasMessage,
  DescribeSchemasResponse as Schemas_DescribeSchemasResponse,
  DescribeTableStatisticsMessage as Schemas_DescribeTableStatisticsMessage,
  DescribeTableStatisticsResponse as Schemas_DescribeTableStatisticsResponse,
  ExportMetadataModelAssessmentMessage as Schemas_ExportMetadataModelAssessmentMessage,
  ExportMetadataModelAssessmentResponse as Schemas_ExportMetadataModelAssessmentResponse,
  FailedDependencyFault as Schemas_FailedDependencyFault,
  GetTargetSelectionRulesMessage as Schemas_GetTargetSelectionRulesMessage,
  GetTargetSelectionRulesResponse as Schemas_GetTargetSelectionRulesResponse,
  ImportCertificateMessage as Schemas_ImportCertificateMessage,
  ImportCertificateResponse as Schemas_ImportCertificateResponse,
  InsufficientResourceCapacityFault as Schemas_InsufficientResourceCapacityFault,
  InvalidCertificateFault as Schemas_InvalidCertificateFault,
  InvalidOperationFault as Schemas_InvalidOperationFault,
  InvalidResourceStateFault as Schemas_InvalidResourceStateFault,
  InvalidSubnet as Schemas_InvalidSubnet,
  KMSAccessDeniedFault as Schemas_KMSAccessDeniedFault,
  KMSDisabledFault as Schemas_KMSDisabledFault,
  KMSFault as Schemas_KMSFault,
  KMSInvalidStateFault as Schemas_KMSInvalidStateFault,
  KMSKeyNotAccessibleFault as Schemas_KMSKeyNotAccessibleFault,
  KMSNotFoundFault as Schemas_KMSNotFoundFault,
  KMSThrottlingFault as Schemas_KMSThrottlingFault,
  ListTagsForResourceMessage as Schemas_ListTagsForResourceMessage,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ModifyConversionConfigurationMessage as Schemas_ModifyConversionConfigurationMessage,
  ModifyConversionConfigurationResponse as Schemas_ModifyConversionConfigurationResponse,
  ModifyDataMigrationMessage as Schemas_ModifyDataMigrationMessage,
  ModifyDataMigrationResponse as Schemas_ModifyDataMigrationResponse,
  ModifyDataProviderMessage as Schemas_ModifyDataProviderMessage,
  ModifyDataProviderResponse as Schemas_ModifyDataProviderResponse,
  ModifyEndpointMessage as Schemas_ModifyEndpointMessage,
  ModifyEndpointResponse as Schemas_ModifyEndpointResponse,
  ModifyEventSubscriptionMessage as Schemas_ModifyEventSubscriptionMessage,
  ModifyEventSubscriptionResponse as Schemas_ModifyEventSubscriptionResponse,
  ModifyInstanceProfileMessage as Schemas_ModifyInstanceProfileMessage,
  ModifyInstanceProfileResponse as Schemas_ModifyInstanceProfileResponse,
  ModifyMigrationProjectMessage as Schemas_ModifyMigrationProjectMessage,
  ModifyMigrationProjectResponse as Schemas_ModifyMigrationProjectResponse,
  ModifyReplicationConfigMessage as Schemas_ModifyReplicationConfigMessage,
  ModifyReplicationConfigResponse as Schemas_ModifyReplicationConfigResponse,
  ModifyReplicationInstanceMessage as Schemas_ModifyReplicationInstanceMessage,
  ModifyReplicationInstanceResponse as Schemas_ModifyReplicationInstanceResponse,
  ModifyReplicationSubnetGroupMessage as Schemas_ModifyReplicationSubnetGroupMessage,
  ModifyReplicationSubnetGroupResponse as Schemas_ModifyReplicationSubnetGroupResponse,
  ModifyReplicationTaskMessage as Schemas_ModifyReplicationTaskMessage,
  ModifyReplicationTaskResponse as Schemas_ModifyReplicationTaskResponse,
  MoveReplicationTaskMessage as Schemas_MoveReplicationTaskMessage,
  MoveReplicationTaskResponse as Schemas_MoveReplicationTaskResponse,
  RebootReplicationInstanceMessage as Schemas_RebootReplicationInstanceMessage,
  RebootReplicationInstanceResponse as Schemas_RebootReplicationInstanceResponse,
  RefreshSchemasMessage as Schemas_RefreshSchemasMessage,
  RefreshSchemasResponse as Schemas_RefreshSchemasResponse,
  ReloadReplicationTablesMessage as Schemas_ReloadReplicationTablesMessage,
  ReloadReplicationTablesResponse as Schemas_ReloadReplicationTablesResponse,
  ReloadTablesMessage as Schemas_ReloadTablesMessage,
  ReloadTablesResponse as Schemas_ReloadTablesResponse,
  RemoveTagsFromResourceMessage as Schemas_RemoveTagsFromResourceMessage,
  ReplicationSubnetGroupDoesNotCoverEnoughAZs as Schemas_ReplicationSubnetGroupDoesNotCoverEnoughAZs,
  ResourceAlreadyExistsFault as Schemas_ResourceAlreadyExistsFault,
  ResourceNotFoundFault as Schemas_ResourceNotFoundFault,
  ResourceQuotaExceededFault as Schemas_ResourceQuotaExceededFault,
  RunFleetAdvisorLsaAnalysisResponse as Schemas_RunFleetAdvisorLsaAnalysisResponse,
  S3AccessDeniedFault as Schemas_S3AccessDeniedFault,
  S3ResourceNotFoundFault as Schemas_S3ResourceNotFoundFault,
  SNSInvalidTopicFault as Schemas_SNSInvalidTopicFault,
  SNSNoAuthorizationFault as Schemas_SNSNoAuthorizationFault,
  StartDataMigrationMessage as Schemas_StartDataMigrationMessage,
  StartDataMigrationResponse as Schemas_StartDataMigrationResponse,
  StartExtensionPackAssociationMessage as Schemas_StartExtensionPackAssociationMessage,
  StartExtensionPackAssociationResponse as Schemas_StartExtensionPackAssociationResponse,
  StartMetadataModelAssessmentMessage as Schemas_StartMetadataModelAssessmentMessage,
  StartMetadataModelAssessmentResponse as Schemas_StartMetadataModelAssessmentResponse,
  StartMetadataModelConversionMessage as Schemas_StartMetadataModelConversionMessage,
  StartMetadataModelConversionResponse as Schemas_StartMetadataModelConversionResponse,
  StartMetadataModelCreationMessage as Schemas_StartMetadataModelCreationMessage,
  StartMetadataModelCreationResponse as Schemas_StartMetadataModelCreationResponse,
  StartMetadataModelExportAsScriptMessage as Schemas_StartMetadataModelExportAsScriptMessage,
  StartMetadataModelExportAsScriptResponse as Schemas_StartMetadataModelExportAsScriptResponse,
  StartMetadataModelExportToTargetMessage as Schemas_StartMetadataModelExportToTargetMessage,
  StartMetadataModelExportToTargetResponse as Schemas_StartMetadataModelExportToTargetResponse,
  StartMetadataModelImportMessage as Schemas_StartMetadataModelImportMessage,
  StartMetadataModelImportResponse as Schemas_StartMetadataModelImportResponse,
  StartRecommendationsRequest as Schemas_StartRecommendationsRequest,
  StartReplicationMessage as Schemas_StartReplicationMessage,
  StartReplicationResponse as Schemas_StartReplicationResponse,
  StartReplicationTaskAssessmentMessage as Schemas_StartReplicationTaskAssessmentMessage,
  StartReplicationTaskAssessmentResponse as Schemas_StartReplicationTaskAssessmentResponse,
  StartReplicationTaskAssessmentRunMessage as Schemas_StartReplicationTaskAssessmentRunMessage,
  StartReplicationTaskAssessmentRunResponse as Schemas_StartReplicationTaskAssessmentRunResponse,
  StartReplicationTaskMessage as Schemas_StartReplicationTaskMessage,
  StartReplicationTaskResponse as Schemas_StartReplicationTaskResponse,
  StopDataMigrationMessage as Schemas_StopDataMigrationMessage,
  StopDataMigrationResponse as Schemas_StopDataMigrationResponse,
  StopReplicationMessage as Schemas_StopReplicationMessage,
  StopReplicationResponse as Schemas_StopReplicationResponse,
  StopReplicationTaskMessage as Schemas_StopReplicationTaskMessage,
  StopReplicationTaskResponse as Schemas_StopReplicationTaskResponse,
  StorageQuotaExceededFault as Schemas_StorageQuotaExceededFault,
  SubnetAlreadyInUse as Schemas_SubnetAlreadyInUse,
  TestConnectionMessage as Schemas_TestConnectionMessage,
  TestConnectionResponse as Schemas_TestConnectionResponse,
  Unit as Schemas_Unit,
  UpdateSubscriptionsToEventBridgeMessage as Schemas_UpdateSubscriptionsToEventBridgeMessage,
  UpdateSubscriptionsToEventBridgeResponse as Schemas_UpdateSubscriptionsToEventBridgeResponse,
  UpgradeDependencyFailureFault as Schemas_UpgradeDependencyFailureFault,
} from "./schemas.js";

export const databaseMigrationServiceService: AwsServiceDefinition = {
  service: "com.amazonaws.databasemigrationservice#AmazonDMSv20160101",
  version: "2016-01-01",
  protocol: "awsJson1_1",
  signingName: "dms",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dms.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://dms.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dms.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dms.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dms.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dms.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://dms-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://dms.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://dms-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dms.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dms.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dms-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dms-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dms.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://dms.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dms.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dms.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dms.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dms.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dms-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://dms-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dms-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dms-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dms-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dms-fips.{region}.api.amazonwebservices.eu",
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

const databaseMigrationServiceErrorInvalidResourceStateFault = {
  name: "InvalidResourceStateFault",
  retryable: null,
  schema: Schemas_InvalidResourceStateFault,
};

const databaseMigrationServiceErrorResourceNotFoundFault = {
  name: "ResourceNotFoundFault",
  retryable: null,
  schema: Schemas_ResourceNotFoundFault,
};

const databaseMigrationServiceErrorAccessDeniedFault = {
  name: "AccessDeniedFault",
  retryable: null,
  schema: Schemas_AccessDeniedFault,
};

const databaseMigrationServiceErrorFailedDependencyFault = {
  name: "FailedDependencyFault",
  retryable: null,
  schema: Schemas_FailedDependencyFault,
};

const databaseMigrationServiceErrorInvalidOperationFault = {
  name: "InvalidOperationFault",
  retryable: null,
  schema: Schemas_InvalidOperationFault,
};

const databaseMigrationServiceErrorResourceAlreadyExistsFault = {
  name: "ResourceAlreadyExistsFault",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistsFault,
};

const databaseMigrationServiceErrorResourceQuotaExceededFault = {
  name: "ResourceQuotaExceededFault",
  retryable: null,
  schema: Schemas_ResourceQuotaExceededFault,
};

const databaseMigrationServiceErrorKMSKeyNotAccessibleFault = {
  name: "KMSKeyNotAccessibleFault",
  retryable: null,
  schema: Schemas_KMSKeyNotAccessibleFault,
};

const databaseMigrationServiceErrorS3AccessDeniedFault = {
  name: "S3AccessDeniedFault",
  retryable: null,
  schema: Schemas_S3AccessDeniedFault,
};

const databaseMigrationServiceErrorKMSAccessDeniedFault = {
  name: "KMSAccessDeniedFault",
  retryable: null,
  schema: Schemas_KMSAccessDeniedFault,
};

const databaseMigrationServiceErrorKMSDisabledFault = {
  name: "KMSDisabledFault",
  retryable: null,
  schema: Schemas_KMSDisabledFault,
};

const databaseMigrationServiceErrorKMSInvalidStateFault = {
  name: "KMSInvalidStateFault",
  retryable: null,
  schema: Schemas_KMSInvalidStateFault,
};

const databaseMigrationServiceErrorKMSNotFoundFault = {
  name: "KMSNotFoundFault",
  retryable: null,
  schema: Schemas_KMSNotFoundFault,
};

const databaseMigrationServiceErrorKMSThrottlingFault = {
  name: "KMSThrottlingFault",
  retryable: null,
  schema: Schemas_KMSThrottlingFault,
};

const databaseMigrationServiceErrorSNSInvalidTopicFault = {
  name: "SNSInvalidTopicFault",
  retryable: null,
  schema: Schemas_SNSInvalidTopicFault,
};

const databaseMigrationServiceErrorSNSNoAuthorizationFault = {
  name: "SNSNoAuthorizationFault",
  retryable: null,
  schema: Schemas_SNSNoAuthorizationFault,
};

const databaseMigrationServiceErrorS3ResourceNotFoundFault = {
  name: "S3ResourceNotFoundFault",
  retryable: null,
  schema: Schemas_S3ResourceNotFoundFault,
};

const databaseMigrationServiceErrorInvalidSubnet = {
  name: "InvalidSubnet",
  retryable: null,
  schema: Schemas_InvalidSubnet,
};

const databaseMigrationServiceErrorReplicationSubnetGroupDoesNotCoverEnoughAZs =
  {
    name: "ReplicationSubnetGroupDoesNotCoverEnoughAZs",
    retryable: null,
    schema: Schemas_ReplicationSubnetGroupDoesNotCoverEnoughAZs,
  };

const databaseMigrationServiceErrorInsufficientResourceCapacityFault = {
  name: "InsufficientResourceCapacityFault",
  retryable: null,
  schema: Schemas_InsufficientResourceCapacityFault,
};

const databaseMigrationServiceErrorStorageQuotaExceededFault = {
  name: "StorageQuotaExceededFault",
  retryable: null,
  schema: Schemas_StorageQuotaExceededFault,
};

const databaseMigrationServiceErrorCollectorNotFoundFault = {
  name: "CollectorNotFoundFault",
  retryable: null,
  schema: Schemas_CollectorNotFoundFault,
};

const databaseMigrationServiceErrorInvalidCertificateFault = {
  name: "InvalidCertificateFault",
  retryable: null,
  schema: Schemas_InvalidCertificateFault,
};

const databaseMigrationServiceErrorUpgradeDependencyFailureFault = {
  name: "UpgradeDependencyFailureFault",
  retryable: null,
  schema: Schemas_UpgradeDependencyFailureFault,
};

const databaseMigrationServiceErrorSubnetAlreadyInUse = {
  name: "SubnetAlreadyInUse",
  retryable: null,
  schema: Schemas_SubnetAlreadyInUse,
};

const databaseMigrationServiceErrorKMSFault = {
  name: "KMSFault",
  retryable: null,
  schema: Schemas_KMSFault,
};

const addTagsToResourceOperation = () =>
  ({
    name: "AddTagsToResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.AddTagsToResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddTagsToResourceMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddTagsToResourceMessage,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const applyPendingMaintenanceActionOperation = () =>
  ({
    name: "ApplyPendingMaintenanceAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.ApplyPendingMaintenanceAction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ApplyPendingMaintenanceActionMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ApplyPendingMaintenanceActionMessage,
    output: Schemas_ApplyPendingMaintenanceActionResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const batchStartRecommendationsOperation = () =>
  ({
    name: "BatchStartRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.BatchStartRecommendations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchStartRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchStartRecommendationsRequest,
    output: Schemas_BatchStartRecommendationsResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const cancelMetadataModelConversionOperation = () =>
  ({
    name: "CancelMetadataModelConversion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.CancelMetadataModelConversion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CancelMetadataModelConversionMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CancelMetadataModelConversionMessage,
    output: Schemas_CancelMetadataModelConversionResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const cancelMetadataModelCreationOperation = () =>
  ({
    name: "CancelMetadataModelCreation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.CancelMetadataModelCreation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CancelMetadataModelCreationMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CancelMetadataModelCreationMessage,
    output: Schemas_CancelMetadataModelCreationResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const cancelReplicationTaskAssessmentRunOperation = () =>
  ({
    name: "CancelReplicationTaskAssessmentRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.CancelReplicationTaskAssessmentRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CancelReplicationTaskAssessmentRunMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CancelReplicationTaskAssessmentRunMessage,
    output: Schemas_CancelReplicationTaskAssessmentRunResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const createDataMigrationOperation = () =>
  ({
    name: "CreateDataMigration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.CreateDataMigration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDataMigrationMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDataMigrationMessage,
    output: Schemas_CreateDataMigrationResponse,
    errors: [
      databaseMigrationServiceErrorFailedDependencyFault,
      databaseMigrationServiceErrorInvalidOperationFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
    ],
  }) as const;

const createDataProviderOperation = () =>
  ({
    name: "CreateDataProvider",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.CreateDataProvider",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDataProviderMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDataProviderMessage,
    output: Schemas_CreateDataProviderResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorFailedDependencyFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
    ],
  }) as const;

const createEndpointOperation = () =>
  ({
    name: "CreateEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.CreateEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateEndpointMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateEndpointMessage,
    output: Schemas_CreateEndpointResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
      databaseMigrationServiceErrorS3AccessDeniedFault,
    ],
  }) as const;

const createEventSubscriptionOperation = () =>
  ({
    name: "CreateEventSubscription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.CreateEventSubscription",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateEventSubscriptionMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateEventSubscriptionMessage,
    output: Schemas_CreateEventSubscriptionResponse,
    errors: [
      databaseMigrationServiceErrorKMSAccessDeniedFault,
      databaseMigrationServiceErrorKMSDisabledFault,
      databaseMigrationServiceErrorKMSInvalidStateFault,
      databaseMigrationServiceErrorKMSNotFoundFault,
      databaseMigrationServiceErrorKMSThrottlingFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
      databaseMigrationServiceErrorSNSInvalidTopicFault,
      databaseMigrationServiceErrorSNSNoAuthorizationFault,
    ],
  }) as const;

const createFleetAdvisorCollectorOperation = () =>
  ({
    name: "CreateFleetAdvisorCollector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.CreateFleetAdvisorCollector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateFleetAdvisorCollectorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateFleetAdvisorCollectorRequest,
    output: Schemas_CreateFleetAdvisorCollectorResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
      databaseMigrationServiceErrorS3AccessDeniedFault,
      databaseMigrationServiceErrorS3ResourceNotFoundFault,
    ],
  }) as const;

const createInstanceProfileOperation = () =>
  ({
    name: "CreateInstanceProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.CreateInstanceProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateInstanceProfileMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateInstanceProfileMessage,
    output: Schemas_CreateInstanceProfileResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorFailedDependencyFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
      databaseMigrationServiceErrorS3AccessDeniedFault,
      databaseMigrationServiceErrorS3ResourceNotFoundFault,
    ],
  }) as const;

const createMigrationProjectOperation = () =>
  ({
    name: "CreateMigrationProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.CreateMigrationProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateMigrationProjectMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateMigrationProjectMessage,
    output: Schemas_CreateMigrationProjectResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorFailedDependencyFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
      databaseMigrationServiceErrorS3AccessDeniedFault,
      databaseMigrationServiceErrorS3ResourceNotFoundFault,
    ],
  }) as const;

const createReplicationConfigOperation = () =>
  ({
    name: "CreateReplicationConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.CreateReplicationConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateReplicationConfigMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateReplicationConfigMessage,
    output: Schemas_CreateReplicationConfigResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorInvalidSubnet,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorReplicationSubnetGroupDoesNotCoverEnoughAZs,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
    ],
  }) as const;

const createReplicationInstanceOperation = () =>
  ({
    name: "CreateReplicationInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.CreateReplicationInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateReplicationInstanceMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateReplicationInstanceMessage,
    output: Schemas_CreateReplicationInstanceResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInsufficientResourceCapacityFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorInvalidSubnet,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorReplicationSubnetGroupDoesNotCoverEnoughAZs,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
      databaseMigrationServiceErrorStorageQuotaExceededFault,
    ],
  }) as const;

const createReplicationSubnetGroupOperation = () =>
  ({
    name: "CreateReplicationSubnetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.CreateReplicationSubnetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateReplicationSubnetGroupMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateReplicationSubnetGroupMessage,
    output: Schemas_CreateReplicationSubnetGroupResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidSubnet,
      databaseMigrationServiceErrorReplicationSubnetGroupDoesNotCoverEnoughAZs,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
    ],
  }) as const;

const createReplicationTaskOperation = () =>
  ({
    name: "CreateReplicationTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.CreateReplicationTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateReplicationTaskMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateReplicationTaskMessage,
    output: Schemas_CreateReplicationTaskResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
    ],
  }) as const;

const deleteCertificateOperation = () =>
  ({
    name: "DeleteCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DeleteCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteCertificateMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteCertificateMessage,
    output: Schemas_DeleteCertificateResponse,
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const deleteConnectionOperation = () =>
  ({
    name: "DeleteConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DeleteConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteConnectionMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteConnectionMessage,
    output: Schemas_DeleteConnectionResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const deleteDataMigrationOperation = () =>
  ({
    name: "DeleteDataMigration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DeleteDataMigration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDataMigrationMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDataMigrationMessage,
    output: Schemas_DeleteDataMigrationResponse,
    errors: [
      databaseMigrationServiceErrorFailedDependencyFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const deleteDataProviderOperation = () =>
  ({
    name: "DeleteDataProvider",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DeleteDataProvider",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDataProviderMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDataProviderMessage,
    output: Schemas_DeleteDataProviderResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorFailedDependencyFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const deleteEndpointOperation = () =>
  ({
    name: "DeleteEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DeleteEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteEndpointMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteEndpointMessage,
    output: Schemas_DeleteEndpointResponse,
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const deleteEventSubscriptionOperation = () =>
  ({
    name: "DeleteEventSubscription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DeleteEventSubscription",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteEventSubscriptionMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteEventSubscriptionMessage,
    output: Schemas_DeleteEventSubscriptionResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const deleteFleetAdvisorCollectorOperation = () =>
  ({
    name: "DeleteFleetAdvisorCollector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DeleteFleetAdvisorCollector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteCollectorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteCollectorRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorCollectorNotFoundFault,
    ],
  }) as const;

const deleteFleetAdvisorDatabasesOperation = () =>
  ({
    name: "DeleteFleetAdvisorDatabases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DeleteFleetAdvisorDatabases",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteFleetAdvisorDatabasesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteFleetAdvisorDatabasesRequest,
    output: Schemas_DeleteFleetAdvisorDatabasesResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidOperationFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const deleteInstanceProfileOperation = () =>
  ({
    name: "DeleteInstanceProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DeleteInstanceProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteInstanceProfileMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteInstanceProfileMessage,
    output: Schemas_DeleteInstanceProfileResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorFailedDependencyFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const deleteMigrationProjectOperation = () =>
  ({
    name: "DeleteMigrationProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DeleteMigrationProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteMigrationProjectMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteMigrationProjectMessage,
    output: Schemas_DeleteMigrationProjectResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorFailedDependencyFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const deleteReplicationConfigOperation = () =>
  ({
    name: "DeleteReplicationConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DeleteReplicationConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteReplicationConfigMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteReplicationConfigMessage,
    output: Schemas_DeleteReplicationConfigResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const deleteReplicationInstanceOperation = () =>
  ({
    name: "DeleteReplicationInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DeleteReplicationInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteReplicationInstanceMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteReplicationInstanceMessage,
    output: Schemas_DeleteReplicationInstanceResponse,
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const deleteReplicationSubnetGroupOperation = () =>
  ({
    name: "DeleteReplicationSubnetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DeleteReplicationSubnetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteReplicationSubnetGroupMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteReplicationSubnetGroupMessage,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const deleteReplicationTaskOperation = () =>
  ({
    name: "DeleteReplicationTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DeleteReplicationTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteReplicationTaskMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteReplicationTaskMessage,
    output: Schemas_DeleteReplicationTaskResponse,
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const deleteReplicationTaskAssessmentRunOperation = () =>
  ({
    name: "DeleteReplicationTaskAssessmentRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteReplicationTaskAssessmentRunMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteReplicationTaskAssessmentRunMessage,
    output: Schemas_DeleteReplicationTaskAssessmentRunResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const describeAccountAttributesOperation = () =>
  ({
    name: "DescribeAccountAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeAccountAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAccountAttributesMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAccountAttributesMessage,
    output: Schemas_DescribeAccountAttributesResponse,
    errors: [],
  }) as const;

const describeApplicableIndividualAssessmentsOperation = () =>
  ({
    name: "DescribeApplicableIndividualAssessments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonDMSv20160101.DescribeApplicableIndividualAssessments",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeApplicableIndividualAssessmentsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeApplicableIndividualAssessmentsMessage,
    output: Schemas_DescribeApplicableIndividualAssessmentsResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const describeCertificatesOperation = () =>
  ({
    name: "DescribeCertificates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeCertificates",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeCertificatesMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeCertificatesMessage,
    output: Schemas_DescribeCertificatesResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeConnectionsOperation = () =>
  ({
    name: "DescribeConnections",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeConnections",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeConnectionsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeConnectionsMessage,
    output: Schemas_DescribeConnectionsResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeConversionConfigurationOperation = () =>
  ({
    name: "DescribeConversionConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeConversionConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeConversionConfigurationMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeConversionConfigurationMessage,
    output: Schemas_DescribeConversionConfigurationResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeDataMigrationsOperation = () =>
  ({
    name: "DescribeDataMigrations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeDataMigrations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeDataMigrationsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDataMigrationsMessage,
    output: Schemas_DescribeDataMigrationsResponse,
    errors: [
      databaseMigrationServiceErrorFailedDependencyFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const describeDataProvidersOperation = () =>
  ({
    name: "DescribeDataProviders",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeDataProviders",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeDataProvidersMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDataProvidersMessage,
    output: Schemas_DescribeDataProvidersResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorFailedDependencyFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const describeEndpointSettingsOperation = () =>
  ({
    name: "DescribeEndpointSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeEndpointSettings",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeEndpointSettingsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEndpointSettingsMessage,
    output: Schemas_DescribeEndpointSettingsResponse,
    errors: [],
  }) as const;

const describeEndpointTypesOperation = () =>
  ({
    name: "DescribeEndpointTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeEndpointTypes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeEndpointTypesMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEndpointTypesMessage,
    output: Schemas_DescribeEndpointTypesResponse,
    errors: [],
  }) as const;

const describeEndpointsOperation = () =>
  ({
    name: "DescribeEndpoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeEndpoints",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeEndpointsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEndpointsMessage,
    output: Schemas_DescribeEndpointsResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeEngineVersionsOperation = () =>
  ({
    name: "DescribeEngineVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeEngineVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeEngineVersionsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEngineVersionsMessage,
    output: Schemas_DescribeEngineVersionsResponse,
    errors: [],
  }) as const;

const describeEventCategoriesOperation = () =>
  ({
    name: "DescribeEventCategories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeEventCategories",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEventCategoriesMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEventCategoriesMessage,
    output: Schemas_DescribeEventCategoriesResponse,
    errors: [],
  }) as const;

const describeEventSubscriptionsOperation = () =>
  ({
    name: "DescribeEventSubscriptions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeEventSubscriptions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeEventSubscriptionsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEventSubscriptionsMessage,
    output: Schemas_DescribeEventSubscriptionsResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeEventsOperation = () =>
  ({
    name: "DescribeEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeEvents",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeEventsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEventsMessage,
    output: Schemas_DescribeEventsResponse,
    errors: [],
  }) as const;

const describeExtensionPackAssociationsOperation = () =>
  ({
    name: "DescribeExtensionPackAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeExtensionPackAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeExtensionPackAssociationsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeExtensionPackAssociationsMessage,
    output: Schemas_DescribeExtensionPackAssociationsResponse,
    errors: [],
  }) as const;

const describeFleetAdvisorCollectorsOperation = () =>
  ({
    name: "DescribeFleetAdvisorCollectors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeFleetAdvisorCollectors",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeFleetAdvisorCollectorsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFleetAdvisorCollectorsRequest,
    output: Schemas_DescribeFleetAdvisorCollectorsResponse,
    errors: [databaseMigrationServiceErrorInvalidResourceStateFault],
  }) as const;

const describeFleetAdvisorDatabasesOperation = () =>
  ({
    name: "DescribeFleetAdvisorDatabases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeFleetAdvisorDatabases",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeFleetAdvisorDatabasesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFleetAdvisorDatabasesRequest,
    output: Schemas_DescribeFleetAdvisorDatabasesResponse,
    errors: [databaseMigrationServiceErrorInvalidResourceStateFault],
  }) as const;

const describeFleetAdvisorLsaAnalysisOperation = () =>
  ({
    name: "DescribeFleetAdvisorLsaAnalysis",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeFleetAdvisorLsaAnalysisRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFleetAdvisorLsaAnalysisRequest,
    output: Schemas_DescribeFleetAdvisorLsaAnalysisResponse,
    errors: [databaseMigrationServiceErrorInvalidResourceStateFault],
  }) as const;

const describeFleetAdvisorSchemaObjectSummaryOperation = () =>
  ({
    name: "DescribeFleetAdvisorSchemaObjectSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeFleetAdvisorSchemaObjectSummaryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFleetAdvisorSchemaObjectSummaryRequest,
    output: Schemas_DescribeFleetAdvisorSchemaObjectSummaryResponse,
    errors: [databaseMigrationServiceErrorInvalidResourceStateFault],
  }) as const;

const describeFleetAdvisorSchemasOperation = () =>
  ({
    name: "DescribeFleetAdvisorSchemas",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeFleetAdvisorSchemas",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeFleetAdvisorSchemasRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFleetAdvisorSchemasRequest,
    output: Schemas_DescribeFleetAdvisorSchemasResponse,
    errors: [databaseMigrationServiceErrorInvalidResourceStateFault],
  }) as const;

const describeInstanceProfilesOperation = () =>
  ({
    name: "DescribeInstanceProfiles",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeInstanceProfiles",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeInstanceProfilesMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeInstanceProfilesMessage,
    output: Schemas_DescribeInstanceProfilesResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorFailedDependencyFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const describeMetadataModelOperation = () =>
  ({
    name: "DescribeMetadataModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeMetadataModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeMetadataModelMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeMetadataModelMessage,
    output: Schemas_DescribeMetadataModelResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const describeMetadataModelAssessmentsOperation = () =>
  ({
    name: "DescribeMetadataModelAssessments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeMetadataModelAssessments",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeMetadataModelAssessmentsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeMetadataModelAssessmentsMessage,
    output: Schemas_DescribeMetadataModelAssessmentsResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeMetadataModelChildrenOperation = () =>
  ({
    name: "DescribeMetadataModelChildren",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeMetadataModelChildren",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeMetadataModelChildrenMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeMetadataModelChildrenMessage,
    output: Schemas_DescribeMetadataModelChildrenResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const describeMetadataModelConversionsOperation = () =>
  ({
    name: "DescribeMetadataModelConversions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeMetadataModelConversions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeMetadataModelConversionsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeMetadataModelConversionsMessage,
    output: Schemas_DescribeMetadataModelConversionsResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeMetadataModelCreationsOperation = () =>
  ({
    name: "DescribeMetadataModelCreations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeMetadataModelCreations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeMetadataModelCreationsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeMetadataModelCreationsMessage,
    output: Schemas_DescribeMetadataModelCreationsResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const describeMetadataModelExportsAsScriptOperation = () =>
  ({
    name: "DescribeMetadataModelExportsAsScript",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeMetadataModelExportsAsScript",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeMetadataModelExportsAsScriptMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeMetadataModelExportsAsScriptMessage,
    output: Schemas_DescribeMetadataModelExportsAsScriptResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeMetadataModelExportsToTargetOperation = () =>
  ({
    name: "DescribeMetadataModelExportsToTarget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeMetadataModelExportsToTarget",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeMetadataModelExportsToTargetMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeMetadataModelExportsToTargetMessage,
    output: Schemas_DescribeMetadataModelExportsToTargetResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeMetadataModelImportsOperation = () =>
  ({
    name: "DescribeMetadataModelImports",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeMetadataModelImports",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeMetadataModelImportsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeMetadataModelImportsMessage,
    output: Schemas_DescribeMetadataModelImportsResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeMigrationProjectsOperation = () =>
  ({
    name: "DescribeMigrationProjects",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeMigrationProjects",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeMigrationProjectsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeMigrationProjectsMessage,
    output: Schemas_DescribeMigrationProjectsResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorFailedDependencyFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const describeOrderableReplicationInstancesOperation = () =>
  ({
    name: "DescribeOrderableReplicationInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonDMSv20160101.DescribeOrderableReplicationInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeOrderableReplicationInstancesMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeOrderableReplicationInstancesMessage,
    output: Schemas_DescribeOrderableReplicationInstancesResponse,
    errors: [],
  }) as const;

const describePendingMaintenanceActionsOperation = () =>
  ({
    name: "DescribePendingMaintenanceActions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribePendingMaintenanceActions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribePendingMaintenanceActionsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribePendingMaintenanceActionsMessage,
    output: Schemas_DescribePendingMaintenanceActionsResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeRecommendationLimitationsOperation = () =>
  ({
    name: "DescribeRecommendationLimitations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeRecommendationLimitations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeRecommendationLimitationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeRecommendationLimitationsRequest,
    output: Schemas_DescribeRecommendationLimitationsResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
    ],
  }) as const;

const describeRecommendationsOperation = () =>
  ({
    name: "DescribeRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeRecommendations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeRecommendationsRequest,
    output: Schemas_DescribeRecommendationsResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
    ],
  }) as const;

const describeRefreshSchemasStatusOperation = () =>
  ({
    name: "DescribeRefreshSchemasStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeRefreshSchemasStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeRefreshSchemasStatusMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeRefreshSchemasStatusMessage,
    output: Schemas_DescribeRefreshSchemasStatusResponse,
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const describeReplicationConfigsOperation = () =>
  ({
    name: "DescribeReplicationConfigs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeReplicationConfigs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeReplicationConfigsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeReplicationConfigsMessage,
    output: Schemas_DescribeReplicationConfigsResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeReplicationInstanceTaskLogsOperation = () =>
  ({
    name: "DescribeReplicationInstanceTaskLogs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeReplicationInstanceTaskLogsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeReplicationInstanceTaskLogsMessage,
    output: Schemas_DescribeReplicationInstanceTaskLogsResponse,
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const describeReplicationInstancesOperation = () =>
  ({
    name: "DescribeReplicationInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeReplicationInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeReplicationInstancesMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeReplicationInstancesMessage,
    output: Schemas_DescribeReplicationInstancesResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeReplicationSubnetGroupsOperation = () =>
  ({
    name: "DescribeReplicationSubnetGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeReplicationSubnetGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeReplicationSubnetGroupsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeReplicationSubnetGroupsMessage,
    output: Schemas_DescribeReplicationSubnetGroupsResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeReplicationTableStatisticsOperation = () =>
  ({
    name: "DescribeReplicationTableStatistics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeReplicationTableStatistics",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeReplicationTableStatisticsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeReplicationTableStatisticsMessage,
    output: Schemas_DescribeReplicationTableStatisticsResponse,
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const describeReplicationTaskAssessmentResultsOperation = () =>
  ({
    name: "DescribeReplicationTaskAssessmentResults",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeReplicationTaskAssessmentResultsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeReplicationTaskAssessmentResultsMessage,
    output: Schemas_DescribeReplicationTaskAssessmentResultsResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeReplicationTaskAssessmentRunsOperation = () =>
  ({
    name: "DescribeReplicationTaskAssessmentRuns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeReplicationTaskAssessmentRunsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeReplicationTaskAssessmentRunsMessage,
    output: Schemas_DescribeReplicationTaskAssessmentRunsResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeReplicationTaskIndividualAssessmentsOperation = () =>
  ({
    name: "DescribeReplicationTaskIndividualAssessments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeReplicationTaskIndividualAssessmentsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeReplicationTaskIndividualAssessmentsMessage,
    output: Schemas_DescribeReplicationTaskIndividualAssessmentsResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeReplicationTasksOperation = () =>
  ({
    name: "DescribeReplicationTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeReplicationTasks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeReplicationTasksMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeReplicationTasksMessage,
    output: Schemas_DescribeReplicationTasksResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeReplicationsOperation = () =>
  ({
    name: "DescribeReplications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeReplications",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeReplicationsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeReplicationsMessage,
    output: Schemas_DescribeReplicationsResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const describeSchemasOperation = () =>
  ({
    name: "DescribeSchemas",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeSchemas",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeSchemasMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeSchemasMessage,
    output: Schemas_DescribeSchemasResponse,
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const describeTableStatisticsOperation = () =>
  ({
    name: "DescribeTableStatistics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.DescribeTableStatistics",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    requestFields: {
      payload: Schemas_DescribeTableStatisticsMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeTableStatisticsMessage,
    output: Schemas_DescribeTableStatisticsResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const exportMetadataModelAssessmentOperation = () =>
  ({
    name: "ExportMetadataModelAssessment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.ExportMetadataModelAssessment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ExportMetadataModelAssessmentMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ExportMetadataModelAssessmentMessage,
    output: Schemas_ExportMetadataModelAssessmentResponse,
    errors: [databaseMigrationServiceErrorResourceNotFoundFault],
  }) as const;

const getTargetSelectionRulesOperation = () =>
  ({
    name: "GetTargetSelectionRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.GetTargetSelectionRules",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetTargetSelectionRulesMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetTargetSelectionRulesMessage,
    output: Schemas_GetTargetSelectionRulesResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const importCertificateOperation = () =>
  ({
    name: "ImportCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.ImportCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ImportCertificateMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ImportCertificateMessage,
    output: Schemas_ImportCertificateResponse,
    errors: [
      databaseMigrationServiceErrorInvalidCertificateFault,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceMessage,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const modifyConversionConfigurationOperation = () =>
  ({
    name: "ModifyConversionConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.ModifyConversionConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyConversionConfigurationMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyConversionConfigurationMessage,
    output: Schemas_ModifyConversionConfigurationResponse,
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const modifyDataMigrationOperation = () =>
  ({
    name: "ModifyDataMigration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.ModifyDataMigration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyDataMigrationMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyDataMigrationMessage,
    output: Schemas_ModifyDataMigrationResponse,
    errors: [
      databaseMigrationServiceErrorFailedDependencyFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const modifyDataProviderOperation = () =>
  ({
    name: "ModifyDataProvider",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.ModifyDataProvider",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyDataProviderMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyDataProviderMessage,
    output: Schemas_ModifyDataProviderResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorFailedDependencyFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const modifyEndpointOperation = () =>
  ({
    name: "ModifyEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.ModifyEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyEndpointMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyEndpointMessage,
    output: Schemas_ModifyEndpointResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const modifyEventSubscriptionOperation = () =>
  ({
    name: "ModifyEventSubscription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.ModifyEventSubscription",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyEventSubscriptionMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyEventSubscriptionMessage,
    output: Schemas_ModifyEventSubscriptionResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorKMSAccessDeniedFault,
      databaseMigrationServiceErrorKMSDisabledFault,
      databaseMigrationServiceErrorKMSInvalidStateFault,
      databaseMigrationServiceErrorKMSNotFoundFault,
      databaseMigrationServiceErrorKMSThrottlingFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
      databaseMigrationServiceErrorSNSInvalidTopicFault,
      databaseMigrationServiceErrorSNSNoAuthorizationFault,
    ],
  }) as const;

const modifyInstanceProfileOperation = () =>
  ({
    name: "ModifyInstanceProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.ModifyInstanceProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyInstanceProfileMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyInstanceProfileMessage,
    output: Schemas_ModifyInstanceProfileResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorFailedDependencyFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorS3AccessDeniedFault,
      databaseMigrationServiceErrorS3ResourceNotFoundFault,
    ],
  }) as const;

const modifyMigrationProjectOperation = () =>
  ({
    name: "ModifyMigrationProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.ModifyMigrationProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyMigrationProjectMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyMigrationProjectMessage,
    output: Schemas_ModifyMigrationProjectResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorFailedDependencyFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorS3AccessDeniedFault,
      databaseMigrationServiceErrorS3ResourceNotFoundFault,
    ],
  }) as const;

const modifyReplicationConfigOperation = () =>
  ({
    name: "ModifyReplicationConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.ModifyReplicationConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyReplicationConfigMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyReplicationConfigMessage,
    output: Schemas_ModifyReplicationConfigResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorInvalidSubnet,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorReplicationSubnetGroupDoesNotCoverEnoughAZs,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const modifyReplicationInstanceOperation = () =>
  ({
    name: "ModifyReplicationInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.ModifyReplicationInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyReplicationInstanceMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyReplicationInstanceMessage,
    output: Schemas_ModifyReplicationInstanceResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInsufficientResourceCapacityFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorStorageQuotaExceededFault,
      databaseMigrationServiceErrorUpgradeDependencyFailureFault,
    ],
  }) as const;

const modifyReplicationSubnetGroupOperation = () =>
  ({
    name: "ModifyReplicationSubnetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.ModifyReplicationSubnetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyReplicationSubnetGroupMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyReplicationSubnetGroupMessage,
    output: Schemas_ModifyReplicationSubnetGroupResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidSubnet,
      databaseMigrationServiceErrorReplicationSubnetGroupDoesNotCoverEnoughAZs,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
      databaseMigrationServiceErrorSubnetAlreadyInUse,
    ],
  }) as const;

const modifyReplicationTaskOperation = () =>
  ({
    name: "ModifyReplicationTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.ModifyReplicationTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyReplicationTaskMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyReplicationTaskMessage,
    output: Schemas_ModifyReplicationTaskResponse,
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const moveReplicationTaskOperation = () =>
  ({
    name: "MoveReplicationTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.MoveReplicationTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_MoveReplicationTaskMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_MoveReplicationTaskMessage,
    output: Schemas_MoveReplicationTaskResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
    ],
  }) as const;

const rebootReplicationInstanceOperation = () =>
  ({
    name: "RebootReplicationInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.RebootReplicationInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RebootReplicationInstanceMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RebootReplicationInstanceMessage,
    output: Schemas_RebootReplicationInstanceResponse,
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const refreshSchemasOperation = () =>
  ({
    name: "RefreshSchemas",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.RefreshSchemas",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RefreshSchemasMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RefreshSchemasMessage,
    output: Schemas_RefreshSchemasResponse,
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
    ],
  }) as const;

const reloadReplicationTablesOperation = () =>
  ({
    name: "ReloadReplicationTables",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.ReloadReplicationTables",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ReloadReplicationTablesMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ReloadReplicationTablesMessage,
    output: Schemas_ReloadReplicationTablesResponse,
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const reloadTablesOperation = () =>
  ({
    name: "ReloadTables",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.ReloadTables",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ReloadTablesMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ReloadTablesMessage,
    output: Schemas_ReloadTablesResponse,
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const removeTagsFromResourceOperation = () =>
  ({
    name: "RemoveTagsFromResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.RemoveTagsFromResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RemoveTagsFromResourceMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RemoveTagsFromResourceMessage,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const runFleetAdvisorLsaAnalysisOperation = () =>
  ({
    name: "RunFleetAdvisorLsaAnalysis",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_Unit.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_Unit,
    output: Schemas_RunFleetAdvisorLsaAnalysisResponse,
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const startDataMigrationOperation = () =>
  ({
    name: "StartDataMigration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.StartDataMigration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartDataMigrationMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartDataMigrationMessage,
    output: Schemas_StartDataMigrationResponse,
    errors: [
      databaseMigrationServiceErrorFailedDependencyFault,
      databaseMigrationServiceErrorInvalidOperationFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
    ],
  }) as const;

const startExtensionPackAssociationOperation = () =>
  ({
    name: "StartExtensionPackAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.StartExtensionPackAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartExtensionPackAssociationMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartExtensionPackAssociationMessage,
    output: Schemas_StartExtensionPackAssociationResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
      databaseMigrationServiceErrorS3AccessDeniedFault,
      databaseMigrationServiceErrorS3ResourceNotFoundFault,
    ],
  }) as const;

const startMetadataModelAssessmentOperation = () =>
  ({
    name: "StartMetadataModelAssessment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.StartMetadataModelAssessment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartMetadataModelAssessmentMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartMetadataModelAssessmentMessage,
    output: Schemas_StartMetadataModelAssessmentResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
      databaseMigrationServiceErrorS3AccessDeniedFault,
      databaseMigrationServiceErrorS3ResourceNotFoundFault,
    ],
  }) as const;

const startMetadataModelConversionOperation = () =>
  ({
    name: "StartMetadataModelConversion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.StartMetadataModelConversion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartMetadataModelConversionMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartMetadataModelConversionMessage,
    output: Schemas_StartMetadataModelConversionResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
      databaseMigrationServiceErrorS3AccessDeniedFault,
      databaseMigrationServiceErrorS3ResourceNotFoundFault,
    ],
  }) as const;

const startMetadataModelCreationOperation = () =>
  ({
    name: "StartMetadataModelCreation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.StartMetadataModelCreation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartMetadataModelCreationMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartMetadataModelCreationMessage,
    output: Schemas_StartMetadataModelCreationResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
    ],
  }) as const;

const startMetadataModelExportAsScriptOperation = () =>
  ({
    name: "StartMetadataModelExportAsScript",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.StartMetadataModelExportAsScript",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartMetadataModelExportAsScriptMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartMetadataModelExportAsScriptMessage,
    output: Schemas_StartMetadataModelExportAsScriptResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
      databaseMigrationServiceErrorS3AccessDeniedFault,
      databaseMigrationServiceErrorS3ResourceNotFoundFault,
    ],
  }) as const;

const startMetadataModelExportToTargetOperation = () =>
  ({
    name: "StartMetadataModelExportToTarget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.StartMetadataModelExportToTarget",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartMetadataModelExportToTargetMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartMetadataModelExportToTargetMessage,
    output: Schemas_StartMetadataModelExportToTargetResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
      databaseMigrationServiceErrorS3AccessDeniedFault,
      databaseMigrationServiceErrorS3ResourceNotFoundFault,
    ],
  }) as const;

const startMetadataModelImportOperation = () =>
  ({
    name: "StartMetadataModelImport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.StartMetadataModelImport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartMetadataModelImportMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartMetadataModelImportMessage,
    output: Schemas_StartMetadataModelImportResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
      databaseMigrationServiceErrorS3AccessDeniedFault,
      databaseMigrationServiceErrorS3ResourceNotFoundFault,
    ],
  }) as const;

const startRecommendationsOperation = () =>
  ({
    name: "StartRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.StartRecommendations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartRecommendationsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const startReplicationOperation = () =>
  ({
    name: "StartReplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.StartReplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartReplicationMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartReplicationMessage,
    output: Schemas_StartReplicationResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const startReplicationTaskOperation = () =>
  ({
    name: "StartReplicationTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.StartReplicationTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartReplicationTaskMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartReplicationTaskMessage,
    output: Schemas_StartReplicationTaskResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const startReplicationTaskAssessmentOperation = () =>
  ({
    name: "StartReplicationTaskAssessment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.StartReplicationTaskAssessment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartReplicationTaskAssessmentMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartReplicationTaskAssessmentMessage,
    output: Schemas_StartReplicationTaskAssessmentResponse,
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const startReplicationTaskAssessmentRunOperation = () =>
  ({
    name: "StartReplicationTaskAssessmentRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.StartReplicationTaskAssessmentRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartReplicationTaskAssessmentRunMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartReplicationTaskAssessmentRunMessage,
    output: Schemas_StartReplicationTaskAssessmentRunResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorKMSAccessDeniedFault,
      databaseMigrationServiceErrorKMSDisabledFault,
      databaseMigrationServiceErrorKMSFault,
      databaseMigrationServiceErrorKMSInvalidStateFault,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorKMSNotFoundFault,
      databaseMigrationServiceErrorResourceAlreadyExistsFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorS3AccessDeniedFault,
      databaseMigrationServiceErrorS3ResourceNotFoundFault,
    ],
  }) as const;

const stopDataMigrationOperation = () =>
  ({
    name: "StopDataMigration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.StopDataMigration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopDataMigrationMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopDataMigrationMessage,
    output: Schemas_StopDataMigrationResponse,
    errors: [
      databaseMigrationServiceErrorFailedDependencyFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const stopReplicationOperation = () =>
  ({
    name: "StopReplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.StopReplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopReplicationMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopReplicationMessage,
    output: Schemas_StopReplicationResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const stopReplicationTaskOperation = () =>
  ({
    name: "StopReplicationTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.StopReplicationTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopReplicationTaskMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopReplicationTaskMessage,
    output: Schemas_StopReplicationTaskResponse,
    errors: [
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
    ],
  }) as const;

const testConnectionOperation = () =>
  ({
    name: "TestConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.TestConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TestConnectionMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TestConnectionMessage,
    output: Schemas_TestConnectionResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
      databaseMigrationServiceErrorKMSKeyNotAccessibleFault,
      databaseMigrationServiceErrorResourceNotFoundFault,
      databaseMigrationServiceErrorResourceQuotaExceededFault,
    ],
  }) as const;

const updateSubscriptionsToEventBridgeOperation = () =>
  ({
    name: "UpdateSubscriptionsToEventBridge",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDMSv20160101.UpdateSubscriptionsToEventBridge",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateSubscriptionsToEventBridgeMessage.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateSubscriptionsToEventBridgeMessage,
    output: Schemas_UpdateSubscriptionsToEventBridgeResponse,
    errors: [
      databaseMigrationServiceErrorAccessDeniedFault,
      databaseMigrationServiceErrorInvalidResourceStateFault,
    ],
  }) as const;

/** Adds metadata tags to an DMS resource, including replication instance, endpoint, subnet group, and migration task. These tags can also be used with cost allocation reporting to track cost associated with DMS resources, or used in a Condition statement in an IAM policy for DMS. For more information, see Tag data type description. Success means AWS accepted the request. */
export const makeAddTagsToResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      addTagsToResourceOperation(),
    ),
  );

/** Applies a pending maintenance action to a resource (for example, to a replication instance). */
export const makeApplyPendingMaintenanceAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      applyPendingMaintenanceActionOperation(),
    ),
  );

/** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. */
export const makeBatchStartRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      batchStartRecommendationsOperation(),
    ),
  );

/** Cancels a single metadata model conversion operation that was started with StartMetadataModelConversion. */
export const makeCancelMetadataModelConversion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      cancelMetadataModelConversionOperation(),
    ),
  );

/** Cancels a single metadata model creation operation that was started with StartMetadataModelCreation. */
export const makeCancelMetadataModelCreation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      cancelMetadataModelCreationOperation(),
    ),
  );

/** Cancels a single premigration assessment run. */
export const makeCancelReplicationTaskAssessmentRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      cancelReplicationTaskAssessmentRunOperation(),
    ),
  );

/** Creates a data migration using the provided settings. */
export const makeCreateDataMigration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      createDataMigrationOperation(),
    ),
  );

/** Creates a data provider using the provided settings. A data provider stores a data store type and location information about your database. */
export const makeCreateDataProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      createDataProviderOperation(),
    ),
  );

/** Creates an endpoint using the provided settings. */
export const makeCreateEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      createEndpointOperation(),
    ),
  );

/** Creates an DMS event notification subscription. */
export const makeCreateEventSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      createEventSubscriptionOperation(),
    ),
  );

/** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. */
export const makeCreateFleetAdvisorCollector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      createFleetAdvisorCollectorOperation(),
    ),
  );

/** Creates the instance profile using the specified parameters. */
export const makeCreateInstanceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      createInstanceProfileOperation(),
    ),
  );

/** Creates the migration project using the specified parameters. */
export const makeCreateMigrationProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      createMigrationProjectOperation(),
    ),
  );

/** Creates a configuration that you can later provide to configure and start an DMS Serverless replication. You can also provide options to validate the configuration inputs before you start the replication. */
export const makeCreateReplicationConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      createReplicationConfigOperation(),
    ),
  );

/** Creates the replication instance using the specified parameters. */
export const makeCreateReplicationInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      createReplicationInstanceOperation(),
    ),
  );

/** Creates a replication subnet group given a list of the subnet IDs in a VPC. */
export const makeCreateReplicationSubnetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      createReplicationSubnetGroupOperation(),
    ),
  );

/** Creates a replication task using the specified parameters. */
export const makeCreateReplicationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      createReplicationTaskOperation(),
    ),
  );

/** Deletes the specified certificate. */
export const makeDeleteCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      deleteCertificateOperation(),
    ),
  );

/** Deletes the connection between a replication instance and an endpoint. */
export const makeDeleteConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      deleteConnectionOperation(),
    ),
  );

/** Deletes the specified data migration. */
export const makeDeleteDataMigration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      deleteDataMigrationOperation(),
    ),
  );

/** Deletes the specified data provider. */
export const makeDeleteDataProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      deleteDataProviderOperation(),
    ),
  );

/** Deletes the specified endpoint. */
export const makeDeleteEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      deleteEndpointOperation(),
    ),
  );

/** Deletes an DMS event subscription. */
export const makeDeleteEventSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      deleteEventSubscriptionOperation(),
    ),
  );

/** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Success means AWS accepted the request. */
export const makeDeleteFleetAdvisorCollector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      deleteFleetAdvisorCollectorOperation(),
    ),
  );

/** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. */
export const makeDeleteFleetAdvisorDatabases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      deleteFleetAdvisorDatabasesOperation(),
    ),
  );

/** Deletes the specified instance profile. */
export const makeDeleteInstanceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      deleteInstanceProfileOperation(),
    ),
  );

/** Deletes the specified migration project. */
export const makeDeleteMigrationProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      deleteMigrationProjectOperation(),
    ),
  );

/** Deletes an DMS Serverless replication configuration. This effectively deprovisions any and all replications that use this configuration. You can't delete the configuration for an DMS Serverless replication that is ongoing. You can delete the configuration when the replication is in a non-RUNNING and non-STARTING state. */
export const makeDeleteReplicationConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      deleteReplicationConfigOperation(),
    ),
  );

/** Deletes the specified replication instance. */
export const makeDeleteReplicationInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      deleteReplicationInstanceOperation(),
    ),
  );

/** Deletes a subnet group. Success means AWS accepted the request. */
export const makeDeleteReplicationSubnetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      deleteReplicationSubnetGroupOperation(),
    ),
  );

/** Deletes the specified replication task. */
export const makeDeleteReplicationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      deleteReplicationTaskOperation(),
    ),
  );

/** Deletes the record of a single premigration assessment run. */
export const makeDeleteReplicationTaskAssessmentRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      deleteReplicationTaskAssessmentRunOperation(),
    ),
  );

/** Lists all of the DMS attributes for a customer account. These attributes include DMS quotas for the account and a unique account identifier in a particular DMS region. DMS quotas include a list of resource quotas supported by the account, such as the number of replication instances allowed. The description for each resource quota, includes the quota name, current usage toward that quota, and the quota's maximum value. DMS uses the unique account identifier to name each artifact used by DMS in the given region. */
export const makeDescribeAccountAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeAccountAttributesOperation(),
    ),
  );

/** Provides a list of individual assessments that you can specify for a new premigration assessment run, given one or more parameters. This call returns one page. Use describeApplicableIndividualAssessmentsPages to read subsequent pages. */
export const makeDescribeApplicableIndividualAssessments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeApplicableIndividualAssessmentsOperation(),
    ),
  );

/** Provides a description of the certificate. This call returns one page. Use describeCertificatesPages to read subsequent pages. */
export const makeDescribeCertificates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeCertificatesOperation(),
    ),
  );

/** Describes the status of the connections that have been made between the replication instance and an endpoint. Connections are created when you test an endpoint. This call returns one page. Use describeConnectionsPages to read subsequent pages. */
export const makeDescribeConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeConnectionsOperation(),
    ),
  );

/** Returns configuration parameters for a schema conversion project. */
export const makeDescribeConversionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeConversionConfigurationOperation(),
    ),
  );

/** Returns information about data migrations. This call returns one page. Use describeDataMigrationsPages to read subsequent pages. */
export const makeDescribeDataMigrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeDataMigrationsOperation(),
    ),
  );

/** Returns a paginated list of data providers for your account in the current region. This call returns one page. Use describeDataProvidersPages to read subsequent pages. */
export const makeDescribeDataProviders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeDataProvidersOperation(),
    ),
  );

/** Returns information about the possible endpoint settings available when you create an endpoint for a specific database engine. This call returns one page. Use describeEndpointSettingsPages to read subsequent pages. */
export const makeDescribeEndpointSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeEndpointSettingsOperation(),
    ),
  );

/** Returns information about the type of endpoints available. This call returns one page. Use describeEndpointTypesPages to read subsequent pages. */
export const makeDescribeEndpointTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeEndpointTypesOperation(),
    ),
  );

/** Returns information about the endpoints for your account in the current region. This call returns one page. Use describeEndpointsPages to read subsequent pages. */
export const makeDescribeEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeEndpointsOperation(),
    ),
  );

/** Returns information about the replication instance versions used in the project. This call returns one page. Use describeEngineVersionsPages to read subsequent pages. */
export const makeDescribeEngineVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeEngineVersionsOperation(),
    ),
  );

/** Lists categories for all event source types, or, if specified, for a specified source type. You can see a list of the event categories and source types in Working with Events and Notifications in the Database Migration Service User Guide. */
export const makeDescribeEventCategories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeEventCategoriesOperation(),
    ),
  );

/** Lists all the event subscriptions for a customer account. The description of a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status. This call returns one page. Use describeEventSubscriptionsPages to read subsequent pages. */
export const makeDescribeEventSubscriptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeEventSubscriptionsOperation(),
    ),
  );

/** Lists events for a given source identifier and source type. You can also specify a start and end time. For more information on DMS events, see Working with Events and Notifications in the Database Migration Service User Guide. This call returns one page. Use describeEventsPages to read subsequent pages. */
export const makeDescribeEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeEventsOperation(),
    ),
  );

/** Returns a paginated list of extension pack installation requests for a migration project, initiated by StartExtensionPackAssociation. This call returns one page. Use describeExtensionPackAssociationsPages to read subsequent pages. */
export const makeDescribeExtensionPackAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeExtensionPackAssociationsOperation(),
    ),
  );

/** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. This call returns one page. Use describeFleetAdvisorCollectorsPages to read subsequent pages. */
export const makeDescribeFleetAdvisorCollectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeFleetAdvisorCollectorsOperation(),
    ),
  );

/** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. This call returns one page. Use describeFleetAdvisorDatabasesPages to read subsequent pages. */
export const makeDescribeFleetAdvisorDatabases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeFleetAdvisorDatabasesOperation(),
    ),
  );

/** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. This call returns one page. Use describeFleetAdvisorLsaAnalysisPages to read subsequent pages. */
export const makeDescribeFleetAdvisorLsaAnalysis = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeFleetAdvisorLsaAnalysisOperation(),
    ),
  );

/** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. This call returns one page. Use describeFleetAdvisorSchemaObjectSummaryPages to read subsequent pages. */
export const makeDescribeFleetAdvisorSchemaObjectSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeFleetAdvisorSchemaObjectSummaryOperation(),
    ),
  );

/** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. This call returns one page. Use describeFleetAdvisorSchemasPages to read subsequent pages. */
export const makeDescribeFleetAdvisorSchemas = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeFleetAdvisorSchemasOperation(),
    ),
  );

/** Returns a paginated list of instance profiles for your account in the current region. This call returns one page. Use describeInstanceProfilesPages to read subsequent pages. */
export const makeDescribeInstanceProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeInstanceProfilesOperation(),
    ),
  );

/** Gets detailed information about the specified metadata model, including its definition and corresponding converted objects in the target database if applicable. */
export const makeDescribeMetadataModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeMetadataModelOperation(),
    ),
  );

/** Returns a paginated list of metadata model assessment requests for a migration project, initiated by StartMetadataModelAssessment. This call returns one page. Use describeMetadataModelAssessmentsPages to read subsequent pages. */
export const makeDescribeMetadataModelAssessments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeMetadataModelAssessmentsOperation(),
    ),
  );

/** Gets a list of child metadata models for the specified metadata model in the database hierarchy. This call returns one page. Use describeMetadataModelChildrenPages to read subsequent pages. */
export const makeDescribeMetadataModelChildren = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeMetadataModelChildrenOperation(),
    ),
  );

/** Returns a paginated list of metadata model conversion requests for a migration project, initiated by StartMetadataModelConversion. This call returns one page. Use describeMetadataModelConversionsPages to read subsequent pages. */
export const makeDescribeMetadataModelConversions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeMetadataModelConversionsOperation(),
    ),
  );

/** Returns a paginated list of metadata model creation requests for a migration project, initiated by StartMetadataModelCreation. This call returns one page. Use describeMetadataModelCreationsPages to read subsequent pages. */
export const makeDescribeMetadataModelCreations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeMetadataModelCreationsOperation(),
    ),
  );

/** Returns a paginated list of metadata model export requests for a migration project, initiated by StartMetadataModelExportAsScript. This call returns one page. Use describeMetadataModelExportsAsScriptPages to read subsequent pages. */
export const makeDescribeMetadataModelExportsAsScript = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeMetadataModelExportsAsScriptOperation(),
    ),
  );

/** Returns a paginated list of metadata model export requests for a migration project, initiated by StartMetadataModelExportToTarget. This call returns one page. Use describeMetadataModelExportsToTargetPages to read subsequent pages. */
export const makeDescribeMetadataModelExportsToTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeMetadataModelExportsToTargetOperation(),
    ),
  );

/** Returns a paginated list of metadata model import requests for a migration project, initiated by StartMetadataModelImport. This call returns one page. Use describeMetadataModelImportsPages to read subsequent pages. */
export const makeDescribeMetadataModelImports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeMetadataModelImportsOperation(),
    ),
  );

/** Returns a paginated list of migration projects for your account in the current region. This call returns one page. Use describeMigrationProjectsPages to read subsequent pages. */
export const makeDescribeMigrationProjects = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeMigrationProjectsOperation(),
    ),
  );

/** Returns information about the replication instance types that can be created in the specified region. This call returns one page. Use describeOrderableReplicationInstancesPages to read subsequent pages. */
export const makeDescribeOrderableReplicationInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeOrderableReplicationInstancesOperation(),
    ),
  );

/** Returns a list of upcoming maintenance events for replication instances in your account in the current Region. This call returns one page. Use describePendingMaintenanceActionsPages to read subsequent pages. */
export const makeDescribePendingMaintenanceActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describePendingMaintenanceActionsOperation(),
    ),
  );

/** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. This call returns one page. Use describeRecommendationLimitationsPages to read subsequent pages. */
export const makeDescribeRecommendationLimitations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeRecommendationLimitationsOperation(),
    ),
  );

/** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. This call returns one page. Use describeRecommendationsPages to read subsequent pages. */
export const makeDescribeRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeRecommendationsOperation(),
    ),
  );

/** Returns the status of the RefreshSchemas operation. */
export const makeDescribeRefreshSchemasStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeRefreshSchemasStatusOperation(),
    ),
  );

/** Returns one or more existing DMS Serverless replication configurations as a list of structures. This call returns one page. Use describeReplicationConfigsPages to read subsequent pages. */
export const makeDescribeReplicationConfigs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeReplicationConfigsOperation(),
    ),
  );

/** Returns information about the task logs for the specified task. This call returns one page. Use describeReplicationInstanceTaskLogsPages to read subsequent pages. */
export const makeDescribeReplicationInstanceTaskLogs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeReplicationInstanceTaskLogsOperation(),
    ),
  );

/** Returns information about replication instances for your account in the current region. This call returns one page. Use describeReplicationInstancesPages to read subsequent pages. */
export const makeDescribeReplicationInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeReplicationInstancesOperation(),
    ),
  );

/** Returns information about the replication subnet groups. This call returns one page. Use describeReplicationSubnetGroupsPages to read subsequent pages. */
export const makeDescribeReplicationSubnetGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeReplicationSubnetGroupsOperation(),
    ),
  );

/** Returns table and schema statistics for one or more provisioned replications that use a given DMS Serverless replication configuration. This call returns one page. Use describeReplicationTableStatisticsPages to read subsequent pages. */
export const makeDescribeReplicationTableStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeReplicationTableStatisticsOperation(),
    ),
  );

/** Returns the task assessment results from the Amazon S3 bucket that DMS creates in your Amazon Web Services account. This action always returns the latest results. This call returns one page. Use describeReplicationTaskAssessmentResultsPages to read subsequent pages. */
export const makeDescribeReplicationTaskAssessmentResults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeReplicationTaskAssessmentResultsOperation(),
    ),
  );

/** Returns a paginated list of premigration assessment runs based on filter settings. This call returns one page. Use describeReplicationTaskAssessmentRunsPages to read subsequent pages. */
export const makeDescribeReplicationTaskAssessmentRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeReplicationTaskAssessmentRunsOperation(),
    ),
  );

/** Returns a paginated list of individual assessments based on filter settings. This call returns one page. Use describeReplicationTaskIndividualAssessmentsPages to read subsequent pages. */
export const makeDescribeReplicationTaskIndividualAssessments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeReplicationTaskIndividualAssessmentsOperation(),
    ),
  );

/** Returns information about replication tasks for your account in the current region. This call returns one page. Use describeReplicationTasksPages to read subsequent pages. */
export const makeDescribeReplicationTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeReplicationTasksOperation(),
    ),
  );

/** Provides details on replication progress by returning status information for one or more provisioned DMS Serverless replications. This call returns one page. Use describeReplicationsPages to read subsequent pages. */
export const makeDescribeReplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeReplicationsOperation(),
    ),
  );

/** Returns information about the schema for the specified endpoint. This call returns one page. Use describeSchemasPages to read subsequent pages. */
export const makeDescribeSchemas = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeSchemasOperation(),
    ),
  );

/** Returns table statistics on the database migration task, including table name, rows inserted, rows updated, and rows deleted. This call returns one page. Use describeTableStatisticsPages to read subsequent pages. */
export const makeDescribeTableStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      describeTableStatisticsOperation(),
    ),
  );

/** Saves a copy of a database migration assessment report to your Amazon S3 bucket. DMS can save your assessment report as a comma-separated value (CSV) or a PDF file. */
export const makeExportMetadataModelAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      exportMetadataModelAssessmentOperation(),
    ),
  );

/** Converts source selection rules into their target counterparts for schema conversion operations. */
export const makeGetTargetSelectionRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      getTargetSelectionRulesOperation(),
    ),
  );

/** Uploads the specified certificate. */
export const makeImportCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      importCertificateOperation(),
    ),
  );

/** Lists all metadata tags attached to an DMS resource, including replication instance, endpoint, subnet group, and migration task. For more information, see Tag data type description. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      listTagsForResourceOperation(),
    ),
  );

/** Modifies the specified schema conversion configuration using the provided parameters. */
export const makeModifyConversionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      modifyConversionConfigurationOperation(),
    ),
  );

/** Modifies an existing DMS data migration. */
export const makeModifyDataMigration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      modifyDataMigrationOperation(),
    ),
  );

/** Modifies the specified data provider using the provided settings. */
export const makeModifyDataProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      modifyDataProviderOperation(),
    ),
  );

/** Modifies the specified endpoint. */
export const makeModifyEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      modifyEndpointOperation(),
    ),
  );

/** Modifies an existing DMS event notification subscription. */
export const makeModifyEventSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      modifyEventSubscriptionOperation(),
    ),
  );

/** Modifies the specified instance profile using the provided parameters. */
export const makeModifyInstanceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      modifyInstanceProfileOperation(),
    ),
  );

/** Modifies the specified migration project using the provided parameters. */
export const makeModifyMigrationProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      modifyMigrationProjectOperation(),
    ),
  );

/** Modifies an existing DMS Serverless replication configuration that you can use to start a replication. This command includes input validation and logic to check the state of any replication that uses this configuration. You can only modify a replication configuration before any replication that uses it has started. As soon as you have initially started a replication with a given configuiration, you can't modify that configuration, even if you stop it. */
export const makeModifyReplicationConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      modifyReplicationConfigOperation(),
    ),
  );

/** Modifies the replication instance to apply new settings. You can change one or more parameters by specifying these parameters and the new values in the request. */
export const makeModifyReplicationInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      modifyReplicationInstanceOperation(),
    ),
  );

/** Modifies the settings for the specified replication subnet group. */
export const makeModifyReplicationSubnetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      modifyReplicationSubnetGroupOperation(),
    ),
  );

/** Modifies the specified replication task. */
export const makeModifyReplicationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      modifyReplicationTaskOperation(),
    ),
  );

/** Moves a replication task from its current replication instance to a different target replication instance using the specified parameters. The target replication instance must be created with the same or later DMS version as the current replication instance. */
export const makeMoveReplicationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      moveReplicationTaskOperation(),
    ),
  );

/** Reboots a replication instance. Rebooting results in a momentary outage, until the replication instance becomes available again. */
export const makeRebootReplicationInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      rebootReplicationInstanceOperation(),
    ),
  );

/** Populates the schema for the specified endpoint. This is an asynchronous operation and can take several minutes. You can check the status of this operation by calling the DescribeRefreshSchemasStatus operation. */
export const makeRefreshSchemas = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      refreshSchemasOperation(),
    ),
  );

/** Reloads the target database table with the source data for a given DMS Serverless replication configuration. */
export const makeReloadReplicationTables = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      reloadReplicationTablesOperation(),
    ),
  );

/** Reloads the target database table with the source data. */
export const makeReloadTables = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(reloadTablesOperation()),
  );

/** Removes metadata tags from an DMS resource, including replication instance, endpoint, subnet group, and migration task. For more information, see Tag data type description. Success means AWS accepted the request. */
export const makeRemoveTagsFromResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      removeTagsFromResourceOperation(),
    ),
  );

/** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. */
export const makeRunFleetAdvisorLsaAnalysis = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      runFleetAdvisorLsaAnalysisOperation(),
    ),
  );

/** Starts the specified data migration. */
export const makeStartDataMigration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      startDataMigrationOperation(),
    ),
  );

/** Queues the installation of the extension pack on your target database. If other requests created by Start* operations are already in the migration project's queue, the installation begins after they complete. */
export const makeStartExtensionPackAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      startExtensionPackAssociationOperation(),
    ),
  );

/** Queues an assessment of the selected source metadata models (database objects such as tables, views, and procedures) to evaluate conversion complexity to the target database format. If other requests created by Start* operations are already in the migration project's queue, the assessment begins after they complete. */
export const makeStartMetadataModelAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      startMetadataModelAssessmentOperation(),
    ),
  );

/** Queues a conversion of the selected source metadata models (database objects such as tables, views, and procedures) to the target database format. If other requests created by Start* operations are already in the migration project's queue, the conversion begins after they complete. */
export const makeStartMetadataModelConversion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      startMetadataModelConversionOperation(),
    ),
  );

/** Queues the creation of a metadata model in the source metadata tree. If other requests created by Start* operations are already in the migration project's queue, the creation begins after they complete. */
export const makeStartMetadataModelCreation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      startMetadataModelCreationOperation(),
    ),
  );

/** Queues an export of metadata models (database objects such as tables, views, and procedures) as a data definition language (DDL) script. The script is stored as a ZIP archive in the Amazon S3 bucket associated with the migration project. If other requests created by Start* operations are already in the migration project's queue, the export begins after they complete. */
export const makeStartMetadataModelExportAsScript = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      startMetadataModelExportAsScriptOperation(),
    ),
  );

/** Queues an export of the selected converted metadata models (database objects such as tables, views, and procedures) to your target database. If other requests created by Start* operations are already in the migration project's queue, the export begins after they complete. */
export const makeStartMetadataModelExportToTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      startMetadataModelExportToTargetOperation(),
    ),
  );

/** Queues an import of metadata models (database objects such as tables, views, and procedures) from your data provider into the metadata tree. If other requests created by Start* operations are already in the migration project's queue, the import begins after they complete. */
export const makeStartMetadataModelImport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      startMetadataModelImportOperation(),
    ),
  );

/** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Success means AWS accepted the request. */
export const makeStartRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      startRecommendationsOperation(),
    ),
  );

/** For a given DMS Serverless replication configuration, DMS connects to the source endpoint and collects the metadata to analyze the replication workload. Using this metadata, DMS then computes and provisions the required capacity and starts replicating to the target endpoint using the server resources that DMS has provisioned for the DMS Serverless replication. */
export const makeStartReplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      startReplicationOperation(),
    ),
  );

/** Starts the replication task. */
export const makeStartReplicationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      startReplicationTaskOperation(),
    ),
  );

/** Starts the replication task assessment for unsupported data types in the source database. */
export const makeStartReplicationTaskAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      startReplicationTaskAssessmentOperation(),
    ),
  );

/** Starts a new premigration assessment run for one or more individual assessments of a migration task. */
export const makeStartReplicationTaskAssessmentRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      startReplicationTaskAssessmentRunOperation(),
    ),
  );

/** Stops the specified data migration. */
export const makeStopDataMigration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      stopDataMigrationOperation(),
    ),
  );

/** For a given DMS Serverless replication configuration, DMS stops any and all ongoing DMS Serverless replications. This command doesn't deprovision the stopped replications. */
export const makeStopReplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      stopReplicationOperation(),
    ),
  );

/** Stops the replication task. */
export const makeStopReplicationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      stopReplicationTaskOperation(),
    ),
  );

/** Tests the connection between the replication instance and the endpoint. */
export const makeTestConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      testConnectionOperation(),
    ),
  );

/** Migrates 10 active and enabled Amazon SNS subscriptions at a time and converts them to corresponding Amazon EventBridge rules. By default, this operation migrates subscriptions only when all your replication instance versions are 3.4.5 or higher. If any replication instances are from versions earlier than 3.4.5, the operation raises an error and tells you to upgrade these instances to version 3.4.5 or higher. To enable migration regardless of version, set the Force option to true. However, if you don't upgrade instances earlier than version 3.4.5, some types of events might not be available when you use Amazon EventBridge. */
export const makeUpdateSubscriptionsToEventBridge = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(databaseMigrationServiceService)(
      updateSubscriptionsToEventBridgeOperation(),
    ),
  );

/** The makeDatabaseMigrationServiceClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDatabaseMigrationServiceClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(databaseMigrationServiceService);
    const bindOperationPages = aws.bindOperationPages(
      databaseMigrationServiceService,
    );
    const describeApplicableIndividualAssessmentsOperationDefinition =
      describeApplicableIndividualAssessmentsOperation();
    const describeCertificatesOperationDefinition =
      describeCertificatesOperation();
    const describeConnectionsOperationDefinition =
      describeConnectionsOperation();
    const describeDataMigrationsOperationDefinition =
      describeDataMigrationsOperation();
    const describeDataProvidersOperationDefinition =
      describeDataProvidersOperation();
    const describeEndpointSettingsOperationDefinition =
      describeEndpointSettingsOperation();
    const describeEndpointTypesOperationDefinition =
      describeEndpointTypesOperation();
    const describeEndpointsOperationDefinition = describeEndpointsOperation();
    const describeEngineVersionsOperationDefinition =
      describeEngineVersionsOperation();
    const describeEventSubscriptionsOperationDefinition =
      describeEventSubscriptionsOperation();
    const describeEventsOperationDefinition = describeEventsOperation();
    const describeExtensionPackAssociationsOperationDefinition =
      describeExtensionPackAssociationsOperation();
    const describeFleetAdvisorCollectorsOperationDefinition =
      describeFleetAdvisorCollectorsOperation();
    const describeFleetAdvisorDatabasesOperationDefinition =
      describeFleetAdvisorDatabasesOperation();
    const describeFleetAdvisorLsaAnalysisOperationDefinition =
      describeFleetAdvisorLsaAnalysisOperation();
    const describeFleetAdvisorSchemaObjectSummaryOperationDefinition =
      describeFleetAdvisorSchemaObjectSummaryOperation();
    const describeFleetAdvisorSchemasOperationDefinition =
      describeFleetAdvisorSchemasOperation();
    const describeInstanceProfilesOperationDefinition =
      describeInstanceProfilesOperation();
    const describeMetadataModelAssessmentsOperationDefinition =
      describeMetadataModelAssessmentsOperation();
    const describeMetadataModelChildrenOperationDefinition =
      describeMetadataModelChildrenOperation();
    const describeMetadataModelConversionsOperationDefinition =
      describeMetadataModelConversionsOperation();
    const describeMetadataModelCreationsOperationDefinition =
      describeMetadataModelCreationsOperation();
    const describeMetadataModelExportsAsScriptOperationDefinition =
      describeMetadataModelExportsAsScriptOperation();
    const describeMetadataModelExportsToTargetOperationDefinition =
      describeMetadataModelExportsToTargetOperation();
    const describeMetadataModelImportsOperationDefinition =
      describeMetadataModelImportsOperation();
    const describeMigrationProjectsOperationDefinition =
      describeMigrationProjectsOperation();
    const describeOrderableReplicationInstancesOperationDefinition =
      describeOrderableReplicationInstancesOperation();
    const describePendingMaintenanceActionsOperationDefinition =
      describePendingMaintenanceActionsOperation();
    const describeRecommendationLimitationsOperationDefinition =
      describeRecommendationLimitationsOperation();
    const describeRecommendationsOperationDefinition =
      describeRecommendationsOperation();
    const describeReplicationConfigsOperationDefinition =
      describeReplicationConfigsOperation();
    const describeReplicationInstanceTaskLogsOperationDefinition =
      describeReplicationInstanceTaskLogsOperation();
    const describeReplicationInstancesOperationDefinition =
      describeReplicationInstancesOperation();
    const describeReplicationSubnetGroupsOperationDefinition =
      describeReplicationSubnetGroupsOperation();
    const describeReplicationTableStatisticsOperationDefinition =
      describeReplicationTableStatisticsOperation();
    const describeReplicationTaskAssessmentResultsOperationDefinition =
      describeReplicationTaskAssessmentResultsOperation();
    const describeReplicationTaskAssessmentRunsOperationDefinition =
      describeReplicationTaskAssessmentRunsOperation();
    const describeReplicationTaskIndividualAssessmentsOperationDefinition =
      describeReplicationTaskIndividualAssessmentsOperation();
    const describeReplicationTasksOperationDefinition =
      describeReplicationTasksOperation();
    const describeReplicationsOperationDefinition =
      describeReplicationsOperation();
    const describeSchemasOperationDefinition = describeSchemasOperation();
    const describeTableStatisticsOperationDefinition =
      describeTableStatisticsOperation();
    return {
      /** Adds metadata tags to an DMS resource, including replication instance, endpoint, subnet group, and migration task. These tags can also be used with cost allocation reporting to track cost associated with DMS resources, or used in a Condition statement in an IAM policy for DMS. For more information, see Tag data type description. Success means AWS accepted the request. */
      addTagsToResource: bindOperation(addTagsToResourceOperation()),
      /** Applies a pending maintenance action to a resource (for example, to a replication instance). */
      applyPendingMaintenanceAction: bindOperation(
        applyPendingMaintenanceActionOperation(),
      ),
      /** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. */
      batchStartRecommendations: bindOperation(
        batchStartRecommendationsOperation(),
      ),
      /** Cancels a single metadata model conversion operation that was started with StartMetadataModelConversion. */
      cancelMetadataModelConversion: bindOperation(
        cancelMetadataModelConversionOperation(),
      ),
      /** Cancels a single metadata model creation operation that was started with StartMetadataModelCreation. */
      cancelMetadataModelCreation: bindOperation(
        cancelMetadataModelCreationOperation(),
      ),
      /** Cancels a single premigration assessment run. */
      cancelReplicationTaskAssessmentRun: bindOperation(
        cancelReplicationTaskAssessmentRunOperation(),
      ),
      /** Creates a data migration using the provided settings. */
      createDataMigration: bindOperation(createDataMigrationOperation()),
      /** Creates a data provider using the provided settings. A data provider stores a data store type and location information about your database. */
      createDataProvider: bindOperation(createDataProviderOperation()),
      /** Creates an endpoint using the provided settings. */
      createEndpoint: bindOperation(createEndpointOperation()),
      /** Creates an DMS event notification subscription. */
      createEventSubscription: bindOperation(
        createEventSubscriptionOperation(),
      ),
      /** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. */
      createFleetAdvisorCollector: bindOperation(
        createFleetAdvisorCollectorOperation(),
      ),
      /** Creates the instance profile using the specified parameters. */
      createInstanceProfile: bindOperation(createInstanceProfileOperation()),
      /** Creates the migration project using the specified parameters. */
      createMigrationProject: bindOperation(createMigrationProjectOperation()),
      /** Creates a configuration that you can later provide to configure and start an DMS Serverless replication. You can also provide options to validate the configuration inputs before you start the replication. */
      createReplicationConfig: bindOperation(
        createReplicationConfigOperation(),
      ),
      /** Creates the replication instance using the specified parameters. */
      createReplicationInstance: bindOperation(
        createReplicationInstanceOperation(),
      ),
      /** Creates a replication subnet group given a list of the subnet IDs in a VPC. */
      createReplicationSubnetGroup: bindOperation(
        createReplicationSubnetGroupOperation(),
      ),
      /** Creates a replication task using the specified parameters. */
      createReplicationTask: bindOperation(createReplicationTaskOperation()),
      /** Deletes the specified certificate. */
      deleteCertificate: bindOperation(deleteCertificateOperation()),
      /** Deletes the connection between a replication instance and an endpoint. */
      deleteConnection: bindOperation(deleteConnectionOperation()),
      /** Deletes the specified data migration. */
      deleteDataMigration: bindOperation(deleteDataMigrationOperation()),
      /** Deletes the specified data provider. */
      deleteDataProvider: bindOperation(deleteDataProviderOperation()),
      /** Deletes the specified endpoint. */
      deleteEndpoint: bindOperation(deleteEndpointOperation()),
      /** Deletes an DMS event subscription. */
      deleteEventSubscription: bindOperation(
        deleteEventSubscriptionOperation(),
      ),
      /** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Success means AWS accepted the request. */
      deleteFleetAdvisorCollector: bindOperation(
        deleteFleetAdvisorCollectorOperation(),
      ),
      /** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. */
      deleteFleetAdvisorDatabases: bindOperation(
        deleteFleetAdvisorDatabasesOperation(),
      ),
      /** Deletes the specified instance profile. */
      deleteInstanceProfile: bindOperation(deleteInstanceProfileOperation()),
      /** Deletes the specified migration project. */
      deleteMigrationProject: bindOperation(deleteMigrationProjectOperation()),
      /** Deletes an DMS Serverless replication configuration. This effectively deprovisions any and all replications that use this configuration. You can't delete the configuration for an DMS Serverless replication that is ongoing. You can delete the configuration when the replication is in a non-RUNNING and non-STARTING state. */
      deleteReplicationConfig: bindOperation(
        deleteReplicationConfigOperation(),
      ),
      /** Deletes the specified replication instance. */
      deleteReplicationInstance: bindOperation(
        deleteReplicationInstanceOperation(),
      ),
      /** Deletes a subnet group. Success means AWS accepted the request. */
      deleteReplicationSubnetGroup: bindOperation(
        deleteReplicationSubnetGroupOperation(),
      ),
      /** Deletes the specified replication task. */
      deleteReplicationTask: bindOperation(deleteReplicationTaskOperation()),
      /** Deletes the record of a single premigration assessment run. */
      deleteReplicationTaskAssessmentRun: bindOperation(
        deleteReplicationTaskAssessmentRunOperation(),
      ),
      /** Lists all of the DMS attributes for a customer account. These attributes include DMS quotas for the account and a unique account identifier in a particular DMS region. DMS quotas include a list of resource quotas supported by the account, such as the number of replication instances allowed. The description for each resource quota, includes the quota name, current usage toward that quota, and the quota's maximum value. DMS uses the unique account identifier to name each artifact used by DMS in the given region. */
      describeAccountAttributes: bindOperation(
        describeAccountAttributesOperation(),
      ),
      /** Provides a list of individual assessments that you can specify for a new premigration assessment run, given one or more parameters. This call returns one page. Use describeApplicableIndividualAssessmentsPages to read subsequent pages. */
      describeApplicableIndividualAssessments: bindOperation(
        describeApplicableIndividualAssessmentsOperationDefinition,
      ),
      /** Provides a description of the certificate. This call returns one page. Use describeCertificatesPages to read subsequent pages. */
      describeCertificates: bindOperation(
        describeCertificatesOperationDefinition,
      ),
      /** Describes the status of the connections that have been made between the replication instance and an endpoint. Connections are created when you test an endpoint. This call returns one page. Use describeConnectionsPages to read subsequent pages. */
      describeConnections: bindOperation(
        describeConnectionsOperationDefinition,
      ),
      /** Returns configuration parameters for a schema conversion project. */
      describeConversionConfiguration: bindOperation(
        describeConversionConfigurationOperation(),
      ),
      /** Returns information about data migrations. This call returns one page. Use describeDataMigrationsPages to read subsequent pages. */
      describeDataMigrations: bindOperation(
        describeDataMigrationsOperationDefinition,
      ),
      /** Returns a paginated list of data providers for your account in the current region. This call returns one page. Use describeDataProvidersPages to read subsequent pages. */
      describeDataProviders: bindOperation(
        describeDataProvidersOperationDefinition,
      ),
      /** Returns information about the possible endpoint settings available when you create an endpoint for a specific database engine. This call returns one page. Use describeEndpointSettingsPages to read subsequent pages. */
      describeEndpointSettings: bindOperation(
        describeEndpointSettingsOperationDefinition,
      ),
      /** Returns information about the type of endpoints available. This call returns one page. Use describeEndpointTypesPages to read subsequent pages. */
      describeEndpointTypes: bindOperation(
        describeEndpointTypesOperationDefinition,
      ),
      /** Returns information about the endpoints for your account in the current region. This call returns one page. Use describeEndpointsPages to read subsequent pages. */
      describeEndpoints: bindOperation(describeEndpointsOperationDefinition),
      /** Returns information about the replication instance versions used in the project. This call returns one page. Use describeEngineVersionsPages to read subsequent pages. */
      describeEngineVersions: bindOperation(
        describeEngineVersionsOperationDefinition,
      ),
      /** Lists categories for all event source types, or, if specified, for a specified source type. You can see a list of the event categories and source types in Working with Events and Notifications in the Database Migration Service User Guide. */
      describeEventCategories: bindOperation(
        describeEventCategoriesOperation(),
      ),
      /** Lists all the event subscriptions for a customer account. The description of a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status. This call returns one page. Use describeEventSubscriptionsPages to read subsequent pages. */
      describeEventSubscriptions: bindOperation(
        describeEventSubscriptionsOperationDefinition,
      ),
      /** Lists events for a given source identifier and source type. You can also specify a start and end time. For more information on DMS events, see Working with Events and Notifications in the Database Migration Service User Guide. This call returns one page. Use describeEventsPages to read subsequent pages. */
      describeEvents: bindOperation(describeEventsOperationDefinition),
      /** Returns a paginated list of extension pack installation requests for a migration project, initiated by StartExtensionPackAssociation. This call returns one page. Use describeExtensionPackAssociationsPages to read subsequent pages. */
      describeExtensionPackAssociations: bindOperation(
        describeExtensionPackAssociationsOperationDefinition,
      ),
      /** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. This call returns one page. Use describeFleetAdvisorCollectorsPages to read subsequent pages. */
      describeFleetAdvisorCollectors: bindOperation(
        describeFleetAdvisorCollectorsOperationDefinition,
      ),
      /** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. This call returns one page. Use describeFleetAdvisorDatabasesPages to read subsequent pages. */
      describeFleetAdvisorDatabases: bindOperation(
        describeFleetAdvisorDatabasesOperationDefinition,
      ),
      /** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. This call returns one page. Use describeFleetAdvisorLsaAnalysisPages to read subsequent pages. */
      describeFleetAdvisorLsaAnalysis: bindOperation(
        describeFleetAdvisorLsaAnalysisOperationDefinition,
      ),
      /** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. This call returns one page. Use describeFleetAdvisorSchemaObjectSummaryPages to read subsequent pages. */
      describeFleetAdvisorSchemaObjectSummary: bindOperation(
        describeFleetAdvisorSchemaObjectSummaryOperationDefinition,
      ),
      /** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. This call returns one page. Use describeFleetAdvisorSchemasPages to read subsequent pages. */
      describeFleetAdvisorSchemas: bindOperation(
        describeFleetAdvisorSchemasOperationDefinition,
      ),
      /** Returns a paginated list of instance profiles for your account in the current region. This call returns one page. Use describeInstanceProfilesPages to read subsequent pages. */
      describeInstanceProfiles: bindOperation(
        describeInstanceProfilesOperationDefinition,
      ),
      /** Gets detailed information about the specified metadata model, including its definition and corresponding converted objects in the target database if applicable. */
      describeMetadataModel: bindOperation(describeMetadataModelOperation()),
      /** Returns a paginated list of metadata model assessment requests for a migration project, initiated by StartMetadataModelAssessment. This call returns one page. Use describeMetadataModelAssessmentsPages to read subsequent pages. */
      describeMetadataModelAssessments: bindOperation(
        describeMetadataModelAssessmentsOperationDefinition,
      ),
      /** Gets a list of child metadata models for the specified metadata model in the database hierarchy. This call returns one page. Use describeMetadataModelChildrenPages to read subsequent pages. */
      describeMetadataModelChildren: bindOperation(
        describeMetadataModelChildrenOperationDefinition,
      ),
      /** Returns a paginated list of metadata model conversion requests for a migration project, initiated by StartMetadataModelConversion. This call returns one page. Use describeMetadataModelConversionsPages to read subsequent pages. */
      describeMetadataModelConversions: bindOperation(
        describeMetadataModelConversionsOperationDefinition,
      ),
      /** Returns a paginated list of metadata model creation requests for a migration project, initiated by StartMetadataModelCreation. This call returns one page. Use describeMetadataModelCreationsPages to read subsequent pages. */
      describeMetadataModelCreations: bindOperation(
        describeMetadataModelCreationsOperationDefinition,
      ),
      /** Returns a paginated list of metadata model export requests for a migration project, initiated by StartMetadataModelExportAsScript. This call returns one page. Use describeMetadataModelExportsAsScriptPages to read subsequent pages. */
      describeMetadataModelExportsAsScript: bindOperation(
        describeMetadataModelExportsAsScriptOperationDefinition,
      ),
      /** Returns a paginated list of metadata model export requests for a migration project, initiated by StartMetadataModelExportToTarget. This call returns one page. Use describeMetadataModelExportsToTargetPages to read subsequent pages. */
      describeMetadataModelExportsToTarget: bindOperation(
        describeMetadataModelExportsToTargetOperationDefinition,
      ),
      /** Returns a paginated list of metadata model import requests for a migration project, initiated by StartMetadataModelImport. This call returns one page. Use describeMetadataModelImportsPages to read subsequent pages. */
      describeMetadataModelImports: bindOperation(
        describeMetadataModelImportsOperationDefinition,
      ),
      /** Returns a paginated list of migration projects for your account in the current region. This call returns one page. Use describeMigrationProjectsPages to read subsequent pages. */
      describeMigrationProjects: bindOperation(
        describeMigrationProjectsOperationDefinition,
      ),
      /** Returns information about the replication instance types that can be created in the specified region. This call returns one page. Use describeOrderableReplicationInstancesPages to read subsequent pages. */
      describeOrderableReplicationInstances: bindOperation(
        describeOrderableReplicationInstancesOperationDefinition,
      ),
      /** Returns a list of upcoming maintenance events for replication instances in your account in the current Region. This call returns one page. Use describePendingMaintenanceActionsPages to read subsequent pages. */
      describePendingMaintenanceActions: bindOperation(
        describePendingMaintenanceActionsOperationDefinition,
      ),
      /** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. This call returns one page. Use describeRecommendationLimitationsPages to read subsequent pages. */
      describeRecommendationLimitations: bindOperation(
        describeRecommendationLimitationsOperationDefinition,
      ),
      /** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. This call returns one page. Use describeRecommendationsPages to read subsequent pages. */
      describeRecommendations: bindOperation(
        describeRecommendationsOperationDefinition,
      ),
      /** Returns the status of the RefreshSchemas operation. */
      describeRefreshSchemasStatus: bindOperation(
        describeRefreshSchemasStatusOperation(),
      ),
      /** Returns one or more existing DMS Serverless replication configurations as a list of structures. This call returns one page. Use describeReplicationConfigsPages to read subsequent pages. */
      describeReplicationConfigs: bindOperation(
        describeReplicationConfigsOperationDefinition,
      ),
      /** Returns information about the task logs for the specified task. This call returns one page. Use describeReplicationInstanceTaskLogsPages to read subsequent pages. */
      describeReplicationInstanceTaskLogs: bindOperation(
        describeReplicationInstanceTaskLogsOperationDefinition,
      ),
      /** Returns information about replication instances for your account in the current region. This call returns one page. Use describeReplicationInstancesPages to read subsequent pages. */
      describeReplicationInstances: bindOperation(
        describeReplicationInstancesOperationDefinition,
      ),
      /** Returns information about the replication subnet groups. This call returns one page. Use describeReplicationSubnetGroupsPages to read subsequent pages. */
      describeReplicationSubnetGroups: bindOperation(
        describeReplicationSubnetGroupsOperationDefinition,
      ),
      /** Returns table and schema statistics for one or more provisioned replications that use a given DMS Serverless replication configuration. This call returns one page. Use describeReplicationTableStatisticsPages to read subsequent pages. */
      describeReplicationTableStatistics: bindOperation(
        describeReplicationTableStatisticsOperationDefinition,
      ),
      /** Returns the task assessment results from the Amazon S3 bucket that DMS creates in your Amazon Web Services account. This action always returns the latest results. This call returns one page. Use describeReplicationTaskAssessmentResultsPages to read subsequent pages. */
      describeReplicationTaskAssessmentResults: bindOperation(
        describeReplicationTaskAssessmentResultsOperationDefinition,
      ),
      /** Returns a paginated list of premigration assessment runs based on filter settings. This call returns one page. Use describeReplicationTaskAssessmentRunsPages to read subsequent pages. */
      describeReplicationTaskAssessmentRuns: bindOperation(
        describeReplicationTaskAssessmentRunsOperationDefinition,
      ),
      /** Returns a paginated list of individual assessments based on filter settings. This call returns one page. Use describeReplicationTaskIndividualAssessmentsPages to read subsequent pages. */
      describeReplicationTaskIndividualAssessments: bindOperation(
        describeReplicationTaskIndividualAssessmentsOperationDefinition,
      ),
      /** Returns information about replication tasks for your account in the current region. This call returns one page. Use describeReplicationTasksPages to read subsequent pages. */
      describeReplicationTasks: bindOperation(
        describeReplicationTasksOperationDefinition,
      ),
      /** Provides details on replication progress by returning status information for one or more provisioned DMS Serverless replications. This call returns one page. Use describeReplicationsPages to read subsequent pages. */
      describeReplications: bindOperation(
        describeReplicationsOperationDefinition,
      ),
      /** Returns information about the schema for the specified endpoint. This call returns one page. Use describeSchemasPages to read subsequent pages. */
      describeSchemas: bindOperation(describeSchemasOperationDefinition),
      /** Returns table statistics on the database migration task, including table name, rows inserted, rows updated, and rows deleted. This call returns one page. Use describeTableStatisticsPages to read subsequent pages. */
      describeTableStatistics: bindOperation(
        describeTableStatisticsOperationDefinition,
      ),
      /** Saves a copy of a database migration assessment report to your Amazon S3 bucket. DMS can save your assessment report as a comma-separated value (CSV) or a PDF file. */
      exportMetadataModelAssessment: bindOperation(
        exportMetadataModelAssessmentOperation(),
      ),
      /** Converts source selection rules into their target counterparts for schema conversion operations. */
      getTargetSelectionRules: bindOperation(
        getTargetSelectionRulesOperation(),
      ),
      /** Uploads the specified certificate. */
      importCertificate: bindOperation(importCertificateOperation()),
      /** Lists all metadata tags attached to an DMS resource, including replication instance, endpoint, subnet group, and migration task. For more information, see Tag data type description. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Modifies the specified schema conversion configuration using the provided parameters. */
      modifyConversionConfiguration: bindOperation(
        modifyConversionConfigurationOperation(),
      ),
      /** Modifies an existing DMS data migration. */
      modifyDataMigration: bindOperation(modifyDataMigrationOperation()),
      /** Modifies the specified data provider using the provided settings. */
      modifyDataProvider: bindOperation(modifyDataProviderOperation()),
      /** Modifies the specified endpoint. */
      modifyEndpoint: bindOperation(modifyEndpointOperation()),
      /** Modifies an existing DMS event notification subscription. */
      modifyEventSubscription: bindOperation(
        modifyEventSubscriptionOperation(),
      ),
      /** Modifies the specified instance profile using the provided parameters. */
      modifyInstanceProfile: bindOperation(modifyInstanceProfileOperation()),
      /** Modifies the specified migration project using the provided parameters. */
      modifyMigrationProject: bindOperation(modifyMigrationProjectOperation()),
      /** Modifies an existing DMS Serverless replication configuration that you can use to start a replication. This command includes input validation and logic to check the state of any replication that uses this configuration. You can only modify a replication configuration before any replication that uses it has started. As soon as you have initially started a replication with a given configuiration, you can't modify that configuration, even if you stop it. */
      modifyReplicationConfig: bindOperation(
        modifyReplicationConfigOperation(),
      ),
      /** Modifies the replication instance to apply new settings. You can change one or more parameters by specifying these parameters and the new values in the request. */
      modifyReplicationInstance: bindOperation(
        modifyReplicationInstanceOperation(),
      ),
      /** Modifies the settings for the specified replication subnet group. */
      modifyReplicationSubnetGroup: bindOperation(
        modifyReplicationSubnetGroupOperation(),
      ),
      /** Modifies the specified replication task. */
      modifyReplicationTask: bindOperation(modifyReplicationTaskOperation()),
      /** Moves a replication task from its current replication instance to a different target replication instance using the specified parameters. The target replication instance must be created with the same or later DMS version as the current replication instance. */
      moveReplicationTask: bindOperation(moveReplicationTaskOperation()),
      /** Reboots a replication instance. Rebooting results in a momentary outage, until the replication instance becomes available again. */
      rebootReplicationInstance: bindOperation(
        rebootReplicationInstanceOperation(),
      ),
      /** Populates the schema for the specified endpoint. This is an asynchronous operation and can take several minutes. You can check the status of this operation by calling the DescribeRefreshSchemasStatus operation. */
      refreshSchemas: bindOperation(refreshSchemasOperation()),
      /** Reloads the target database table with the source data for a given DMS Serverless replication configuration. */
      reloadReplicationTables: bindOperation(
        reloadReplicationTablesOperation(),
      ),
      /** Reloads the target database table with the source data. */
      reloadTables: bindOperation(reloadTablesOperation()),
      /** Removes metadata tags from an DMS resource, including replication instance, endpoint, subnet group, and migration task. For more information, see Tag data type description. Success means AWS accepted the request. */
      removeTagsFromResource: bindOperation(removeTagsFromResourceOperation()),
      /** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. */
      runFleetAdvisorLsaAnalysis: bindOperation(
        runFleetAdvisorLsaAnalysisOperation(),
      ),
      /** Starts the specified data migration. */
      startDataMigration: bindOperation(startDataMigrationOperation()),
      /** Queues the installation of the extension pack on your target database. If other requests created by Start* operations are already in the migration project's queue, the installation begins after they complete. */
      startExtensionPackAssociation: bindOperation(
        startExtensionPackAssociationOperation(),
      ),
      /** Queues an assessment of the selected source metadata models (database objects such as tables, views, and procedures) to evaluate conversion complexity to the target database format. If other requests created by Start* operations are already in the migration project's queue, the assessment begins after they complete. */
      startMetadataModelAssessment: bindOperation(
        startMetadataModelAssessmentOperation(),
      ),
      /** Queues a conversion of the selected source metadata models (database objects such as tables, views, and procedures) to the target database format. If other requests created by Start* operations are already in the migration project's queue, the conversion begins after they complete. */
      startMetadataModelConversion: bindOperation(
        startMetadataModelConversionOperation(),
      ),
      /** Queues the creation of a metadata model in the source metadata tree. If other requests created by Start* operations are already in the migration project's queue, the creation begins after they complete. */
      startMetadataModelCreation: bindOperation(
        startMetadataModelCreationOperation(),
      ),
      /** Queues an export of metadata models (database objects such as tables, views, and procedures) as a data definition language (DDL) script. The script is stored as a ZIP archive in the Amazon S3 bucket associated with the migration project. If other requests created by Start* operations are already in the migration project's queue, the export begins after they complete. */
      startMetadataModelExportAsScript: bindOperation(
        startMetadataModelExportAsScriptOperation(),
      ),
      /** Queues an export of the selected converted metadata models (database objects such as tables, views, and procedures) to your target database. If other requests created by Start* operations are already in the migration project's queue, the export begins after they complete. */
      startMetadataModelExportToTarget: bindOperation(
        startMetadataModelExportToTargetOperation(),
      ),
      /** Queues an import of metadata models (database objects such as tables, views, and procedures) from your data provider into the metadata tree. If other requests created by Start* operations are already in the migration project's queue, the import begins after they complete. */
      startMetadataModelImport: bindOperation(
        startMetadataModelImportOperation(),
      ),
      /** End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Success means AWS accepted the request. */
      startRecommendations: bindOperation(startRecommendationsOperation()),
      /** For a given DMS Serverless replication configuration, DMS connects to the source endpoint and collects the metadata to analyze the replication workload. Using this metadata, DMS then computes and provisions the required capacity and starts replicating to the target endpoint using the server resources that DMS has provisioned for the DMS Serverless replication. */
      startReplication: bindOperation(startReplicationOperation()),
      /** Starts the replication task. */
      startReplicationTask: bindOperation(startReplicationTaskOperation()),
      /** Starts the replication task assessment for unsupported data types in the source database. */
      startReplicationTaskAssessment: bindOperation(
        startReplicationTaskAssessmentOperation(),
      ),
      /** Starts a new premigration assessment run for one or more individual assessments of a migration task. */
      startReplicationTaskAssessmentRun: bindOperation(
        startReplicationTaskAssessmentRunOperation(),
      ),
      /** Stops the specified data migration. */
      stopDataMigration: bindOperation(stopDataMigrationOperation()),
      /** For a given DMS Serverless replication configuration, DMS stops any and all ongoing DMS Serverless replications. This command doesn't deprovision the stopped replications. */
      stopReplication: bindOperation(stopReplicationOperation()),
      /** Stops the replication task. */
      stopReplicationTask: bindOperation(stopReplicationTaskOperation()),
      /** Tests the connection between the replication instance and the endpoint. */
      testConnection: bindOperation(testConnectionOperation()),
      /** Migrates 10 active and enabled Amazon SNS subscriptions at a time and converts them to corresponding Amazon EventBridge rules. By default, this operation migrates subscriptions only when all your replication instance versions are 3.4.5 or higher. If any replication instances are from versions earlier than 3.4.5, the operation raises an error and tells you to upgrade these instances to version 3.4.5 or higher. To enable migration regardless of version, set the Force option to true. However, if you don't upgrade instances earlier than version 3.4.5, some types of events might not be available when you use Amazon EventBridge. */
      updateSubscriptionsToEventBridge: bindOperation(
        updateSubscriptionsToEventBridgeOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeApplicableIndividualAssessmentsPages: bindOperationPages(
        describeApplicableIndividualAssessmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeCertificatesPages: bindOperationPages(
        describeCertificatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeConnectionsPages: bindOperationPages(
        describeConnectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDataMigrationsPages: bindOperationPages(
        describeDataMigrationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDataProvidersPages: bindOperationPages(
        describeDataProvidersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEndpointSettingsPages: bindOperationPages(
        describeEndpointSettingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEndpointTypesPages: bindOperationPages(
        describeEndpointTypesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEndpointsPages: bindOperationPages(
        describeEndpointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEngineVersionsPages: bindOperationPages(
        describeEngineVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEventSubscriptionsPages: bindOperationPages(
        describeEventSubscriptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEventsPages: bindOperationPages(
        describeEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeExtensionPackAssociationsPages: bindOperationPages(
        describeExtensionPackAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeFleetAdvisorCollectorsPages: bindOperationPages(
        describeFleetAdvisorCollectorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeFleetAdvisorDatabasesPages: bindOperationPages(
        describeFleetAdvisorDatabasesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeFleetAdvisorLsaAnalysisPages: bindOperationPages(
        describeFleetAdvisorLsaAnalysisOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeFleetAdvisorSchemaObjectSummaryPages: bindOperationPages(
        describeFleetAdvisorSchemaObjectSummaryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeFleetAdvisorSchemasPages: bindOperationPages(
        describeFleetAdvisorSchemasOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeInstanceProfilesPages: bindOperationPages(
        describeInstanceProfilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeMetadataModelAssessmentsPages: bindOperationPages(
        describeMetadataModelAssessmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeMetadataModelChildrenPages: bindOperationPages(
        describeMetadataModelChildrenOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeMetadataModelConversionsPages: bindOperationPages(
        describeMetadataModelConversionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeMetadataModelCreationsPages: bindOperationPages(
        describeMetadataModelCreationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeMetadataModelExportsAsScriptPages: bindOperationPages(
        describeMetadataModelExportsAsScriptOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeMetadataModelExportsToTargetPages: bindOperationPages(
        describeMetadataModelExportsToTargetOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeMetadataModelImportsPages: bindOperationPages(
        describeMetadataModelImportsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeMigrationProjectsPages: bindOperationPages(
        describeMigrationProjectsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeOrderableReplicationInstancesPages: bindOperationPages(
        describeOrderableReplicationInstancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describePendingMaintenanceActionsPages: bindOperationPages(
        describePendingMaintenanceActionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRecommendationLimitationsPages: bindOperationPages(
        describeRecommendationLimitationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRecommendationsPages: bindOperationPages(
        describeRecommendationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReplicationConfigsPages: bindOperationPages(
        describeReplicationConfigsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReplicationInstanceTaskLogsPages: bindOperationPages(
        describeReplicationInstanceTaskLogsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReplicationInstancesPages: bindOperationPages(
        describeReplicationInstancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReplicationSubnetGroupsPages: bindOperationPages(
        describeReplicationSubnetGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReplicationTableStatisticsPages: bindOperationPages(
        describeReplicationTableStatisticsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReplicationTaskAssessmentResultsPages: bindOperationPages(
        describeReplicationTaskAssessmentResultsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReplicationTaskAssessmentRunsPages: bindOperationPages(
        describeReplicationTaskAssessmentRunsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReplicationTaskIndividualAssessmentsPages: bindOperationPages(
        describeReplicationTaskIndividualAssessmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReplicationTasksPages: bindOperationPages(
        describeReplicationTasksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReplicationsPages: bindOperationPages(
        describeReplicationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeSchemasPages: bindOperationPages(
        describeSchemasOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeTableStatisticsPages: bindOperationPages(
        describeTableStatisticsOperationDefinition,
      ),
    };
  },
);
