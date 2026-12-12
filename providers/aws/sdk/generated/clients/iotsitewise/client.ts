import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonEventPayload } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { flow as FxFunction_flow } from "effect/Function";
import {
  Empty as HttpApiSchema_Empty,
  StreamUint8Array as HttpApiSchema_StreamUint8Array,
  WithHeaders as HttpApiSchema_WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  Literal as FxSchema_Literal,
  Struct as FxSchema_Struct,
  toCodecStringTree as FxSchema_toCodecStringTree,
  toTaggedUnion as FxSchema_toTaggedUnion,
  Union as FxSchema_Union,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
} from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateAssetsRequest as Schemas_AssociateAssetsRequest,
  AssociateTimeSeriesToAssetPropertyRequest as Schemas_AssociateTimeSeriesToAssetPropertyRequest,
  BatchAssociateDataSegmentsToDatasetRequest as Schemas_BatchAssociateDataSegmentsToDatasetRequest,
  BatchAssociateDataSegmentsToDatasetResponseContent as Schemas_BatchAssociateDataSegmentsToDatasetResponseContent,
  BatchAssociateProjectAssetsRequest as Schemas_BatchAssociateProjectAssetsRequest,
  BatchAssociateProjectAssetsResponseContent as Schemas_BatchAssociateProjectAssetsResponseContent,
  BatchDeleteDatasetDataSegmentsRequest as Schemas_BatchDeleteDatasetDataSegmentsRequest,
  BatchDeleteDatasetDataSegmentsResponseContent as Schemas_BatchDeleteDatasetDataSegmentsResponseContent,
  BatchDisassociateDataSegmentsFromDatasetRequest as Schemas_BatchDisassociateDataSegmentsFromDatasetRequest,
  BatchDisassociateDataSegmentsFromDatasetResponseContent as Schemas_BatchDisassociateDataSegmentsFromDatasetResponseContent,
  BatchDisassociateProjectAssetsRequest as Schemas_BatchDisassociateProjectAssetsRequest,
  BatchDisassociateProjectAssetsResponseContent as Schemas_BatchDisassociateProjectAssetsResponseContent,
  BatchGetAssetPropertyAggregatesRequest as Schemas_BatchGetAssetPropertyAggregatesRequest,
  BatchGetAssetPropertyAggregatesResponseContent as Schemas_BatchGetAssetPropertyAggregatesResponseContent,
  BatchGetAssetPropertyValueHistoryRequest as Schemas_BatchGetAssetPropertyValueHistoryRequest,
  BatchGetAssetPropertyValueHistoryResponseContent as Schemas_BatchGetAssetPropertyValueHistoryResponseContent,
  BatchGetAssetPropertyValueRequest as Schemas_BatchGetAssetPropertyValueRequest,
  BatchGetAssetPropertyValueResponseContent as Schemas_BatchGetAssetPropertyValueResponseContent,
  BatchPutAssetPropertyValueRequest as Schemas_BatchPutAssetPropertyValueRequest,
  BatchPutAssetPropertyValueResponseContent as Schemas_BatchPutAssetPropertyValueResponseContent,
  CancelEnrichmentJobRequest as Schemas_CancelEnrichmentJobRequest,
  CancelEnrichmentJobResponseContent as Schemas_CancelEnrichmentJobResponseContent,
  CancelPipelineExecutionRequest as Schemas_CancelPipelineExecutionRequest,
  CancelPipelineExecutionResponseContent as Schemas_CancelPipelineExecutionResponseContent,
  CancelQueryRequest as Schemas_CancelQueryRequest,
  CancelQueryResponseContent as Schemas_CancelQueryResponseContent,
  ConflictingOperationException as Schemas_ConflictingOperationException,
  CreateAccessPolicyRequest as Schemas_CreateAccessPolicyRequest,
  CreateAccessPolicyResponseContent as Schemas_CreateAccessPolicyResponseContent,
  CreateApplicationRequest as Schemas_CreateApplicationRequest,
  CreateApplicationResponseContent as Schemas_CreateApplicationResponseContent,
  CreateAssetModelCompositeModelRequest as Schemas_CreateAssetModelCompositeModelRequest,
  CreateAssetModelCompositeModelResponseContent as Schemas_CreateAssetModelCompositeModelResponseContent,
  CreateAssetModelRequest as Schemas_CreateAssetModelRequest,
  CreateAssetModelResponseContent as Schemas_CreateAssetModelResponseContent,
  CreateAssetRequest as Schemas_CreateAssetRequest,
  CreateAssetResponseContent as Schemas_CreateAssetResponseContent,
  CreateBulkImportJobRequest as Schemas_CreateBulkImportJobRequest,
  CreateBulkImportJobResponseContent as Schemas_CreateBulkImportJobResponseContent,
  CreateComputationModelRequest as Schemas_CreateComputationModelRequest,
  CreateComputationModelResponseContent as Schemas_CreateComputationModelResponseContent,
  CreateDashboardRequest as Schemas_CreateDashboardRequest,
  CreateDashboardResponseContent as Schemas_CreateDashboardResponseContent,
  CreateDatasetExportJobRequest as Schemas_CreateDatasetExportJobRequest,
  CreateDatasetExportJobResponseContent as Schemas_CreateDatasetExportJobResponseContent,
  CreateDatasetRequest as Schemas_CreateDatasetRequest,
  CreateDatasetResponseContent as Schemas_CreateDatasetResponseContent,
  CreateEnrichmentJobRequest as Schemas_CreateEnrichmentJobRequest,
  CreateEnrichmentJobResponseContent as Schemas_CreateEnrichmentJobResponseContent,
  CreateGatewayRequest as Schemas_CreateGatewayRequest,
  CreateGatewayResponseContent as Schemas_CreateGatewayResponseContent,
  CreatePipelineRequest as Schemas_CreatePipelineRequest,
  CreatePipelineResponseContent as Schemas_CreatePipelineResponseContent,
  CreatePortalRequest as Schemas_CreatePortalRequest,
  CreatePortalResponseContent as Schemas_CreatePortalResponseContent,
  CreateProjectRequest as Schemas_CreateProjectRequest,
  CreateProjectResponseContent as Schemas_CreateProjectResponseContent,
  CreateTaskRequest as Schemas_CreateTaskRequest,
  CreateTaskResponseContent as Schemas_CreateTaskResponseContent,
  CreateWorkspaceRequest as Schemas_CreateWorkspaceRequest,
  CreateWorkspaceResponseContent as Schemas_CreateWorkspaceResponseContent,
  DeleteAccessPolicyRequest as Schemas_DeleteAccessPolicyRequest,
  DeleteApplicationRequest as Schemas_DeleteApplicationRequest,
  DeleteAssetModelCompositeModelRequest as Schemas_DeleteAssetModelCompositeModelRequest,
  DeleteAssetModelCompositeModelResponseContent as Schemas_DeleteAssetModelCompositeModelResponseContent,
  DeleteAssetModelInterfaceRelationshipRequest as Schemas_DeleteAssetModelInterfaceRelationshipRequest,
  DeleteAssetModelInterfaceRelationshipResponseContent as Schemas_DeleteAssetModelInterfaceRelationshipResponseContent,
  DeleteAssetModelRequest as Schemas_DeleteAssetModelRequest,
  DeleteAssetModelResponseContent as Schemas_DeleteAssetModelResponseContent,
  DeleteAssetRequest as Schemas_DeleteAssetRequest,
  DeleteAssetResponseContent as Schemas_DeleteAssetResponseContent,
  DeleteComputationModelRequest as Schemas_DeleteComputationModelRequest,
  DeleteComputationModelResponseContent as Schemas_DeleteComputationModelResponseContent,
  DeleteDashboardRequest as Schemas_DeleteDashboardRequest,
  DeleteDatasetRequest as Schemas_DeleteDatasetRequest,
  DeleteDatasetResponseContent as Schemas_DeleteDatasetResponseContent,
  DeleteGatewayRequest as Schemas_DeleteGatewayRequest,
  DeletePipelineRequest as Schemas_DeletePipelineRequest,
  DeletePipelineResponseContent as Schemas_DeletePipelineResponseContent,
  DeletePortalRequest as Schemas_DeletePortalRequest,
  DeletePortalResponseContent as Schemas_DeletePortalResponseContent,
  DeleteProjectRequest as Schemas_DeleteProjectRequest,
  DeleteTaskRequest as Schemas_DeleteTaskRequest,
  DeleteTaskResponseContent as Schemas_DeleteTaskResponseContent,
  DeleteTimeSeriesRequest as Schemas_DeleteTimeSeriesRequest,
  DeleteWorkspaceRequest as Schemas_DeleteWorkspaceRequest,
  DeleteWorkspaceResponseContent as Schemas_DeleteWorkspaceResponseContent,
  DescribeAccessPolicyRequest as Schemas_DescribeAccessPolicyRequest,
  DescribeAccessPolicyResponseContent as Schemas_DescribeAccessPolicyResponseContent,
  DescribeActionRequest as Schemas_DescribeActionRequest,
  DescribeActionResponseContent as Schemas_DescribeActionResponseContent,
  DescribeApplicationRequest as Schemas_DescribeApplicationRequest,
  DescribeApplicationResponseContent as Schemas_DescribeApplicationResponseContent,
  DescribeAssetCompositeModelRequest as Schemas_DescribeAssetCompositeModelRequest,
  DescribeAssetCompositeModelResponseContent as Schemas_DescribeAssetCompositeModelResponseContent,
  DescribeAssetModelCompositeModelRequest as Schemas_DescribeAssetModelCompositeModelRequest,
  DescribeAssetModelCompositeModelResponseContent as Schemas_DescribeAssetModelCompositeModelResponseContent,
  DescribeAssetModelInterfaceRelationshipRequest as Schemas_DescribeAssetModelInterfaceRelationshipRequest,
  DescribeAssetModelInterfaceRelationshipResponseContent as Schemas_DescribeAssetModelInterfaceRelationshipResponseContent,
  DescribeAssetModelRequest as Schemas_DescribeAssetModelRequest,
  DescribeAssetModelResponseContent as Schemas_DescribeAssetModelResponseContent,
  DescribeAssetPropertyRequest as Schemas_DescribeAssetPropertyRequest,
  DescribeAssetPropertyResponseContent as Schemas_DescribeAssetPropertyResponseContent,
  DescribeAssetRequest as Schemas_DescribeAssetRequest,
  DescribeAssetResponseContent as Schemas_DescribeAssetResponseContent,
  DescribeBulkImportJobRequest as Schemas_DescribeBulkImportJobRequest,
  DescribeBulkImportJobResponseContent as Schemas_DescribeBulkImportJobResponseContent,
  DescribeComputationModelExecutionSummaryRequest as Schemas_DescribeComputationModelExecutionSummaryRequest,
  DescribeComputationModelExecutionSummaryResponseContent as Schemas_DescribeComputationModelExecutionSummaryResponseContent,
  DescribeComputationModelRequest as Schemas_DescribeComputationModelRequest,
  DescribeComputationModelResponseContent as Schemas_DescribeComputationModelResponseContent,
  DescribeDashboardRequest as Schemas_DescribeDashboardRequest,
  DescribeDashboardResponseContent as Schemas_DescribeDashboardResponseContent,
  DescribeDatasetExportJobRequest as Schemas_DescribeDatasetExportJobRequest,
  DescribeDatasetExportJobResponseContent as Schemas_DescribeDatasetExportJobResponseContent,
  DescribeDatasetRequest as Schemas_DescribeDatasetRequest,
  DescribeDatasetResponseContent as Schemas_DescribeDatasetResponseContent,
  DescribeDefaultEncryptionConfigurationRequest as Schemas_DescribeDefaultEncryptionConfigurationRequest,
  DescribeDefaultEncryptionConfigurationResponseContent as Schemas_DescribeDefaultEncryptionConfigurationResponseContent,
  DescribeEnrichmentJobRequest as Schemas_DescribeEnrichmentJobRequest,
  DescribeEnrichmentJobResponseContent as Schemas_DescribeEnrichmentJobResponseContent,
  DescribeExecutionRequest as Schemas_DescribeExecutionRequest,
  DescribeExecutionResponseContent as Schemas_DescribeExecutionResponseContent,
  DescribeGatewayCapabilityConfigurationRequest as Schemas_DescribeGatewayCapabilityConfigurationRequest,
  DescribeGatewayCapabilityConfigurationResponseContent as Schemas_DescribeGatewayCapabilityConfigurationResponseContent,
  DescribeGatewayRequest as Schemas_DescribeGatewayRequest,
  DescribeGatewayResponseContent as Schemas_DescribeGatewayResponseContent,
  DescribeLoggingOptionsRequest as Schemas_DescribeLoggingOptionsRequest,
  DescribeLoggingOptionsResponseContent as Schemas_DescribeLoggingOptionsResponseContent,
  DescribePipelineExecutionRequest as Schemas_DescribePipelineExecutionRequest,
  DescribePipelineExecutionResponseContent as Schemas_DescribePipelineExecutionResponseContent,
  DescribePipelineRequest as Schemas_DescribePipelineRequest,
  DescribePipelineResponseContent as Schemas_DescribePipelineResponseContent,
  DescribePortalRequest as Schemas_DescribePortalRequest,
  DescribePortalResponseContent as Schemas_DescribePortalResponseContent,
  DescribeProjectRequest as Schemas_DescribeProjectRequest,
  DescribeProjectResponseContent as Schemas_DescribeProjectResponseContent,
  DescribeQueryRequest as Schemas_DescribeQueryRequest,
  DescribeQueryResponseContent as Schemas_DescribeQueryResponseContent,
  DescribeSearchRequest as Schemas_DescribeSearchRequest,
  DescribeSearchResponseContent as Schemas_DescribeSearchResponseContent,
  DescribeStorageConfigurationRequest as Schemas_DescribeStorageConfigurationRequest,
  DescribeStorageConfigurationResponseContent as Schemas_DescribeStorageConfigurationResponseContent,
  DescribeTaskRequest as Schemas_DescribeTaskRequest,
  DescribeTaskResponseContent as Schemas_DescribeTaskResponseContent,
  DescribeTimeSeriesRequest as Schemas_DescribeTimeSeriesRequest,
  DescribeTimeSeriesResponseContent as Schemas_DescribeTimeSeriesResponseContent,
  DescribeWorkspaceRequest as Schemas_DescribeWorkspaceRequest,
  DescribeWorkspaceResponseContent as Schemas_DescribeWorkspaceResponseContent,
  DisassociateAssetsRequest as Schemas_DisassociateAssetsRequest,
  DisassociateTimeSeriesFromAssetPropertyRequest as Schemas_DisassociateTimeSeriesFromAssetPropertyRequest,
  ExecuteActionRequest as Schemas_ExecuteActionRequest,
  ExecuteActionResponseContent as Schemas_ExecuteActionResponseContent,
  ExecuteQueryRequest as Schemas_ExecuteQueryRequest,
  ExecuteQueryResponseContent as Schemas_ExecuteQueryResponseContent,
  GetAssetPropertyAggregatesRequest as Schemas_GetAssetPropertyAggregatesRequest,
  GetAssetPropertyAggregatesResponseContent as Schemas_GetAssetPropertyAggregatesResponseContent,
  GetAssetPropertyValueHistoryRequest as Schemas_GetAssetPropertyValueHistoryRequest,
  GetAssetPropertyValueHistoryResponseContent as Schemas_GetAssetPropertyValueHistoryResponseContent,
  GetAssetPropertyValueRequest as Schemas_GetAssetPropertyValueRequest,
  GetAssetPropertyValueResponseContent as Schemas_GetAssetPropertyValueResponseContent,
  GetCaptureDataRequest as Schemas_GetCaptureDataRequest,
  GetCaptureDataResponseContent as Schemas_GetCaptureDataResponseContent,
  GetInterpolatedAssetPropertyValuesRequest as Schemas_GetInterpolatedAssetPropertyValuesRequest,
  GetInterpolatedAssetPropertyValuesResponseContent as Schemas_GetInterpolatedAssetPropertyValuesResponseContent,
  GetQueryResultsRequest as Schemas_GetQueryResultsRequest,
  GetQueryResultsResponseContent as Schemas_GetQueryResultsResponseContent,
  GetSearchResultsRequest as Schemas_GetSearchResultsRequest,
  GetSearchResultsResponseContent as Schemas_GetSearchResultsResponseContent,
  InternalFailureException as Schemas_InternalFailureException,
  InvalidRequestException as Schemas_InvalidRequestException,
  InvocationOutput as Schemas_InvocationOutput,
  InvokeAssistantRequest as Schemas_InvokeAssistantRequest,
  InvokeAssistantResponse as Schemas_InvokeAssistantResponse,
  LimitExceededException as Schemas_LimitExceededException,
  ListAccessPoliciesRequest as Schemas_ListAccessPoliciesRequest,
  ListAccessPoliciesResponseContent as Schemas_ListAccessPoliciesResponseContent,
  ListActionsRequest as Schemas_ListActionsRequest,
  ListActionsResponseContent as Schemas_ListActionsResponseContent,
  ListApplicationsRequest as Schemas_ListApplicationsRequest,
  ListApplicationsResponseContent as Schemas_ListApplicationsResponseContent,
  ListAssetModelCompositeModelsRequest as Schemas_ListAssetModelCompositeModelsRequest,
  ListAssetModelCompositeModelsResponseContent as Schemas_ListAssetModelCompositeModelsResponseContent,
  ListAssetModelPropertiesRequest as Schemas_ListAssetModelPropertiesRequest,
  ListAssetModelPropertiesResponseContent as Schemas_ListAssetModelPropertiesResponseContent,
  ListAssetModelsRequest as Schemas_ListAssetModelsRequest,
  ListAssetModelsResponseContent as Schemas_ListAssetModelsResponseContent,
  ListAssetPropertiesRequest as Schemas_ListAssetPropertiesRequest,
  ListAssetPropertiesResponseContent as Schemas_ListAssetPropertiesResponseContent,
  ListAssetRelationshipsRequest as Schemas_ListAssetRelationshipsRequest,
  ListAssetRelationshipsResponseContent as Schemas_ListAssetRelationshipsResponseContent,
  ListAssetsRequest as Schemas_ListAssetsRequest,
  ListAssetsResponseContent as Schemas_ListAssetsResponseContent,
  ListAssociatedAssetsRequest as Schemas_ListAssociatedAssetsRequest,
  ListAssociatedAssetsResponseContent as Schemas_ListAssociatedAssetsResponseContent,
  ListBulkImportJobsRequest as Schemas_ListBulkImportJobsRequest,
  ListBulkImportJobsResponseContent as Schemas_ListBulkImportJobsResponseContent,
  ListCompositionRelationshipsRequest as Schemas_ListCompositionRelationshipsRequest,
  ListCompositionRelationshipsResponseContent as Schemas_ListCompositionRelationshipsResponseContent,
  ListComputationModelDataBindingUsagesRequest as Schemas_ListComputationModelDataBindingUsagesRequest,
  ListComputationModelDataBindingUsagesResponseContent as Schemas_ListComputationModelDataBindingUsagesResponseContent,
  ListComputationModelResolveToResourcesRequest as Schemas_ListComputationModelResolveToResourcesRequest,
  ListComputationModelResolveToResourcesResponseContent as Schemas_ListComputationModelResolveToResourcesResponseContent,
  ListComputationModelsRequest as Schemas_ListComputationModelsRequest,
  ListComputationModelsResponseContent as Schemas_ListComputationModelsResponseContent,
  ListDashboardsRequest as Schemas_ListDashboardsRequest,
  ListDashboardsResponseContent as Schemas_ListDashboardsResponseContent,
  ListDatasetDataSegmentRelationshipsRequest as Schemas_ListDatasetDataSegmentRelationshipsRequest,
  ListDatasetDataSegmentRelationshipsResponseContent as Schemas_ListDatasetDataSegmentRelationshipsResponseContent,
  ListDatasetDataSegmentsRequest as Schemas_ListDatasetDataSegmentsRequest,
  ListDatasetDataSegmentsResponseContent as Schemas_ListDatasetDataSegmentsResponseContent,
  ListDatasetExportJobsRequest as Schemas_ListDatasetExportJobsRequest,
  ListDatasetExportJobsResponseContent as Schemas_ListDatasetExportJobsResponseContent,
  ListDatasetsRequest as Schemas_ListDatasetsRequest,
  ListDatasetsResponseContent as Schemas_ListDatasetsResponseContent,
  ListEnrichmentJobsRequest as Schemas_ListEnrichmentJobsRequest,
  ListEnrichmentJobsResponseContent as Schemas_ListEnrichmentJobsResponseContent,
  ListExecutionsRequest as Schemas_ListExecutionsRequest,
  ListExecutionsResponseContent as Schemas_ListExecutionsResponseContent,
  ListGatewaysRequest as Schemas_ListGatewaysRequest,
  ListGatewaysResponseContent as Schemas_ListGatewaysResponseContent,
  ListInterfaceRelationshipsRequest as Schemas_ListInterfaceRelationshipsRequest,
  ListInterfaceRelationshipsResponseContent as Schemas_ListInterfaceRelationshipsResponseContent,
  ListPipelineExecutionsRequest as Schemas_ListPipelineExecutionsRequest,
  ListPipelineExecutionsResponseContent as Schemas_ListPipelineExecutionsResponseContent,
  ListPipelinesRequest as Schemas_ListPipelinesRequest,
  ListPipelinesResponseContent as Schemas_ListPipelinesResponseContent,
  ListPortalsRequest as Schemas_ListPortalsRequest,
  ListPortalsResponseContent as Schemas_ListPortalsResponseContent,
  ListProjectAssetsRequest as Schemas_ListProjectAssetsRequest,
  ListProjectAssetsResponseContent as Schemas_ListProjectAssetsResponseContent,
  ListProjectsRequest as Schemas_ListProjectsRequest,
  ListProjectsResponseContent as Schemas_ListProjectsResponseContent,
  ListQueriesRequest as Schemas_ListQueriesRequest,
  ListQueriesResponseContent as Schemas_ListQueriesResponseContent,
  ListSearchesRequest as Schemas_ListSearchesRequest,
  ListSearchesResponseContent as Schemas_ListSearchesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTasksRequest as Schemas_ListTasksRequest,
  ListTasksResponseContent as Schemas_ListTasksResponseContent,
  ListTimeSeriesRequest as Schemas_ListTimeSeriesRequest,
  ListTimeSeriesResponseContent as Schemas_ListTimeSeriesResponseContent,
  ListWorkspacesRequest as Schemas_ListWorkspacesRequest,
  ListWorkspacesResponseContent as Schemas_ListWorkspacesResponseContent,
  PreconditionFailedException as Schemas_PreconditionFailedException,
  PutAssetModelInterfaceRelationshipRequest as Schemas_PutAssetModelInterfaceRelationshipRequest,
  PutAssetModelInterfaceRelationshipResponseContent as Schemas_PutAssetModelInterfaceRelationshipResponseContent,
  PutDefaultEncryptionConfigurationRequest as Schemas_PutDefaultEncryptionConfigurationRequest,
  PutDefaultEncryptionConfigurationResponseContent as Schemas_PutDefaultEncryptionConfigurationResponseContent,
  PutLoggingOptionsRequest as Schemas_PutLoggingOptionsRequest,
  PutStorageConfigurationRequest as Schemas_PutStorageConfigurationRequest,
  PutStorageConfigurationResponseContent as Schemas_PutStorageConfigurationResponseContent,
  QueryTimeoutException as Schemas_QueryTimeoutException,
  ResourceAlreadyExistsException as Schemas_ResourceAlreadyExistsException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StartPipelineExecutionRequest as Schemas_StartPipelineExecutionRequest,
  StartPipelineExecutionResponseContent as Schemas_StartPipelineExecutionResponseContent,
  StartQueryRequest as Schemas_StartQueryRequest,
  StartQueryResponseContent as Schemas_StartQueryResponseContent,
  StartSearchRequest as Schemas_StartSearchRequest,
  StartSearchResponseContent as Schemas_StartSearchResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  TooManyTagsException as Schemas_TooManyTagsException,
  Trace as Schemas_Trace,
  UnauthorizedException as Schemas_UnauthorizedException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAccessPolicyRequest as Schemas_UpdateAccessPolicyRequest,
  UpdateAssetModelCompositeModelRequest as Schemas_UpdateAssetModelCompositeModelRequest,
  UpdateAssetModelCompositeModelResponseContent as Schemas_UpdateAssetModelCompositeModelResponseContent,
  UpdateAssetModelRequest as Schemas_UpdateAssetModelRequest,
  UpdateAssetModelResponseContent as Schemas_UpdateAssetModelResponseContent,
  UpdateAssetPropertyRequest as Schemas_UpdateAssetPropertyRequest,
  UpdateAssetRequest as Schemas_UpdateAssetRequest,
  UpdateAssetResponseContent as Schemas_UpdateAssetResponseContent,
  UpdateComputationModelRequest as Schemas_UpdateComputationModelRequest,
  UpdateComputationModelResponseContent as Schemas_UpdateComputationModelResponseContent,
  UpdateDashboardRequest as Schemas_UpdateDashboardRequest,
  UpdateDatasetRequest as Schemas_UpdateDatasetRequest,
  UpdateDatasetResponseContent as Schemas_UpdateDatasetResponseContent,
  UpdateGatewayCapabilityConfigurationRequest as Schemas_UpdateGatewayCapabilityConfigurationRequest,
  UpdateGatewayCapabilityConfigurationResponseContent as Schemas_UpdateGatewayCapabilityConfigurationResponseContent,
  UpdateGatewayRequest as Schemas_UpdateGatewayRequest,
  UpdatePipelineRequest as Schemas_UpdatePipelineRequest,
  UpdatePipelineResponseContent as Schemas_UpdatePipelineResponseContent,
  UpdatePortalRequest as Schemas_UpdatePortalRequest,
  UpdatePortalResponseContent as Schemas_UpdatePortalResponseContent,
  UpdateProjectRequest as Schemas_UpdateProjectRequest,
  UpdateTaskRequest as Schemas_UpdateTaskRequest,
  UpdateTaskResponseContent as Schemas_UpdateTaskResponseContent,
  UpdateWorkspaceRequest as Schemas_UpdateWorkspaceRequest,
  UpdateWorkspaceResponseContent as Schemas_UpdateWorkspaceResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const ioTSiteWiseService: AwsServiceDefinition = {
  service: "com.amazonaws.iotsitewise#AWSIoTSiteWise",
  version: "2019-12-02",
  protocol: "restJson1",
  signingName: "iotsitewise",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iotsitewise.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://iotsitewise.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iotsitewise.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iotsitewise.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iotsitewise.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iotsitewise.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iotsitewise-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://iotsitewise-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iotsitewise-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iotsitewise-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iotsitewise-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iotsitewise-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iotsitewise.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://iotsitewise.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iotsitewise.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iotsitewise.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iotsitewise.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iotsitewise.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iotsitewise-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://iotsitewise-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iotsitewise-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iotsitewise-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iotsitewise-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iotsitewise-fips.{region}.api.amazonwebservices.eu",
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

const ioTSiteWiseErrorConflictingOperationException = {
  name: "ConflictingOperationException",
  retryable: null,
  schema: Schemas_ConflictingOperationException,
};

const ioTSiteWiseErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: Schemas_InternalFailureException,
};

const ioTSiteWiseErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const ioTSiteWiseErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const ioTSiteWiseErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistsException,
};

const ioTSiteWiseErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const ioTSiteWiseErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const ioTSiteWiseErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const ioTSiteWiseErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const ioTSiteWiseErrorPreconditionFailedException = {
  name: "PreconditionFailedException",
  retryable: null,
  schema: Schemas_PreconditionFailedException,
};

const ioTSiteWiseErrorQueryTimeoutException = {
  name: "QueryTimeoutException",
  retryable: null,
  schema: Schemas_QueryTimeoutException,
};

const ioTSiteWiseErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const ioTSiteWiseErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const ioTSiteWiseErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const associateAssetsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "AssociateAssets",
    method: "POST",
    path: "/assets/:assetId/associate",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateAssetsRequest.mapFields(
        FxStruct_pick(["assetId"]),
      ),
      payload: Schemas_AssociateAssetsRequest.mapFields(
        FxStruct_pick(["hierarchyId", "clientToken", "childAssetId"]),
      ),
    },
    input: Schemas_AssociateAssetsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceAlreadyExistsException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const associateTimeSeriesToAssetPropertyOperation = () =>
  ({
    hostPrefix: "api.",
    name: "AssociateTimeSeriesToAssetProperty",
    method: "POST",
    path: "/timeseries/associate",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_AssociateTimeSeriesToAssetPropertyRequest.mapFields(
        FxStruct_pick(["assetId", "alias", "propertyId"]),
      ),
      payload: Schemas_AssociateTimeSeriesToAssetPropertyRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_AssociateTimeSeriesToAssetPropertyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const batchAssociateDataSegmentsToDatasetOperation = () =>
  ({
    hostPrefix: "api.",
    name: "BatchAssociateDataSegmentsToDataset",
    method: "POST",
    path: "/datasets/:datasetId/data-segments/associate",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchAssociateDataSegmentsToDatasetRequest.mapFields(
        FxStruct_pick(["datasetId"]),
      ),
      payload: Schemas_BatchAssociateDataSegmentsToDatasetRequest.mapFields(
        FxStruct_pick([
          "associateDataSegmentEntries",
          "clientToken",
          "workspaceName",
        ]),
      ),
    },
    input: Schemas_BatchAssociateDataSegmentsToDatasetRequest,
    output: Schemas_BatchAssociateDataSegmentsToDatasetResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const batchAssociateProjectAssetsOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "BatchAssociateProjectAssets",
    method: "POST",
    path: "/projects/:projectId/assets/associate",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchAssociateProjectAssetsRequest.mapFields(
        FxStruct_pick(["projectId"]),
      ),
      payload: Schemas_BatchAssociateProjectAssetsRequest.mapFields(
        FxStruct_pick(["clientToken", "assetIds"]),
      ),
    },
    input: Schemas_BatchAssociateProjectAssetsRequest,
    output: Schemas_BatchAssociateProjectAssetsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const batchDeleteDatasetDataSegmentsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "BatchDeleteDatasetDataSegments",
    method: "POST",
    path: "/datasets/:datasetId/data-segments/batch-delete",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchDeleteDatasetDataSegmentsRequest.mapFields(
        FxStruct_pick(["datasetId"]),
      ),
      payload: Schemas_BatchDeleteDatasetDataSegmentsRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "workspaceName",
          "deleteDataSegmentEntries",
        ]),
      ),
    },
    input: Schemas_BatchDeleteDatasetDataSegmentsRequest,
    output: Schemas_BatchDeleteDatasetDataSegmentsResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const batchDisassociateDataSegmentsFromDatasetOperation = () =>
  ({
    hostPrefix: "api.",
    name: "BatchDisassociateDataSegmentsFromDataset",
    method: "POST",
    path: "/datasets/:datasetId/data-segments/disassociate",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchDisassociateDataSegmentsFromDatasetRequest.mapFields(
        FxStruct_pick(["datasetId"]),
      ),
      payload:
        Schemas_BatchDisassociateDataSegmentsFromDatasetRequest.mapFields(
          FxStruct_pick([
            "disassociateDataSegmentEntries",
            "clientToken",
            "workspaceName",
          ]),
        ),
    },
    input: Schemas_BatchDisassociateDataSegmentsFromDatasetRequest,
    output: Schemas_BatchDisassociateDataSegmentsFromDatasetResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const batchDisassociateProjectAssetsOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "BatchDisassociateProjectAssets",
    method: "POST",
    path: "/projects/:projectId/assets/disassociate",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchDisassociateProjectAssetsRequest.mapFields(
        FxStruct_pick(["projectId"]),
      ),
      payload: Schemas_BatchDisassociateProjectAssetsRequest.mapFields(
        FxStruct_pick(["clientToken", "assetIds"]),
      ),
    },
    input: Schemas_BatchDisassociateProjectAssetsRequest,
    output: Schemas_BatchDisassociateProjectAssetsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const batchGetAssetPropertyAggregatesOperation = () =>
  ({
    hostPrefix: "data.",
    name: "BatchGetAssetPropertyAggregates",
    method: "POST",
    path: "/properties/batch/aggregates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetAssetPropertyAggregatesRequest.mapFields(
        FxStruct_pick(["entries", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_BatchGetAssetPropertyAggregatesRequest,
    output: Schemas_BatchGetAssetPropertyAggregatesResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorServiceUnavailableException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const batchGetAssetPropertyValueOperation = () =>
  ({
    hostPrefix: "data.",
    name: "BatchGetAssetPropertyValue",
    method: "POST",
    path: "/properties/batch/latest",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetAssetPropertyValueRequest.mapFields(
        FxStruct_pick(["entries", "nextToken"]),
      ),
    },
    input: Schemas_BatchGetAssetPropertyValueRequest,
    output: Schemas_BatchGetAssetPropertyValueResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorServiceUnavailableException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const batchGetAssetPropertyValueHistoryOperation = () =>
  ({
    hostPrefix: "data.",
    name: "BatchGetAssetPropertyValueHistory",
    method: "POST",
    path: "/properties/batch/history",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetAssetPropertyValueHistoryRequest.mapFields(
        FxStruct_pick(["entries", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_BatchGetAssetPropertyValueHistoryRequest,
    output: Schemas_BatchGetAssetPropertyValueHistoryResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorServiceUnavailableException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const batchPutAssetPropertyValueOperation = () =>
  ({
    hostPrefix: "data.",
    name: "BatchPutAssetPropertyValue",
    method: "POST",
    path: "/properties",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchPutAssetPropertyValueRequest.mapFields(
        FxStruct_pick(["entries", "enablePartialEntryProcessing"]),
      ),
    },
    input: Schemas_BatchPutAssetPropertyValueRequest,
    output: Schemas_BatchPutAssetPropertyValueResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorServiceUnavailableException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const cancelEnrichmentJobOperation = () =>
  ({
    hostPrefix: "data.",
    name: "CancelEnrichmentJob",
    method: "POST",
    path: "/workspaces/:workspaceName/enrichment-jobs/:jobId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelEnrichmentJobRequest.mapFields(
        FxStruct_pick(["jobId", "workspaceName"]),
      ),
    },
    input: Schemas_CancelEnrichmentJobRequest,
    output: Schemas_CancelEnrichmentJobResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const cancelPipelineExecutionOperation = () =>
  ({
    hostPrefix: "data.",
    name: "CancelPipelineExecution",
    method: "POST",
    path: "/workspaces/:workspaceName/pipelines/:pipelineName/executions/:pipelineExecutionId/cancel",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CancelPipelineExecutionRequest.mapFields(
        FxStruct_pick(["pipelineName", "pipelineExecutionId", "workspaceName"]),
      ),
      payload: Schemas_CancelPipelineExecutionRequest.mapFields(
        FxStruct_pick(["reason"]),
      ),
    },
    input: Schemas_CancelPipelineExecutionRequest,
    output: Schemas_CancelPipelineExecutionResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const cancelQueryOperation = () =>
  ({
    hostPrefix: "data.",
    name: "CancelQuery",
    method: "POST",
    path: "/workspaces/:workspaceName/queries/:queryId/cancel",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CancelQueryRequest.mapFields(
        FxStruct_pick(["workspaceName", "queryId"]),
      ),
    },
    input: Schemas_CancelQueryRequest,
    output: Schemas_CancelQueryResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const createAccessPolicyOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "CreateAccessPolicy",
    method: "POST",
    path: "/access-policies",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateAccessPolicyRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "accessPolicyPermission",
          "accessPolicyIdentity",
          "accessPolicyResource",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAccessPolicyRequest,
    output: Schemas_CreateAccessPolicyResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const createApplicationOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CreateApplication",
    method: "POST",
    path: "/applications",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateApplicationRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "idcInstanceArn",
          "name",
          "description",
          "workspaceName",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateApplicationRequest,
    output: Schemas_CreateApplicationResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const createAssetOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CreateAsset",
    method: "POST",
    path: "/assets",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateAssetRequest.mapFields(
        FxStruct_pick([
          "assetId",
          "clientToken",
          "assetModelId",
          "assetName",
          "assetDescription",
          "assetExternalId",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAssetRequest,
    output: Schemas_CreateAssetResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceAlreadyExistsException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const createAssetModelOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CreateAssetModel",
    method: "POST",
    path: "/asset-models",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateAssetModelRequest.mapFields(
        FxStruct_pick([
          "assetModelDescription",
          "assetModelExternalId",
          "assetModelProperties",
          "clientToken",
          "assetModelId",
          "assetModelHierarchies",
          "assetModelCompositeModels",
          "assetModelType",
          "assetModelName",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAssetModelRequest,
    output: Schemas_CreateAssetModelResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceAlreadyExistsException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const createAssetModelCompositeModelOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CreateAssetModelCompositeModel",
    method: "POST",
    path: "/asset-models/:assetModelId/composite-models",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateAssetModelCompositeModelRequest.mapFields(
        FxStruct_pick(["assetModelId"]),
      ),
      headers: Schemas_CreateAssetModelCompositeModelRequest.mapFields(
        FxStruct_pick(["matchForVersionType", "ifNoneMatch", "ifMatch"]),
      ).pipe(
        FxSchema_encodeKeys({
          matchForVersionType: "Match-For-Version-Type",
          ifNoneMatch: "If-None-Match",
          ifMatch: "If-Match",
        }),
      ),
      payload: Schemas_CreateAssetModelCompositeModelRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "assetModelCompositeModelProperties",
          "assetModelCompositeModelExternalId",
          "assetModelCompositeModelName",
          "assetModelCompositeModelId",
          "assetModelCompositeModelDescription",
          "composedAssetModelId",
          "assetModelCompositeModelType",
          "parentAssetModelCompositeModelId",
        ]),
      ),
    },
    input: Schemas_CreateAssetModelCompositeModelRequest,
    output: Schemas_CreateAssetModelCompositeModelResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorPreconditionFailedException,
      ioTSiteWiseErrorResourceAlreadyExistsException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const createBulkImportJobOperation = () =>
  ({
    hostPrefix: "data.",
    name: "CreateBulkImportJob",
    method: "POST",
    path: "/jobs",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateBulkImportJobRequest.mapFields(
        FxStruct_pick([
          "jobName",
          "adaptiveIngestion",
          "errorReportLocation",
          "files",
          "datasetId",
          "deleteFilesAfterImport",
          "workspaceName",
          "jobRoleArn",
          "jobConfiguration",
        ]),
      ),
    },
    input: Schemas_CreateBulkImportJobRequest,
    output: Schemas_CreateBulkImportJobResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceAlreadyExistsException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const createComputationModelOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CreateComputationModel",
    method: "POST",
    path: "/computation-models",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateComputationModelRequest.mapFields(
        FxStruct_pick([
          "computationModelDescription",
          "computationModelName",
          "computationModelConfiguration",
          "clientToken",
          "computationModelDataBinding",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateComputationModelRequest,
    output: Schemas_CreateComputationModelResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceAlreadyExistsException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const createDashboardOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "CreateDashboard",
    method: "POST",
    path: "/dashboards",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateDashboardRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "dashboardDefinition",
          "dashboardDescription",
          "projectId",
          "dashboardName",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateDashboardRequest,
    output: Schemas_CreateDashboardResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const createDatasetOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CreateDataset",
    method: "POST",
    path: "/datasets",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateDatasetRequest.mapFields(
        FxStruct_pick([
          "datasetDescription",
          "metadata",
          "datasetConfig",
          "clientToken",
          "datasetName",
          "datasetId",
          "workspaceName",
          "datasetType",
          "datasetSource",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateDatasetRequest,
    output: Schemas_CreateDatasetResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceAlreadyExistsException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const createDatasetExportJobOperation = () =>
  ({
    hostPrefix: "data.",
    name: "CreateDatasetExportJob",
    method: "POST",
    path: "/workspaces/:workspaceName/dataset-export-jobs",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateDatasetExportJobRequest.mapFields(
        FxStruct_pick(["workspaceName"]),
      ),
      payload: Schemas_CreateDatasetExportJobRequest.mapFields(
        FxStruct_pick([
          "input",
          "clientToken",
          "errorReportLocation",
          "destinationS3Uri",
        ]),
      ),
    },
    input: Schemas_CreateDatasetExportJobRequest,
    output: Schemas_CreateDatasetExportJobResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const createEnrichmentJobOperation = () =>
  ({
    hostPrefix: "data.",
    name: "CreateEnrichmentJob",
    method: "POST",
    path: "/workspaces/:workspaceName/enrichment-jobs",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateEnrichmentJobRequest.mapFields(
        FxStruct_pick(["workspaceName"]),
      ),
      payload: Schemas_CreateEnrichmentJobRequest.mapFields(
        FxStruct_pick(["clientToken", "jobConfiguration"]),
      ),
    },
    input: Schemas_CreateEnrichmentJobRequest,
    output: Schemas_CreateEnrichmentJobResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const createGatewayOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CreateGateway",
    method: "POST",
    path: "/20200301/gateways",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateGatewayRequest.mapFields(
        FxStruct_pick([
          "gatewayName",
          "gatewayVersion",
          "gatewayPlatform",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateGatewayRequest,
    output: Schemas_CreateGatewayResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceAlreadyExistsException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const createPipelineOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CreatePipeline",
    method: "POST",
    path: "/workspaces/:workspaceName/pipelines",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreatePipelineRequest.mapFields(
        FxStruct_pick(["workspaceName"]),
      ),
      payload: Schemas_CreatePipelineRequest.mapFields(
        FxStruct_pick([
          "pipelineName",
          "computations",
          "environmentVariables",
          "clientToken",
          "description",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreatePipelineRequest,
    output: Schemas_CreatePipelineResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const createPortalOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "CreatePortal",
    method: "POST",
    path: "/portals",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreatePortalRequest.mapFields(
        FxStruct_pick([
          "portalType",
          "notificationSenderEmail",
          "portalName",
          "clientToken",
          "roleArn",
          "alarms",
          "portalContactEmail",
          "portalLogoImageFile",
          "portalAuthMode",
          "portalDescription",
          "portalTypeConfiguration",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreatePortalRequest,
    output: Schemas_CreatePortalResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const createProjectOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "CreateProject",
    method: "POST",
    path: "/projects",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateProjectRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "portalId",
          "projectDescription",
          "projectName",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateProjectRequest,
    output: Schemas_CreateProjectResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const createTaskOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CreateTask",
    method: "POST",
    path: "/workspaces/:workspaceName/tasks",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateTaskRequest.mapFields(
        FxStruct_pick(["workspaceName"]),
      ),
      payload: Schemas_CreateTaskRequest.mapFields(
        FxStruct_pick([
          "taskConfiguration",
          "clientToken",
          "description",
          "taskName",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateTaskRequest,
    output: Schemas_CreateTaskResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const createWorkspaceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CreateWorkspace",
    method: "POST",
    path: "/workspaces",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateWorkspaceRequest.mapFields(
        FxStruct_pick([
          "workspaceDescription",
          "clientToken",
          "encryptionConfiguration",
          "workspaceName",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateWorkspaceRequest,
    output: Schemas_CreateWorkspaceResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const deleteAccessPolicyOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "DeleteAccessPolicy",
    method: "DELETE",
    path: "/access-policies/:accessPolicyId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAccessPolicyRequest.mapFields(
        FxStruct_pick(["accessPolicyId"]),
      ),
      query: Schemas_DeleteAccessPolicyRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteAccessPolicyRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteApplication",
    method: "DELETE",
    path: "/workspaces/:workspaceName/applications/:id",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteApplicationRequest.mapFields(
        FxStruct_pick(["workspaceName", "id"]),
      ),
    },
    input: Schemas_DeleteApplicationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const deleteAssetOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteAsset",
    method: "DELETE",
    path: "/assets/:assetId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteAssetRequest.mapFields(FxStruct_pick(["assetId"])),
      query: Schemas_DeleteAssetRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteAssetRequest,
    output: Schemas_DeleteAssetResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const deleteAssetModelOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteAssetModel",
    method: "DELETE",
    path: "/asset-models/:assetModelId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteAssetModelRequest.mapFields(
        FxStruct_pick(["assetModelId"]),
      ),
      query: Schemas_DeleteAssetModelRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
      headers: Schemas_DeleteAssetModelRequest.mapFields(
        FxStruct_pick(["matchForVersionType", "ifNoneMatch", "ifMatch"]),
      ).pipe(
        FxSchema_encodeKeys({
          matchForVersionType: "Match-For-Version-Type",
          ifNoneMatch: "If-None-Match",
          ifMatch: "If-Match",
        }),
      ),
    },
    input: Schemas_DeleteAssetModelRequest,
    output: Schemas_DeleteAssetModelResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorPreconditionFailedException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const deleteAssetModelCompositeModelOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteAssetModelCompositeModel",
    method: "DELETE",
    path: "/asset-models/:assetModelId/composite-models/:assetModelCompositeModelId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteAssetModelCompositeModelRequest.mapFields(
        FxStruct_pick(["assetModelCompositeModelId", "assetModelId"]),
      ),
      query: Schemas_DeleteAssetModelCompositeModelRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
      headers: Schemas_DeleteAssetModelCompositeModelRequest.mapFields(
        FxStruct_pick(["matchForVersionType", "ifNoneMatch", "ifMatch"]),
      ).pipe(
        FxSchema_encodeKeys({
          matchForVersionType: "Match-For-Version-Type",
          ifNoneMatch: "If-None-Match",
          ifMatch: "If-Match",
        }),
      ),
    },
    input: Schemas_DeleteAssetModelCompositeModelRequest,
    output: Schemas_DeleteAssetModelCompositeModelResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorPreconditionFailedException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const deleteAssetModelInterfaceRelationshipOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteAssetModelInterfaceRelationship",
    method: "DELETE",
    path: "/asset-models/:assetModelId/interface/:interfaceAssetModelId/asset-model-interface-relationship",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteAssetModelInterfaceRelationshipRequest.mapFields(
        FxStruct_pick(["interfaceAssetModelId", "assetModelId"]),
      ),
      query: Schemas_DeleteAssetModelInterfaceRelationshipRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteAssetModelInterfaceRelationshipRequest,
    output: Schemas_DeleteAssetModelInterfaceRelationshipResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const deleteComputationModelOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteComputationModel",
    method: "DELETE",
    path: "/computation-models/:computationModelId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteComputationModelRequest.mapFields(
        FxStruct_pick(["computationModelId"]),
      ),
      query: Schemas_DeleteComputationModelRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteComputationModelRequest,
    output: Schemas_DeleteComputationModelResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const deleteDashboardOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "DeleteDashboard",
    method: "DELETE",
    path: "/dashboards/:dashboardId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteDashboardRequest.mapFields(
        FxStruct_pick(["dashboardId"]),
      ),
      query: Schemas_DeleteDashboardRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteDashboardRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const deleteDatasetOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteDataset",
    method: "DELETE",
    path: "/datasets/:datasetId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteDatasetRequest.mapFields(
        FxStruct_pick(["datasetId"]),
      ),
      query: Schemas_DeleteDatasetRequest.mapFields(
        FxStruct_pick(["clientToken", "workspaceName"]),
      ),
    },
    input: Schemas_DeleteDatasetRequest,
    output: Schemas_DeleteDatasetResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const deleteGatewayOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteGateway",
    method: "DELETE",
    path: "/20200301/gateways/:gatewayId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteGatewayRequest.mapFields(
        FxStruct_pick(["gatewayId"]),
      ),
    },
    input: Schemas_DeleteGatewayRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const deletePipelineOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeletePipeline",
    method: "DELETE",
    path: "/workspaces/:workspaceName/pipelines/:pipelineName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePipelineRequest.mapFields(
        FxStruct_pick(["pipelineName", "workspaceName"]),
      ),
    },
    input: Schemas_DeletePipelineRequest,
    output: Schemas_DeletePipelineResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const deletePortalOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "DeletePortal",
    method: "DELETE",
    path: "/portals/:portalId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeletePortalRequest.mapFields(
        FxStruct_pick(["portalId"]),
      ),
      query: Schemas_DeletePortalRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeletePortalRequest,
    output: Schemas_DeletePortalResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const deleteProjectOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "DeleteProject",
    method: "DELETE",
    path: "/projects/:projectId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteProjectRequest.mapFields(
        FxStruct_pick(["projectId"]),
      ),
      query: Schemas_DeleteProjectRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteProjectRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const deleteTaskOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteTask",
    method: "DELETE",
    path: "/workspaces/:workspaceName/tasks/:taskName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteTaskRequest.mapFields(
        FxStruct_pick(["workspaceName", "taskName"]),
      ),
    },
    input: Schemas_DeleteTaskRequest,
    output: Schemas_DeleteTaskResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const deleteTimeSeriesOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteTimeSeries",
    method: "POST",
    path: "/timeseries/delete",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DeleteTimeSeriesRequest.mapFields(
        FxStruct_pick(["assetId", "alias", "workspaceName", "propertyId"]),
      ),
      payload: Schemas_DeleteTimeSeriesRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteTimeSeriesRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const deleteWorkspaceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteWorkspace",
    method: "DELETE",
    path: "/workspaces/:workspaceName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteWorkspaceRequest.mapFields(
        FxStruct_pick(["workspaceName"]),
      ),
      query: Schemas_DeleteWorkspaceRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteWorkspaceRequest,
    output: Schemas_DeleteWorkspaceResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeAccessPolicyOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "DescribeAccessPolicy",
    method: "GET",
    path: "/access-policies/:accessPolicyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAccessPolicyRequest.mapFields(
        FxStruct_pick(["accessPolicyId"]),
      ),
    },
    input: Schemas_DescribeAccessPolicyRequest,
    output: Schemas_DescribeAccessPolicyResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeActionOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeAction",
    method: "GET",
    path: "/actions/:actionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeActionRequest.mapFields(
        FxStruct_pick(["actionId"]),
      ),
    },
    input: Schemas_DescribeActionRequest,
    output: Schemas_DescribeActionResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeApplicationOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeApplication",
    method: "GET",
    path: "/workspaces/:workspaceName/applications/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeApplicationRequest.mapFields(
        FxStruct_pick(["workspaceName", "id"]),
      ),
    },
    input: Schemas_DescribeApplicationRequest,
    output: Schemas_DescribeApplicationResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeAssetOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeAsset",
    method: "GET",
    path: "/assets/:assetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAssetRequest.mapFields(
        FxStruct_pick(["assetId"]),
      ),
      query: Schemas_DescribeAssetRequest.mapFields(
        FxStruct_pick(["excludeProperties"]),
      ),
    },
    input: Schemas_DescribeAssetRequest,
    output: Schemas_DescribeAssetResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeAssetCompositeModelOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeAssetCompositeModel",
    method: "GET",
    path: "/assets/:assetId/composite-models/:assetCompositeModelId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAssetCompositeModelRequest.mapFields(
        FxStruct_pick(["assetId", "assetCompositeModelId"]),
      ),
    },
    input: Schemas_DescribeAssetCompositeModelRequest,
    output: Schemas_DescribeAssetCompositeModelResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeAssetModelOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeAssetModel",
    method: "GET",
    path: "/asset-models/:assetModelId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAssetModelRequest.mapFields(
        FxStruct_pick(["assetModelId"]),
      ),
      query: Schemas_DescribeAssetModelRequest.mapFields(
        FxStruct_pick(["assetModelVersion", "excludeProperties"]),
      ),
    },
    input: Schemas_DescribeAssetModelRequest,
    output: Schemas_DescribeAssetModelResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeAssetModelCompositeModelOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeAssetModelCompositeModel",
    method: "GET",
    path: "/asset-models/:assetModelId/composite-models/:assetModelCompositeModelId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAssetModelCompositeModelRequest.mapFields(
        FxStruct_pick(["assetModelCompositeModelId", "assetModelId"]),
      ),
      query: Schemas_DescribeAssetModelCompositeModelRequest.mapFields(
        FxStruct_pick(["assetModelVersion"]),
      ),
    },
    input: Schemas_DescribeAssetModelCompositeModelRequest,
    output: Schemas_DescribeAssetModelCompositeModelResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeAssetModelInterfaceRelationshipOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeAssetModelInterfaceRelationship",
    method: "GET",
    path: "/asset-models/:assetModelId/interface/:interfaceAssetModelId/asset-model-interface-relationship",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAssetModelInterfaceRelationshipRequest.mapFields(
        FxStruct_pick(["interfaceAssetModelId", "assetModelId"]),
      ),
    },
    input: Schemas_DescribeAssetModelInterfaceRelationshipRequest,
    output: Schemas_DescribeAssetModelInterfaceRelationshipResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeAssetPropertyOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeAssetProperty",
    method: "GET",
    path: "/assets/:assetId/properties/:propertyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAssetPropertyRequest.mapFields(
        FxStruct_pick(["assetId", "propertyId"]),
      ),
    },
    input: Schemas_DescribeAssetPropertyRequest,
    output: Schemas_DescribeAssetPropertyResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeBulkImportJobOperation = () =>
  ({
    hostPrefix: "data.",
    name: "DescribeBulkImportJob",
    method: "GET",
    path: "/jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeBulkImportJobRequest.mapFields(
        FxStruct_pick(["jobId"]),
      ),
      query: Schemas_DescribeBulkImportJobRequest.mapFields(
        FxStruct_pick(["workspaceName"]),
      ),
    },
    input: Schemas_DescribeBulkImportJobRequest,
    output: Schemas_DescribeBulkImportJobResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeComputationModelOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeComputationModel",
    method: "GET",
    path: "/computation-models/:computationModelId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeComputationModelRequest.mapFields(
        FxStruct_pick(["computationModelId"]),
      ),
      query: Schemas_DescribeComputationModelRequest.mapFields(
        FxStruct_pick(["computationModelVersion"]),
      ),
    },
    input: Schemas_DescribeComputationModelRequest,
    output: Schemas_DescribeComputationModelResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeComputationModelExecutionSummaryOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeComputationModelExecutionSummary",
    method: "GET",
    path: "/computation-models/:computationModelId/execution-summary",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeComputationModelExecutionSummaryRequest.mapFields(
        FxStruct_pick(["computationModelId"]),
      ),
      query: Schemas_DescribeComputationModelExecutionSummaryRequest.mapFields(
        FxStruct_pick(["resolveToResourceId", "resolveToResourceType"]),
      ),
    },
    input: Schemas_DescribeComputationModelExecutionSummaryRequest,
    output: Schemas_DescribeComputationModelExecutionSummaryResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeDashboardOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "DescribeDashboard",
    method: "GET",
    path: "/dashboards/:dashboardId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDashboardRequest.mapFields(
        FxStruct_pick(["dashboardId"]),
      ),
    },
    input: Schemas_DescribeDashboardRequest,
    output: Schemas_DescribeDashboardResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeDatasetOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeDataset",
    method: "GET",
    path: "/datasets/:datasetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDatasetRequest.mapFields(
        FxStruct_pick(["datasetId"]),
      ),
      query: Schemas_DescribeDatasetRequest.mapFields(
        FxStruct_pick(["datasetVersion", "workspaceName"]),
      ),
    },
    input: Schemas_DescribeDatasetRequest,
    output: Schemas_DescribeDatasetResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeDatasetExportJobOperation = () =>
  ({
    hostPrefix: "data.",
    name: "DescribeDatasetExportJob",
    method: "GET",
    path: "/workspaces/:workspaceName/dataset-export-jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDatasetExportJobRequest.mapFields(
        FxStruct_pick(["jobId", "workspaceName"]),
      ),
    },
    input: Schemas_DescribeDatasetExportJobRequest,
    output: Schemas_DescribeDatasetExportJobResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeDefaultEncryptionConfigurationOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeDefaultEncryptionConfiguration",
    method: "GET",
    path: "/configuration/account/encryption",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DescribeDefaultEncryptionConfigurationRequest,
    output: Schemas_DescribeDefaultEncryptionConfigurationResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeEnrichmentJobOperation = () =>
  ({
    hostPrefix: "data.",
    name: "DescribeEnrichmentJob",
    method: "GET",
    path: "/workspaces/:workspaceName/enrichment-jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeEnrichmentJobRequest.mapFields(
        FxStruct_pick(["jobId", "workspaceName"]),
      ),
    },
    input: Schemas_DescribeEnrichmentJobRequest,
    output: Schemas_DescribeEnrichmentJobResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeExecutionOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeExecution",
    method: "GET",
    path: "/executions/:executionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeExecutionRequest.mapFields(
        FxStruct_pick(["executionId"]),
      ),
    },
    input: Schemas_DescribeExecutionRequest,
    output: Schemas_DescribeExecutionResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeGatewayOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeGateway",
    method: "GET",
    path: "/20200301/gateways/:gatewayId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeGatewayRequest.mapFields(
        FxStruct_pick(["gatewayId"]),
      ),
    },
    input: Schemas_DescribeGatewayRequest,
    output: Schemas_DescribeGatewayResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeGatewayCapabilityConfigurationOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeGatewayCapabilityConfiguration",
    method: "GET",
    path: "/20200301/gateways/:gatewayId/capability/:capabilityNamespace",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeGatewayCapabilityConfigurationRequest.mapFields(
        FxStruct_pick(["capabilityNamespace", "gatewayId"]),
      ),
    },
    input: Schemas_DescribeGatewayCapabilityConfigurationRequest,
    output: Schemas_DescribeGatewayCapabilityConfigurationResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeLoggingOptionsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeLoggingOptions",
    method: "GET",
    path: "/logging",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeLoggingOptionsRequest.mapFields(
        FxStruct_pick(["workspaceName"]),
      ),
    },
    input: Schemas_DescribeLoggingOptionsRequest,
    output: Schemas_DescribeLoggingOptionsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describePipelineOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribePipeline",
    method: "GET",
    path: "/workspaces/:workspaceName/pipelines/:pipelineName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribePipelineRequest.mapFields(
        FxStruct_pick(["pipelineName", "workspaceName"]),
      ),
      query: Schemas_DescribePipelineRequest.mapFields(
        FxStruct_pick(["pipelineVersion"]),
      ).pipe(
        FxSchema_encodeKeys({
          pipelineVersion: "version",
        }),
      ),
    },
    input: Schemas_DescribePipelineRequest,
    output: Schemas_DescribePipelineResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describePipelineExecutionOperation = () =>
  ({
    hostPrefix: "data.",
    name: "DescribePipelineExecution",
    method: "GET",
    path: "/workspaces/:workspaceName/pipelines/:pipelineName/executions/:pipelineExecutionId",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribePipelineExecutionRequest.mapFields(
        FxStruct_pick(["pipelineName", "pipelineExecutionId", "workspaceName"]),
      ),
      query: Schemas_DescribePipelineExecutionRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_DescribePipelineExecutionRequest,
    output: Schemas_DescribePipelineExecutionResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describePortalOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "DescribePortal",
    method: "GET",
    path: "/portals/:portalId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribePortalRequest.mapFields(
        FxStruct_pick(["portalId"]),
      ),
    },
    input: Schemas_DescribePortalRequest,
    output: Schemas_DescribePortalResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeProjectOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "DescribeProject",
    method: "GET",
    path: "/projects/:projectId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeProjectRequest.mapFields(
        FxStruct_pick(["projectId"]),
      ),
    },
    input: Schemas_DescribeProjectRequest,
    output: Schemas_DescribeProjectResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeQueryOperation = () =>
  ({
    hostPrefix: "data.",
    name: "DescribeQuery",
    method: "GET",
    path: "/workspaces/:workspaceName/queries/:queryId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeQueryRequest.mapFields(
        FxStruct_pick(["workspaceName", "queryId"]),
      ),
    },
    input: Schemas_DescribeQueryRequest,
    output: Schemas_DescribeQueryResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeSearchOperation = () =>
  ({
    hostPrefix: "data.",
    name: "DescribeSearch",
    method: "GET",
    path: "/workspaces/:workspaceName/searches/:searchId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeSearchRequest.mapFields(
        FxStruct_pick(["searchId", "workspaceName"]),
      ),
    },
    input: Schemas_DescribeSearchRequest,
    output: Schemas_DescribeSearchResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeStorageConfigurationOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeStorageConfiguration",
    method: "GET",
    path: "/configuration/account/storage",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DescribeStorageConfigurationRequest,
    output: Schemas_DescribeStorageConfigurationResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeTaskOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeTask",
    method: "GET",
    path: "/workspaces/:workspaceName/tasks/:taskName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeTaskRequest.mapFields(
        FxStruct_pick(["workspaceName", "taskName"]),
      ),
      query: Schemas_DescribeTaskRequest.mapFields(
        FxStruct_pick(["taskVersion"]),
      ).pipe(
        FxSchema_encodeKeys({
          taskVersion: "version",
        }),
      ),
    },
    input: Schemas_DescribeTaskRequest,
    output: Schemas_DescribeTaskResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeTimeSeriesOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeTimeSeries",
    method: "GET",
    path: "/timeseries/describe",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeTimeSeriesRequest.mapFields(
        FxStruct_pick(["assetId", "alias", "workspaceName", "propertyId"]),
      ),
    },
    input: Schemas_DescribeTimeSeriesRequest,
    output: Schemas_DescribeTimeSeriesResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const describeWorkspaceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DescribeWorkspace",
    method: "GET",
    path: "/workspaces/:workspaceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeWorkspaceRequest.mapFields(
        FxStruct_pick(["workspaceName"]),
      ),
    },
    input: Schemas_DescribeWorkspaceRequest,
    output: Schemas_DescribeWorkspaceResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const disassociateAssetsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DisassociateAssets",
    method: "POST",
    path: "/assets/:assetId/disassociate",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateAssetsRequest.mapFields(
        FxStruct_pick(["assetId"]),
      ),
      payload: Schemas_DisassociateAssetsRequest.mapFields(
        FxStruct_pick(["hierarchyId", "clientToken", "childAssetId"]),
      ),
    },
    input: Schemas_DisassociateAssetsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const disassociateTimeSeriesFromAssetPropertyOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DisassociateTimeSeriesFromAssetProperty",
    method: "POST",
    path: "/timeseries/disassociate",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DisassociateTimeSeriesFromAssetPropertyRequest.mapFields(
        FxStruct_pick(["assetId", "alias", "propertyId"]),
      ),
      payload: Schemas_DisassociateTimeSeriesFromAssetPropertyRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DisassociateTimeSeriesFromAssetPropertyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const executeActionOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ExecuteAction",
    method: "POST",
    path: "/actions",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_ExecuteActionRequest.mapFields(
        FxStruct_pick([
          "actionPayload",
          "actionDefinitionId",
          "clientToken",
          "resolveTo",
          "targetResource",
        ]),
      ),
    },
    input: Schemas_ExecuteActionRequest,
    output: Schemas_ExecuteActionResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const executeQueryOperation = () =>
  ({
    hostPrefix: "data.",
    name: "ExecuteQuery",
    method: "POST",
    path: "/queries/execution",
    idempotencyTokens: ["clientToken"],
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ExecuteQueryRequest.mapFields(
        FxStruct_pick([
          "queryStatement",
          "nextToken",
          "maxResults",
          "clientToken",
        ]),
      ),
    },
    input: Schemas_ExecuteQueryRequest,
    output: Schemas_ExecuteQueryResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorQueryTimeoutException,
      ioTSiteWiseErrorServiceUnavailableException,
      ioTSiteWiseErrorThrottlingException,
      ioTSiteWiseErrorValidationException,
    ],
  }) as const;

const getAssetPropertyAggregatesOperation = () =>
  ({
    hostPrefix: "data.",
    name: "GetAssetPropertyAggregates",
    method: "GET",
    path: "/properties/aggregates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetAssetPropertyAggregatesRequest.mapFields(
        FxStruct_pick([
          "aggregateTypes",
          "endDate",
          "assetId",
          "nextToken",
          "maxResults",
          "propertyAlias",
          "qualities",
          "timeOrdering",
          "propertyId",
          "resolution",
          "startDate",
        ]),
      ),
    },
    input: Schemas_GetAssetPropertyAggregatesRequest,
    output: Schemas_GetAssetPropertyAggregatesResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorServiceUnavailableException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const getAssetPropertyValueOperation = () =>
  ({
    hostPrefix: "data.",
    name: "GetAssetPropertyValue",
    method: "GET",
    path: "/properties/latest",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetAssetPropertyValueRequest.mapFields(
        FxStruct_pick(["assetId", "propertyAlias", "propertyId"]),
      ),
    },
    input: Schemas_GetAssetPropertyValueRequest,
    output: Schemas_GetAssetPropertyValueResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorServiceUnavailableException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const getAssetPropertyValueHistoryOperation = () =>
  ({
    hostPrefix: "data.",
    name: "GetAssetPropertyValueHistory",
    method: "GET",
    path: "/properties/history",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetAssetPropertyValueHistoryRequest.mapFields(
        FxStruct_pick([
          "endDate",
          "assetId",
          "nextToken",
          "maxResults",
          "propertyAlias",
          "qualities",
          "timeOrdering",
          "propertyId",
          "startDate",
        ]),
      ),
    },
    input: Schemas_GetAssetPropertyValueHistoryRequest,
    output: Schemas_GetAssetPropertyValueHistoryResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorServiceUnavailableException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const getCaptureDataOperation = () =>
  ({
    hostPrefix: "data.",
    name: "GetCaptureData",
    method: "POST",
    path: "/workspaces/:workspaceName/get-capture-data",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCaptureDataRequest.mapFields(
        FxStruct_pick(["workspaceName"]),
      ),
      payload: Schemas_GetCaptureDataRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "formatSettings",
          "timeSeriesId",
          "propertyAlias",
          "startTime",
          "endTime",
        ]),
      ),
    },
    input: Schemas_GetCaptureDataRequest,
    output: Schemas_GetCaptureDataResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const getInterpolatedAssetPropertyValuesOperation = () =>
  ({
    hostPrefix: "data.",
    name: "GetInterpolatedAssetPropertyValues",
    method: "GET",
    path: "/properties/interpolated",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetInterpolatedAssetPropertyValuesRequest.mapFields(
        FxStruct_pick([
          "startTimeOffsetInNanos",
          "endTimeInSeconds",
          "endTimeOffsetInNanos",
          "propertyAlias",
          "intervalWindowInSeconds",
          "type",
          "quality",
          "startTimeInSeconds",
          "assetId",
          "nextToken",
          "maxResults",
          "intervalInSeconds",
          "propertyId",
        ]),
      ),
    },
    input: Schemas_GetInterpolatedAssetPropertyValuesRequest,
    output: Schemas_GetInterpolatedAssetPropertyValuesResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorServiceUnavailableException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const getQueryResultsOperation = () =>
  ({
    hostPrefix: "data.",
    name: "GetQueryResults",
    method: "GET",
    path: "/workspaces/:workspaceName/queries/:queryId/results",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetQueryResultsRequest.mapFields(
        FxStruct_pick(["workspaceName", "queryId"]),
      ),
      query: Schemas_GetQueryResultsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_GetQueryResultsRequest,
    output: Schemas_GetQueryResultsResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const getSearchResultsOperation = () =>
  ({
    hostPrefix: "data.",
    name: "GetSearchResults",
    method: "GET",
    path: "/workspaces/:workspaceName/searches/:searchId/results",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSearchResultsRequest.mapFields(
        FxStruct_pick(["searchId", "workspaceName"]),
      ),
      query: Schemas_GetSearchResultsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_GetSearchResultsRequest,
    output: Schemas_GetSearchResultsResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const invokeAssistantOperation = () =>
  ({
    hostPrefix: "data.",
    name: "InvokeAssistant",
    method: "POST",
    path: "/assistant/invocation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_InvokeAssistantRequest.mapFields(
        FxStruct_pick(["conversationId", "enableTrace", "message"]),
      ),
    },
    input: Schemas_InvokeAssistantRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_InvokeAssistantResponse.mapFields(
          FxStruct_pick(["conversationId"]),
        ).pipe(
          FxSchema_encodeKeys({
            conversationId: "x-amz-iotsitewise-assistant-conversation-id",
          }),
        ),
      ),
    ),
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listAccessPoliciesOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "ListAccessPolicies",
    method: "GET",
    path: "/access-policies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAccessPoliciesRequest.mapFields(
        FxStruct_pick([
          "resourceId",
          "identityType",
          "identityId",
          "nextToken",
          "maxResults",
          "iamArn",
          "resourceType",
        ]),
      ),
    },
    input: Schemas_ListAccessPoliciesRequest,
    output: Schemas_ListAccessPoliciesResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listActionsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListActions",
    method: "GET",
    path: "/actions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListActionsRequest.mapFields(
        FxStruct_pick([
          "targetResourceId",
          "nextToken",
          "maxResults",
          "resolveToResourceId",
          "resolveToResourceType",
          "targetResourceType",
        ]),
      ),
    },
    input: Schemas_ListActionsRequest,
    output: Schemas_ListActionsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listApplicationsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListApplications",
    method: "GET",
    path: "/applications",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListApplicationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListApplicationsRequest,
    output: Schemas_ListApplicationsResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listAssetModelCompositeModelsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListAssetModelCompositeModels",
    method: "GET",
    path: "/asset-models/:assetModelId/composite-models",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAssetModelCompositeModelsRequest.mapFields(
        FxStruct_pick(["assetModelId"]),
      ),
      query: Schemas_ListAssetModelCompositeModelsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "assetModelVersion"]),
      ),
    },
    input: Schemas_ListAssetModelCompositeModelsRequest,
    output: Schemas_ListAssetModelCompositeModelsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listAssetModelPropertiesOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListAssetModelProperties",
    method: "GET",
    path: "/asset-models/:assetModelId/properties",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAssetModelPropertiesRequest.mapFields(
        FxStruct_pick(["assetModelId"]),
      ),
      query: Schemas_ListAssetModelPropertiesRequest.mapFields(
        FxStruct_pick([
          "filter",
          "nextToken",
          "maxResults",
          "assetModelVersion",
        ]),
      ),
    },
    input: Schemas_ListAssetModelPropertiesRequest,
    output: Schemas_ListAssetModelPropertiesResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listAssetModelsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListAssetModels",
    method: "GET",
    path: "/asset-models",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAssetModelsRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "assetModelVersion",
          "assetModelTypes",
        ]),
      ),
    },
    input: Schemas_ListAssetModelsRequest,
    output: Schemas_ListAssetModelsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listAssetPropertiesOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListAssetProperties",
    method: "GET",
    path: "/assets/:assetId/properties",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAssetPropertiesRequest.mapFields(
        FxStruct_pick(["assetId"]),
      ),
      query: Schemas_ListAssetPropertiesRequest.mapFields(
        FxStruct_pick(["filter", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAssetPropertiesRequest,
    output: Schemas_ListAssetPropertiesResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listAssetRelationshipsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListAssetRelationships",
    method: "GET",
    path: "/assets/:assetId/assetRelationships",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAssetRelationshipsRequest.mapFields(
        FxStruct_pick(["assetId"]),
      ),
      query: Schemas_ListAssetRelationshipsRequest.mapFields(
        FxStruct_pick(["traversalType", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAssetRelationshipsRequest,
    output: Schemas_ListAssetRelationshipsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listAssetsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListAssets",
    method: "GET",
    path: "/assets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAssetsRequest.mapFields(
        FxStruct_pick(["filter", "nextToken", "maxResults", "assetModelId"]),
      ),
    },
    input: Schemas_ListAssetsRequest,
    output: Schemas_ListAssetsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listAssociatedAssetsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListAssociatedAssets",
    method: "GET",
    path: "/assets/:assetId/hierarchies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAssociatedAssetsRequest.mapFields(
        FxStruct_pick(["assetId"]),
      ),
      query: Schemas_ListAssociatedAssetsRequest.mapFields(
        FxStruct_pick([
          "traversalDirection",
          "hierarchyId",
          "nextToken",
          "maxResults",
        ]),
      ),
    },
    input: Schemas_ListAssociatedAssetsRequest,
    output: Schemas_ListAssociatedAssetsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listBulkImportJobsOperation = () =>
  ({
    hostPrefix: "data.",
    name: "ListBulkImportJobs",
    method: "GET",
    path: "/jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListBulkImportJobsRequest.mapFields(
        FxStruct_pick(["filter", "nextToken", "maxResults", "workspaceName"]),
      ),
    },
    input: Schemas_ListBulkImportJobsRequest,
    output: Schemas_ListBulkImportJobsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listCompositionRelationshipsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListCompositionRelationships",
    method: "GET",
    path: "/asset-models/:assetModelId/composition-relationships",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCompositionRelationshipsRequest.mapFields(
        FxStruct_pick(["assetModelId"]),
      ),
      query: Schemas_ListCompositionRelationshipsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListCompositionRelationshipsRequest,
    output: Schemas_ListCompositionRelationshipsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listComputationModelDataBindingUsagesOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListComputationModelDataBindingUsages",
    method: "POST",
    path: "/computation-models/data-binding-usages",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListComputationModelDataBindingUsagesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "dataBindingValueFilter"]),
      ),
    },
    input: Schemas_ListComputationModelDataBindingUsagesRequest,
    output: Schemas_ListComputationModelDataBindingUsagesResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listComputationModelResolveToResourcesOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListComputationModelResolveToResources",
    method: "GET",
    path: "/computation-models/:computationModelId/resolve-to-resources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListComputationModelResolveToResourcesRequest.mapFields(
        FxStruct_pick(["computationModelId"]),
      ),
      query: Schemas_ListComputationModelResolveToResourcesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListComputationModelResolveToResourcesRequest,
    output: Schemas_ListComputationModelResolveToResourcesResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listComputationModelsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListComputationModels",
    method: "GET",
    path: "/computation-models",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListComputationModelsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "computationModelType"]),
      ),
    },
    input: Schemas_ListComputationModelsRequest,
    output: Schemas_ListComputationModelsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listDashboardsOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "ListDashboards",
    method: "GET",
    path: "/dashboards",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDashboardsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "projectId"]),
      ),
    },
    input: Schemas_ListDashboardsRequest,
    output: Schemas_ListDashboardsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listDatasetDataSegmentRelationshipsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListDatasetDataSegmentRelationships",
    method: "GET",
    path: "/datasets/:datasetId/data-segment-relationships",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDatasetDataSegmentRelationshipsRequest.mapFields(
        FxStruct_pick(["datasetId"]),
      ),
      query: Schemas_ListDatasetDataSegmentRelationshipsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "workspaceName"]),
      ),
    },
    input: Schemas_ListDatasetDataSegmentRelationshipsRequest,
    output: Schemas_ListDatasetDataSegmentRelationshipsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listDatasetDataSegmentsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListDatasetDataSegments",
    method: "GET",
    path: "/datasets/:datasetId/data-segments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDatasetDataSegmentsRequest.mapFields(
        FxStruct_pick(["datasetId"]),
      ),
      query: Schemas_ListDatasetDataSegmentsRequest.mapFields(
        FxStruct_pick([
          "datasetVersion",
          "maxResults",
          "nextToken",
          "workspaceName",
        ]),
      ),
    },
    input: Schemas_ListDatasetDataSegmentsRequest,
    output: Schemas_ListDatasetDataSegmentsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listDatasetExportJobsOperation = () =>
  ({
    hostPrefix: "data.",
    name: "ListDatasetExportJobs",
    method: "GET",
    path: "/workspaces/:workspaceName/dataset-export-jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDatasetExportJobsRequest.mapFields(
        FxStruct_pick(["workspaceName"]),
      ),
      query: Schemas_ListDatasetExportJobsRequest.mapFields(
        FxStruct_pick(["filter", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListDatasetExportJobsRequest,
    output: Schemas_ListDatasetExportJobsResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listDatasetsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListDatasets",
    method: "GET",
    path: "/datasets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDatasetsRequest.mapFields(
        FxStruct_pick([
          "sourceType",
          "nextToken",
          "maxResults",
          "workspaceName",
          "datasetType",
        ]),
      ),
    },
    input: Schemas_ListDatasetsRequest,
    output: Schemas_ListDatasetsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listEnrichmentJobsOperation = () =>
  ({
    hostPrefix: "data.",
    name: "ListEnrichmentJobs",
    method: "GET",
    path: "/workspaces/:workspaceName/enrichment-jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListEnrichmentJobsRequest.mapFields(
        FxStruct_pick(["workspaceName"]),
      ),
      query: Schemas_ListEnrichmentJobsRequest.mapFields(
        FxStruct_pick([
          "endDate",
          "maxResults",
          "nextToken",
          "propertyAlias",
          "timeSeriesId",
          "datasetId",
          "jobType",
          "startDate",
          "status",
        ]),
      ),
    },
    input: Schemas_ListEnrichmentJobsRequest,
    output: Schemas_ListEnrichmentJobsResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listExecutionsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListExecutions",
    method: "GET",
    path: "/executions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListExecutionsRequest.mapFields(
        FxStruct_pick([
          "targetResourceId",
          "actionType",
          "nextToken",
          "maxResults",
          "resolveToResourceId",
          "resolveToResourceType",
          "targetResourceType",
        ]),
      ),
    },
    input: Schemas_ListExecutionsRequest,
    output: Schemas_ListExecutionsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listGatewaysOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListGateways",
    method: "GET",
    path: "/20200301/gateways",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListGatewaysRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListGatewaysRequest,
    output: Schemas_ListGatewaysResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listInterfaceRelationshipsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListInterfaceRelationships",
    method: "GET",
    path: "/interface/:interfaceAssetModelId/asset-models",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListInterfaceRelationshipsRequest.mapFields(
        FxStruct_pick(["interfaceAssetModelId"]),
      ),
      query: Schemas_ListInterfaceRelationshipsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListInterfaceRelationshipsRequest,
    output: Schemas_ListInterfaceRelationshipsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listPipelineExecutionsOperation = () =>
  ({
    hostPrefix: "data.",
    name: "ListPipelineExecutions",
    method: "GET",
    path: "/workspaces/:workspaceName/pipelines/:pipelineName/executions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListPipelineExecutionsRequest.mapFields(
        FxStruct_pick(["pipelineName", "workspaceName"]),
      ),
      query: Schemas_ListPipelineExecutionsRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "state",
          "endTimeAfter",
          "endTimeBefore",
          "startTimeAfter",
          "startTimeBefore",
        ]),
      ),
    },
    input: Schemas_ListPipelineExecutionsRequest,
    output: Schemas_ListPipelineExecutionsResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listPipelinesOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListPipelines",
    method: "GET",
    path: "/workspaces/:workspaceName/pipelines",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListPipelinesRequest.mapFields(
        FxStruct_pick(["workspaceName"]),
      ),
      query: Schemas_ListPipelinesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPipelinesRequest,
    output: Schemas_ListPipelinesResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listPortalsOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "ListPortals",
    method: "GET",
    path: "/portals",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPortalsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPortalsRequest,
    output: Schemas_ListPortalsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listProjectAssetsOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "ListProjectAssets",
    method: "GET",
    path: "/projects/:projectId/assets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListProjectAssetsRequest.mapFields(
        FxStruct_pick(["projectId"]),
      ),
      query: Schemas_ListProjectAssetsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListProjectAssetsRequest,
    output: Schemas_ListProjectAssetsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listProjectsOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "ListProjects",
    method: "GET",
    path: "/projects",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListProjectsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "portalId"]),
      ),
    },
    input: Schemas_ListProjectsRequest,
    output: Schemas_ListProjectsResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listQueriesOperation = () =>
  ({
    hostPrefix: "data.",
    name: "ListQueries",
    method: "GET",
    path: "/workspaces/:workspaceName/queries",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListQueriesRequest.mapFields(
        FxStruct_pick(["workspaceName"]),
      ),
      query: Schemas_ListQueriesRequest.mapFields(
        FxStruct_pick(["filter", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListQueriesRequest,
    output: Schemas_ListQueriesResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listSearchesOperation = () =>
  ({
    hostPrefix: "data.",
    name: "ListSearches",
    method: "POST",
    path: "/workspaces/:workspaceName/searches/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSearchesRequest.mapFields(
        FxStruct_pick(["workspaceName"]),
      ),
      payload: Schemas_ListSearchesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "listSearchesFilters"]),
      ),
    },
    input: Schemas_ListSearchesRequest,
    output: Schemas_ListSearchesResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
      ioTSiteWiseErrorUnauthorizedException,
    ],
  }) as const;

const listTasksOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListTasks",
    method: "GET",
    path: "/workspaces/:workspaceName/tasks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTasksRequest.mapFields(
        FxStruct_pick(["workspaceName"]),
      ),
      query: Schemas_ListTasksRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListTasksRequest,
    output: Schemas_ListTasksResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listTimeSeriesOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListTimeSeries",
    method: "GET",
    path: "/timeseries",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTimeSeriesRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "assetId",
          "timeSeriesType",
          "workspaceName",
          "aliasPrefix",
        ]),
      ),
    },
    input: Schemas_ListTimeSeriesRequest,
    output: Schemas_ListTimeSeriesResponseContent,
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const listWorkspacesOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListWorkspaces",
    method: "GET",
    path: "/workspaces",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListWorkspacesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListWorkspacesRequest,
    output: Schemas_ListWorkspacesResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const putAssetModelInterfaceRelationshipOperation = () =>
  ({
    hostPrefix: "api.",
    name: "PutAssetModelInterfaceRelationship",
    method: "PUT",
    path: "/asset-models/:assetModelId/interface/:interfaceAssetModelId/asset-model-interface-relationship",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_PutAssetModelInterfaceRelationshipRequest.mapFields(
        FxStruct_pick(["interfaceAssetModelId", "assetModelId"]),
      ),
      payload: Schemas_PutAssetModelInterfaceRelationshipRequest.mapFields(
        FxStruct_pick(["propertyMappingConfiguration", "clientToken"]),
      ),
    },
    input: Schemas_PutAssetModelInterfaceRelationshipRequest,
    output: Schemas_PutAssetModelInterfaceRelationshipResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const putDefaultEncryptionConfigurationOperation = () =>
  ({
    hostPrefix: "api.",
    name: "PutDefaultEncryptionConfiguration",
    method: "POST",
    path: "/configuration/account/encryption",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutDefaultEncryptionConfigurationRequest.mapFields(
        FxStruct_pick(["encryptionType", "kmsKeyId"]),
      ),
    },
    input: Schemas_PutDefaultEncryptionConfigurationRequest,
    output: Schemas_PutDefaultEncryptionConfigurationResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const putLoggingOptionsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "PutLoggingOptions",
    method: "PUT",
    path: "/logging",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutLoggingOptionsRequest.mapFields(
        FxStruct_pick(["loggingOptions", "workspaceName"]),
      ),
    },
    input: Schemas_PutLoggingOptionsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const putStorageConfigurationOperation = () =>
  ({
    hostPrefix: "api.",
    name: "PutStorageConfiguration",
    method: "POST",
    path: "/configuration/account/storage",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutStorageConfigurationRequest.mapFields(
        FxStruct_pick([
          "warmTierRetentionPeriod",
          "disallowIngestNullNaN",
          "multiLayerStorage",
          "storageType",
          "disassociatedDataStorage",
          "retentionPeriod",
          "warmTier",
        ]),
      ),
    },
    input: Schemas_PutStorageConfigurationRequest,
    output: Schemas_PutStorageConfigurationResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceAlreadyExistsException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const startPipelineExecutionOperation = () =>
  ({
    hostPrefix: "data.",
    name: "StartPipelineExecution",
    method: "POST",
    path: "/workspaces/:workspaceName/pipelines/:pipelineName/executions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StartPipelineExecutionRequest.mapFields(
        FxStruct_pick(["pipelineName", "workspaceName"]),
      ),
      payload: Schemas_StartPipelineExecutionRequest.mapFields(
        FxStruct_pick([
          "executionEnvironmentVariableOverrides",
          "clientToken",
          "executionPriority",
          "executionMountOverrides",
        ]),
      ),
    },
    input: Schemas_StartPipelineExecutionRequest,
    output: Schemas_StartPipelineExecutionResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const startQueryOperation = () =>
  ({
    hostPrefix: "data.",
    name: "StartQuery",
    method: "POST",
    path: "/workspaces/:workspaceName/queries",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StartQueryRequest.mapFields(
        FxStruct_pick(["workspaceName"]),
      ),
      payload: Schemas_StartQueryRequest.mapFields(
        FxStruct_pick(["queryStatement", "clientToken"]),
      ),
    },
    input: Schemas_StartQueryRequest,
    output: Schemas_StartQueryResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const startSearchOperation = () =>
  ({
    hostPrefix: "data.",
    name: "StartSearch",
    method: "POST",
    path: "/workspaces/:workspaceName/searches",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StartSearchRequest.mapFields(
        FxStruct_pick(["workspaceName"]),
      ),
      payload: Schemas_StartSearchRequest.mapFields(
        FxStruct_pick([
          "queryStatement",
          "searchType",
          "clientToken",
          "groupId",
          "searchFilters",
        ]),
      ),
    },
    input: Schemas_StartSearchRequest,
    output: Schemas_StartSearchResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "TagResource",
    method: "POST",
    path: "/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
      ioTSiteWiseErrorTooManyTagsException,
      ioTSiteWiseErrorUnauthorizedException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UntagResource",
    method: "DELETE",
    path: "/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["tagKeys", "resourceArn"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
      ioTSiteWiseErrorUnauthorizedException,
    ],
  }) as const;

const updateAccessPolicyOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "UpdateAccessPolicy",
    method: "PUT",
    path: "/access-policies/:accessPolicyId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAccessPolicyRequest.mapFields(
        FxStruct_pick(["accessPolicyId"]),
      ),
      payload: Schemas_UpdateAccessPolicyRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "accessPolicyPermission",
          "accessPolicyIdentity",
          "accessPolicyResource",
        ]),
      ),
    },
    input: Schemas_UpdateAccessPolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const updateAssetOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdateAsset",
    method: "PUT",
    path: "/assets/:assetId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateAssetRequest.mapFields(FxStruct_pick(["assetId"])),
      payload: Schemas_UpdateAssetRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "assetName",
          "assetDescription",
          "assetExternalId",
        ]),
      ),
    },
    input: Schemas_UpdateAssetRequest,
    output: Schemas_UpdateAssetResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceAlreadyExistsException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const updateAssetModelOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdateAssetModel",
    method: "PUT",
    path: "/asset-models/:assetModelId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateAssetModelRequest.mapFields(
        FxStruct_pick(["assetModelId"]),
      ),
      headers: Schemas_UpdateAssetModelRequest.mapFields(
        FxStruct_pick(["matchForVersionType", "ifNoneMatch", "ifMatch"]),
      ).pipe(
        FxSchema_encodeKeys({
          matchForVersionType: "Match-For-Version-Type",
          ifNoneMatch: "If-None-Match",
          ifMatch: "If-Match",
        }),
      ),
      payload: Schemas_UpdateAssetModelRequest.mapFields(
        FxStruct_pick([
          "assetModelDescription",
          "assetModelExternalId",
          "assetModelProperties",
          "clientToken",
          "assetModelHierarchies",
          "assetModelCompositeModels",
          "assetModelName",
        ]),
      ),
    },
    input: Schemas_UpdateAssetModelRequest,
    output: Schemas_UpdateAssetModelResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorPreconditionFailedException,
      ioTSiteWiseErrorResourceAlreadyExistsException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const updateAssetModelCompositeModelOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdateAssetModelCompositeModel",
    method: "PUT",
    path: "/asset-models/:assetModelId/composite-models/:assetModelCompositeModelId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateAssetModelCompositeModelRequest.mapFields(
        FxStruct_pick(["assetModelCompositeModelId", "assetModelId"]),
      ),
      headers: Schemas_UpdateAssetModelCompositeModelRequest.mapFields(
        FxStruct_pick(["matchForVersionType", "ifNoneMatch", "ifMatch"]),
      ).pipe(
        FxSchema_encodeKeys({
          matchForVersionType: "Match-For-Version-Type",
          ifNoneMatch: "If-None-Match",
          ifMatch: "If-Match",
        }),
      ),
      payload: Schemas_UpdateAssetModelCompositeModelRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "assetModelCompositeModelProperties",
          "assetModelCompositeModelExternalId",
          "assetModelCompositeModelDescription",
          "assetModelCompositeModelName",
        ]),
      ),
    },
    input: Schemas_UpdateAssetModelCompositeModelRequest,
    output: Schemas_UpdateAssetModelCompositeModelResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorPreconditionFailedException,
      ioTSiteWiseErrorResourceAlreadyExistsException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const updateAssetPropertyOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdateAssetProperty",
    method: "PUT",
    path: "/assets/:assetId/properties/:propertyId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAssetPropertyRequest.mapFields(
        FxStruct_pick(["assetId", "propertyId"]),
      ),
      payload: Schemas_UpdateAssetPropertyRequest.mapFields(
        FxStruct_pick([
          "propertyUnit",
          "propertyNotificationState",
          "clientToken",
          "propertyAlias",
        ]),
      ),
    },
    input: Schemas_UpdateAssetPropertyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const updateComputationModelOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdateComputationModel",
    method: "POST",
    path: "/computation-models/:computationModelId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateComputationModelRequest.mapFields(
        FxStruct_pick(["computationModelId"]),
      ),
      payload: Schemas_UpdateComputationModelRequest.mapFields(
        FxStruct_pick([
          "computationModelDescription",
          "computationModelName",
          "computationModelConfiguration",
          "clientToken",
          "computationModelDataBinding",
        ]),
      ),
    },
    input: Schemas_UpdateComputationModelRequest,
    output: Schemas_UpdateComputationModelResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceAlreadyExistsException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const updateDashboardOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "UpdateDashboard",
    method: "PUT",
    path: "/dashboards/:dashboardId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDashboardRequest.mapFields(
        FxStruct_pick(["dashboardId"]),
      ),
      payload: Schemas_UpdateDashboardRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "dashboardDefinition",
          "dashboardDescription",
          "dashboardName",
        ]),
      ),
    },
    input: Schemas_UpdateDashboardRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const updateDatasetOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdateDataset",
    method: "PUT",
    path: "/datasets/:datasetId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateDatasetRequest.mapFields(
        FxStruct_pick(["datasetId"]),
      ),
      payload: Schemas_UpdateDatasetRequest.mapFields(
        FxStruct_pick([
          "datasetDescription",
          "metadata",
          "datasetConfig",
          "clientToken",
          "datasetName",
          "workspaceName",
          "datasetSource",
        ]),
      ),
    },
    input: Schemas_UpdateDatasetRequest,
    output: Schemas_UpdateDatasetResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceAlreadyExistsException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const updateGatewayOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdateGateway",
    method: "PUT",
    path: "/20200301/gateways/:gatewayId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateGatewayRequest.mapFields(
        FxStruct_pick(["gatewayId"]),
      ),
      payload: Schemas_UpdateGatewayRequest.mapFields(
        FxStruct_pick(["gatewayName"]),
      ),
    },
    input: Schemas_UpdateGatewayRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const updateGatewayCapabilityConfigurationOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdateGatewayCapabilityConfiguration",
    method: "POST",
    path: "/20200301/gateways/:gatewayId/capability",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_UpdateGatewayCapabilityConfigurationRequest.mapFields(
        FxStruct_pick(["gatewayId"]),
      ),
      payload: Schemas_UpdateGatewayCapabilityConfigurationRequest.mapFields(
        FxStruct_pick(["capabilityNamespace", "capabilityConfiguration"]),
      ),
    },
    input: Schemas_UpdateGatewayCapabilityConfigurationRequest,
    output: Schemas_UpdateGatewayCapabilityConfigurationResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const updatePipelineOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdatePipeline",
    method: "PUT",
    path: "/workspaces/:workspaceName/pipelines/:pipelineName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdatePipelineRequest.mapFields(
        FxStruct_pick(["pipelineName", "workspaceName"]),
      ),
      payload: Schemas_UpdatePipelineRequest.mapFields(
        FxStruct_pick(["computations", "environmentVariables", "description"]),
      ),
    },
    input: Schemas_UpdatePipelineRequest,
    output: Schemas_UpdatePipelineResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorLimitExceededException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const updatePortalOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "UpdatePortal",
    method: "PUT",
    path: "/portals/:portalId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdatePortalRequest.mapFields(
        FxStruct_pick(["portalId"]),
      ),
      payload: Schemas_UpdatePortalRequest.mapFields(
        FxStruct_pick([
          "portalType",
          "notificationSenderEmail",
          "portalName",
          "roleArn",
          "clientToken",
          "alarms",
          "portalContactEmail",
          "portalDescription",
          "portalTypeConfiguration",
          "portalLogoImage",
        ]),
      ),
    },
    input: Schemas_UpdatePortalRequest,
    output: Schemas_UpdatePortalResponseContent,
    errors: [
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const updateProjectOperation = () =>
  ({
    hostPrefix: "monitor.",
    name: "UpdateProject",
    method: "PUT",
    path: "/projects/:projectId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateProjectRequest.mapFields(
        FxStruct_pick(["projectId"]),
      ),
      payload: Schemas_UpdateProjectRequest.mapFields(
        FxStruct_pick(["clientToken", "projectDescription", "projectName"]),
      ),
    },
    input: Schemas_UpdateProjectRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const updateTaskOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdateTask",
    method: "PUT",
    path: "/workspaces/:workspaceName/tasks/:taskName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateTaskRequest.mapFields(
        FxStruct_pick(["workspaceName", "taskName"]),
      ),
      payload: Schemas_UpdateTaskRequest.mapFields(
        FxStruct_pick(["taskConfiguration", "description"]),
      ),
    },
    input: Schemas_UpdateTaskRequest,
    output: Schemas_UpdateTaskResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const updateWorkspaceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdateWorkspace",
    method: "PUT",
    path: "/workspaces/:workspaceName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateWorkspaceRequest.mapFields(
        FxStruct_pick(["workspaceName"]),
      ),
      payload: Schemas_UpdateWorkspaceRequest.mapFields(
        FxStruct_pick([
          "workspaceDescription",
          "clientToken",
          "encryptionConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateWorkspaceRequest,
    output: Schemas_UpdateWorkspaceResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

/** Associates a child asset with the given parent asset through a hierarchy defined in the parent asset's model. For more information, see Associating assets in the IoT SiteWise User Guide. Success means AWS accepted the request. */
export const makeAssociateAssets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(associateAssetsOperation()),
  );

/** Associates a time series (data stream) with an asset property. Success means AWS accepted the request. */
export const makeAssociateTimeSeriesToAssetProperty = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      associateTimeSeriesToAssetPropertyOperation(),
    ),
  );

/** Associates a batch of data segments with a curated dataset. Data segments are time-bounded slices of time series data selected from source session datasets. Data segments that belong to the same time series can't overlap in time, regardless of which dataset they belong to. */
export const makeBatchAssociateDataSegmentsToDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      batchAssociateDataSegmentsToDatasetOperation(),
    ),
  );

/** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. */
export const makeBatchAssociateProjectAssets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      batchAssociateProjectAssetsOperation(),
    ),
  );

/** Deletes a batch of data segments from a session dataset. Deleting a data segment deletes the underlying time series data for the segment's time range. */
export const makeBatchDeleteDatasetDataSegments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      batchDeleteDatasetDataSegmentsOperation(),
    ),
  );

/** Disassociates a batch of data segments from a curated dataset. Disassociating a data segment doesn't delete the underlying data in the source session dataset. */
export const makeBatchDisassociateDataSegmentsFromDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      batchDisassociateDataSegmentsFromDatasetOperation(),
    ),
  );

/** Disassociates a group (batch) of assets from an IoT SiteWise Monitor project. */
export const makeBatchDisassociateProjectAssets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      batchDisassociateProjectAssetsOperation(),
    ),
  );

/** Gets aggregated values (for example, average, minimum, and maximum) for one or more asset properties. For more information, see Querying aggregates in the IoT SiteWise User Guide. This call returns one page. Use batchGetAssetPropertyAggregatesPages to read subsequent pages. */
export const makeBatchGetAssetPropertyAggregates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      batchGetAssetPropertyAggregatesOperation(),
    ),
  );

/** Gets the current value for one or more asset properties. For more information, see Querying current values in the IoT SiteWise User Guide. This call returns one page. Use batchGetAssetPropertyValuePages to read subsequent pages. */
export const makeBatchGetAssetPropertyValue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      batchGetAssetPropertyValueOperation(),
    ),
  );

/** Gets the historical values for one or more asset properties. For more information, see Querying historical values in the IoT SiteWise User Guide. This call returns one page. Use batchGetAssetPropertyValueHistoryPages to read subsequent pages. */
export const makeBatchGetAssetPropertyValueHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      batchGetAssetPropertyValueHistoryOperation(),
    ),
  );

/** Sends a list of asset property values to IoT SiteWise. Each value is a timestamp-quality-value (TQV) data point. For more information, see Ingesting data using the API in the IoT SiteWise User Guide. */
export const makeBatchPutAssetPropertyValue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      batchPutAssetPropertyValueOperation(),
    ),
  );

/** Cancels a running or pending enrichment job. This is an idempotent operation—calling it multiple times with the same jobId is safe and returns the current status. */
export const makeCancelEnrichmentJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(cancelEnrichmentJobOperation()),
  );

/** Cancels a pipeline execution in the specified workspace. If the execution is not in a terminal state (such as NOT_STARTED or RUNNING), it transitions to CANCELLING and asynchronously to CANCELLED. This operation is idempotent: calling it on an execution that is already CANCELLING or CANCELLED returns success with the current state. Calling it on a terminal execution (SUCCEEDED or FAILED) returns a conflict error. You can optionally provide a reason; it is returned in the stateDetails field when you describe the execution. */
export const makeCancelPipelineExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(cancelPipelineExecutionOperation()),
  );

/** Cancels a running query. */
export const makeCancelQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(cancelQueryOperation()),
  );

/** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. */
export const makeCreateAccessPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createAccessPolicyOperation()),
  );

/** Creates a new application for the workspace and IdC application provided */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createApplicationOperation()),
  );

/** Creates an asset from an existing asset model. For more information, see Creating assets in the IoT SiteWise User Guide. */
export const makeCreateAsset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createAssetOperation()),
  );

/** Creates an asset model from specified property and hierarchy definitions. You create assets from asset models. With asset models, you can easily create assets of the same type that have standardized definitions. Each asset created from a model inherits the asset model's property and hierarchy definitions. For more information, see Defining asset models in the IoT SiteWise User Guide. */
export const makeCreateAssetModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createAssetModelOperation()),
  );

/** Creates a custom composite model from specified property and hierarchy definitions. There are two types of custom composite models, inline and component-model-based. */
export const makeCreateAssetModelCompositeModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      createAssetModelCompositeModelOperation(),
    ),
  );

/** Defines a job to ingest data to IoT SiteWise from Amazon S3. For more information, see Create a bulk import job (CLI) in the Amazon Simple Storage Service User Guide. */
export const makeCreateBulkImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createBulkImportJobOperation()),
  );

/** Create a computation model with a configuration and data binding. */
export const makeCreateComputationModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createComputationModelOperation()),
  );

/** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. */
export const makeCreateDashboard = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createDashboardOperation()),
  );

/** Creates a dataset. Session and curated datasets are created in a workspace. A session dataset contains data segments of time series data, and a curated dataset curates data segments selected from source session datasets. A dataset that connects to an external datasource is created outside of a workspace. */
export const makeCreateDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createDatasetOperation()),
  );

/** Starts an asynchronous job that exports dataset and time-series data from a workspace to Amazon S3. The operation returns a jobId immediately; poll DescribeDatasetExportJob to track progress and ListDatasetExportJobs to enumerate a workspace's jobs. */
export const makeCreateDatasetExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createDatasetExportJobOperation()),
  );

/** Creates an asynchronous enrichment job to analyze time-series sensor data. The operation returns immediately with job details while processing continues in the background. */
export const makeCreateEnrichmentJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createEnrichmentJobOperation()),
  );

/** Creates a gateway, which is a virtual or edge device that delivers industrial data streams from local servers to IoT SiteWise. For more information, see Ingesting data using a gateway in the IoT SiteWise User Guide. */
export const makeCreateGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createGatewayOperation()),
  );

/** Creates a new pipeline in the specified workspace. A pipeline defines a directed acyclic graph (DAG) of compute nodes, where each node references a task and can declare dependencies on other nodes. Cyclic dependencies are not allowed. Nodes without dependencies run in parallel, while nodes with dependencies wait for all upstream nodes to complete successfully before starting. */
export const makeCreatePipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createPipelineOperation()),
  );

/** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. */
export const makeCreatePortal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createPortalOperation()),
  );

/** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. */
export const makeCreateProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createProjectOperation()),
  );

/** Creates a new task in the specified workspace. A task defines a reusable containerized compute workload that can be referenced by one or more pipeline compute nodes. */
export const makeCreateTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createTaskOperation()),
  );

/** Creates a workspace in IoT SiteWise. A workspace isolates its resources, such as datasets, time series, pipelines, and tasks, and their data from other workspaces, and has its own quotas and throttling limits. You must specify an encryption configuration when you create a workspace. The operation returns immediately with the workspace in the CREATING state. Provisioning completes asynchronously, after which the workspace state is ACTIVE, or FAILED if provisioning doesn't complete. */
export const makeCreateWorkspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createWorkspaceOperation()),
  );

/** Deletes an access policy that grants the specified identity access to the specified IoT SiteWise Monitor resource. You can use this operation to revoke access to an IoT SiteWise Monitor resource. Success means AWS accepted the request. */
export const makeDeleteAccessPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteAccessPolicyOperation()),
  );

/** Deletes an application by ID Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteApplicationOperation()),
  );

/** Deletes an asset. This action can't be undone. For more information, see Deleting assets and models in the IoT SiteWise User Guide. */
export const makeDeleteAsset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteAssetOperation()),
  );

/** Deletes an asset model. This action can't be undone. You must delete all assets created from an asset model before you can delete the model. Also, you can't delete an asset model if a parent asset model exists that contains a property formula expression that depends on the asset model that you want to delete. For more information, see Deleting assets and models in the IoT SiteWise User Guide. */
export const makeDeleteAssetModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteAssetModelOperation()),
  );

/** Deletes a composite model. This action can't be undone. You must delete all assets created from a composite model before you can delete the model. Also, you can't delete a composite model if a parent asset model exists that contains a property formula expression that depends on the asset model that you want to delete. For more information, see Deleting assets and models in the IoT SiteWise User Guide. */
export const makeDeleteAssetModelCompositeModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      deleteAssetModelCompositeModelOperation(),
    ),
  );

/** Deletes an interface relationship between an asset model and an interface asset model. */
export const makeDeleteAssetModelInterfaceRelationship = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      deleteAssetModelInterfaceRelationshipOperation(),
    ),
  );

/** Deletes a computation model. This action can't be undone. */
export const makeDeleteComputationModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteComputationModelOperation()),
  );

/** Deletes a dashboard from IoT SiteWise Monitor. Success means AWS accepted the request. */
export const makeDeleteDashboard = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteDashboardOperation()),
  );

/** Deletes a dataset. This can't be undone. Deleting a session dataset also deletes the underlying time series data in the session. You can't delete a session dataset while a curated dataset references its data segments. First delete the curated dataset or disassociate the data segments. Deleting a curated dataset doesn't delete the underlying data in the source session datasets. */
export const makeDeleteDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteDatasetOperation()),
  );

/** Deletes a gateway from IoT SiteWise. When you delete a gateway, some of the gateway's files remain in your gateway's file system. Success means AWS accepted the request. */
export const makeDeleteGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteGatewayOperation()),
  );

/** Deletes a pipeline from the specified workspace. A pipeline cannot be deleted if it has any active executions. Wait for all executions to complete before attempting to delete the pipeline, or use CancelPipelineExecution to stop a running execution. */
export const makeDeletePipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deletePipelineOperation()),
  );

/** Deletes a portal from IoT SiteWise Monitor. */
export const makeDeletePortal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deletePortalOperation()),
  );

/** Deletes a project from IoT SiteWise Monitor. Success means AWS accepted the request. */
export const makeDeleteProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteProjectOperation()),
  );

/** Deletes a task from the specified workspace. A task cannot be deleted if it is currently referenced by any existing pipeline. Remove the task from all pipelines before attempting to delete it. */
export const makeDeleteTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteTaskOperation()),
  );

/** Deletes a time series (data stream). If you delete a time series that's associated with an asset property, the asset property still exists, but the time series will no longer be associated with this asset property. You can't delete a time series until all of its data segments have been deleted from session datasets. Success means AWS accepted the request. */
export const makeDeleteTimeSeries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteTimeSeriesOperation()),
  );

/** Deletes a workspace. Before you delete a workspace, you must delete all resources contained in or associated with the workspace, such as datasets, time series, pipelines, and tasks. */
export const makeDeleteWorkspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteWorkspaceOperation()),
  );

/** Describes an access policy, which specifies an identity's access to an IoT SiteWise Monitor portal or project. */
export const makeDescribeAccessPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeAccessPolicyOperation()),
  );

/** Retrieves information about an action. */
export const makeDescribeAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeActionOperation()),
  );

/** Retrieves Application details based on the ID */
export const makeDescribeApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeApplicationOperation()),
  );

/** Retrieves information about an asset. */
export const makeDescribeAsset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeAssetOperation()),
  );

/** Retrieves information about an asset composite model (also known as an asset component). An AssetCompositeModel is an instance of an AssetModelCompositeModel. If you want to see information about the model this is based on, call DescribeAssetModelCompositeModel. */
export const makeDescribeAssetCompositeModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      describeAssetCompositeModelOperation(),
    ),
  );

/** Retrieves information about an asset model. This includes details about the asset model's properties, hierarchies, composite models, and any interface relationships if the asset model implements interfaces. */
export const makeDescribeAssetModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeAssetModelOperation()),
  );

/** Retrieves information about an asset model composite model (also known as an asset model component). For more information, see Custom composite models (Components) in the IoT SiteWise User Guide. */
export const makeDescribeAssetModelCompositeModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      describeAssetModelCompositeModelOperation(),
    ),
  );

/** Retrieves information about an interface relationship between an asset model and an interface asset model. */
export const makeDescribeAssetModelInterfaceRelationship = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      describeAssetModelInterfaceRelationshipOperation(),
    ),
  );

/** Retrieves information about an asset property. */
export const makeDescribeAssetProperty = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeAssetPropertyOperation()),
  );

/** Retrieves information about a bulk import job request. For more information, see Describe a bulk import job (CLI) in the Amazon Simple Storage Service User Guide. */
export const makeDescribeBulkImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeBulkImportJobOperation()),
  );

/** Retrieves information about a computation model. */
export const makeDescribeComputationModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeComputationModelOperation()),
  );

/** Retrieves information about the execution summary of a computation model. */
export const makeDescribeComputationModelExecutionSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      describeComputationModelExecutionSummaryOperation(),
    ),
  );

/** Retrieves information about a dashboard. */
export const makeDescribeDashboard = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeDashboardOperation()),
  );

/** Retrieves information about a dataset. */
export const makeDescribeDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeDatasetOperation()),
  );

/** Retrieves information about a dataset export job. */
export const makeDescribeDatasetExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeDatasetExportJobOperation()),
  );

/** Retrieves information about the default encryption configuration for the Amazon Web Services account in the default or specified Region. For more information, see Key management in the IoT SiteWise User Guide. */
export const makeDescribeDefaultEncryptionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      describeDefaultEncryptionConfigurationOperation(),
    ),
  );

/** Retrieves detailed information about a specific enrichment job, including its current status, configuration, and timestamps. */
export const makeDescribeEnrichmentJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeEnrichmentJobOperation()),
  );

/** Retrieves information about the execution. */
export const makeDescribeExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeExecutionOperation()),
  );

/** Retrieves information about a gateway. */
export const makeDescribeGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeGatewayOperation()),
  );

/** Each gateway capability defines data sources for a gateway. This is the namespace of the gateway capability. */
export const makeDescribeGatewayCapabilityConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      describeGatewayCapabilityConfigurationOperation(),
    ),
  );

/** Retrieves the current IoT SiteWise logging options. */
export const makeDescribeLoggingOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeLoggingOptionsOperation()),
  );

/** Retrieves detailed information about a specific pipeline in a workspace. */
export const makeDescribePipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describePipelineOperation()),
  );

/** Retrieves detailed information about a specific pipeline execution, including the overall execution status and the status of each individual compute node. Use this operation to monitor execution progress and inspect per-node results, environment variables, and error details. This call returns one page. Use describePipelineExecutionPages to read subsequent pages. */
export const makeDescribePipelineExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describePipelineExecutionOperation()),
  );

/** Retrieves information about a portal. */
export const makeDescribePortal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describePortalOperation()),
  );

/** Retrieves information about a project. */
export const makeDescribeProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeProjectOperation()),
  );

/** Retrieves information about a query, including its status. */
export const makeDescribeQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeQueryOperation()),
  );

/** Returns the current status and metadata of a single search, including the query that was submitted, the search type, and — when the search has failed — the reason. Use this to poll a search started with StartSearch until it reaches a terminal status (SUCCEEDED or FAILED). */
export const makeDescribeSearch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeSearchOperation()),
  );

/** Retrieves information about the storage configuration for IoT SiteWise. */
export const makeDescribeStorageConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      describeStorageConfigurationOperation(),
    ),
  );

/** Retrieves detailed information about a specific task in a workspace. */
export const makeDescribeTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeTaskOperation()),
  );

/** Retrieves information about a time series (data stream). */
export const makeDescribeTimeSeries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeTimeSeriesOperation()),
  );

/** Retrieves information about a workspace. */
export const makeDescribeWorkspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeWorkspaceOperation()),
  );

/** Disassociates a child asset from the given parent asset through a hierarchy defined in the parent asset's model. Success means AWS accepted the request. */
export const makeDisassociateAssets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(disassociateAssetsOperation()),
  );

/** Disassociates a time series (data stream) from an asset property. Success means AWS accepted the request. */
export const makeDisassociateTimeSeriesFromAssetProperty = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      disassociateTimeSeriesFromAssetPropertyOperation(),
    ),
  );

/** Executes an action on a target resource. */
export const makeExecuteAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(executeActionOperation()),
  );

/** Run SQL queries to retrieve metadata and time-series data from asset models, assets, measurements, metrics, transforms, and aggregates. This call returns one page. Use executeQueryPages to read subsequent pages. */
export const makeExecuteQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(executeQueryOperation()),
  );

/** Gets aggregated values for an asset property. For more information, see Querying aggregates in the IoT SiteWise User Guide. This call returns one page. Use getAssetPropertyAggregatesPages to read subsequent pages. */
export const makeGetAssetPropertyAggregates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      getAssetPropertyAggregatesOperation(),
    ),
  );

/** Gets an asset property's current value. For more information, see Querying current values in the IoT SiteWise User Guide. */
export const makeGetAssetPropertyValue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(getAssetPropertyValueOperation()),
  );

/** Gets the history of an asset property's values. For more information, see Querying historical values in the IoT SiteWise User Guide. This call returns one page. Use getAssetPropertyValueHistoryPages to read subsequent pages. */
export const makeGetAssetPropertyValueHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      getAssetPropertyValueHistoryOperation(),
    ),
  );

/** Retrieves video data for a specific time range. */
export const makeGetCaptureData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(getCaptureDataOperation()),
  );

/** Get interpolated values for an asset property for a specified time interval, during a period of time. If your time series is missing data points during the specified time interval, you can use interpolation to estimate the missing data. This call returns one page. Use getInterpolatedAssetPropertyValuesPages to read subsequent pages. */
export const makeGetInterpolatedAssetPropertyValues = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      getInterpolatedAssetPropertyValuesOperation(),
    ),
  );

/** Retrieves the paginated results of a query. Returns empty rows if the query is not yet complete. This call returns one page. Use getQueryResultsPages to read subsequent pages. */
export const makeGetQueryResults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(getQueryResultsOperation()),
  );

/** Retrieves the ranked results of a search, ordered by descending relevance score. Results are available only after the search has reached the SUCCEEDED status. Calling this on a search that exists but has not yet completed returns InvalidRequestException, while calling it on a search that does not exist returns ResourceNotFoundException. The response is paginated: when nextToken is present, pass it on a subsequent call to retrieve the next page. This call returns one page. Use getSearchResultsPages to read subsequent pages. */
export const makeGetSearchResults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(getSearchResultsOperation()),
  );

/** Invokes SiteWise Assistant to start or continue a conversation. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeAssistant = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(ioTSiteWiseService)(
        invokeAssistantOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("accessDeniedException"),
            payload: awsJsonEventPayload(Schemas_AccessDeniedException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("conflictingOperationException"),
            payload: awsJsonEventPayload(Schemas_ConflictingOperationException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("internalFailureException"),
            payload: awsJsonEventPayload(Schemas_InternalFailureException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("invalidRequestException"),
            payload: awsJsonEventPayload(Schemas_InvalidRequestException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("limitExceededException"),
            payload: awsJsonEventPayload(Schemas_LimitExceededException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("output"),
            payload: awsJsonEventPayload(Schemas_InvocationOutput),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("resourceNotFoundException"),
            payload: awsJsonEventPayload(Schemas_ResourceNotFoundException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("throttlingException"),
            payload: awsJsonEventPayload(Schemas_ThrottlingException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("trace"),
            payload: awsJsonEventPayload(Schemas_Trace),
          }),
        ]).pipe(FxSchema_toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { body: response.body }),
      ),
    ),
  );

/** Retrieves a paginated list of access policies for an identity (an IAM Identity Center user, an IAM Identity Center group, or an IAM user) or an IoT SiteWise Monitor resource (a portal or project). This call returns one page. Use listAccessPoliciesPages to read subsequent pages. */
export const makeListAccessPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listAccessPoliciesOperation()),
  );

/** Retrieves a paginated list of actions for a specific target resource. This call returns one page. Use listActionsPages to read subsequent pages. */
export const makeListActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listActionsOperation()),
  );

/** Retrieves a paginated list of existing applications This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listApplicationsOperation()),
  );

/** Retrieves a paginated list of composite models associated with the asset model This call returns one page. Use listAssetModelCompositeModelsPages to read subsequent pages. */
export const makeListAssetModelCompositeModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      listAssetModelCompositeModelsOperation(),
    ),
  );

/** Retrieves a paginated list of properties associated with an asset model. If you update properties associated with the model before you finish listing all the properties, you need to start all over again. This call returns one page. Use listAssetModelPropertiesPages to read subsequent pages. */
export const makeListAssetModelProperties = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listAssetModelPropertiesOperation()),
  );

/** Retrieves a paginated list of summaries of all asset models. This call returns one page. Use listAssetModelsPages to read subsequent pages. */
export const makeListAssetModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listAssetModelsOperation()),
  );

/** Retrieves a paginated list of properties associated with an asset. If you update properties associated with the model before you finish listing all the properties, you need to start all over again. This call returns one page. Use listAssetPropertiesPages to read subsequent pages. */
export const makeListAssetProperties = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listAssetPropertiesOperation()),
  );

/** Retrieves a paginated list of asset relationships for an asset. You can use this operation to identify an asset's root asset and all associated assets between that asset and its root. This call returns one page. Use listAssetRelationshipsPages to read subsequent pages. */
export const makeListAssetRelationships = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listAssetRelationshipsOperation()),
  );

/** Retrieves a paginated list of asset summaries. This call returns one page. Use listAssetsPages to read subsequent pages. */
export const makeListAssets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listAssetsOperation()),
  );

/** Retrieves a paginated list of associated assets. This call returns one page. Use listAssociatedAssetsPages to read subsequent pages. */
export const makeListAssociatedAssets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listAssociatedAssetsOperation()),
  );

/** Retrieves a paginated list of bulk import job requests. For more information, see List bulk import jobs (CLI) in the IoT SiteWise User Guide. This call returns one page. Use listBulkImportJobsPages to read subsequent pages. */
export const makeListBulkImportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listBulkImportJobsOperation()),
  );

/** Retrieves a paginated list of composition relationships for an asset model of type COMPONENT_MODEL. This call returns one page. Use listCompositionRelationshipsPages to read subsequent pages. */
export const makeListCompositionRelationships = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      listCompositionRelationshipsOperation(),
    ),
  );

/** Lists all data binding usages for computation models. This allows to identify where specific data bindings are being utilized across the computation models. This track dependencies between data sources and computation models. This call returns one page. Use listComputationModelDataBindingUsagesPages to read subsequent pages. */
export const makeListComputationModelDataBindingUsages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      listComputationModelDataBindingUsagesOperation(),
    ),
  );

/** Lists all distinct resources that are resolved from the executed actions of the computation model. This call returns one page. Use listComputationModelResolveToResourcesPages to read subsequent pages. */
export const makeListComputationModelResolveToResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      listComputationModelResolveToResourcesOperation(),
    ),
  );

/** Retrieves a paginated list of summaries of all computation models. This call returns one page. Use listComputationModelsPages to read subsequent pages. */
export const makeListComputationModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listComputationModelsOperation()),
  );

/** Retrieves a paginated list of dashboards for an IoT SiteWise Monitor project. This call returns one page. Use listDashboardsPages to read subsequent pages. */
export const makeListDashboards = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listDashboardsOperation()),
  );

/** Retrieves a paginated list of data segment relationships for a session dataset. Use this operation to find the curated datasets that reference data segments of the specified session dataset. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listDatasetDataSegmentRelationshipsPages to read subsequent pages. */
export const makeListDatasetDataSegmentRelationships = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      listDatasetDataSegmentRelationshipsOperation(),
    ),
  );

/** Retrieves a paginated list of data segments associated with a dataset. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listDatasetDataSegmentsPages to read subsequent pages. */
export const makeListDatasetDataSegments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listDatasetDataSegmentsOperation()),
  );

/** Retrieves a paginated list of dataset export jobs for a workspace. This call returns one page. Use listDatasetExportJobsPages to read subsequent pages. */
export const makeListDatasetExportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listDatasetExportJobsOperation()),
  );

/** Retrieves a paginated list of datasets for a specific target resource. This call returns one page. Use listDatasetsPages to read subsequent pages. */
export const makeListDatasets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listDatasetsOperation()),
  );

/** Lists enrichment jobs within a workspace with optional filtering and pagination. Results are ordered by createdAt timestamp descending (newest first). This call returns one page. Use listEnrichmentJobsPages to read subsequent pages. */
export const makeListEnrichmentJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listEnrichmentJobsOperation()),
  );

/** Retrieves a paginated list of summaries of all executions. This call returns one page. Use listExecutionsPages to read subsequent pages. */
export const makeListExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listExecutionsOperation()),
  );

/** Retrieves a paginated list of gateways. This call returns one page. Use listGatewaysPages to read subsequent pages. */
export const makeListGateways = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listGatewaysOperation()),
  );

/** Retrieves a paginated list of asset models that have a specific interface asset model applied to them. This call returns one page. Use listInterfaceRelationshipsPages to read subsequent pages. */
export const makeListInterfaceRelationships = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      listInterfaceRelationshipsOperation(),
    ),
  );

/** Lists pipeline executions for a specific pipeline in a workspace. Supports filtering by state and time range. State can be combined with either startTime or endTime filters. Time range filters are grouped: use startTime filters (startTimeAfter, startTimeBefore) or endTime filters (endTimeAfter, endTimeBefore), but not both. Combining startTime and endTime filters returns an InvalidRequestException. Note: endTime filters only return executions in terminal states, as in-progress executions have no endTime. This call returns one page. Use listPipelineExecutionsPages to read subsequent pages. */
export const makeListPipelineExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listPipelineExecutionsOperation()),
  );

/** Lists pipelines in a workspace. To get complete details about a pipeline, use DescribePipeline. This call returns one page. Use listPipelinesPages to read subsequent pages. */
export const makeListPipelines = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listPipelinesOperation()),
  );

/** Retrieves a paginated list of IoT SiteWise Monitor portals. This call returns one page. Use listPortalsPages to read subsequent pages. */
export const makeListPortals = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listPortalsOperation()),
  );

/** Retrieves a paginated list of assets associated with an IoT SiteWise Monitor project. This call returns one page. Use listProjectAssetsPages to read subsequent pages. */
export const makeListProjectAssets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listProjectAssetsOperation()),
  );

/** Retrieves a paginated list of projects for an IoT SiteWise Monitor portal. This call returns one page. Use listProjectsPages to read subsequent pages. */
export const makeListProjects = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listProjectsOperation()),
  );

/** Retrieves a paginated list of queries for a workspace. This call returns one page. Use listQueriesPages to read subsequent pages. */
export const makeListQueries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listQueriesOperation()),
  );

/** Lists the searches in a workspace, most recently started first. Results can be narrowed with optional filters (status, search type, group, and started-at time range) and are paginated: when nextToken is present, pass it on a subsequent call to retrieve the next page. This call returns one page. Use listSearchesPages to read subsequent pages. */
export const makeListSearches = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listSearchesOperation()),
  );

/** Retrieves the list of tags for an IoT SiteWise resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listTagsForResourceOperation()),
  );

/** Lists tasks in a workspace. To get complete details about a task, use DescribeTask. This call returns one page. Use listTasksPages to read subsequent pages. */
export const makeListTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listTasksOperation()),
  );

/** Retrieves a paginated list of time series (data streams). This call returns one page. Use listTimeSeriesPages to read subsequent pages. */
export const makeListTimeSeries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listTimeSeriesOperation()),
  );

/** Retrieves a paginated list of workspaces. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listWorkspacesPages to read subsequent pages. */
export const makeListWorkspaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listWorkspacesOperation()),
  );

/** Creates or updates an interface relationship between an asset model and an interface asset model. This operation applies an interface to an asset model. */
export const makePutAssetModelInterfaceRelationship = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      putAssetModelInterfaceRelationshipOperation(),
    ),
  );

/** Sets the default encryption configuration for the Amazon Web Services account. For more information, see Key management in the IoT SiteWise User Guide. */
export const makePutDefaultEncryptionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      putDefaultEncryptionConfigurationOperation(),
    ),
  );

/** Sets logging options for IoT SiteWise. Success means AWS accepted the request. */
export const makePutLoggingOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(putLoggingOptionsOperation()),
  );

/** Configures storage settings for IoT SiteWise. */
export const makePutStorageConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(putStorageConfigurationOperation()),
  );

/** Starts execution of a pipeline in the specified workspace. Each compute node runs according to the DAG dependency order defined in the pipeline. Nodes without dependencies start immediately, while dependent nodes wait for all upstream nodes to complete successfully. */
export const makeStartPipelineExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(startPipelineExecutionOperation()),
  );

/** Starts an asynchronous SQL query against workspace telemetry, annotations, data segment, and dataset data. */
export const makeStartQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(startQueryOperation()),
  );

/** Starts an asynchronous search over the data in a workspace. The search runs in the background; the response returns immediately with a searchId and an initial status of QUEUED. Use DescribeSearch to poll for completion and GetSearchResults to retrieve the results once the search reaches SUCCEEDED. The request is idempotent on clientToken: repeating a call with the same token returns the original search instead of starting a new one. */
export const makeStartSearch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(startSearchOperation()),
  );

/** Adds tags to an IoT SiteWise resource. If a tag already exists for the resource, this operation updates the tag's value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(tagResourceOperation()),
  );

/** Removes a tag from an IoT SiteWise resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(untagResourceOperation()),
  );

/** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Success means AWS accepted the request. */
export const makeUpdateAccessPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateAccessPolicyOperation()),
  );

/** Updates an asset's name. For more information, see Updating assets and models in the IoT SiteWise User Guide. */
export const makeUpdateAsset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateAssetOperation()),
  );

/** Updates an asset model and all of the assets that were created from the model. Each asset created from the model inherits the updated asset model's property and hierarchy definitions. For more information, see Updating assets and models in the IoT SiteWise User Guide. */
export const makeUpdateAssetModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateAssetModelOperation()),
  );

/** Updates a composite model and all of the assets that were created from the model. Each asset created from the model inherits the updated asset model's property and hierarchy definitions. For more information, see Updating assets and models in the IoT SiteWise User Guide. */
export const makeUpdateAssetModelCompositeModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      updateAssetModelCompositeModelOperation(),
    ),
  );

/** Updates an asset property's alias and notification state. Success means AWS accepted the request. */
export const makeUpdateAssetProperty = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateAssetPropertyOperation()),
  );

/** Updates the computation model. */
export const makeUpdateComputationModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateComputationModelOperation()),
  );

/** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Success means AWS accepted the request. */
export const makeUpdateDashboard = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateDashboardOperation()),
  );

/** Updates a dataset. */
export const makeUpdateDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateDatasetOperation()),
  );

/** Updates a gateway's name. Success means AWS accepted the request. */
export const makeUpdateGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateGatewayOperation()),
  );

/** Updates a gateway capability configuration or defines a new capability configuration. Each gateway capability defines data sources for a gateway. */
export const makeUpdateGatewayCapabilityConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      updateGatewayCapabilityConfigurationOperation(),
    ),
  );

/** Updates an existing pipeline in the specified workspace. Only the fields provided in the request are updated; fields not included in the request are preserved unchanged. You can update the pipeline description, environment variables, and the list of compute nodes independently. */
export const makeUpdatePipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updatePipelineOperation()),
  );

/** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. */
export const makeUpdatePortal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updatePortalOperation()),
  );

/** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Success means AWS accepted the request. */
export const makeUpdateProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateProjectOperation()),
  );

/** Updates an existing task in the specified workspace. Only the fields provided in the request are updated; fields not included in the request are preserved unchanged. */
export const makeUpdateTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateTaskOperation()),
  );

/** Updates a workspace. You can update only workspaces in the ACTIVE or FAILED state. Fields that you omit from the request are left unchanged. To recover a workspace in the FAILED state, call this operation and supply its encryption configuration again. */
export const makeUpdateWorkspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateWorkspaceOperation()),
  );

/** The makeIoTSiteWiseClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIoTSiteWiseClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ioTSiteWiseService);
    const bindEventStreamResponseOperation =
      aws.bindEventStreamResponseOperation(ioTSiteWiseService);
    const bindOperationPages = aws.bindOperationPages(ioTSiteWiseService);
    const batchGetAssetPropertyAggregatesOperationDefinition =
      batchGetAssetPropertyAggregatesOperation();
    const batchGetAssetPropertyValueOperationDefinition =
      batchGetAssetPropertyValueOperation();
    const batchGetAssetPropertyValueHistoryOperationDefinition =
      batchGetAssetPropertyValueHistoryOperation();
    const describePipelineExecutionOperationDefinition =
      describePipelineExecutionOperation();
    const executeQueryOperationDefinition = executeQueryOperation();
    const getAssetPropertyAggregatesOperationDefinition =
      getAssetPropertyAggregatesOperation();
    const getAssetPropertyValueHistoryOperationDefinition =
      getAssetPropertyValueHistoryOperation();
    const getInterpolatedAssetPropertyValuesOperationDefinition =
      getInterpolatedAssetPropertyValuesOperation();
    const getQueryResultsOperationDefinition = getQueryResultsOperation();
    const getSearchResultsOperationDefinition = getSearchResultsOperation();
    const listAccessPoliciesOperationDefinition = listAccessPoliciesOperation();
    const listActionsOperationDefinition = listActionsOperation();
    const listApplicationsOperationDefinition = listApplicationsOperation();
    const listAssetModelCompositeModelsOperationDefinition =
      listAssetModelCompositeModelsOperation();
    const listAssetModelPropertiesOperationDefinition =
      listAssetModelPropertiesOperation();
    const listAssetModelsOperationDefinition = listAssetModelsOperation();
    const listAssetPropertiesOperationDefinition =
      listAssetPropertiesOperation();
    const listAssetRelationshipsOperationDefinition =
      listAssetRelationshipsOperation();
    const listAssetsOperationDefinition = listAssetsOperation();
    const listAssociatedAssetsOperationDefinition =
      listAssociatedAssetsOperation();
    const listBulkImportJobsOperationDefinition = listBulkImportJobsOperation();
    const listCompositionRelationshipsOperationDefinition =
      listCompositionRelationshipsOperation();
    const listComputationModelDataBindingUsagesOperationDefinition =
      listComputationModelDataBindingUsagesOperation();
    const listComputationModelResolveToResourcesOperationDefinition =
      listComputationModelResolveToResourcesOperation();
    const listComputationModelsOperationDefinition =
      listComputationModelsOperation();
    const listDashboardsOperationDefinition = listDashboardsOperation();
    const listDatasetDataSegmentRelationshipsOperationDefinition =
      listDatasetDataSegmentRelationshipsOperation();
    const listDatasetDataSegmentsOperationDefinition =
      listDatasetDataSegmentsOperation();
    const listDatasetExportJobsOperationDefinition =
      listDatasetExportJobsOperation();
    const listDatasetsOperationDefinition = listDatasetsOperation();
    const listEnrichmentJobsOperationDefinition = listEnrichmentJobsOperation();
    const listExecutionsOperationDefinition = listExecutionsOperation();
    const listGatewaysOperationDefinition = listGatewaysOperation();
    const listInterfaceRelationshipsOperationDefinition =
      listInterfaceRelationshipsOperation();
    const listPipelineExecutionsOperationDefinition =
      listPipelineExecutionsOperation();
    const listPipelinesOperationDefinition = listPipelinesOperation();
    const listPortalsOperationDefinition = listPortalsOperation();
    const listProjectAssetsOperationDefinition = listProjectAssetsOperation();
    const listProjectsOperationDefinition = listProjectsOperation();
    const listQueriesOperationDefinition = listQueriesOperation();
    const listSearchesOperationDefinition = listSearchesOperation();
    const listTasksOperationDefinition = listTasksOperation();
    const listTimeSeriesOperationDefinition = listTimeSeriesOperation();
    const listWorkspacesOperationDefinition = listWorkspacesOperation();
    return {
      /** Associates a child asset with the given parent asset through a hierarchy defined in the parent asset's model. For more information, see Associating assets in the IoT SiteWise User Guide. Success means AWS accepted the request. */
      associateAssets: bindOperation(associateAssetsOperation()),
      /** Associates a time series (data stream) with an asset property. Success means AWS accepted the request. */
      associateTimeSeriesToAssetProperty: bindOperation(
        associateTimeSeriesToAssetPropertyOperation(),
      ),
      /** Associates a batch of data segments with a curated dataset. Data segments are time-bounded slices of time series data selected from source session datasets. Data segments that belong to the same time series can't overlap in time, regardless of which dataset they belong to. */
      batchAssociateDataSegmentsToDataset: bindOperation(
        batchAssociateDataSegmentsToDatasetOperation(),
      ),
      /** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. */
      batchAssociateProjectAssets: bindOperation(
        batchAssociateProjectAssetsOperation(),
      ),
      /** Deletes a batch of data segments from a session dataset. Deleting a data segment deletes the underlying time series data for the segment's time range. */
      batchDeleteDatasetDataSegments: bindOperation(
        batchDeleteDatasetDataSegmentsOperation(),
      ),
      /** Disassociates a batch of data segments from a curated dataset. Disassociating a data segment doesn't delete the underlying data in the source session dataset. */
      batchDisassociateDataSegmentsFromDataset: bindOperation(
        batchDisassociateDataSegmentsFromDatasetOperation(),
      ),
      /** Disassociates a group (batch) of assets from an IoT SiteWise Monitor project. */
      batchDisassociateProjectAssets: bindOperation(
        batchDisassociateProjectAssetsOperation(),
      ),
      /** Gets aggregated values (for example, average, minimum, and maximum) for one or more asset properties. For more information, see Querying aggregates in the IoT SiteWise User Guide. This call returns one page. Use batchGetAssetPropertyAggregatesPages to read subsequent pages. */
      batchGetAssetPropertyAggregates: bindOperation(
        batchGetAssetPropertyAggregatesOperationDefinition,
      ),
      /** Gets the current value for one or more asset properties. For more information, see Querying current values in the IoT SiteWise User Guide. This call returns one page. Use batchGetAssetPropertyValuePages to read subsequent pages. */
      batchGetAssetPropertyValue: bindOperation(
        batchGetAssetPropertyValueOperationDefinition,
      ),
      /** Gets the historical values for one or more asset properties. For more information, see Querying historical values in the IoT SiteWise User Guide. This call returns one page. Use batchGetAssetPropertyValueHistoryPages to read subsequent pages. */
      batchGetAssetPropertyValueHistory: bindOperation(
        batchGetAssetPropertyValueHistoryOperationDefinition,
      ),
      /** Sends a list of asset property values to IoT SiteWise. Each value is a timestamp-quality-value (TQV) data point. For more information, see Ingesting data using the API in the IoT SiteWise User Guide. */
      batchPutAssetPropertyValue: bindOperation(
        batchPutAssetPropertyValueOperation(),
      ),
      /** Cancels a running or pending enrichment job. This is an idempotent operation—calling it multiple times with the same jobId is safe and returns the current status. */
      cancelEnrichmentJob: bindOperation(cancelEnrichmentJobOperation()),
      /** Cancels a pipeline execution in the specified workspace. If the execution is not in a terminal state (such as NOT_STARTED or RUNNING), it transitions to CANCELLING and asynchronously to CANCELLED. This operation is idempotent: calling it on an execution that is already CANCELLING or CANCELLED returns success with the current state. Calling it on a terminal execution (SUCCEEDED or FAILED) returns a conflict error. You can optionally provide a reason; it is returned in the stateDetails field when you describe the execution. */
      cancelPipelineExecution: bindOperation(
        cancelPipelineExecutionOperation(),
      ),
      /** Cancels a running query. */
      cancelQuery: bindOperation(cancelQueryOperation()),
      /** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. */
      createAccessPolicy: bindOperation(createAccessPolicyOperation()),
      /** Creates a new application for the workspace and IdC application provided */
      createApplication: bindOperation(createApplicationOperation()),
      /** Creates an asset from an existing asset model. For more information, see Creating assets in the IoT SiteWise User Guide. */
      createAsset: bindOperation(createAssetOperation()),
      /** Creates an asset model from specified property and hierarchy definitions. You create assets from asset models. With asset models, you can easily create assets of the same type that have standardized definitions. Each asset created from a model inherits the asset model's property and hierarchy definitions. For more information, see Defining asset models in the IoT SiteWise User Guide. */
      createAssetModel: bindOperation(createAssetModelOperation()),
      /** Creates a custom composite model from specified property and hierarchy definitions. There are two types of custom composite models, inline and component-model-based. */
      createAssetModelCompositeModel: bindOperation(
        createAssetModelCompositeModelOperation(),
      ),
      /** Defines a job to ingest data to IoT SiteWise from Amazon S3. For more information, see Create a bulk import job (CLI) in the Amazon Simple Storage Service User Guide. */
      createBulkImportJob: bindOperation(createBulkImportJobOperation()),
      /** Create a computation model with a configuration and data binding. */
      createComputationModel: bindOperation(createComputationModelOperation()),
      /** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. */
      createDashboard: bindOperation(createDashboardOperation()),
      /** Creates a dataset. Session and curated datasets are created in a workspace. A session dataset contains data segments of time series data, and a curated dataset curates data segments selected from source session datasets. A dataset that connects to an external datasource is created outside of a workspace. */
      createDataset: bindOperation(createDatasetOperation()),
      /** Starts an asynchronous job that exports dataset and time-series data from a workspace to Amazon S3. The operation returns a jobId immediately; poll DescribeDatasetExportJob to track progress and ListDatasetExportJobs to enumerate a workspace's jobs. */
      createDatasetExportJob: bindOperation(createDatasetExportJobOperation()),
      /** Creates an asynchronous enrichment job to analyze time-series sensor data. The operation returns immediately with job details while processing continues in the background. */
      createEnrichmentJob: bindOperation(createEnrichmentJobOperation()),
      /** Creates a gateway, which is a virtual or edge device that delivers industrial data streams from local servers to IoT SiteWise. For more information, see Ingesting data using a gateway in the IoT SiteWise User Guide. */
      createGateway: bindOperation(createGatewayOperation()),
      /** Creates a new pipeline in the specified workspace. A pipeline defines a directed acyclic graph (DAG) of compute nodes, where each node references a task and can declare dependencies on other nodes. Cyclic dependencies are not allowed. Nodes without dependencies run in parallel, while nodes with dependencies wait for all upstream nodes to complete successfully before starting. */
      createPipeline: bindOperation(createPipelineOperation()),
      /** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. */
      createPortal: bindOperation(createPortalOperation()),
      /** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. */
      createProject: bindOperation(createProjectOperation()),
      /** Creates a new task in the specified workspace. A task defines a reusable containerized compute workload that can be referenced by one or more pipeline compute nodes. */
      createTask: bindOperation(createTaskOperation()),
      /** Creates a workspace in IoT SiteWise. A workspace isolates its resources, such as datasets, time series, pipelines, and tasks, and their data from other workspaces, and has its own quotas and throttling limits. You must specify an encryption configuration when you create a workspace. The operation returns immediately with the workspace in the CREATING state. Provisioning completes asynchronously, after which the workspace state is ACTIVE, or FAILED if provisioning doesn't complete. */
      createWorkspace: bindOperation(createWorkspaceOperation()),
      /** Deletes an access policy that grants the specified identity access to the specified IoT SiteWise Monitor resource. You can use this operation to revoke access to an IoT SiteWise Monitor resource. Success means AWS accepted the request. */
      deleteAccessPolicy: bindOperation(deleteAccessPolicyOperation()),
      /** Deletes an application by ID Success means AWS accepted the request. */
      deleteApplication: bindOperation(deleteApplicationOperation()),
      /** Deletes an asset. This action can't be undone. For more information, see Deleting assets and models in the IoT SiteWise User Guide. */
      deleteAsset: bindOperation(deleteAssetOperation()),
      /** Deletes an asset model. This action can't be undone. You must delete all assets created from an asset model before you can delete the model. Also, you can't delete an asset model if a parent asset model exists that contains a property formula expression that depends on the asset model that you want to delete. For more information, see Deleting assets and models in the IoT SiteWise User Guide. */
      deleteAssetModel: bindOperation(deleteAssetModelOperation()),
      /** Deletes a composite model. This action can't be undone. You must delete all assets created from a composite model before you can delete the model. Also, you can't delete a composite model if a parent asset model exists that contains a property formula expression that depends on the asset model that you want to delete. For more information, see Deleting assets and models in the IoT SiteWise User Guide. */
      deleteAssetModelCompositeModel: bindOperation(
        deleteAssetModelCompositeModelOperation(),
      ),
      /** Deletes an interface relationship between an asset model and an interface asset model. */
      deleteAssetModelInterfaceRelationship: bindOperation(
        deleteAssetModelInterfaceRelationshipOperation(),
      ),
      /** Deletes a computation model. This action can't be undone. */
      deleteComputationModel: bindOperation(deleteComputationModelOperation()),
      /** Deletes a dashboard from IoT SiteWise Monitor. Success means AWS accepted the request. */
      deleteDashboard: bindOperation(deleteDashboardOperation()),
      /** Deletes a dataset. This can't be undone. Deleting a session dataset also deletes the underlying time series data in the session. You can't delete a session dataset while a curated dataset references its data segments. First delete the curated dataset or disassociate the data segments. Deleting a curated dataset doesn't delete the underlying data in the source session datasets. */
      deleteDataset: bindOperation(deleteDatasetOperation()),
      /** Deletes a gateway from IoT SiteWise. When you delete a gateway, some of the gateway's files remain in your gateway's file system. Success means AWS accepted the request. */
      deleteGateway: bindOperation(deleteGatewayOperation()),
      /** Deletes a pipeline from the specified workspace. A pipeline cannot be deleted if it has any active executions. Wait for all executions to complete before attempting to delete the pipeline, or use CancelPipelineExecution to stop a running execution. */
      deletePipeline: bindOperation(deletePipelineOperation()),
      /** Deletes a portal from IoT SiteWise Monitor. */
      deletePortal: bindOperation(deletePortalOperation()),
      /** Deletes a project from IoT SiteWise Monitor. Success means AWS accepted the request. */
      deleteProject: bindOperation(deleteProjectOperation()),
      /** Deletes a task from the specified workspace. A task cannot be deleted if it is currently referenced by any existing pipeline. Remove the task from all pipelines before attempting to delete it. */
      deleteTask: bindOperation(deleteTaskOperation()),
      /** Deletes a time series (data stream). If you delete a time series that's associated with an asset property, the asset property still exists, but the time series will no longer be associated with this asset property. You can't delete a time series until all of its data segments have been deleted from session datasets. Success means AWS accepted the request. */
      deleteTimeSeries: bindOperation(deleteTimeSeriesOperation()),
      /** Deletes a workspace. Before you delete a workspace, you must delete all resources contained in or associated with the workspace, such as datasets, time series, pipelines, and tasks. */
      deleteWorkspace: bindOperation(deleteWorkspaceOperation()),
      /** Describes an access policy, which specifies an identity's access to an IoT SiteWise Monitor portal or project. */
      describeAccessPolicy: bindOperation(describeAccessPolicyOperation()),
      /** Retrieves information about an action. */
      describeAction: bindOperation(describeActionOperation()),
      /** Retrieves Application details based on the ID */
      describeApplication: bindOperation(describeApplicationOperation()),
      /** Retrieves information about an asset. */
      describeAsset: bindOperation(describeAssetOperation()),
      /** Retrieves information about an asset composite model (also known as an asset component). An AssetCompositeModel is an instance of an AssetModelCompositeModel. If you want to see information about the model this is based on, call DescribeAssetModelCompositeModel. */
      describeAssetCompositeModel: bindOperation(
        describeAssetCompositeModelOperation(),
      ),
      /** Retrieves information about an asset model. This includes details about the asset model's properties, hierarchies, composite models, and any interface relationships if the asset model implements interfaces. */
      describeAssetModel: bindOperation(describeAssetModelOperation()),
      /** Retrieves information about an asset model composite model (also known as an asset model component). For more information, see Custom composite models (Components) in the IoT SiteWise User Guide. */
      describeAssetModelCompositeModel: bindOperation(
        describeAssetModelCompositeModelOperation(),
      ),
      /** Retrieves information about an interface relationship between an asset model and an interface asset model. */
      describeAssetModelInterfaceRelationship: bindOperation(
        describeAssetModelInterfaceRelationshipOperation(),
      ),
      /** Retrieves information about an asset property. */
      describeAssetProperty: bindOperation(describeAssetPropertyOperation()),
      /** Retrieves information about a bulk import job request. For more information, see Describe a bulk import job (CLI) in the Amazon Simple Storage Service User Guide. */
      describeBulkImportJob: bindOperation(describeBulkImportJobOperation()),
      /** Retrieves information about a computation model. */
      describeComputationModel: bindOperation(
        describeComputationModelOperation(),
      ),
      /** Retrieves information about the execution summary of a computation model. */
      describeComputationModelExecutionSummary: bindOperation(
        describeComputationModelExecutionSummaryOperation(),
      ),
      /** Retrieves information about a dashboard. */
      describeDashboard: bindOperation(describeDashboardOperation()),
      /** Retrieves information about a dataset. */
      describeDataset: bindOperation(describeDatasetOperation()),
      /** Retrieves information about a dataset export job. */
      describeDatasetExportJob: bindOperation(
        describeDatasetExportJobOperation(),
      ),
      /** Retrieves information about the default encryption configuration for the Amazon Web Services account in the default or specified Region. For more information, see Key management in the IoT SiteWise User Guide. */
      describeDefaultEncryptionConfiguration: bindOperation(
        describeDefaultEncryptionConfigurationOperation(),
      ),
      /** Retrieves detailed information about a specific enrichment job, including its current status, configuration, and timestamps. */
      describeEnrichmentJob: bindOperation(describeEnrichmentJobOperation()),
      /** Retrieves information about the execution. */
      describeExecution: bindOperation(describeExecutionOperation()),
      /** Retrieves information about a gateway. */
      describeGateway: bindOperation(describeGatewayOperation()),
      /** Each gateway capability defines data sources for a gateway. This is the namespace of the gateway capability. */
      describeGatewayCapabilityConfiguration: bindOperation(
        describeGatewayCapabilityConfigurationOperation(),
      ),
      /** Retrieves the current IoT SiteWise logging options. */
      describeLoggingOptions: bindOperation(describeLoggingOptionsOperation()),
      /** Retrieves detailed information about a specific pipeline in a workspace. */
      describePipeline: bindOperation(describePipelineOperation()),
      /** Retrieves detailed information about a specific pipeline execution, including the overall execution status and the status of each individual compute node. Use this operation to monitor execution progress and inspect per-node results, environment variables, and error details. This call returns one page. Use describePipelineExecutionPages to read subsequent pages. */
      describePipelineExecution: bindOperation(
        describePipelineExecutionOperationDefinition,
      ),
      /** Retrieves information about a portal. */
      describePortal: bindOperation(describePortalOperation()),
      /** Retrieves information about a project. */
      describeProject: bindOperation(describeProjectOperation()),
      /** Retrieves information about a query, including its status. */
      describeQuery: bindOperation(describeQueryOperation()),
      /** Returns the current status and metadata of a single search, including the query that was submitted, the search type, and — when the search has failed — the reason. Use this to poll a search started with StartSearch until it reaches a terminal status (SUCCEEDED or FAILED). */
      describeSearch: bindOperation(describeSearchOperation()),
      /** Retrieves information about the storage configuration for IoT SiteWise. */
      describeStorageConfiguration: bindOperation(
        describeStorageConfigurationOperation(),
      ),
      /** Retrieves detailed information about a specific task in a workspace. */
      describeTask: bindOperation(describeTaskOperation()),
      /** Retrieves information about a time series (data stream). */
      describeTimeSeries: bindOperation(describeTimeSeriesOperation()),
      /** Retrieves information about a workspace. */
      describeWorkspace: bindOperation(describeWorkspaceOperation()),
      /** Disassociates a child asset from the given parent asset through a hierarchy defined in the parent asset's model. Success means AWS accepted the request. */
      disassociateAssets: bindOperation(disassociateAssetsOperation()),
      /** Disassociates a time series (data stream) from an asset property. Success means AWS accepted the request. */
      disassociateTimeSeriesFromAssetProperty: bindOperation(
        disassociateTimeSeriesFromAssetPropertyOperation(),
      ),
      /** Executes an action on a target resource. */
      executeAction: bindOperation(executeActionOperation()),
      /** Run SQL queries to retrieve metadata and time-series data from asset models, assets, measurements, metrics, transforms, and aggregates. This call returns one page. Use executeQueryPages to read subsequent pages. */
      executeQuery: bindOperation(executeQueryOperationDefinition),
      /** Gets aggregated values for an asset property. For more information, see Querying aggregates in the IoT SiteWise User Guide. This call returns one page. Use getAssetPropertyAggregatesPages to read subsequent pages. */
      getAssetPropertyAggregates: bindOperation(
        getAssetPropertyAggregatesOperationDefinition,
      ),
      /** Gets an asset property's current value. For more information, see Querying current values in the IoT SiteWise User Guide. */
      getAssetPropertyValue: bindOperation(getAssetPropertyValueOperation()),
      /** Gets the history of an asset property's values. For more information, see Querying historical values in the IoT SiteWise User Guide. This call returns one page. Use getAssetPropertyValueHistoryPages to read subsequent pages. */
      getAssetPropertyValueHistory: bindOperation(
        getAssetPropertyValueHistoryOperationDefinition,
      ),
      /** Retrieves video data for a specific time range. */
      getCaptureData: bindOperation(getCaptureDataOperation()),
      /** Get interpolated values for an asset property for a specified time interval, during a period of time. If your time series is missing data points during the specified time interval, you can use interpolation to estimate the missing data. This call returns one page. Use getInterpolatedAssetPropertyValuesPages to read subsequent pages. */
      getInterpolatedAssetPropertyValues: bindOperation(
        getInterpolatedAssetPropertyValuesOperationDefinition,
      ),
      /** Retrieves the paginated results of a query. Returns empty rows if the query is not yet complete. This call returns one page. Use getQueryResultsPages to read subsequent pages. */
      getQueryResults: bindOperation(getQueryResultsOperationDefinition),
      /** Retrieves the ranked results of a search, ordered by descending relevance score. Results are available only after the search has reached the SUCCEEDED status. Calling this on a search that exists but has not yet completed returns InvalidRequestException, while calling it on a search that does not exist returns ResourceNotFoundException. The response is paginated: when nextToken is present, pass it on a subsequent call to retrieve the next page. This call returns one page. Use getSearchResultsPages to read subsequent pages. */
      getSearchResults: bindOperation(getSearchResultsOperationDefinition),
      /** Invokes SiteWise Assistant to start or continue a conversation. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      invokeAssistant: FxFunction_flow(
        bindEventStreamResponseOperation(
          invokeAssistantOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("accessDeniedException"),
              payload: awsJsonEventPayload(Schemas_AccessDeniedException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("conflictingOperationException"),
              payload: awsJsonEventPayload(
                Schemas_ConflictingOperationException,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("internalFailureException"),
              payload: awsJsonEventPayload(Schemas_InternalFailureException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("invalidRequestException"),
              payload: awsJsonEventPayload(Schemas_InvalidRequestException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("limitExceededException"),
              payload: awsJsonEventPayload(Schemas_LimitExceededException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("output"),
              payload: awsJsonEventPayload(Schemas_InvocationOutput),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("resourceNotFoundException"),
              payload: awsJsonEventPayload(Schemas_ResourceNotFoundException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("throttlingException"),
              payload: awsJsonEventPayload(Schemas_ThrottlingException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("trace"),
              payload: awsJsonEventPayload(Schemas_Trace),
            }),
          ]).pipe(FxSchema_toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { body: response.body }),
        ),
      ),
      /** Retrieves a paginated list of access policies for an identity (an IAM Identity Center user, an IAM Identity Center group, or an IAM user) or an IoT SiteWise Monitor resource (a portal or project). This call returns one page. Use listAccessPoliciesPages to read subsequent pages. */
      listAccessPolicies: bindOperation(listAccessPoliciesOperationDefinition),
      /** Retrieves a paginated list of actions for a specific target resource. This call returns one page. Use listActionsPages to read subsequent pages. */
      listActions: bindOperation(listActionsOperationDefinition),
      /** Retrieves a paginated list of existing applications This call returns one page. Use listApplicationsPages to read subsequent pages. */
      listApplications: bindOperation(listApplicationsOperationDefinition),
      /** Retrieves a paginated list of composite models associated with the asset model This call returns one page. Use listAssetModelCompositeModelsPages to read subsequent pages. */
      listAssetModelCompositeModels: bindOperation(
        listAssetModelCompositeModelsOperationDefinition,
      ),
      /** Retrieves a paginated list of properties associated with an asset model. If you update properties associated with the model before you finish listing all the properties, you need to start all over again. This call returns one page. Use listAssetModelPropertiesPages to read subsequent pages. */
      listAssetModelProperties: bindOperation(
        listAssetModelPropertiesOperationDefinition,
      ),
      /** Retrieves a paginated list of summaries of all asset models. This call returns one page. Use listAssetModelsPages to read subsequent pages. */
      listAssetModels: bindOperation(listAssetModelsOperationDefinition),
      /** Retrieves a paginated list of properties associated with an asset. If you update properties associated with the model before you finish listing all the properties, you need to start all over again. This call returns one page. Use listAssetPropertiesPages to read subsequent pages. */
      listAssetProperties: bindOperation(
        listAssetPropertiesOperationDefinition,
      ),
      /** Retrieves a paginated list of asset relationships for an asset. You can use this operation to identify an asset's root asset and all associated assets between that asset and its root. This call returns one page. Use listAssetRelationshipsPages to read subsequent pages. */
      listAssetRelationships: bindOperation(
        listAssetRelationshipsOperationDefinition,
      ),
      /** Retrieves a paginated list of asset summaries. This call returns one page. Use listAssetsPages to read subsequent pages. */
      listAssets: bindOperation(listAssetsOperationDefinition),
      /** Retrieves a paginated list of associated assets. This call returns one page. Use listAssociatedAssetsPages to read subsequent pages. */
      listAssociatedAssets: bindOperation(
        listAssociatedAssetsOperationDefinition,
      ),
      /** Retrieves a paginated list of bulk import job requests. For more information, see List bulk import jobs (CLI) in the IoT SiteWise User Guide. This call returns one page. Use listBulkImportJobsPages to read subsequent pages. */
      listBulkImportJobs: bindOperation(listBulkImportJobsOperationDefinition),
      /** Retrieves a paginated list of composition relationships for an asset model of type COMPONENT_MODEL. This call returns one page. Use listCompositionRelationshipsPages to read subsequent pages. */
      listCompositionRelationships: bindOperation(
        listCompositionRelationshipsOperationDefinition,
      ),
      /** Lists all data binding usages for computation models. This allows to identify where specific data bindings are being utilized across the computation models. This track dependencies between data sources and computation models. This call returns one page. Use listComputationModelDataBindingUsagesPages to read subsequent pages. */
      listComputationModelDataBindingUsages: bindOperation(
        listComputationModelDataBindingUsagesOperationDefinition,
      ),
      /** Lists all distinct resources that are resolved from the executed actions of the computation model. This call returns one page. Use listComputationModelResolveToResourcesPages to read subsequent pages. */
      listComputationModelResolveToResources: bindOperation(
        listComputationModelResolveToResourcesOperationDefinition,
      ),
      /** Retrieves a paginated list of summaries of all computation models. This call returns one page. Use listComputationModelsPages to read subsequent pages. */
      listComputationModels: bindOperation(
        listComputationModelsOperationDefinition,
      ),
      /** Retrieves a paginated list of dashboards for an IoT SiteWise Monitor project. This call returns one page. Use listDashboardsPages to read subsequent pages. */
      listDashboards: bindOperation(listDashboardsOperationDefinition),
      /** Retrieves a paginated list of data segment relationships for a session dataset. Use this operation to find the curated datasets that reference data segments of the specified session dataset. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listDatasetDataSegmentRelationshipsPages to read subsequent pages. */
      listDatasetDataSegmentRelationships: bindOperation(
        listDatasetDataSegmentRelationshipsOperationDefinition,
      ),
      /** Retrieves a paginated list of data segments associated with a dataset. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listDatasetDataSegmentsPages to read subsequent pages. */
      listDatasetDataSegments: bindOperation(
        listDatasetDataSegmentsOperationDefinition,
      ),
      /** Retrieves a paginated list of dataset export jobs for a workspace. This call returns one page. Use listDatasetExportJobsPages to read subsequent pages. */
      listDatasetExportJobs: bindOperation(
        listDatasetExportJobsOperationDefinition,
      ),
      /** Retrieves a paginated list of datasets for a specific target resource. This call returns one page. Use listDatasetsPages to read subsequent pages. */
      listDatasets: bindOperation(listDatasetsOperationDefinition),
      /** Lists enrichment jobs within a workspace with optional filtering and pagination. Results are ordered by createdAt timestamp descending (newest first). This call returns one page. Use listEnrichmentJobsPages to read subsequent pages. */
      listEnrichmentJobs: bindOperation(listEnrichmentJobsOperationDefinition),
      /** Retrieves a paginated list of summaries of all executions. This call returns one page. Use listExecutionsPages to read subsequent pages. */
      listExecutions: bindOperation(listExecutionsOperationDefinition),
      /** Retrieves a paginated list of gateways. This call returns one page. Use listGatewaysPages to read subsequent pages. */
      listGateways: bindOperation(listGatewaysOperationDefinition),
      /** Retrieves a paginated list of asset models that have a specific interface asset model applied to them. This call returns one page. Use listInterfaceRelationshipsPages to read subsequent pages. */
      listInterfaceRelationships: bindOperation(
        listInterfaceRelationshipsOperationDefinition,
      ),
      /** Lists pipeline executions for a specific pipeline in a workspace. Supports filtering by state and time range. State can be combined with either startTime or endTime filters. Time range filters are grouped: use startTime filters (startTimeAfter, startTimeBefore) or endTime filters (endTimeAfter, endTimeBefore), but not both. Combining startTime and endTime filters returns an InvalidRequestException. Note: endTime filters only return executions in terminal states, as in-progress executions have no endTime. This call returns one page. Use listPipelineExecutionsPages to read subsequent pages. */
      listPipelineExecutions: bindOperation(
        listPipelineExecutionsOperationDefinition,
      ),
      /** Lists pipelines in a workspace. To get complete details about a pipeline, use DescribePipeline. This call returns one page. Use listPipelinesPages to read subsequent pages. */
      listPipelines: bindOperation(listPipelinesOperationDefinition),
      /** Retrieves a paginated list of IoT SiteWise Monitor portals. This call returns one page. Use listPortalsPages to read subsequent pages. */
      listPortals: bindOperation(listPortalsOperationDefinition),
      /** Retrieves a paginated list of assets associated with an IoT SiteWise Monitor project. This call returns one page. Use listProjectAssetsPages to read subsequent pages. */
      listProjectAssets: bindOperation(listProjectAssetsOperationDefinition),
      /** Retrieves a paginated list of projects for an IoT SiteWise Monitor portal. This call returns one page. Use listProjectsPages to read subsequent pages. */
      listProjects: bindOperation(listProjectsOperationDefinition),
      /** Retrieves a paginated list of queries for a workspace. This call returns one page. Use listQueriesPages to read subsequent pages. */
      listQueries: bindOperation(listQueriesOperationDefinition),
      /** Lists the searches in a workspace, most recently started first. Results can be narrowed with optional filters (status, search type, group, and started-at time range) and are paginated: when nextToken is present, pass it on a subsequent call to retrieve the next page. This call returns one page. Use listSearchesPages to read subsequent pages. */
      listSearches: bindOperation(listSearchesOperationDefinition),
      /** Retrieves the list of tags for an IoT SiteWise resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists tasks in a workspace. To get complete details about a task, use DescribeTask. This call returns one page. Use listTasksPages to read subsequent pages. */
      listTasks: bindOperation(listTasksOperationDefinition),
      /** Retrieves a paginated list of time series (data streams). This call returns one page. Use listTimeSeriesPages to read subsequent pages. */
      listTimeSeries: bindOperation(listTimeSeriesOperationDefinition),
      /** Retrieves a paginated list of workspaces. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listWorkspacesPages to read subsequent pages. */
      listWorkspaces: bindOperation(listWorkspacesOperationDefinition),
      /** Creates or updates an interface relationship between an asset model and an interface asset model. This operation applies an interface to an asset model. */
      putAssetModelInterfaceRelationship: bindOperation(
        putAssetModelInterfaceRelationshipOperation(),
      ),
      /** Sets the default encryption configuration for the Amazon Web Services account. For more information, see Key management in the IoT SiteWise User Guide. */
      putDefaultEncryptionConfiguration: bindOperation(
        putDefaultEncryptionConfigurationOperation(),
      ),
      /** Sets logging options for IoT SiteWise. Success means AWS accepted the request. */
      putLoggingOptions: bindOperation(putLoggingOptionsOperation()),
      /** Configures storage settings for IoT SiteWise. */
      putStorageConfiguration: bindOperation(
        putStorageConfigurationOperation(),
      ),
      /** Starts execution of a pipeline in the specified workspace. Each compute node runs according to the DAG dependency order defined in the pipeline. Nodes without dependencies start immediately, while dependent nodes wait for all upstream nodes to complete successfully. */
      startPipelineExecution: bindOperation(startPipelineExecutionOperation()),
      /** Starts an asynchronous SQL query against workspace telemetry, annotations, data segment, and dataset data. */
      startQuery: bindOperation(startQueryOperation()),
      /** Starts an asynchronous search over the data in a workspace. The search runs in the background; the response returns immediately with a searchId and an initial status of QUEUED. Use DescribeSearch to poll for completion and GetSearchResults to retrieve the results once the search reaches SUCCEEDED. The request is idempotent on clientToken: repeating a call with the same token returns the original search instead of starting a new one. */
      startSearch: bindOperation(startSearchOperation()),
      /** Adds tags to an IoT SiteWise resource. If a tag already exists for the resource, this operation updates the tag's value. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag from an IoT SiteWise resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Success means AWS accepted the request. */
      updateAccessPolicy: bindOperation(updateAccessPolicyOperation()),
      /** Updates an asset's name. For more information, see Updating assets and models in the IoT SiteWise User Guide. */
      updateAsset: bindOperation(updateAssetOperation()),
      /** Updates an asset model and all of the assets that were created from the model. Each asset created from the model inherits the updated asset model's property and hierarchy definitions. For more information, see Updating assets and models in the IoT SiteWise User Guide. */
      updateAssetModel: bindOperation(updateAssetModelOperation()),
      /** Updates a composite model and all of the assets that were created from the model. Each asset created from the model inherits the updated asset model's property and hierarchy definitions. For more information, see Updating assets and models in the IoT SiteWise User Guide. */
      updateAssetModelCompositeModel: bindOperation(
        updateAssetModelCompositeModelOperation(),
      ),
      /** Updates an asset property's alias and notification state. Success means AWS accepted the request. */
      updateAssetProperty: bindOperation(updateAssetPropertyOperation()),
      /** Updates the computation model. */
      updateComputationModel: bindOperation(updateComputationModelOperation()),
      /** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Success means AWS accepted the request. */
      updateDashboard: bindOperation(updateDashboardOperation()),
      /** Updates a dataset. */
      updateDataset: bindOperation(updateDatasetOperation()),
      /** Updates a gateway's name. Success means AWS accepted the request. */
      updateGateway: bindOperation(updateGatewayOperation()),
      /** Updates a gateway capability configuration or defines a new capability configuration. Each gateway capability defines data sources for a gateway. */
      updateGatewayCapabilityConfiguration: bindOperation(
        updateGatewayCapabilityConfigurationOperation(),
      ),
      /** Updates an existing pipeline in the specified workspace. Only the fields provided in the request are updated; fields not included in the request are preserved unchanged. You can update the pipeline description, environment variables, and the list of compute nodes independently. */
      updatePipeline: bindOperation(updatePipelineOperation()),
      /** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. */
      updatePortal: bindOperation(updatePortalOperation()),
      /** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Success means AWS accepted the request. */
      updateProject: bindOperation(updateProjectOperation()),
      /** Updates an existing task in the specified workspace. Only the fields provided in the request are updated; fields not included in the request are preserved unchanged. */
      updateTask: bindOperation(updateTaskOperation()),
      /** Updates a workspace. You can update only workspaces in the ACTIVE or FAILED state. Fields that you omit from the request are left unchanged. To recover a workspace in the FAILED state, call this operation and supply its encryption configuration again. */
      updateWorkspace: bindOperation(updateWorkspaceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      batchGetAssetPropertyAggregatesPages: bindOperationPages(
        batchGetAssetPropertyAggregatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      batchGetAssetPropertyValuePages: bindOperationPages(
        batchGetAssetPropertyValueOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      batchGetAssetPropertyValueHistoryPages: bindOperationPages(
        batchGetAssetPropertyValueHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describePipelineExecutionPages: bindOperationPages(
        describePipelineExecutionOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      executeQueryPages: bindOperationPages(executeQueryOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getAssetPropertyAggregatesPages: bindOperationPages(
        getAssetPropertyAggregatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getAssetPropertyValueHistoryPages: bindOperationPages(
        getAssetPropertyValueHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getInterpolatedAssetPropertyValuesPages: bindOperationPages(
        getInterpolatedAssetPropertyValuesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getQueryResultsPages: bindOperationPages(
        getQueryResultsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getSearchResultsPages: bindOperationPages(
        getSearchResultsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessPoliciesPages: bindOperationPages(
        listAccessPoliciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listActionsPages: bindOperationPages(listActionsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationsPages: bindOperationPages(
        listApplicationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssetModelCompositeModelsPages: bindOperationPages(
        listAssetModelCompositeModelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssetModelPropertiesPages: bindOperationPages(
        listAssetModelPropertiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssetModelsPages: bindOperationPages(
        listAssetModelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssetPropertiesPages: bindOperationPages(
        listAssetPropertiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssetRelationshipsPages: bindOperationPages(
        listAssetRelationshipsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssetsPages: bindOperationPages(listAssetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssociatedAssetsPages: bindOperationPages(
        listAssociatedAssetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBulkImportJobsPages: bindOperationPages(
        listBulkImportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCompositionRelationshipsPages: bindOperationPages(
        listCompositionRelationshipsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listComputationModelDataBindingUsagesPages: bindOperationPages(
        listComputationModelDataBindingUsagesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listComputationModelResolveToResourcesPages: bindOperationPages(
        listComputationModelResolveToResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listComputationModelsPages: bindOperationPages(
        listComputationModelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDashboardsPages: bindOperationPages(
        listDashboardsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatasetDataSegmentRelationshipsPages: bindOperationPages(
        listDatasetDataSegmentRelationshipsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatasetDataSegmentsPages: bindOperationPages(
        listDatasetDataSegmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatasetExportJobsPages: bindOperationPages(
        listDatasetExportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatasetsPages: bindOperationPages(listDatasetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnrichmentJobsPages: bindOperationPages(
        listEnrichmentJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExecutionsPages: bindOperationPages(
        listExecutionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGatewaysPages: bindOperationPages(listGatewaysOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInterfaceRelationshipsPages: bindOperationPages(
        listInterfaceRelationshipsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPipelineExecutionsPages: bindOperationPages(
        listPipelineExecutionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPipelinesPages: bindOperationPages(listPipelinesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPortalsPages: bindOperationPages(listPortalsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProjectAssetsPages: bindOperationPages(
        listProjectAssetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProjectsPages: bindOperationPages(listProjectsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listQueriesPages: bindOperationPages(listQueriesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSearchesPages: bindOperationPages(listSearchesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTasksPages: bindOperationPages(listTasksOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTimeSeriesPages: bindOperationPages(
        listTimeSeriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkspacesPages: bindOperationPages(
        listWorkspacesOperationDefinition,
      ),
    };
  },
);
