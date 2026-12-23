import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonEventPayload } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { flow } from "effect/Function";
import {
  Empty,
  StreamUint8Array,
  WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys,
  Literal,
  Struct,
  toCodecStringTree,
  toTaggedUnion,
  Union,
} from "effect/Schema";
import { assign, pick } from "effect/Struct";
import {
  AccessDeniedException,
  AssociateAssetsRequest,
  AssociateTimeSeriesToAssetPropertyRequest,
  BatchAssociateDataSegmentsToDatasetRequest,
  BatchAssociateDataSegmentsToDatasetResponseContent,
  BatchAssociateProjectAssetsRequest,
  BatchAssociateProjectAssetsResponseContent,
  BatchDeleteDatasetDataSegmentsRequest,
  BatchDeleteDatasetDataSegmentsResponseContent,
  BatchDisassociateDataSegmentsFromDatasetRequest,
  BatchDisassociateDataSegmentsFromDatasetResponseContent,
  BatchDisassociateProjectAssetsRequest,
  BatchDisassociateProjectAssetsResponseContent,
  BatchGetAssetPropertyAggregatesRequest,
  BatchGetAssetPropertyAggregatesResponseContent,
  BatchGetAssetPropertyValueHistoryRequest,
  BatchGetAssetPropertyValueHistoryResponseContent,
  BatchGetAssetPropertyValueRequest,
  BatchGetAssetPropertyValueResponseContent,
  BatchPutAssetPropertyValueRequest,
  BatchPutAssetPropertyValueResponseContent,
  CancelEnrichmentJobRequest,
  CancelEnrichmentJobResponseContent,
  CancelPipelineExecutionRequest,
  CancelPipelineExecutionResponseContent,
  CancelQueryRequest,
  CancelQueryResponseContent,
  ConflictingOperationException,
  CreateAccessPolicyRequest,
  CreateAccessPolicyResponseContent,
  CreateApplicationRequest,
  CreateApplicationResponseContent,
  CreateAssetModelCompositeModelRequest,
  CreateAssetModelCompositeModelResponseContent,
  CreateAssetModelRequest,
  CreateAssetModelResponseContent,
  CreateAssetRequest,
  CreateAssetResponseContent,
  CreateBulkImportJobRequest,
  CreateBulkImportJobResponseContent,
  CreateComputationModelRequest,
  CreateComputationModelResponseContent,
  CreateDashboardRequest,
  CreateDashboardResponseContent,
  CreateDatasetExportJobRequest,
  CreateDatasetExportJobResponseContent,
  CreateDatasetRequest,
  CreateDatasetResponseContent,
  CreateEnrichmentJobRequest,
  CreateEnrichmentJobResponseContent,
  CreateGatewayRequest,
  CreateGatewayResponseContent,
  CreatePipelineRequest,
  CreatePipelineResponseContent,
  CreatePortalRequest,
  CreatePortalResponseContent,
  CreateProjectRequest,
  CreateProjectResponseContent,
  CreateTaskRequest,
  CreateTaskResponseContent,
  CreateWorkspaceRequest,
  CreateWorkspaceResponseContent,
  DeleteAccessPolicyRequest,
  DeleteApplicationRequest,
  DeleteAssetModelCompositeModelRequest,
  DeleteAssetModelCompositeModelResponseContent,
  DeleteAssetModelInterfaceRelationshipRequest,
  DeleteAssetModelInterfaceRelationshipResponseContent,
  DeleteAssetModelRequest,
  DeleteAssetModelResponseContent,
  DeleteAssetRequest,
  DeleteAssetResponseContent,
  DeleteComputationModelRequest,
  DeleteComputationModelResponseContent,
  DeleteDashboardRequest,
  DeleteDatasetRequest,
  DeleteDatasetResponseContent,
  DeleteGatewayRequest,
  DeletePipelineExecutionArtifactsRequest,
  DeletePipelineExecutionArtifactsResponseContent,
  DeletePipelineRequest,
  DeletePipelineResponseContent,
  DeletePortalRequest,
  DeletePortalResponseContent,
  DeleteProjectRequest,
  DeleteTaskRequest,
  DeleteTaskResponseContent,
  DeleteTimeSeriesRequest,
  DeleteWorkspaceRequest,
  DeleteWorkspaceResponseContent,
  DescribeAccessPolicyRequest,
  DescribeAccessPolicyResponseContent,
  DescribeActionRequest,
  DescribeActionResponseContent,
  DescribeApplicationRequest,
  DescribeApplicationResponseContent,
  DescribeAssetCompositeModelRequest,
  DescribeAssetCompositeModelResponseContent,
  DescribeAssetModelCompositeModelRequest,
  DescribeAssetModelCompositeModelResponseContent,
  DescribeAssetModelInterfaceRelationshipRequest,
  DescribeAssetModelInterfaceRelationshipResponseContent,
  DescribeAssetModelRequest,
  DescribeAssetModelResponseContent,
  DescribeAssetPropertyRequest,
  DescribeAssetPropertyResponseContent,
  DescribeAssetRequest,
  DescribeAssetResponseContent,
  DescribeBulkImportJobRequest,
  DescribeBulkImportJobResponseContent,
  DescribeComputationModelExecutionSummaryRequest,
  DescribeComputationModelExecutionSummaryResponseContent,
  DescribeComputationModelRequest,
  DescribeComputationModelResponseContent,
  DescribeDashboardRequest,
  DescribeDashboardResponseContent,
  DescribeDatasetExportJobRequest,
  DescribeDatasetExportJobResponseContent,
  DescribeDatasetRequest,
  DescribeDatasetResponseContent,
  DescribeDefaultEncryptionConfigurationRequest,
  DescribeDefaultEncryptionConfigurationResponseContent,
  DescribeEnrichmentJobRequest,
  DescribeEnrichmentJobResponseContent,
  DescribeExecutionRequest,
  DescribeExecutionResponseContent,
  DescribeGatewayCapabilityConfigurationRequest,
  DescribeGatewayCapabilityConfigurationResponseContent,
  DescribeGatewayRequest,
  DescribeGatewayResponseContent,
  DescribeLoggingOptionsRequest,
  DescribeLoggingOptionsResponseContent,
  DescribePipelineExecutionRequest,
  DescribePipelineExecutionResponseContent,
  DescribePipelineRequest,
  DescribePipelineResponseContent,
  DescribePortalRequest,
  DescribePortalResponseContent,
  DescribeProjectRequest,
  DescribeProjectResponseContent,
  DescribeQueryRequest,
  DescribeQueryResponseContent,
  DescribeSearchRequest,
  DescribeSearchResponseContent,
  DescribeStorageConfigurationRequest,
  DescribeStorageConfigurationResponseContent,
  DescribeTaskRequest,
  DescribeTaskResponseContent,
  DescribeTimeSeriesRequest,
  DescribeTimeSeriesResponseContent,
  DescribeWorkspaceRequest,
  DescribeWorkspaceResponseContent,
  DisassociateAssetsRequest,
  DisassociateTimeSeriesFromAssetPropertyRequest,
  ExecuteActionRequest,
  ExecuteActionResponseContent,
  ExecuteQueryRequest,
  ExecuteQueryResponseContent,
  GetAssetPropertyAggregatesRequest,
  GetAssetPropertyAggregatesResponseContent,
  GetAssetPropertyValueHistoryRequest,
  GetAssetPropertyValueHistoryResponseContent,
  GetAssetPropertyValueRequest,
  GetAssetPropertyValueResponseContent,
  GetCaptureDataRequest,
  GetCaptureDataResponseContent,
  GetInterpolatedAssetPropertyValuesRequest,
  GetInterpolatedAssetPropertyValuesResponseContent,
  GetQueryResultsRequest,
  GetQueryResultsResponseContent,
  GetSearchResultsRequest,
  GetSearchResultsResponseContent,
  InternalFailureException,
  InvalidRequestException,
  InvocationOutput,
  InvokeAssistantRequest,
  InvokeAssistantResponse,
  LimitExceededException,
  ListAccessPoliciesRequest,
  ListAccessPoliciesResponseContent,
  ListActionsRequest,
  ListActionsResponseContent,
  ListApplicationsRequest,
  ListApplicationsResponseContent,
  ListAssetModelCompositeModelsRequest,
  ListAssetModelCompositeModelsResponseContent,
  ListAssetModelPropertiesRequest,
  ListAssetModelPropertiesResponseContent,
  ListAssetModelsRequest,
  ListAssetModelsResponseContent,
  ListAssetPropertiesRequest,
  ListAssetPropertiesResponseContent,
  ListAssetRelationshipsRequest,
  ListAssetRelationshipsResponseContent,
  ListAssetsRequest,
  ListAssetsResponseContent,
  ListAssociatedAssetsRequest,
  ListAssociatedAssetsResponseContent,
  ListBulkImportJobsRequest,
  ListBulkImportJobsResponseContent,
  ListCompositionRelationshipsRequest,
  ListCompositionRelationshipsResponseContent,
  ListComputationModelDataBindingUsagesRequest,
  ListComputationModelDataBindingUsagesResponseContent,
  ListComputationModelResolveToResourcesRequest,
  ListComputationModelResolveToResourcesResponseContent,
  ListComputationModelsRequest,
  ListComputationModelsResponseContent,
  ListDashboardsRequest,
  ListDashboardsResponseContent,
  ListDatasetDataSegmentRelationshipsRequest,
  ListDatasetDataSegmentRelationshipsResponseContent,
  ListDatasetDataSegmentsRequest,
  ListDatasetDataSegmentsResponseContent,
  ListDatasetExportJobsRequest,
  ListDatasetExportJobsResponseContent,
  ListDatasetsRequest,
  ListDatasetsResponseContent,
  ListEnrichmentJobsRequest,
  ListEnrichmentJobsResponseContent,
  ListExecutionsRequest,
  ListExecutionsResponseContent,
  ListGatewaysRequest,
  ListGatewaysResponseContent,
  ListInterfaceRelationshipsRequest,
  ListInterfaceRelationshipsResponseContent,
  ListPipelineExecutionsRequest,
  ListPipelineExecutionsResponseContent,
  ListPipelinesRequest,
  ListPipelinesResponseContent,
  ListPortalsRequest,
  ListPortalsResponseContent,
  ListProjectAssetsRequest,
  ListProjectAssetsResponseContent,
  ListProjectsRequest,
  ListProjectsResponseContent,
  ListQueriesRequest,
  ListQueriesResponseContent,
  ListSearchesRequest,
  ListSearchesResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListTasksRequest,
  ListTasksResponseContent,
  ListTimeSeriesRequest,
  ListTimeSeriesResponseContent,
  ListWorkspacesRequest,
  ListWorkspacesResponseContent,
  PreconditionFailedException,
  PutAssetModelInterfaceRelationshipRequest,
  PutAssetModelInterfaceRelationshipResponseContent,
  PutDefaultEncryptionConfigurationRequest,
  PutDefaultEncryptionConfigurationResponseContent,
  PutLoggingOptionsRequest,
  PutStorageConfigurationRequest,
  PutStorageConfigurationResponseContent,
  QueryTimeoutException,
  RedrivePipelineExecutionRequest,
  RedrivePipelineExecutionResponseContent,
  ResourceAlreadyExistsException,
  ResourceNotFoundException,
  ServiceUnavailableException,
  StartPipelineExecutionRequest,
  StartPipelineExecutionResponseContent,
  StartQueryRequest,
  StartQueryResponseContent,
  StartSearchRequest,
  StartSearchResponseContent,
  TagResourceRequest,
  ThrottlingException,
  TooManyTagsException,
  Trace,
  UnauthorizedException,
  UntagResourceRequest,
  UpdateAccessPolicyRequest,
  UpdateAssetModelCompositeModelRequest,
  UpdateAssetModelCompositeModelResponseContent,
  UpdateAssetModelRequest,
  UpdateAssetModelResponseContent,
  UpdateAssetPropertyRequest,
  UpdateAssetRequest,
  UpdateAssetResponseContent,
  UpdateComputationModelRequest,
  UpdateComputationModelResponseContent,
  UpdateDashboardRequest,
  UpdateDatasetRequest,
  UpdateDatasetResponseContent,
  UpdateGatewayCapabilityConfigurationRequest,
  UpdateGatewayCapabilityConfigurationResponseContent,
  UpdateGatewayRequest,
  UpdatePipelineRequest,
  UpdatePipelineResponseContent,
  UpdatePortalRequest,
  UpdatePortalResponseContent,
  UpdateProjectRequest,
  UpdateTaskRequest,
  UpdateTaskResponseContent,
  UpdateWorkspaceRequest,
  UpdateWorkspaceResponseContent,
  ValidationException,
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
  schema: ConflictingOperationException,
};

const ioTSiteWiseErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: InternalFailureException,
};

const ioTSiteWiseErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: InvalidRequestException,
};

const ioTSiteWiseErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const ioTSiteWiseErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: ResourceAlreadyExistsException,
};

const ioTSiteWiseErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const ioTSiteWiseErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const ioTSiteWiseErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: ServiceUnavailableException,
};

const ioTSiteWiseErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const ioTSiteWiseErrorPreconditionFailedException = {
  name: "PreconditionFailedException",
  retryable: null,
  schema: PreconditionFailedException,
};

const ioTSiteWiseErrorQueryTimeoutException = {
  name: "QueryTimeoutException",
  retryable: null,
  schema: QueryTimeoutException,
};

const ioTSiteWiseErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const ioTSiteWiseErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: UnauthorizedException,
};

const ioTSiteWiseErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: TooManyTagsException,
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
      params: AssociateAssetsRequest.mapFields(pick(["assetId"])),
      payload: AssociateAssetsRequest.mapFields(
        pick(["hierarchyId", "clientToken", "childAssetId"]),
      ),
    },
    input: AssociateAssetsRequest,
    output: Empty(200),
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
      query: AssociateTimeSeriesToAssetPropertyRequest.mapFields(
        pick(["assetId", "alias", "propertyId"]),
      ),
      payload: AssociateTimeSeriesToAssetPropertyRequest.mapFields(
        pick(["clientToken"]),
      ),
    },
    input: AssociateTimeSeriesToAssetPropertyRequest,
    output: Empty(200),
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
      params: BatchAssociateDataSegmentsToDatasetRequest.mapFields(
        pick(["datasetId"]),
      ),
      payload: BatchAssociateDataSegmentsToDatasetRequest.mapFields(
        pick(["associateDataSegmentEntries", "clientToken", "workspaceName"]),
      ),
    },
    input: BatchAssociateDataSegmentsToDatasetRequest,
    output: BatchAssociateDataSegmentsToDatasetResponseContent,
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
      params: BatchAssociateProjectAssetsRequest.mapFields(pick(["projectId"])),
      payload: BatchAssociateProjectAssetsRequest.mapFields(
        pick(["clientToken", "assetIds"]),
      ),
    },
    input: BatchAssociateProjectAssetsRequest,
    output: BatchAssociateProjectAssetsResponseContent,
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
      params: BatchDeleteDatasetDataSegmentsRequest.mapFields(
        pick(["datasetId"]),
      ),
      payload: BatchDeleteDatasetDataSegmentsRequest.mapFields(
        pick(["clientToken", "workspaceName", "deleteDataSegmentEntries"]),
      ),
    },
    input: BatchDeleteDatasetDataSegmentsRequest,
    output: BatchDeleteDatasetDataSegmentsResponseContent,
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
      params: BatchDisassociateDataSegmentsFromDatasetRequest.mapFields(
        pick(["datasetId"]),
      ),
      payload: BatchDisassociateDataSegmentsFromDatasetRequest.mapFields(
        pick([
          "disassociateDataSegmentEntries",
          "clientToken",
          "workspaceName",
        ]),
      ),
    },
    input: BatchDisassociateDataSegmentsFromDatasetRequest,
    output: BatchDisassociateDataSegmentsFromDatasetResponseContent,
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
      params: BatchDisassociateProjectAssetsRequest.mapFields(
        pick(["projectId"]),
      ),
      payload: BatchDisassociateProjectAssetsRequest.mapFields(
        pick(["clientToken", "assetIds"]),
      ),
    },
    input: BatchDisassociateProjectAssetsRequest,
    output: BatchDisassociateProjectAssetsResponseContent,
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
      payload: BatchGetAssetPropertyAggregatesRequest.mapFields(
        pick(["entries", "nextToken", "maxResults"]),
      ),
    },
    input: BatchGetAssetPropertyAggregatesRequest,
    output: BatchGetAssetPropertyAggregatesResponseContent,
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
      payload: BatchGetAssetPropertyValueRequest.mapFields(
        pick(["entries", "nextToken"]),
      ),
    },
    input: BatchGetAssetPropertyValueRequest,
    output: BatchGetAssetPropertyValueResponseContent,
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
      payload: BatchGetAssetPropertyValueHistoryRequest.mapFields(
        pick(["entries", "nextToken", "maxResults"]),
      ),
    },
    input: BatchGetAssetPropertyValueHistoryRequest,
    output: BatchGetAssetPropertyValueHistoryResponseContent,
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
      payload: BatchPutAssetPropertyValueRequest.mapFields(
        pick(["entries", "enablePartialEntryProcessing"]),
      ),
    },
    input: BatchPutAssetPropertyValueRequest,
    output: BatchPutAssetPropertyValueResponseContent,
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
      params: CancelEnrichmentJobRequest.mapFields(
        pick(["jobId", "workspaceName"]),
      ),
    },
    input: CancelEnrichmentJobRequest,
    output: CancelEnrichmentJobResponseContent,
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
      params: CancelPipelineExecutionRequest.mapFields(
        pick(["pipelineName", "pipelineExecutionId", "workspaceName"]),
      ),
      payload: CancelPipelineExecutionRequest.mapFields(pick(["reason"])),
    },
    input: CancelPipelineExecutionRequest,
    output: CancelPipelineExecutionResponseContent,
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
      params: CancelQueryRequest.mapFields(pick(["workspaceName", "queryId"])),
    },
    input: CancelQueryRequest,
    output: CancelQueryResponseContent,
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
      payload: CreateAccessPolicyRequest.mapFields(
        pick([
          "clientToken",
          "accessPolicyPermission",
          "accessPolicyIdentity",
          "accessPolicyResource",
          "tags",
        ]),
      ),
    },
    input: CreateAccessPolicyRequest,
    output: CreateAccessPolicyResponseContent,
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
      payload: CreateApplicationRequest.mapFields(
        pick([
          "clientToken",
          "idcInstanceArn",
          "name",
          "description",
          "workspaceName",
          "tags",
        ]),
      ),
    },
    input: CreateApplicationRequest,
    output: CreateApplicationResponseContent,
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
      payload: CreateAssetRequest.mapFields(
        pick([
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
    input: CreateAssetRequest,
    output: CreateAssetResponseContent,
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
      payload: CreateAssetModelRequest.mapFields(
        pick([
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
    input: CreateAssetModelRequest,
    output: CreateAssetModelResponseContent,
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
      params: CreateAssetModelCompositeModelRequest.mapFields(
        pick(["assetModelId"]),
      ),
      headers: CreateAssetModelCompositeModelRequest.mapFields(
        pick(["matchForVersionType", "ifNoneMatch", "ifMatch"]),
      ).pipe(
        encodeKeys({
          matchForVersionType: "Match-For-Version-Type",
          ifNoneMatch: "If-None-Match",
          ifMatch: "If-Match",
        }),
      ),
      payload: CreateAssetModelCompositeModelRequest.mapFields(
        pick([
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
    input: CreateAssetModelCompositeModelRequest,
    output: CreateAssetModelCompositeModelResponseContent,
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
      payload: CreateBulkImportJobRequest.mapFields(
        pick([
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
    input: CreateBulkImportJobRequest,
    output: CreateBulkImportJobResponseContent,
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
      payload: CreateComputationModelRequest.mapFields(
        pick([
          "computationModelDescription",
          "computationModelName",
          "computationModelConfiguration",
          "clientToken",
          "computationModelDataBinding",
          "tags",
        ]),
      ),
    },
    input: CreateComputationModelRequest,
    output: CreateComputationModelResponseContent,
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
      payload: CreateDashboardRequest.mapFields(
        pick([
          "clientToken",
          "dashboardDefinition",
          "dashboardDescription",
          "projectId",
          "dashboardName",
          "tags",
        ]),
      ),
    },
    input: CreateDashboardRequest,
    output: CreateDashboardResponseContent,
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
      payload: CreateDatasetRequest.mapFields(
        pick([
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
    input: CreateDatasetRequest,
    output: CreateDatasetResponseContent,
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
      params: CreateDatasetExportJobRequest.mapFields(pick(["workspaceName"])),
      payload: CreateDatasetExportJobRequest.mapFields(
        pick([
          "jobName",
          "input",
          "clientToken",
          "errorReportLocation",
          "destinationS3Uri",
        ]),
      ),
    },
    input: CreateDatasetExportJobRequest,
    output: CreateDatasetExportJobResponseContent,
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
      params: CreateEnrichmentJobRequest.mapFields(pick(["workspaceName"])),
      payload: CreateEnrichmentJobRequest.mapFields(
        pick(["clientToken", "jobConfiguration"]),
      ),
    },
    input: CreateEnrichmentJobRequest,
    output: CreateEnrichmentJobResponseContent,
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
      payload: CreateGatewayRequest.mapFields(
        pick(["gatewayName", "gatewayVersion", "gatewayPlatform", "tags"]),
      ),
    },
    input: CreateGatewayRequest,
    output: CreateGatewayResponseContent,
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
      params: CreatePipelineRequest.mapFields(pick(["workspaceName"])),
      payload: CreatePipelineRequest.mapFields(
        pick([
          "pipelineName",
          "artifactsPersistenceConfiguration",
          "computations",
          "environmentVariables",
          "clientToken",
          "description",
          "tags",
        ]),
      ),
    },
    input: CreatePipelineRequest,
    output: CreatePipelineResponseContent,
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
      payload: CreatePortalRequest.mapFields(
        pick([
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
    input: CreatePortalRequest,
    output: CreatePortalResponseContent,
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
      payload: CreateProjectRequest.mapFields(
        pick([
          "clientToken",
          "portalId",
          "projectDescription",
          "projectName",
          "tags",
        ]),
      ),
    },
    input: CreateProjectRequest,
    output: CreateProjectResponseContent,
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
      params: CreateTaskRequest.mapFields(pick(["workspaceName"])),
      payload: CreateTaskRequest.mapFields(
        pick([
          "taskConfiguration",
          "clientToken",
          "description",
          "taskName",
          "tags",
        ]),
      ),
    },
    input: CreateTaskRequest,
    output: CreateTaskResponseContent,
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
      payload: CreateWorkspaceRequest.mapFields(
        pick([
          "workspaceDescription",
          "clientToken",
          "encryptionConfiguration",
          "workspaceName",
          "tags",
        ]),
      ),
    },
    input: CreateWorkspaceRequest,
    output: CreateWorkspaceResponseContent,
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
      params: DeleteAccessPolicyRequest.mapFields(pick(["accessPolicyId"])),
      query: DeleteAccessPolicyRequest.mapFields(pick(["clientToken"])),
    },
    input: DeleteAccessPolicyRequest,
    output: Empty(204),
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
      params: DeleteApplicationRequest.mapFields(pick(["workspaceName", "id"])),
    },
    input: DeleteApplicationRequest,
    output: Empty(204),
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
      params: DeleteAssetRequest.mapFields(pick(["assetId"])),
      query: DeleteAssetRequest.mapFields(pick(["clientToken"])),
    },
    input: DeleteAssetRequest,
    output: DeleteAssetResponseContent,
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
      params: DeleteAssetModelRequest.mapFields(pick(["assetModelId"])),
      query: DeleteAssetModelRequest.mapFields(pick(["clientToken"])),
      headers: DeleteAssetModelRequest.mapFields(
        pick(["matchForVersionType", "ifNoneMatch", "ifMatch"]),
      ).pipe(
        encodeKeys({
          matchForVersionType: "Match-For-Version-Type",
          ifNoneMatch: "If-None-Match",
          ifMatch: "If-Match",
        }),
      ),
    },
    input: DeleteAssetModelRequest,
    output: DeleteAssetModelResponseContent,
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
      params: DeleteAssetModelCompositeModelRequest.mapFields(
        pick(["assetModelCompositeModelId", "assetModelId"]),
      ),
      query: DeleteAssetModelCompositeModelRequest.mapFields(
        pick(["clientToken"]),
      ),
      headers: DeleteAssetModelCompositeModelRequest.mapFields(
        pick(["matchForVersionType", "ifNoneMatch", "ifMatch"]),
      ).pipe(
        encodeKeys({
          matchForVersionType: "Match-For-Version-Type",
          ifNoneMatch: "If-None-Match",
          ifMatch: "If-Match",
        }),
      ),
    },
    input: DeleteAssetModelCompositeModelRequest,
    output: DeleteAssetModelCompositeModelResponseContent,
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
      params: DeleteAssetModelInterfaceRelationshipRequest.mapFields(
        pick(["interfaceAssetModelId", "assetModelId"]),
      ),
      query: DeleteAssetModelInterfaceRelationshipRequest.mapFields(
        pick(["clientToken"]),
      ),
    },
    input: DeleteAssetModelInterfaceRelationshipRequest,
    output: DeleteAssetModelInterfaceRelationshipResponseContent,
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
      params: DeleteComputationModelRequest.mapFields(
        pick(["computationModelId"]),
      ),
      query: DeleteComputationModelRequest.mapFields(pick(["clientToken"])),
    },
    input: DeleteComputationModelRequest,
    output: DeleteComputationModelResponseContent,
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
      params: DeleteDashboardRequest.mapFields(pick(["dashboardId"])),
      query: DeleteDashboardRequest.mapFields(pick(["clientToken"])),
    },
    input: DeleteDashboardRequest,
    output: Empty(204),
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
      params: DeleteDatasetRequest.mapFields(pick(["datasetId"])),
      query: DeleteDatasetRequest.mapFields(
        pick(["clientToken", "workspaceName"]),
      ),
    },
    input: DeleteDatasetRequest,
    output: DeleteDatasetResponseContent,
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
      params: DeleteGatewayRequest.mapFields(pick(["gatewayId"])),
    },
    input: DeleteGatewayRequest,
    output: Empty(200),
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
      params: DeletePipelineRequest.mapFields(
        pick(["pipelineName", "workspaceName"]),
      ),
    },
    input: DeletePipelineRequest,
    output: DeletePipelineResponseContent,
    errors: [
      ioTSiteWiseErrorAccessDeniedException,
      ioTSiteWiseErrorConflictingOperationException,
      ioTSiteWiseErrorInternalFailureException,
      ioTSiteWiseErrorInvalidRequestException,
      ioTSiteWiseErrorResourceNotFoundException,
      ioTSiteWiseErrorThrottlingException,
    ],
  }) as const;

const deletePipelineExecutionArtifactsOperation = () =>
  ({
    hostPrefix: "data.",
    name: "DeletePipelineExecutionArtifacts",
    method: "DELETE",
    path: "/workspaces/:workspaceName/pipelines/:pipelineName/executions/:pipelineExecutionId/artifacts",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeletePipelineExecutionArtifactsRequest.mapFields(
        pick(["pipelineName", "pipelineExecutionId", "workspaceName"]),
      ),
    },
    input: DeletePipelineExecutionArtifactsRequest,
    output: DeletePipelineExecutionArtifactsResponseContent,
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
      params: DeletePortalRequest.mapFields(pick(["portalId"])),
      query: DeletePortalRequest.mapFields(pick(["clientToken"])),
    },
    input: DeletePortalRequest,
    output: DeletePortalResponseContent,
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
      params: DeleteProjectRequest.mapFields(pick(["projectId"])),
      query: DeleteProjectRequest.mapFields(pick(["clientToken"])),
    },
    input: DeleteProjectRequest,
    output: Empty(204),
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
      params: DeleteTaskRequest.mapFields(pick(["workspaceName", "taskName"])),
    },
    input: DeleteTaskRequest,
    output: DeleteTaskResponseContent,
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
      query: DeleteTimeSeriesRequest.mapFields(
        pick(["assetId", "alias", "workspaceName", "propertyId"]),
      ),
      payload: DeleteTimeSeriesRequest.mapFields(pick(["clientToken"])),
    },
    input: DeleteTimeSeriesRequest,
    output: Empty(200),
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
      params: DeleteWorkspaceRequest.mapFields(pick(["workspaceName"])),
      query: DeleteWorkspaceRequest.mapFields(pick(["clientToken"])),
    },
    input: DeleteWorkspaceRequest,
    output: DeleteWorkspaceResponseContent,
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
      params: DescribeAccessPolicyRequest.mapFields(pick(["accessPolicyId"])),
    },
    input: DescribeAccessPolicyRequest,
    output: DescribeAccessPolicyResponseContent,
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
      params: DescribeActionRequest.mapFields(pick(["actionId"])),
    },
    input: DescribeActionRequest,
    output: DescribeActionResponseContent,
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
      params: DescribeApplicationRequest.mapFields(
        pick(["workspaceName", "id"]),
      ),
    },
    input: DescribeApplicationRequest,
    output: DescribeApplicationResponseContent,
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
      params: DescribeAssetRequest.mapFields(pick(["assetId"])),
      query: DescribeAssetRequest.mapFields(pick(["excludeProperties"])),
    },
    input: DescribeAssetRequest,
    output: DescribeAssetResponseContent,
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
      params: DescribeAssetCompositeModelRequest.mapFields(
        pick(["assetId", "assetCompositeModelId"]),
      ),
    },
    input: DescribeAssetCompositeModelRequest,
    output: DescribeAssetCompositeModelResponseContent,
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
      params: DescribeAssetModelRequest.mapFields(pick(["assetModelId"])),
      query: DescribeAssetModelRequest.mapFields(
        pick(["assetModelVersion", "excludeProperties"]),
      ),
    },
    input: DescribeAssetModelRequest,
    output: DescribeAssetModelResponseContent,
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
      params: DescribeAssetModelCompositeModelRequest.mapFields(
        pick(["assetModelCompositeModelId", "assetModelId"]),
      ),
      query: DescribeAssetModelCompositeModelRequest.mapFields(
        pick(["assetModelVersion"]),
      ),
    },
    input: DescribeAssetModelCompositeModelRequest,
    output: DescribeAssetModelCompositeModelResponseContent,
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
      params: DescribeAssetModelInterfaceRelationshipRequest.mapFields(
        pick(["interfaceAssetModelId", "assetModelId"]),
      ),
    },
    input: DescribeAssetModelInterfaceRelationshipRequest,
    output: DescribeAssetModelInterfaceRelationshipResponseContent,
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
      params: DescribeAssetPropertyRequest.mapFields(
        pick(["assetId", "propertyId"]),
      ),
    },
    input: DescribeAssetPropertyRequest,
    output: DescribeAssetPropertyResponseContent,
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
      params: DescribeBulkImportJobRequest.mapFields(pick(["jobId"])),
      query: DescribeBulkImportJobRequest.mapFields(pick(["workspaceName"])),
    },
    input: DescribeBulkImportJobRequest,
    output: DescribeBulkImportJobResponseContent,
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
      params: DescribeComputationModelRequest.mapFields(
        pick(["computationModelId"]),
      ),
      query: DescribeComputationModelRequest.mapFields(
        pick(["computationModelVersion"]),
      ),
    },
    input: DescribeComputationModelRequest,
    output: DescribeComputationModelResponseContent,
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
      params: DescribeComputationModelExecutionSummaryRequest.mapFields(
        pick(["computationModelId"]),
      ),
      query: DescribeComputationModelExecutionSummaryRequest.mapFields(
        pick(["resolveToResourceId", "resolveToResourceType"]),
      ),
    },
    input: DescribeComputationModelExecutionSummaryRequest,
    output: DescribeComputationModelExecutionSummaryResponseContent,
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
      params: DescribeDashboardRequest.mapFields(pick(["dashboardId"])),
    },
    input: DescribeDashboardRequest,
    output: DescribeDashboardResponseContent,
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
      params: DescribeDatasetRequest.mapFields(pick(["datasetId"])),
      query: DescribeDatasetRequest.mapFields(
        pick(["datasetVersion", "workspaceName"]),
      ),
    },
    input: DescribeDatasetRequest,
    output: DescribeDatasetResponseContent,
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
      params: DescribeDatasetExportJobRequest.mapFields(
        pick(["jobId", "workspaceName"]),
      ),
    },
    input: DescribeDatasetExportJobRequest,
    output: DescribeDatasetExportJobResponseContent,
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
    input: DescribeDefaultEncryptionConfigurationRequest,
    output: DescribeDefaultEncryptionConfigurationResponseContent,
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
      params: DescribeEnrichmentJobRequest.mapFields(
        pick(["jobId", "workspaceName"]),
      ),
    },
    input: DescribeEnrichmentJobRequest,
    output: DescribeEnrichmentJobResponseContent,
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
      params: DescribeExecutionRequest.mapFields(pick(["executionId"])),
    },
    input: DescribeExecutionRequest,
    output: DescribeExecutionResponseContent,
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
      params: DescribeGatewayRequest.mapFields(pick(["gatewayId"])),
    },
    input: DescribeGatewayRequest,
    output: DescribeGatewayResponseContent,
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
      params: DescribeGatewayCapabilityConfigurationRequest.mapFields(
        pick(["capabilityNamespace", "gatewayId"]),
      ),
    },
    input: DescribeGatewayCapabilityConfigurationRequest,
    output: DescribeGatewayCapabilityConfigurationResponseContent,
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
      query: DescribeLoggingOptionsRequest.mapFields(pick(["workspaceName"])),
    },
    input: DescribeLoggingOptionsRequest,
    output: DescribeLoggingOptionsResponseContent,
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
      params: DescribePipelineRequest.mapFields(
        pick(["pipelineName", "workspaceName"]),
      ),
      query: DescribePipelineRequest.mapFields(pick(["pipelineVersion"])).pipe(
        encodeKeys({
          pipelineVersion: "version",
        }),
      ),
    },
    input: DescribePipelineRequest,
    output: DescribePipelineResponseContent,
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
      params: DescribePipelineExecutionRequest.mapFields(
        pick(["pipelineName", "pipelineExecutionId", "workspaceName"]),
      ),
      query: DescribePipelineExecutionRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: DescribePipelineExecutionRequest,
    output: DescribePipelineExecutionResponseContent,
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
      params: DescribePortalRequest.mapFields(pick(["portalId"])),
    },
    input: DescribePortalRequest,
    output: DescribePortalResponseContent,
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
      params: DescribeProjectRequest.mapFields(pick(["projectId"])),
    },
    input: DescribeProjectRequest,
    output: DescribeProjectResponseContent,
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
      params: DescribeQueryRequest.mapFields(
        pick(["workspaceName", "queryId"]),
      ),
    },
    input: DescribeQueryRequest,
    output: DescribeQueryResponseContent,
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
      params: DescribeSearchRequest.mapFields(
        pick(["searchId", "workspaceName"]),
      ),
    },
    input: DescribeSearchRequest,
    output: DescribeSearchResponseContent,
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
    input: DescribeStorageConfigurationRequest,
    output: DescribeStorageConfigurationResponseContent,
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
      params: DescribeTaskRequest.mapFields(
        pick(["workspaceName", "taskName"]),
      ),
      query: DescribeTaskRequest.mapFields(pick(["taskVersion"])).pipe(
        encodeKeys({
          taskVersion: "version",
        }),
      ),
    },
    input: DescribeTaskRequest,
    output: DescribeTaskResponseContent,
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
      query: DescribeTimeSeriesRequest.mapFields(
        pick(["assetId", "alias", "workspaceName", "propertyId"]),
      ),
    },
    input: DescribeTimeSeriesRequest,
    output: DescribeTimeSeriesResponseContent,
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
      params: DescribeWorkspaceRequest.mapFields(pick(["workspaceName"])),
    },
    input: DescribeWorkspaceRequest,
    output: DescribeWorkspaceResponseContent,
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
      params: DisassociateAssetsRequest.mapFields(pick(["assetId"])),
      payload: DisassociateAssetsRequest.mapFields(
        pick(["hierarchyId", "clientToken", "childAssetId"]),
      ),
    },
    input: DisassociateAssetsRequest,
    output: Empty(200),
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
      query: DisassociateTimeSeriesFromAssetPropertyRequest.mapFields(
        pick(["assetId", "alias", "propertyId"]),
      ),
      payload: DisassociateTimeSeriesFromAssetPropertyRequest.mapFields(
        pick(["clientToken"]),
      ),
    },
    input: DisassociateTimeSeriesFromAssetPropertyRequest,
    output: Empty(200),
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
      payload: ExecuteActionRequest.mapFields(
        pick([
          "actionPayload",
          "actionDefinitionId",
          "clientToken",
          "resolveTo",
          "targetResource",
        ]),
      ),
    },
    input: ExecuteActionRequest,
    output: ExecuteActionResponseContent,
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
      payload: ExecuteQueryRequest.mapFields(
        pick(["queryStatement", "nextToken", "maxResults", "clientToken"]),
      ),
    },
    input: ExecuteQueryRequest,
    output: ExecuteQueryResponseContent,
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
      query: GetAssetPropertyAggregatesRequest.mapFields(
        pick([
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
    input: GetAssetPropertyAggregatesRequest,
    output: GetAssetPropertyAggregatesResponseContent,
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
      query: GetAssetPropertyValueRequest.mapFields(
        pick(["assetId", "propertyAlias", "propertyId"]),
      ),
    },
    input: GetAssetPropertyValueRequest,
    output: GetAssetPropertyValueResponseContent,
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
      query: GetAssetPropertyValueHistoryRequest.mapFields(
        pick([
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
    input: GetAssetPropertyValueHistoryRequest,
    output: GetAssetPropertyValueHistoryResponseContent,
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
      params: GetCaptureDataRequest.mapFields(pick(["workspaceName"])),
      payload: GetCaptureDataRequest.mapFields(
        pick([
          "nextToken",
          "formatSettings",
          "timeSeriesId",
          "propertyAlias",
          "startTime",
          "endTime",
        ]),
      ),
    },
    input: GetCaptureDataRequest,
    output: GetCaptureDataResponseContent,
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
      query: GetInterpolatedAssetPropertyValuesRequest.mapFields(
        pick([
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
    input: GetInterpolatedAssetPropertyValuesRequest,
    output: GetInterpolatedAssetPropertyValuesResponseContent,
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
      params: GetQueryResultsRequest.mapFields(
        pick(["workspaceName", "queryId"]),
      ),
      query: GetQueryResultsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: GetQueryResultsRequest,
    output: GetQueryResultsResponseContent,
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
      params: GetSearchResultsRequest.mapFields(
        pick(["searchId", "workspaceName"]),
      ),
      query: GetSearchResultsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: GetSearchResultsRequest,
    output: GetSearchResultsResponseContent,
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
      payload: InvokeAssistantRequest.mapFields(
        pick(["conversationId", "enableTrace", "message"]),
      ),
    },
    input: InvokeAssistantRequest,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      toCodecStringTree(
        InvokeAssistantResponse.mapFields(pick(["conversationId"])).pipe(
          encodeKeys({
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
      query: ListAccessPoliciesRequest.mapFields(
        pick([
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
    input: ListAccessPoliciesRequest,
    output: ListAccessPoliciesResponseContent,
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
      query: ListActionsRequest.mapFields(
        pick([
          "targetResourceId",
          "nextToken",
          "maxResults",
          "resolveToResourceId",
          "resolveToResourceType",
          "targetResourceType",
        ]),
      ),
    },
    input: ListActionsRequest,
    output: ListActionsResponseContent,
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
      query: ListApplicationsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListApplicationsRequest,
    output: ListApplicationsResponseContent,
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
      params: ListAssetModelCompositeModelsRequest.mapFields(
        pick(["assetModelId"]),
      ),
      query: ListAssetModelCompositeModelsRequest.mapFields(
        pick(["nextToken", "maxResults", "assetModelVersion"]),
      ),
    },
    input: ListAssetModelCompositeModelsRequest,
    output: ListAssetModelCompositeModelsResponseContent,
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
      params: ListAssetModelPropertiesRequest.mapFields(pick(["assetModelId"])),
      query: ListAssetModelPropertiesRequest.mapFields(
        pick(["filter", "nextToken", "maxResults", "assetModelVersion"]),
      ),
    },
    input: ListAssetModelPropertiesRequest,
    output: ListAssetModelPropertiesResponseContent,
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
      query: ListAssetModelsRequest.mapFields(
        pick([
          "nextToken",
          "maxResults",
          "assetModelVersion",
          "assetModelTypes",
        ]),
      ),
    },
    input: ListAssetModelsRequest,
    output: ListAssetModelsResponseContent,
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
      params: ListAssetPropertiesRequest.mapFields(pick(["assetId"])),
      query: ListAssetPropertiesRequest.mapFields(
        pick(["filter", "nextToken", "maxResults"]),
      ),
    },
    input: ListAssetPropertiesRequest,
    output: ListAssetPropertiesResponseContent,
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
      params: ListAssetRelationshipsRequest.mapFields(pick(["assetId"])),
      query: ListAssetRelationshipsRequest.mapFields(
        pick(["traversalType", "nextToken", "maxResults"]),
      ),
    },
    input: ListAssetRelationshipsRequest,
    output: ListAssetRelationshipsResponseContent,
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
      query: ListAssetsRequest.mapFields(
        pick(["filter", "nextToken", "maxResults", "assetModelId"]),
      ),
    },
    input: ListAssetsRequest,
    output: ListAssetsResponseContent,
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
      params: ListAssociatedAssetsRequest.mapFields(pick(["assetId"])),
      query: ListAssociatedAssetsRequest.mapFields(
        pick(["traversalDirection", "hierarchyId", "nextToken", "maxResults"]),
      ),
    },
    input: ListAssociatedAssetsRequest,
    output: ListAssociatedAssetsResponseContent,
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
      query: ListBulkImportJobsRequest.mapFields(
        pick(["filter", "nextToken", "maxResults", "workspaceName"]),
      ),
    },
    input: ListBulkImportJobsRequest,
    output: ListBulkImportJobsResponseContent,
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
      params: ListCompositionRelationshipsRequest.mapFields(
        pick(["assetModelId"]),
      ),
      query: ListCompositionRelationshipsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListCompositionRelationshipsRequest,
    output: ListCompositionRelationshipsResponseContent,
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
      payload: ListComputationModelDataBindingUsagesRequest.mapFields(
        pick(["nextToken", "maxResults", "dataBindingValueFilter"]),
      ),
    },
    input: ListComputationModelDataBindingUsagesRequest,
    output: ListComputationModelDataBindingUsagesResponseContent,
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
      params: ListComputationModelResolveToResourcesRequest.mapFields(
        pick(["computationModelId"]),
      ),
      query: ListComputationModelResolveToResourcesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListComputationModelResolveToResourcesRequest,
    output: ListComputationModelResolveToResourcesResponseContent,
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
      query: ListComputationModelsRequest.mapFields(
        pick(["nextToken", "maxResults", "computationModelType"]),
      ),
    },
    input: ListComputationModelsRequest,
    output: ListComputationModelsResponseContent,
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
      query: ListDashboardsRequest.mapFields(
        pick(["nextToken", "maxResults", "projectId"]),
      ),
    },
    input: ListDashboardsRequest,
    output: ListDashboardsResponseContent,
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
      params: ListDatasetDataSegmentRelationshipsRequest.mapFields(
        pick(["datasetId"]),
      ),
      query: ListDatasetDataSegmentRelationshipsRequest.mapFields(
        pick(["maxResults", "nextToken", "workspaceName"]),
      ),
    },
    input: ListDatasetDataSegmentRelationshipsRequest,
    output: ListDatasetDataSegmentRelationshipsResponseContent,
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
      params: ListDatasetDataSegmentsRequest.mapFields(pick(["datasetId"])),
      query: ListDatasetDataSegmentsRequest.mapFields(
        pick(["datasetVersion", "maxResults", "nextToken", "workspaceName"]),
      ),
    },
    input: ListDatasetDataSegmentsRequest,
    output: ListDatasetDataSegmentsResponseContent,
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
      params: ListDatasetExportJobsRequest.mapFields(pick(["workspaceName"])),
      query: ListDatasetExportJobsRequest.mapFields(
        pick(["filter", "maxResults", "nextToken"]),
      ),
    },
    input: ListDatasetExportJobsRequest,
    output: ListDatasetExportJobsResponseContent,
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
      query: ListDatasetsRequest.mapFields(
        pick([
          "sourceType",
          "nextToken",
          "maxResults",
          "workspaceName",
          "datasetType",
        ]),
      ),
    },
    input: ListDatasetsRequest,
    output: ListDatasetsResponseContent,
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
      params: ListEnrichmentJobsRequest.mapFields(pick(["workspaceName"])),
      query: ListEnrichmentJobsRequest.mapFields(
        pick([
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
    input: ListEnrichmentJobsRequest,
    output: ListEnrichmentJobsResponseContent,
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
      query: ListExecutionsRequest.mapFields(
        pick([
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
    input: ListExecutionsRequest,
    output: ListExecutionsResponseContent,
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
      query: ListGatewaysRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListGatewaysRequest,
    output: ListGatewaysResponseContent,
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
      params: ListInterfaceRelationshipsRequest.mapFields(
        pick(["interfaceAssetModelId"]),
      ),
      query: ListInterfaceRelationshipsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListInterfaceRelationshipsRequest,
    output: ListInterfaceRelationshipsResponseContent,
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
      params: ListPipelineExecutionsRequest.mapFields(
        pick(["pipelineName", "workspaceName"]),
      ),
      query: ListPipelineExecutionsRequest.mapFields(
        pick([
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
    input: ListPipelineExecutionsRequest,
    output: ListPipelineExecutionsResponseContent,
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
      params: ListPipelinesRequest.mapFields(pick(["workspaceName"])),
      query: ListPipelinesRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListPipelinesRequest,
    output: ListPipelinesResponseContent,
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
      query: ListPortalsRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListPortalsRequest,
    output: ListPortalsResponseContent,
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
      params: ListProjectAssetsRequest.mapFields(pick(["projectId"])),
      query: ListProjectAssetsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListProjectAssetsRequest,
    output: ListProjectAssetsResponseContent,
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
      query: ListProjectsRequest.mapFields(
        pick(["nextToken", "maxResults", "portalId"]),
      ),
    },
    input: ListProjectsRequest,
    output: ListProjectsResponseContent,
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
      params: ListQueriesRequest.mapFields(pick(["workspaceName"])),
      query: ListQueriesRequest.mapFields(
        pick(["filter", "maxResults", "nextToken"]),
      ),
    },
    input: ListQueriesRequest,
    output: ListQueriesResponseContent,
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
      params: ListSearchesRequest.mapFields(pick(["workspaceName"])),
      payload: ListSearchesRequest.mapFields(
        pick(["maxResults", "nextToken", "listSearchesFilters"]),
      ),
    },
    input: ListSearchesRequest,
    output: ListSearchesResponseContent,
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
      query: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: ListTasksRequest.mapFields(pick(["workspaceName"])),
      query: ListTasksRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListTasksRequest,
    output: ListTasksResponseContent,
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
      query: ListTimeSeriesRequest.mapFields(
        pick([
          "nextToken",
          "maxResults",
          "assetId",
          "timeSeriesType",
          "workspaceName",
          "aliasPrefix",
        ]),
      ),
    },
    input: ListTimeSeriesRequest,
    output: ListTimeSeriesResponseContent,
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
      query: ListWorkspacesRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListWorkspacesRequest,
    output: ListWorkspacesResponseContent,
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
      params: PutAssetModelInterfaceRelationshipRequest.mapFields(
        pick(["interfaceAssetModelId", "assetModelId"]),
      ),
      payload: PutAssetModelInterfaceRelationshipRequest.mapFields(
        pick(["propertyMappingConfiguration", "clientToken"]),
      ),
    },
    input: PutAssetModelInterfaceRelationshipRequest,
    output: PutAssetModelInterfaceRelationshipResponseContent,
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
      payload: PutDefaultEncryptionConfigurationRequest.mapFields(
        pick(["encryptionType", "kmsKeyId"]),
      ),
    },
    input: PutDefaultEncryptionConfigurationRequest,
    output: PutDefaultEncryptionConfigurationResponseContent,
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
      payload: PutLoggingOptionsRequest.mapFields(
        pick(["loggingOptions", "workspaceName"]),
      ),
    },
    input: PutLoggingOptionsRequest,
    output: Empty(200),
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
      payload: PutStorageConfigurationRequest.mapFields(
        pick([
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
    input: PutStorageConfigurationRequest,
    output: PutStorageConfigurationResponseContent,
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

const redrivePipelineExecutionOperation = () =>
  ({
    hostPrefix: "data.",
    name: "RedrivePipelineExecution",
    method: "POST",
    path: "/workspaces/:workspaceName/pipelines/:pipelineName/executions/:pipelineExecutionId/redrive",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: RedrivePipelineExecutionRequest.mapFields(
        pick(["pipelineName", "pipelineExecutionId", "workspaceName"]),
      ),
      payload: RedrivePipelineExecutionRequest.mapFields(
        pick(["clientToken", "computeNodeNames"]),
      ),
    },
    input: RedrivePipelineExecutionRequest,
    output: RedrivePipelineExecutionResponseContent,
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
      params: StartPipelineExecutionRequest.mapFields(
        pick(["pipelineName", "workspaceName"]),
      ),
      payload: StartPipelineExecutionRequest.mapFields(
        pick([
          "executionEnvironmentVariableOverrides",
          "executionArtifactsPersistenceConfigurationOverrides",
          "clientToken",
          "executionPriority",
          "executionMountOverrides",
        ]),
      ),
    },
    input: StartPipelineExecutionRequest,
    output: StartPipelineExecutionResponseContent,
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
      params: StartQueryRequest.mapFields(pick(["workspaceName"])),
      payload: StartQueryRequest.mapFields(
        pick(["queryStatement", "clientToken"]),
      ),
    },
    input: StartQueryRequest,
    output: StartQueryResponseContent,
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
      params: StartSearchRequest.mapFields(pick(["workspaceName"])),
      payload: StartSearchRequest.mapFields(
        pick([
          "queryStatement",
          "searchType",
          "clientToken",
          "groupId",
          "searchFilters",
        ]),
      ),
    },
    input: StartSearchRequest,
    output: StartSearchResponseContent,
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
      query: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      query: UntagResourceRequest.mapFields(pick(["tagKeys", "resourceArn"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateAccessPolicyRequest.mapFields(pick(["accessPolicyId"])),
      payload: UpdateAccessPolicyRequest.mapFields(
        pick([
          "clientToken",
          "accessPolicyPermission",
          "accessPolicyIdentity",
          "accessPolicyResource",
        ]),
      ),
    },
    input: UpdateAccessPolicyRequest,
    output: Empty(200),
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
      params: UpdateAssetRequest.mapFields(pick(["assetId"])),
      payload: UpdateAssetRequest.mapFields(
        pick([
          "clientToken",
          "assetName",
          "assetDescription",
          "assetExternalId",
        ]),
      ),
    },
    input: UpdateAssetRequest,
    output: UpdateAssetResponseContent,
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
      params: UpdateAssetModelRequest.mapFields(pick(["assetModelId"])),
      headers: UpdateAssetModelRequest.mapFields(
        pick(["matchForVersionType", "ifNoneMatch", "ifMatch"]),
      ).pipe(
        encodeKeys({
          matchForVersionType: "Match-For-Version-Type",
          ifNoneMatch: "If-None-Match",
          ifMatch: "If-Match",
        }),
      ),
      payload: UpdateAssetModelRequest.mapFields(
        pick([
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
    input: UpdateAssetModelRequest,
    output: UpdateAssetModelResponseContent,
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
      params: UpdateAssetModelCompositeModelRequest.mapFields(
        pick(["assetModelCompositeModelId", "assetModelId"]),
      ),
      headers: UpdateAssetModelCompositeModelRequest.mapFields(
        pick(["matchForVersionType", "ifNoneMatch", "ifMatch"]),
      ).pipe(
        encodeKeys({
          matchForVersionType: "Match-For-Version-Type",
          ifNoneMatch: "If-None-Match",
          ifMatch: "If-Match",
        }),
      ),
      payload: UpdateAssetModelCompositeModelRequest.mapFields(
        pick([
          "clientToken",
          "assetModelCompositeModelProperties",
          "assetModelCompositeModelExternalId",
          "assetModelCompositeModelDescription",
          "assetModelCompositeModelName",
        ]),
      ),
    },
    input: UpdateAssetModelCompositeModelRequest,
    output: UpdateAssetModelCompositeModelResponseContent,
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
      params: UpdateAssetPropertyRequest.mapFields(
        pick(["assetId", "propertyId"]),
      ),
      payload: UpdateAssetPropertyRequest.mapFields(
        pick([
          "propertyUnit",
          "propertyNotificationState",
          "clientToken",
          "propertyAlias",
        ]),
      ),
    },
    input: UpdateAssetPropertyRequest,
    output: Empty(200),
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
      params: UpdateComputationModelRequest.mapFields(
        pick(["computationModelId"]),
      ),
      payload: UpdateComputationModelRequest.mapFields(
        pick([
          "computationModelDescription",
          "computationModelName",
          "computationModelConfiguration",
          "clientToken",
          "computationModelDataBinding",
        ]),
      ),
    },
    input: UpdateComputationModelRequest,
    output: UpdateComputationModelResponseContent,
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
      params: UpdateDashboardRequest.mapFields(pick(["dashboardId"])),
      payload: UpdateDashboardRequest.mapFields(
        pick([
          "clientToken",
          "dashboardDefinition",
          "dashboardDescription",
          "dashboardName",
        ]),
      ),
    },
    input: UpdateDashboardRequest,
    output: Empty(200),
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
      params: UpdateDatasetRequest.mapFields(pick(["datasetId"])),
      payload: UpdateDatasetRequest.mapFields(
        pick([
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
    input: UpdateDatasetRequest,
    output: UpdateDatasetResponseContent,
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
      params: UpdateGatewayRequest.mapFields(pick(["gatewayId"])),
      payload: UpdateGatewayRequest.mapFields(pick(["gatewayName"])),
    },
    input: UpdateGatewayRequest,
    output: Empty(200),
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
      params: UpdateGatewayCapabilityConfigurationRequest.mapFields(
        pick(["gatewayId"]),
      ),
      payload: UpdateGatewayCapabilityConfigurationRequest.mapFields(
        pick(["capabilityNamespace", "capabilityConfiguration"]),
      ),
    },
    input: UpdateGatewayCapabilityConfigurationRequest,
    output: UpdateGatewayCapabilityConfigurationResponseContent,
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
      params: UpdatePipelineRequest.mapFields(
        pick(["pipelineName", "workspaceName"]),
      ),
      payload: UpdatePipelineRequest.mapFields(
        pick([
          "artifactsPersistenceConfiguration",
          "computations",
          "environmentVariables",
          "description",
        ]),
      ),
    },
    input: UpdatePipelineRequest,
    output: UpdatePipelineResponseContent,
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
      params: UpdatePortalRequest.mapFields(pick(["portalId"])),
      payload: UpdatePortalRequest.mapFields(
        pick([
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
    input: UpdatePortalRequest,
    output: UpdatePortalResponseContent,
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
      params: UpdateProjectRequest.mapFields(pick(["projectId"])),
      payload: UpdateProjectRequest.mapFields(
        pick(["clientToken", "projectDescription", "projectName"]),
      ),
    },
    input: UpdateProjectRequest,
    output: Empty(200),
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
      params: UpdateTaskRequest.mapFields(pick(["workspaceName", "taskName"])),
      payload: UpdateTaskRequest.mapFields(
        pick(["taskConfiguration", "description"]),
      ),
    },
    input: UpdateTaskRequest,
    output: UpdateTaskResponseContent,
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
      params: UpdateWorkspaceRequest.mapFields(pick(["workspaceName"])),
      payload: UpdateWorkspaceRequest.mapFields(
        pick([
          "workspaceDescription",
          "clientToken",
          "encryptionConfiguration",
        ]),
      ),
    },
    input: UpdateWorkspaceRequest,
    output: UpdateWorkspaceResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(associateAssetsOperation()),
  );

/** Associates a time series (data stream) with an asset property. Success means AWS accepted the request. */
export const makeAssociateTimeSeriesToAssetProperty = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      associateTimeSeriesToAssetPropertyOperation(),
    ),
  );

/** Associates a batch of data segments with a curated dataset. Data segments are time-bounded slices of time series data selected from source session datasets. Data segments that belong to the same time series can't overlap in time, regardless of which dataset they belong to. */
export const makeBatchAssociateDataSegmentsToDataset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      batchAssociateDataSegmentsToDatasetOperation(),
    ),
  );

/** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. */
export const makeBatchAssociateProjectAssets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      batchAssociateProjectAssetsOperation(),
    ),
  );

/** Deletes a batch of data segments from a session dataset. Deleting a data segment deletes the underlying time series data for the segment's time range. */
export const makeBatchDeleteDatasetDataSegments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      batchDeleteDatasetDataSegmentsOperation(),
    ),
  );

/** Disassociates a batch of data segments from a curated dataset. Disassociating a data segment doesn't delete the underlying data in the source session dataset. */
export const makeBatchDisassociateDataSegmentsFromDataset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      batchDisassociateDataSegmentsFromDatasetOperation(),
    ),
  );

/** Disassociates a group (batch) of assets from an IoT SiteWise Monitor project. */
export const makeBatchDisassociateProjectAssets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      batchDisassociateProjectAssetsOperation(),
    ),
  );

/** Gets aggregated values (for example, average, minimum, and maximum) for one or more asset properties. For more information, see Querying aggregates in the IoT SiteWise User Guide. This call returns one page. Use batchGetAssetPropertyAggregatesPages to read subsequent pages. */
export const makeBatchGetAssetPropertyAggregates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      batchGetAssetPropertyAggregatesOperation(),
    ),
  );

/** Gets the current value for one or more asset properties. For more information, see Querying current values in the IoT SiteWise User Guide. This call returns one page. Use batchGetAssetPropertyValuePages to read subsequent pages. */
export const makeBatchGetAssetPropertyValue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      batchGetAssetPropertyValueOperation(),
    ),
  );

/** Gets the historical values for one or more asset properties. For more information, see Querying historical values in the IoT SiteWise User Guide. This call returns one page. Use batchGetAssetPropertyValueHistoryPages to read subsequent pages. */
export const makeBatchGetAssetPropertyValueHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      batchGetAssetPropertyValueHistoryOperation(),
    ),
  );

/** Sends a list of asset property values to IoT SiteWise. Each value is a timestamp-quality-value (TQV) data point. For more information, see Ingesting data using the API in the IoT SiteWise User Guide. */
export const makeBatchPutAssetPropertyValue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      batchPutAssetPropertyValueOperation(),
    ),
  );

/** Cancels a running or pending enrichment job. This is an idempotent operation—calling it multiple times with the same jobId is safe and returns the current status. */
export const makeCancelEnrichmentJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(cancelEnrichmentJobOperation()),
  );

/** Cancels a pipeline execution in the specified workspace. If the execution is not in a terminal state (such as NOT_STARTED or RUNNING), it transitions to CANCELLING and asynchronously to CANCELLED. This operation is idempotent: calling it on an execution that is already CANCELLING or CANCELLED returns success with the current state. Calling it on a terminal execution (SUCCEEDED or FAILED) returns a conflict error. You can optionally provide a reason; it is returned in the stateDetails field when you describe the execution. */
export const makeCancelPipelineExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(cancelPipelineExecutionOperation()),
  );

/** Cancels a running query. */
export const makeCancelQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(cancelQueryOperation()),
  );

/** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. */
export const makeCreateAccessPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createAccessPolicyOperation()),
  );

/** Creates a new application for the workspace and IdC application provided */
export const makeCreateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createApplicationOperation()),
  );

/** Creates an asset from an existing asset model. For more information, see Creating assets in the IoT SiteWise User Guide. */
export const makeCreateAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createAssetOperation()),
  );

/** Creates an asset model from specified property and hierarchy definitions. You create assets from asset models. With asset models, you can easily create assets of the same type that have standardized definitions. Each asset created from a model inherits the asset model's property and hierarchy definitions. For more information, see Defining asset models in the IoT SiteWise User Guide. */
export const makeCreateAssetModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createAssetModelOperation()),
  );

/** Creates a custom composite model from specified property and hierarchy definitions. There are two types of custom composite models, inline and component-model-based. */
export const makeCreateAssetModelCompositeModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      createAssetModelCompositeModelOperation(),
    ),
  );

/** Defines a job to ingest data to IoT SiteWise from Amazon S3. For more information, see Create a bulk import job (CLI) in the Amazon Simple Storage Service User Guide. */
export const makeCreateBulkImportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createBulkImportJobOperation()),
  );

/** Create a computation model with a configuration and data binding. */
export const makeCreateComputationModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createComputationModelOperation()),
  );

/** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. */
export const makeCreateDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createDashboardOperation()),
  );

/** Creates a dataset. Session and curated datasets are created in a workspace. A session dataset contains data segments of time series data, and a curated dataset curates data segments selected from source session datasets. A dataset that connects to an external datasource is created outside of a workspace. */
export const makeCreateDataset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createDatasetOperation()),
  );

/** Starts an asynchronous job that exports dataset and time-series data from a workspace to Amazon S3. The operation returns a jobId immediately; poll DescribeDatasetExportJob to track progress and ListDatasetExportJobs to enumerate a workspace's jobs. */
export const makeCreateDatasetExportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createDatasetExportJobOperation()),
  );

/** Creates an asynchronous enrichment job to analyze time-series sensor data. The operation returns immediately with job details while processing continues in the background. */
export const makeCreateEnrichmentJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createEnrichmentJobOperation()),
  );

/** Creates a gateway, which is a virtual or edge device that delivers industrial data streams from local servers to IoT SiteWise. For more information, see Ingesting data using a gateway in the IoT SiteWise User Guide. */
export const makeCreateGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createGatewayOperation()),
  );

/** Creates a new pipeline in the specified workspace. A pipeline defines a directed acyclic graph (DAG) of compute nodes, where each node references a task and can declare dependencies on other nodes. Cyclic dependencies are not allowed. Nodes without dependencies run in parallel, while nodes with dependencies wait for all upstream nodes to complete successfully before starting. */
export const makeCreatePipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createPipelineOperation()),
  );

/** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. */
export const makeCreatePortal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createPortalOperation()),
  );

/** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. */
export const makeCreateProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createProjectOperation()),
  );

/** Creates a new task in the specified workspace. A task defines a reusable containerized compute workload that can be referenced by one or more pipeline compute nodes. */
export const makeCreateTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createTaskOperation()),
  );

/** Creates a workspace in IoT SiteWise. A workspace isolates its resources, such as datasets, time series, pipelines, and tasks, and their data from other workspaces, and has its own quotas and throttling limits. You must specify an encryption configuration when you create a workspace. The operation returns immediately with the workspace in the CREATING state. Provisioning completes asynchronously, after which the workspace state is ACTIVE, or FAILED if provisioning doesn't complete. */
export const makeCreateWorkspace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(createWorkspaceOperation()),
  );

/** Deletes an access policy that grants the specified identity access to the specified IoT SiteWise Monitor resource. You can use this operation to revoke access to an IoT SiteWise Monitor resource. Success means AWS accepted the request. */
export const makeDeleteAccessPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteAccessPolicyOperation()),
  );

/** Deletes an application by ID Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteApplicationOperation()),
  );

/** Deletes an asset. This action can't be undone. For more information, see Deleting assets and models in the IoT SiteWise User Guide. */
export const makeDeleteAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteAssetOperation()),
  );

/** Deletes an asset model. This action can't be undone. You must delete all assets created from an asset model before you can delete the model. Also, you can't delete an asset model if a parent asset model exists that contains a property formula expression that depends on the asset model that you want to delete. For more information, see Deleting assets and models in the IoT SiteWise User Guide. */
export const makeDeleteAssetModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteAssetModelOperation()),
  );

/** Deletes a composite model. This action can't be undone. You must delete all assets created from a composite model before you can delete the model. Also, you can't delete a composite model if a parent asset model exists that contains a property formula expression that depends on the asset model that you want to delete. For more information, see Deleting assets and models in the IoT SiteWise User Guide. */
export const makeDeleteAssetModelCompositeModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      deleteAssetModelCompositeModelOperation(),
    ),
  );

/** Deletes an interface relationship between an asset model and an interface asset model. */
export const makeDeleteAssetModelInterfaceRelationship = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      deleteAssetModelInterfaceRelationshipOperation(),
    ),
  );

/** Deletes a computation model. This action can't be undone. */
export const makeDeleteComputationModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteComputationModelOperation()),
  );

/** Deletes a dashboard from IoT SiteWise Monitor. Success means AWS accepted the request. */
export const makeDeleteDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteDashboardOperation()),
  );

/** Deletes a dataset. This can't be undone. Deleting a session dataset also deletes the underlying time series data in the session. You can't delete a session dataset while a curated dataset references its data segments. First delete the curated dataset or disassociate the data segments. Deleting a curated dataset doesn't delete the underlying data in the source session datasets. */
export const makeDeleteDataset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteDatasetOperation()),
  );

/** Deletes a gateway from IoT SiteWise. When you delete a gateway, some of the gateway's files remain in your gateway's file system. Success means AWS accepted the request. */
export const makeDeleteGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteGatewayOperation()),
  );

/** Deletes a pipeline from the specified workspace. A pipeline cannot be deleted if it has any active executions. Wait for all executions to complete before attempting to delete the pipeline, or use CancelPipelineExecution to stop a running execution. */
export const makeDeletePipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deletePipelineOperation()),
  );

/** Deletes the retained artifacts of a FAILED pipeline execution before their retention period ends, including the shared storage that its compute nodes used. The pipeline execution remains FAILED, but it can no longer be re-driven once deletion begins. This operation is asynchronous: it returns DELETING while the retained artifacts are being deleted and DELETED once they are deleted. This operation is idempotent: calling it when retained artifacts are already DELETING or DELETED returns success with the current status. Calling it on an execution that is not FAILED returns a conflict error. Use DescribePipelineExecution to check the deletion status. */
export const makeDeletePipelineExecutionArtifacts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      deletePipelineExecutionArtifactsOperation(),
    ),
  );

/** Deletes a portal from IoT SiteWise Monitor. */
export const makeDeletePortal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deletePortalOperation()),
  );

/** Deletes a project from IoT SiteWise Monitor. Success means AWS accepted the request. */
export const makeDeleteProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteProjectOperation()),
  );

/** Deletes a task from the specified workspace. A task cannot be deleted if it is currently referenced by any existing pipeline. Remove the task from all pipelines before attempting to delete it. */
export const makeDeleteTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteTaskOperation()),
  );

/** Deletes a time series (data stream). If you delete a time series that's associated with an asset property, the asset property still exists, but the time series will no longer be associated with this asset property. You can't delete a time series until all of its data segments have been deleted from session datasets. Success means AWS accepted the request. */
export const makeDeleteTimeSeries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteTimeSeriesOperation()),
  );

/** Deletes a workspace. Before you delete a workspace, you must delete all resources contained in or associated with the workspace, such as datasets, time series, pipelines, and tasks. */
export const makeDeleteWorkspace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(deleteWorkspaceOperation()),
  );

/** Describes an access policy, which specifies an identity's access to an IoT SiteWise Monitor portal or project. */
export const makeDescribeAccessPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeAccessPolicyOperation()),
  );

/** Retrieves information about an action. */
export const makeDescribeAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeActionOperation()),
  );

/** Retrieves Application details based on the ID */
export const makeDescribeApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeApplicationOperation()),
  );

/** Retrieves information about an asset. */
export const makeDescribeAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeAssetOperation()),
  );

/** Retrieves information about an asset composite model (also known as an asset component). An AssetCompositeModel is an instance of an AssetModelCompositeModel. If you want to see information about the model this is based on, call DescribeAssetModelCompositeModel. */
export const makeDescribeAssetCompositeModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      describeAssetCompositeModelOperation(),
    ),
  );

/** Retrieves information about an asset model. This includes details about the asset model's properties, hierarchies, composite models, and any interface relationships if the asset model implements interfaces. */
export const makeDescribeAssetModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeAssetModelOperation()),
  );

/** Retrieves information about an asset model composite model (also known as an asset model component). For more information, see Custom composite models (Components) in the IoT SiteWise User Guide. */
export const makeDescribeAssetModelCompositeModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      describeAssetModelCompositeModelOperation(),
    ),
  );

/** Retrieves information about an interface relationship between an asset model and an interface asset model. */
export const makeDescribeAssetModelInterfaceRelationship = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      describeAssetModelInterfaceRelationshipOperation(),
    ),
  );

/** Retrieves information about an asset property. */
export const makeDescribeAssetProperty = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeAssetPropertyOperation()),
  );

/** Retrieves information about a bulk import job request. For more information, see Describe a bulk import job (CLI) in the Amazon Simple Storage Service User Guide. */
export const makeDescribeBulkImportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeBulkImportJobOperation()),
  );

/** Retrieves information about a computation model. */
export const makeDescribeComputationModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeComputationModelOperation()),
  );

/** Retrieves information about the execution summary of a computation model. */
export const makeDescribeComputationModelExecutionSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      describeComputationModelExecutionSummaryOperation(),
    ),
  );

/** Retrieves information about a dashboard. */
export const makeDescribeDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeDashboardOperation()),
  );

/** Retrieves information about a dataset. */
export const makeDescribeDataset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeDatasetOperation()),
  );

/** Retrieves information about a dataset export job. */
export const makeDescribeDatasetExportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeDatasetExportJobOperation()),
  );

/** Retrieves information about the default encryption configuration for the Amazon Web Services account in the default or specified Region. For more information, see Key management in the IoT SiteWise User Guide. */
export const makeDescribeDefaultEncryptionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      describeDefaultEncryptionConfigurationOperation(),
    ),
  );

/** Retrieves detailed information about a specific enrichment job, including its current status, configuration, and timestamps. */
export const makeDescribeEnrichmentJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeEnrichmentJobOperation()),
  );

/** Retrieves information about the execution. */
export const makeDescribeExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeExecutionOperation()),
  );

/** Retrieves information about a gateway. */
export const makeDescribeGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeGatewayOperation()),
  );

/** Each gateway capability defines data sources for a gateway. This is the namespace of the gateway capability. */
export const makeDescribeGatewayCapabilityConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      describeGatewayCapabilityConfigurationOperation(),
    ),
  );

/** Retrieves the current IoT SiteWise logging options. */
export const makeDescribeLoggingOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeLoggingOptionsOperation()),
  );

/** Retrieves detailed information about a specific pipeline in a workspace. */
export const makeDescribePipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describePipelineOperation()),
  );

/** Retrieves detailed information about a specific pipeline execution, including the overall execution status and the status of each individual compute node. Use this operation to monitor execution progress and inspect per-node results, environment variables, error details, and the lifecycle of retained execution artifacts. This call returns one page. Use describePipelineExecutionPages to read subsequent pages. */
export const makeDescribePipelineExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describePipelineExecutionOperation()),
  );

/** Retrieves information about a portal. */
export const makeDescribePortal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describePortalOperation()),
  );

/** Retrieves information about a project. */
export const makeDescribeProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeProjectOperation()),
  );

/** Retrieves information about a query, including its status. */
export const makeDescribeQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeQueryOperation()),
  );

/** Returns the current status and metadata of a single search, including the query that was submitted, the search type, and — when the search has failed — the reason. Use this to poll a search started with StartSearch until it reaches a terminal status (SUCCEEDED or FAILED). */
export const makeDescribeSearch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeSearchOperation()),
  );

/** Retrieves information about the storage configuration for IoT SiteWise. */
export const makeDescribeStorageConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      describeStorageConfigurationOperation(),
    ),
  );

/** Retrieves detailed information about a specific task in a workspace. */
export const makeDescribeTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeTaskOperation()),
  );

/** Retrieves information about a time series (data stream). */
export const makeDescribeTimeSeries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeTimeSeriesOperation()),
  );

/** Retrieves information about a workspace. */
export const makeDescribeWorkspace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(describeWorkspaceOperation()),
  );

/** Disassociates a child asset from the given parent asset through a hierarchy defined in the parent asset's model. Success means AWS accepted the request. */
export const makeDisassociateAssets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(disassociateAssetsOperation()),
  );

/** Disassociates a time series (data stream) from an asset property. Success means AWS accepted the request. */
export const makeDisassociateTimeSeriesFromAssetProperty = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      disassociateTimeSeriesFromAssetPropertyOperation(),
    ),
  );

/** Executes an action on a target resource. */
export const makeExecuteAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(executeActionOperation()),
  );

/** Run SQL queries to retrieve metadata and time-series data from asset models, assets, measurements, metrics, transforms, and aggregates. This call returns one page. Use executeQueryPages to read subsequent pages. */
export const makeExecuteQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(executeQueryOperation()),
  );

/** Gets aggregated values for an asset property. For more information, see Querying aggregates in the IoT SiteWise User Guide. This call returns one page. Use getAssetPropertyAggregatesPages to read subsequent pages. */
export const makeGetAssetPropertyAggregates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      getAssetPropertyAggregatesOperation(),
    ),
  );

/** Gets an asset property's current value. For more information, see Querying current values in the IoT SiteWise User Guide. */
export const makeGetAssetPropertyValue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(getAssetPropertyValueOperation()),
  );

/** Gets the history of an asset property's values. For more information, see Querying historical values in the IoT SiteWise User Guide. This call returns one page. Use getAssetPropertyValueHistoryPages to read subsequent pages. */
export const makeGetAssetPropertyValueHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      getAssetPropertyValueHistoryOperation(),
    ),
  );

/** Retrieves video data for a specific time range. */
export const makeGetCaptureData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(getCaptureDataOperation()),
  );

/** Get interpolated values for an asset property for a specified time interval, during a period of time. If your time series is missing data points during the specified time interval, you can use interpolation to estimate the missing data. This call returns one page. Use getInterpolatedAssetPropertyValuesPages to read subsequent pages. */
export const makeGetInterpolatedAssetPropertyValues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      getInterpolatedAssetPropertyValuesOperation(),
    ),
  );

/** Retrieves the paginated results of a query. Returns empty rows if the query is not yet complete. This call returns one page. Use getQueryResultsPages to read subsequent pages. */
export const makeGetQueryResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(getQueryResultsOperation()),
  );

/** Retrieves the ranked results of a search, ordered by descending relevance score. Results are available only after the search has reached the SUCCEEDED status. Calling this on a search that exists but has not yet completed returns InvalidRequestException, while calling it on a search that does not exist returns ResourceNotFoundException. The response is paginated: when nextToken is present, pass it on a subsequent call to retrieve the next page. This call returns one page. Use getSearchResultsPages to read subsequent pages. */
export const makeGetSearchResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(getSearchResultsOperation()),
  );

/** Invokes SiteWise Assistant to start or continue a conversation. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeInvokeAssistant = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindEventStreamResponseOperation(ioTSiteWiseService)(
        invokeAssistantOperation(),
        Union([
          Struct({
            eventType: Literal("accessDeniedException"),
            payload: awsJsonEventPayload(AccessDeniedException),
          }),
          Struct({
            eventType: Literal("conflictingOperationException"),
            payload: awsJsonEventPayload(ConflictingOperationException),
          }),
          Struct({
            eventType: Literal("internalFailureException"),
            payload: awsJsonEventPayload(InternalFailureException),
          }),
          Struct({
            eventType: Literal("invalidRequestException"),
            payload: awsJsonEventPayload(InvalidRequestException),
          }),
          Struct({
            eventType: Literal("limitExceededException"),
            payload: awsJsonEventPayload(LimitExceededException),
          }),
          Struct({
            eventType: Literal("output"),
            payload: awsJsonEventPayload(InvocationOutput),
          }),
          Struct({
            eventType: Literal("resourceNotFoundException"),
            payload: awsJsonEventPayload(ResourceNotFoundException),
          }),
          Struct({
            eventType: Literal("throttlingException"),
            payload: awsJsonEventPayload(ThrottlingException),
          }),
          Struct({
            eventType: Literal("trace"),
            payload: awsJsonEventPayload(Trace),
          }),
        ]).pipe(toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      map((response) => assign(response.headers, { body: response.body })),
    ),
  );

/** Retrieves a paginated list of access policies for an identity (an IAM Identity Center user, an IAM Identity Center group, or an IAM user) or an IoT SiteWise Monitor resource (a portal or project). This call returns one page. Use listAccessPoliciesPages to read subsequent pages. */
export const makeListAccessPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listAccessPoliciesOperation()),
  );

/** Retrieves a paginated list of actions for a specific target resource. This call returns one page. Use listActionsPages to read subsequent pages. */
export const makeListActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listActionsOperation()),
  );

/** Retrieves a paginated list of existing applications This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listApplicationsOperation()),
  );

/** Retrieves a paginated list of composite models associated with the asset model This call returns one page. Use listAssetModelCompositeModelsPages to read subsequent pages. */
export const makeListAssetModelCompositeModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      listAssetModelCompositeModelsOperation(),
    ),
  );

/** Retrieves a paginated list of properties associated with an asset model. If you update properties associated with the model before you finish listing all the properties, you need to start all over again. This call returns one page. Use listAssetModelPropertiesPages to read subsequent pages. */
export const makeListAssetModelProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listAssetModelPropertiesOperation()),
  );

/** Retrieves a paginated list of summaries of all asset models. This call returns one page. Use listAssetModelsPages to read subsequent pages. */
export const makeListAssetModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listAssetModelsOperation()),
  );

/** Retrieves a paginated list of properties associated with an asset. If you update properties associated with the model before you finish listing all the properties, you need to start all over again. This call returns one page. Use listAssetPropertiesPages to read subsequent pages. */
export const makeListAssetProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listAssetPropertiesOperation()),
  );

/** Retrieves a paginated list of asset relationships for an asset. You can use this operation to identify an asset's root asset and all associated assets between that asset and its root. This call returns one page. Use listAssetRelationshipsPages to read subsequent pages. */
export const makeListAssetRelationships = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listAssetRelationshipsOperation()),
  );

/** Retrieves a paginated list of asset summaries. This call returns one page. Use listAssetsPages to read subsequent pages. */
export const makeListAssets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listAssetsOperation()),
  );

/** Retrieves a paginated list of associated assets. This call returns one page. Use listAssociatedAssetsPages to read subsequent pages. */
export const makeListAssociatedAssets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listAssociatedAssetsOperation()),
  );

/** Retrieves a paginated list of bulk import job requests. For more information, see List bulk import jobs (CLI) in the IoT SiteWise User Guide. This call returns one page. Use listBulkImportJobsPages to read subsequent pages. */
export const makeListBulkImportJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listBulkImportJobsOperation()),
  );

/** Retrieves a paginated list of composition relationships for an asset model of type COMPONENT_MODEL. This call returns one page. Use listCompositionRelationshipsPages to read subsequent pages. */
export const makeListCompositionRelationships = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      listCompositionRelationshipsOperation(),
    ),
  );

/** Lists all data binding usages for computation models. This allows to identify where specific data bindings are being utilized across the computation models. This track dependencies between data sources and computation models. This call returns one page. Use listComputationModelDataBindingUsagesPages to read subsequent pages. */
export const makeListComputationModelDataBindingUsages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      listComputationModelDataBindingUsagesOperation(),
    ),
  );

/** Lists all distinct resources that are resolved from the executed actions of the computation model. This call returns one page. Use listComputationModelResolveToResourcesPages to read subsequent pages. */
export const makeListComputationModelResolveToResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      listComputationModelResolveToResourcesOperation(),
    ),
  );

/** Retrieves a paginated list of summaries of all computation models. This call returns one page. Use listComputationModelsPages to read subsequent pages. */
export const makeListComputationModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listComputationModelsOperation()),
  );

/** Retrieves a paginated list of dashboards for an IoT SiteWise Monitor project. This call returns one page. Use listDashboardsPages to read subsequent pages. */
export const makeListDashboards = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listDashboardsOperation()),
  );

/** Retrieves a paginated list of data segment relationships for a session dataset. Use this operation to find the curated datasets that reference data segments of the specified session dataset. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listDatasetDataSegmentRelationshipsPages to read subsequent pages. */
export const makeListDatasetDataSegmentRelationships = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      listDatasetDataSegmentRelationshipsOperation(),
    ),
  );

/** Retrieves a paginated list of data segments associated with a dataset. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listDatasetDataSegmentsPages to read subsequent pages. */
export const makeListDatasetDataSegments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listDatasetDataSegmentsOperation()),
  );

/** Retrieves a paginated list of dataset export jobs for a workspace. This call returns one page. Use listDatasetExportJobsPages to read subsequent pages. */
export const makeListDatasetExportJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listDatasetExportJobsOperation()),
  );

/** Retrieves a paginated list of datasets for a specific target resource. This call returns one page. Use listDatasetsPages to read subsequent pages. */
export const makeListDatasets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listDatasetsOperation()),
  );

/** Lists enrichment jobs within a workspace with optional filtering and pagination. Results are ordered by createdAt timestamp descending (newest first). This call returns one page. Use listEnrichmentJobsPages to read subsequent pages. */
export const makeListEnrichmentJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listEnrichmentJobsOperation()),
  );

/** Retrieves a paginated list of summaries of all executions. This call returns one page. Use listExecutionsPages to read subsequent pages. */
export const makeListExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listExecutionsOperation()),
  );

/** Retrieves a paginated list of gateways. This call returns one page. Use listGatewaysPages to read subsequent pages. */
export const makeListGateways = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listGatewaysOperation()),
  );

/** Retrieves a paginated list of asset models that have a specific interface asset model applied to them. This call returns one page. Use listInterfaceRelationshipsPages to read subsequent pages. */
export const makeListInterfaceRelationships = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      listInterfaceRelationshipsOperation(),
    ),
  );

/** Lists pipeline executions for a specific pipeline in a workspace. Supports filtering by state and time range. State can be combined with either startTime or endTime filters. Time range filters are grouped: use startTime filters (startTimeAfter, startTimeBefore) or endTime filters (endTimeAfter, endTimeBefore), but not both. Combining startTime and endTime filters returns an InvalidRequestException. Note: endTime filters only return executions in terminal states, as in-progress executions have no endTime. This call returns one page. Use listPipelineExecutionsPages to read subsequent pages. */
export const makeListPipelineExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listPipelineExecutionsOperation()),
  );

/** Lists pipelines in a workspace. To get complete details about a pipeline, use DescribePipeline. This call returns one page. Use listPipelinesPages to read subsequent pages. */
export const makeListPipelines = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listPipelinesOperation()),
  );

/** Retrieves a paginated list of IoT SiteWise Monitor portals. This call returns one page. Use listPortalsPages to read subsequent pages. */
export const makeListPortals = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listPortalsOperation()),
  );

/** Retrieves a paginated list of assets associated with an IoT SiteWise Monitor project. This call returns one page. Use listProjectAssetsPages to read subsequent pages. */
export const makeListProjectAssets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listProjectAssetsOperation()),
  );

/** Retrieves a paginated list of projects for an IoT SiteWise Monitor portal. This call returns one page. Use listProjectsPages to read subsequent pages. */
export const makeListProjects = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listProjectsOperation()),
  );

/** Retrieves a paginated list of queries for a workspace. This call returns one page. Use listQueriesPages to read subsequent pages. */
export const makeListQueries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listQueriesOperation()),
  );

/** Lists the searches in a workspace, most recently started first. Results can be narrowed with optional filters (status, search type, group, and started-at time range) and are paginated: when nextToken is present, pass it on a subsequent call to retrieve the next page. This call returns one page. Use listSearchesPages to read subsequent pages. */
export const makeListSearches = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listSearchesOperation()),
  );

/** Retrieves the list of tags for an IoT SiteWise resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listTagsForResourceOperation()),
  );

/** Lists tasks in a workspace. To get complete details about a task, use DescribeTask. This call returns one page. Use listTasksPages to read subsequent pages. */
export const makeListTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listTasksOperation()),
  );

/** Retrieves a paginated list of time series (data streams). This call returns one page. Use listTimeSeriesPages to read subsequent pages. */
export const makeListTimeSeries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listTimeSeriesOperation()),
  );

/** Retrieves a paginated list of workspaces. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listWorkspacesPages to read subsequent pages. */
export const makeListWorkspaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(listWorkspacesOperation()),
  );

/** Creates or updates an interface relationship between an asset model and an interface asset model. This operation applies an interface to an asset model. */
export const makePutAssetModelInterfaceRelationship = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      putAssetModelInterfaceRelationshipOperation(),
    ),
  );

/** Sets the default encryption configuration for the Amazon Web Services account. For more information, see Key management in the IoT SiteWise User Guide. */
export const makePutDefaultEncryptionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      putDefaultEncryptionConfigurationOperation(),
    ),
  );

/** Sets logging options for IoT SiteWise. Success means AWS accepted the request. */
export const makePutLoggingOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(putLoggingOptionsOperation()),
  );

/** Configures storage settings for IoT SiteWise. */
export const makePutStorageConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(putStorageConfigurationOperation()),
  );

/** Re-runs the failed compute nodes of a pipeline execution in place, on the same pipeline execution. Compute nodes that succeeded are not re-run, and compute nodes that were blocked by a failure run after their parents succeed. The execution keeps its inputs. */
export const makeRedrivePipelineExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(redrivePipelineExecutionOperation()),
  );

/** Starts execution of a pipeline in the specified workspace. Each compute node runs according to the DAG dependency order defined in the pipeline. Nodes without dependencies start immediately, while dependent nodes wait for all upstream nodes to complete successfully. */
export const makeStartPipelineExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(startPipelineExecutionOperation()),
  );

/** Starts an asynchronous SQL query against workspace telemetry, annotations, data segment, and dataset data. */
export const makeStartQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(startQueryOperation()),
  );

/** Starts an asynchronous search over the data in a workspace. The search runs in the background; the response returns immediately with a searchId and an initial status of QUEUED. Use DescribeSearch to poll for completion and GetSearchResults to retrieve the results once the search reaches SUCCEEDED. The request is idempotent on clientToken: repeating a call with the same token returns the original search instead of starting a new one. */
export const makeStartSearch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(startSearchOperation()),
  );

/** Adds tags to an IoT SiteWise resource. If a tag already exists for the resource, this operation updates the tag's value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(tagResourceOperation()),
  );

/** Removes a tag from an IoT SiteWise resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(untagResourceOperation()),
  );

/** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Success means AWS accepted the request. */
export const makeUpdateAccessPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateAccessPolicyOperation()),
  );

/** Updates an asset's name. For more information, see Updating assets and models in the IoT SiteWise User Guide. */
export const makeUpdateAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateAssetOperation()),
  );

/** Updates an asset model and all of the assets that were created from the model. Each asset created from the model inherits the updated asset model's property and hierarchy definitions. For more information, see Updating assets and models in the IoT SiteWise User Guide. */
export const makeUpdateAssetModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateAssetModelOperation()),
  );

/** Updates a composite model and all of the assets that were created from the model. Each asset created from the model inherits the updated asset model's property and hierarchy definitions. For more information, see Updating assets and models in the IoT SiteWise User Guide. */
export const makeUpdateAssetModelCompositeModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      updateAssetModelCompositeModelOperation(),
    ),
  );

/** Updates an asset property's alias and notification state. Success means AWS accepted the request. */
export const makeUpdateAssetProperty = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateAssetPropertyOperation()),
  );

/** Updates the computation model. */
export const makeUpdateComputationModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateComputationModelOperation()),
  );

/** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Success means AWS accepted the request. */
export const makeUpdateDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateDashboardOperation()),
  );

/** Updates a dataset. */
export const makeUpdateDataset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateDatasetOperation()),
  );

/** Updates a gateway's name. Success means AWS accepted the request. */
export const makeUpdateGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateGatewayOperation()),
  );

/** Updates a gateway capability configuration or defines a new capability configuration. Each gateway capability defines data sources for a gateway. */
export const makeUpdateGatewayCapabilityConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(
      updateGatewayCapabilityConfigurationOperation(),
    ),
  );

/** Updates an existing pipeline in the specified workspace. Only the fields provided in the request are updated; fields not included in the request are preserved unchanged. You can update the pipeline description, environment variables, and the list of compute nodes independently. */
export const makeUpdatePipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updatePipelineOperation()),
  );

/** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. */
export const makeUpdatePortal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updatePortalOperation()),
  );

/** The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Success means AWS accepted the request. */
export const makeUpdateProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateProjectOperation()),
  );

/** Updates an existing task in the specified workspace. Only the fields provided in the request are updated; fields not included in the request are preserved unchanged. */
export const makeUpdateTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateTaskOperation()),
  );

/** Updates a workspace. You can update only workspaces in the ACTIVE or FAILED state. Fields that you omit from the request are left unchanged. To recover a workspace in the FAILED state, call this operation and supply its encryption configuration again. */
export const makeUpdateWorkspace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSiteWiseService)(updateWorkspaceOperation()),
  );

/** The makeIoTSiteWiseClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIoTSiteWiseClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const listAssetPropertiesOperationDefinition = listAssetPropertiesOperation();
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
    cancelPipelineExecution: bindOperation(cancelPipelineExecutionOperation()),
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
    /** Deletes the retained artifacts of a FAILED pipeline execution before their retention period ends, including the shared storage that its compute nodes used. The pipeline execution remains FAILED, but it can no longer be re-driven once deletion begins. This operation is asynchronous: it returns DELETING while the retained artifacts are being deleted and DELETED once they are deleted. This operation is idempotent: calling it when retained artifacts are already DELETING or DELETED returns success with the current status. Calling it on an execution that is not FAILED returns a conflict error. Use DescribePipelineExecution to check the deletion status. */
    deletePipelineExecutionArtifacts: bindOperation(
      deletePipelineExecutionArtifactsOperation(),
    ),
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
    /** Retrieves detailed information about a specific pipeline execution, including the overall execution status and the status of each individual compute node. Use this operation to monitor execution progress and inspect per-node results, environment variables, error details, and the lifecycle of retained execution artifacts. This call returns one page. Use describePipelineExecutionPages to read subsequent pages. */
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
    invokeAssistant: flow(
      bindEventStreamResponseOperation(
        invokeAssistantOperation(),
        Union([
          Struct({
            eventType: Literal("accessDeniedException"),
            payload: awsJsonEventPayload(AccessDeniedException),
          }),
          Struct({
            eventType: Literal("conflictingOperationException"),
            payload: awsJsonEventPayload(ConflictingOperationException),
          }),
          Struct({
            eventType: Literal("internalFailureException"),
            payload: awsJsonEventPayload(InternalFailureException),
          }),
          Struct({
            eventType: Literal("invalidRequestException"),
            payload: awsJsonEventPayload(InvalidRequestException),
          }),
          Struct({
            eventType: Literal("limitExceededException"),
            payload: awsJsonEventPayload(LimitExceededException),
          }),
          Struct({
            eventType: Literal("output"),
            payload: awsJsonEventPayload(InvocationOutput),
          }),
          Struct({
            eventType: Literal("resourceNotFoundException"),
            payload: awsJsonEventPayload(ResourceNotFoundException),
          }),
          Struct({
            eventType: Literal("throttlingException"),
            payload: awsJsonEventPayload(ThrottlingException),
          }),
          Struct({
            eventType: Literal("trace"),
            payload: awsJsonEventPayload(Trace),
          }),
        ]).pipe(toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      map((response) => assign(response.headers, { body: response.body })),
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
    listAssetProperties: bindOperation(listAssetPropertiesOperationDefinition),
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
    putStorageConfiguration: bindOperation(putStorageConfigurationOperation()),
    /** Re-runs the failed compute nodes of a pipeline execution in place, on the same pipeline execution. Compute nodes that succeeded are not re-run, and compute nodes that were blocked by a failure run after their parents succeed. The execution keeps its inputs. */
    redrivePipelineExecution: bindOperation(
      redrivePipelineExecutionOperation(),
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
    listDashboardsPages: bindOperationPages(listDashboardsOperationDefinition),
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
    listExecutionsPages: bindOperationPages(listExecutionsOperationDefinition),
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
    listTimeSeriesPages: bindOperationPages(listTimeSeriesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkspacesPages: bindOperationPages(listWorkspacesOperationDefinition),
  };
});
