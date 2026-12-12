import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  CreateBatchInferenceJobRequest as Schemas_CreateBatchInferenceJobRequest,
  CreateBatchInferenceJobResponse as Schemas_CreateBatchInferenceJobResponse,
  CreateBatchSegmentJobRequest as Schemas_CreateBatchSegmentJobRequest,
  CreateBatchSegmentJobResponse as Schemas_CreateBatchSegmentJobResponse,
  CreateCampaignRequest as Schemas_CreateCampaignRequest,
  CreateCampaignResponse as Schemas_CreateCampaignResponse,
  CreateDataDeletionJobRequest as Schemas_CreateDataDeletionJobRequest,
  CreateDataDeletionJobResponse as Schemas_CreateDataDeletionJobResponse,
  CreateDatasetExportJobRequest as Schemas_CreateDatasetExportJobRequest,
  CreateDatasetExportJobResponse as Schemas_CreateDatasetExportJobResponse,
  CreateDatasetGroupRequest as Schemas_CreateDatasetGroupRequest,
  CreateDatasetGroupResponse as Schemas_CreateDatasetGroupResponse,
  CreateDatasetImportJobRequest as Schemas_CreateDatasetImportJobRequest,
  CreateDatasetImportJobResponse as Schemas_CreateDatasetImportJobResponse,
  CreateDatasetRequest as Schemas_CreateDatasetRequest,
  CreateDatasetResponse as Schemas_CreateDatasetResponse,
  CreateEventTrackerRequest as Schemas_CreateEventTrackerRequest,
  CreateEventTrackerResponse as Schemas_CreateEventTrackerResponse,
  CreateFilterRequest as Schemas_CreateFilterRequest,
  CreateFilterResponse as Schemas_CreateFilterResponse,
  CreateMetricAttributionRequest as Schemas_CreateMetricAttributionRequest,
  CreateMetricAttributionResponse as Schemas_CreateMetricAttributionResponse,
  CreateRecommenderRequest as Schemas_CreateRecommenderRequest,
  CreateRecommenderResponse as Schemas_CreateRecommenderResponse,
  CreateSchemaRequest as Schemas_CreateSchemaRequest,
  CreateSchemaResponse as Schemas_CreateSchemaResponse,
  CreateSolutionRequest as Schemas_CreateSolutionRequest,
  CreateSolutionResponse as Schemas_CreateSolutionResponse,
  CreateSolutionVersionRequest as Schemas_CreateSolutionVersionRequest,
  CreateSolutionVersionResponse as Schemas_CreateSolutionVersionResponse,
  DeleteCampaignRequest as Schemas_DeleteCampaignRequest,
  DeleteDatasetGroupRequest as Schemas_DeleteDatasetGroupRequest,
  DeleteDatasetRequest as Schemas_DeleteDatasetRequest,
  DeleteEventTrackerRequest as Schemas_DeleteEventTrackerRequest,
  DeleteFilterRequest as Schemas_DeleteFilterRequest,
  DeleteMetricAttributionRequest as Schemas_DeleteMetricAttributionRequest,
  DeleteRecommenderRequest as Schemas_DeleteRecommenderRequest,
  DeleteSchemaRequest as Schemas_DeleteSchemaRequest,
  DeleteSolutionRequest as Schemas_DeleteSolutionRequest,
  DescribeAlgorithmRequest as Schemas_DescribeAlgorithmRequest,
  DescribeAlgorithmResponse as Schemas_DescribeAlgorithmResponse,
  DescribeBatchInferenceJobRequest as Schemas_DescribeBatchInferenceJobRequest,
  DescribeBatchInferenceJobResponse as Schemas_DescribeBatchInferenceJobResponse,
  DescribeBatchSegmentJobRequest as Schemas_DescribeBatchSegmentJobRequest,
  DescribeBatchSegmentJobResponse as Schemas_DescribeBatchSegmentJobResponse,
  DescribeCampaignRequest as Schemas_DescribeCampaignRequest,
  DescribeCampaignResponse as Schemas_DescribeCampaignResponse,
  DescribeDataDeletionJobRequest as Schemas_DescribeDataDeletionJobRequest,
  DescribeDataDeletionJobResponse as Schemas_DescribeDataDeletionJobResponse,
  DescribeDatasetExportJobRequest as Schemas_DescribeDatasetExportJobRequest,
  DescribeDatasetExportJobResponse as Schemas_DescribeDatasetExportJobResponse,
  DescribeDatasetGroupRequest as Schemas_DescribeDatasetGroupRequest,
  DescribeDatasetGroupResponse as Schemas_DescribeDatasetGroupResponse,
  DescribeDatasetImportJobRequest as Schemas_DescribeDatasetImportJobRequest,
  DescribeDatasetImportJobResponse as Schemas_DescribeDatasetImportJobResponse,
  DescribeDatasetRequest as Schemas_DescribeDatasetRequest,
  DescribeDatasetResponse as Schemas_DescribeDatasetResponse,
  DescribeEventTrackerRequest as Schemas_DescribeEventTrackerRequest,
  DescribeEventTrackerResponse as Schemas_DescribeEventTrackerResponse,
  DescribeFeatureTransformationRequest as Schemas_DescribeFeatureTransformationRequest,
  DescribeFeatureTransformationResponse as Schemas_DescribeFeatureTransformationResponse,
  DescribeFilterRequest as Schemas_DescribeFilterRequest,
  DescribeFilterResponse as Schemas_DescribeFilterResponse,
  DescribeMetricAttributionRequest as Schemas_DescribeMetricAttributionRequest,
  DescribeMetricAttributionResponse as Schemas_DescribeMetricAttributionResponse,
  DescribeRecipeRequest as Schemas_DescribeRecipeRequest,
  DescribeRecipeResponse as Schemas_DescribeRecipeResponse,
  DescribeRecommenderRequest as Schemas_DescribeRecommenderRequest,
  DescribeRecommenderResponse as Schemas_DescribeRecommenderResponse,
  DescribeSchemaRequest as Schemas_DescribeSchemaRequest,
  DescribeSchemaResponse as Schemas_DescribeSchemaResponse,
  DescribeSolutionRequest as Schemas_DescribeSolutionRequest,
  DescribeSolutionResponse as Schemas_DescribeSolutionResponse,
  DescribeSolutionVersionRequest as Schemas_DescribeSolutionVersionRequest,
  DescribeSolutionVersionResponse as Schemas_DescribeSolutionVersionResponse,
  GetSolutionMetricsRequest as Schemas_GetSolutionMetricsRequest,
  GetSolutionMetricsResponse as Schemas_GetSolutionMetricsResponse,
  InvalidInputException as Schemas_InvalidInputException,
  InvalidNextTokenException as Schemas_InvalidNextTokenException,
  LimitExceededException as Schemas_LimitExceededException,
  ListBatchInferenceJobsRequest as Schemas_ListBatchInferenceJobsRequest,
  ListBatchInferenceJobsResponse as Schemas_ListBatchInferenceJobsResponse,
  ListBatchSegmentJobsRequest as Schemas_ListBatchSegmentJobsRequest,
  ListBatchSegmentJobsResponse as Schemas_ListBatchSegmentJobsResponse,
  ListCampaignsRequest as Schemas_ListCampaignsRequest,
  ListCampaignsResponse as Schemas_ListCampaignsResponse,
  ListDataDeletionJobsRequest as Schemas_ListDataDeletionJobsRequest,
  ListDataDeletionJobsResponse as Schemas_ListDataDeletionJobsResponse,
  ListDatasetExportJobsRequest as Schemas_ListDatasetExportJobsRequest,
  ListDatasetExportJobsResponse as Schemas_ListDatasetExportJobsResponse,
  ListDatasetGroupsRequest as Schemas_ListDatasetGroupsRequest,
  ListDatasetGroupsResponse as Schemas_ListDatasetGroupsResponse,
  ListDatasetImportJobsRequest as Schemas_ListDatasetImportJobsRequest,
  ListDatasetImportJobsResponse as Schemas_ListDatasetImportJobsResponse,
  ListDatasetsRequest as Schemas_ListDatasetsRequest,
  ListDatasetsResponse as Schemas_ListDatasetsResponse,
  ListEventTrackersRequest as Schemas_ListEventTrackersRequest,
  ListEventTrackersResponse as Schemas_ListEventTrackersResponse,
  ListFiltersRequest as Schemas_ListFiltersRequest,
  ListFiltersResponse as Schemas_ListFiltersResponse,
  ListMetricAttributionMetricsRequest as Schemas_ListMetricAttributionMetricsRequest,
  ListMetricAttributionMetricsResponse as Schemas_ListMetricAttributionMetricsResponse,
  ListMetricAttributionsRequest as Schemas_ListMetricAttributionsRequest,
  ListMetricAttributionsResponse as Schemas_ListMetricAttributionsResponse,
  ListRecipesRequest as Schemas_ListRecipesRequest,
  ListRecipesResponse as Schemas_ListRecipesResponse,
  ListRecommendersRequest as Schemas_ListRecommendersRequest,
  ListRecommendersResponse as Schemas_ListRecommendersResponse,
  ListSchemasRequest as Schemas_ListSchemasRequest,
  ListSchemasResponse as Schemas_ListSchemasResponse,
  ListSolutionsRequest as Schemas_ListSolutionsRequest,
  ListSolutionsResponse as Schemas_ListSolutionsResponse,
  ListSolutionVersionsRequest as Schemas_ListSolutionVersionsRequest,
  ListSolutionVersionsResponse as Schemas_ListSolutionVersionsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ResourceAlreadyExistsException as Schemas_ResourceAlreadyExistsException,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  StartRecommenderRequest as Schemas_StartRecommenderRequest,
  StartRecommenderResponse as Schemas_StartRecommenderResponse,
  StopRecommenderRequest as Schemas_StopRecommenderRequest,
  StopRecommenderResponse as Schemas_StopRecommenderResponse,
  StopSolutionVersionCreationRequest as Schemas_StopSolutionVersionCreationRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  TooManyTagKeysException as Schemas_TooManyTagKeysException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateCampaignRequest as Schemas_UpdateCampaignRequest,
  UpdateCampaignResponse as Schemas_UpdateCampaignResponse,
  UpdateDatasetRequest as Schemas_UpdateDatasetRequest,
  UpdateDatasetResponse as Schemas_UpdateDatasetResponse,
  UpdateMetricAttributionRequest as Schemas_UpdateMetricAttributionRequest,
  UpdateMetricAttributionResponse as Schemas_UpdateMetricAttributionResponse,
  UpdateRecommenderRequest as Schemas_UpdateRecommenderRequest,
  UpdateRecommenderResponse as Schemas_UpdateRecommenderResponse,
  UpdateSolutionRequest as Schemas_UpdateSolutionRequest,
  UpdateSolutionResponse as Schemas_UpdateSolutionResponse,
} from "./schemas.js";

export const personalizeService: AwsServiceDefinition = {
  service: "com.amazonaws.personalize#AmazonPersonalize",
  version: "2018-05-22",
  protocol: "awsJson1_1",
  signingName: "personalize",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://personalize.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://personalize.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://personalize.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://personalize.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://personalize.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://personalize.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://personalize-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://personalize-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://personalize-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://personalize-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://personalize-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://personalize-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://personalize.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://personalize.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://personalize.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://personalize.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://personalize.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://personalize.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://personalize-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://personalize-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://personalize-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://personalize-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://personalize-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://personalize-fips.{region}.api.amazonwebservices.eu",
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

const personalizeErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: Schemas_InvalidInputException,
};

const personalizeErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const personalizeErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistsException,
};

const personalizeErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const personalizeErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const personalizeErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const personalizeErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas_InvalidNextTokenException,
};

const personalizeErrorTooManyTagKeysException = {
  name: "TooManyTagKeysException",
  retryable: null,
  schema: Schemas_TooManyTagKeysException,
};

const createBatchInferenceJobOperation = () =>
  ({
    name: "CreateBatchInferenceJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.CreateBatchInferenceJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateBatchInferenceJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateBatchInferenceJobRequest,
    output: Schemas_CreateBatchInferenceJobResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorTooManyTagsException,
      personalizeErrorResourceAlreadyExistsException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorLimitExceededException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const createBatchSegmentJobOperation = () =>
  ({
    name: "CreateBatchSegmentJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.CreateBatchSegmentJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateBatchSegmentJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateBatchSegmentJobRequest,
    output: Schemas_CreateBatchSegmentJobResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorTooManyTagsException,
      personalizeErrorResourceAlreadyExistsException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorLimitExceededException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const createCampaignOperation = () =>
  ({
    name: "CreateCampaign",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.CreateCampaign",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateCampaignRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateCampaignRequest,
    output: Schemas_CreateCampaignResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorTooManyTagsException,
      personalizeErrorResourceAlreadyExistsException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorLimitExceededException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const createDataDeletionJobOperation = () =>
  ({
    name: "CreateDataDeletionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.CreateDataDeletionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDataDeletionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDataDeletionJobRequest,
    output: Schemas_CreateDataDeletionJobResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorTooManyTagsException,
      personalizeErrorResourceAlreadyExistsException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorLimitExceededException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const createDatasetOperation = () =>
  ({
    name: "CreateDataset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.CreateDataset",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDatasetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDatasetRequest,
    output: Schemas_CreateDatasetResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorTooManyTagsException,
      personalizeErrorResourceAlreadyExistsException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorLimitExceededException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const createDatasetExportJobOperation = () =>
  ({
    name: "CreateDatasetExportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.CreateDatasetExportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDatasetExportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDatasetExportJobRequest,
    output: Schemas_CreateDatasetExportJobResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorTooManyTagsException,
      personalizeErrorResourceAlreadyExistsException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorLimitExceededException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const createDatasetGroupOperation = () =>
  ({
    name: "CreateDatasetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.CreateDatasetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDatasetGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDatasetGroupRequest,
    output: Schemas_CreateDatasetGroupResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorTooManyTagsException,
      personalizeErrorResourceAlreadyExistsException,
      personalizeErrorLimitExceededException,
    ],
  }) as const;

const createDatasetImportJobOperation = () =>
  ({
    name: "CreateDatasetImportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.CreateDatasetImportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDatasetImportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDatasetImportJobRequest,
    output: Schemas_CreateDatasetImportJobResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorTooManyTagsException,
      personalizeErrorResourceAlreadyExistsException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorLimitExceededException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const createEventTrackerOperation = () =>
  ({
    name: "CreateEventTracker",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.CreateEventTracker",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateEventTrackerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateEventTrackerRequest,
    output: Schemas_CreateEventTrackerResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorTooManyTagsException,
      personalizeErrorResourceAlreadyExistsException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorLimitExceededException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const createFilterOperation = () =>
  ({
    name: "CreateFilter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.CreateFilter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateFilterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateFilterRequest,
    output: Schemas_CreateFilterResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorTooManyTagsException,
      personalizeErrorResourceAlreadyExistsException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorLimitExceededException,
    ],
  }) as const;

const createMetricAttributionOperation = () =>
  ({
    name: "CreateMetricAttribution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.CreateMetricAttribution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateMetricAttributionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateMetricAttributionRequest,
    output: Schemas_CreateMetricAttributionResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceAlreadyExistsException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorLimitExceededException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const createRecommenderOperation = () =>
  ({
    name: "CreateRecommender",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.CreateRecommender",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateRecommenderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateRecommenderRequest,
    output: Schemas_CreateRecommenderResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorTooManyTagsException,
      personalizeErrorResourceAlreadyExistsException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorLimitExceededException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const createSchemaOperation = () =>
  ({
    name: "CreateSchema",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.CreateSchema",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateSchemaRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateSchemaRequest,
    output: Schemas_CreateSchemaResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceAlreadyExistsException,
      personalizeErrorLimitExceededException,
    ],
  }) as const;

const createSolutionOperation = () =>
  ({
    name: "CreateSolution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.CreateSolution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateSolutionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateSolutionRequest,
    output: Schemas_CreateSolutionResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorTooManyTagsException,
      personalizeErrorResourceAlreadyExistsException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorLimitExceededException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const createSolutionVersionOperation = () =>
  ({
    name: "CreateSolutionVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.CreateSolutionVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateSolutionVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateSolutionVersionRequest,
    output: Schemas_CreateSolutionVersionResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorTooManyTagsException,
      personalizeErrorResourceAlreadyExistsException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorLimitExceededException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const deleteCampaignOperation = () =>
  ({
    name: "DeleteCampaign",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DeleteCampaign",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteCampaignRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteCampaignRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const deleteDatasetOperation = () =>
  ({
    name: "DeleteDataset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DeleteDataset",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDatasetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDatasetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const deleteDatasetGroupOperation = () =>
  ({
    name: "DeleteDatasetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DeleteDatasetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDatasetGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDatasetGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const deleteEventTrackerOperation = () =>
  ({
    name: "DeleteEventTracker",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DeleteEventTracker",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteEventTrackerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteEventTrackerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const deleteFilterOperation = () =>
  ({
    name: "DeleteFilter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DeleteFilter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteFilterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteFilterRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const deleteMetricAttributionOperation = () =>
  ({
    name: "DeleteMetricAttribution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DeleteMetricAttribution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteMetricAttributionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteMetricAttributionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const deleteRecommenderOperation = () =>
  ({
    name: "DeleteRecommender",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DeleteRecommender",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRecommenderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRecommenderRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const deleteSchemaOperation = () =>
  ({
    name: "DeleteSchema",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DeleteSchema",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteSchemaRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteSchemaRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const deleteSolutionOperation = () =>
  ({
    name: "DeleteSolution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DeleteSolution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteSolutionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteSolutionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const describeAlgorithmOperation = () =>
  ({
    name: "DescribeAlgorithm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DescribeAlgorithm",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAlgorithmRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAlgorithmRequest,
    output: Schemas_DescribeAlgorithmResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const describeBatchInferenceJobOperation = () =>
  ({
    name: "DescribeBatchInferenceJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DescribeBatchInferenceJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeBatchInferenceJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeBatchInferenceJobRequest,
    output: Schemas_DescribeBatchInferenceJobResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const describeBatchSegmentJobOperation = () =>
  ({
    name: "DescribeBatchSegmentJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DescribeBatchSegmentJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeBatchSegmentJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeBatchSegmentJobRequest,
    output: Schemas_DescribeBatchSegmentJobResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const describeCampaignOperation = () =>
  ({
    name: "DescribeCampaign",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DescribeCampaign",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeCampaignRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeCampaignRequest,
    output: Schemas_DescribeCampaignResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const describeDataDeletionJobOperation = () =>
  ({
    name: "DescribeDataDeletionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DescribeDataDeletionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeDataDeletionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDataDeletionJobRequest,
    output: Schemas_DescribeDataDeletionJobResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const describeDatasetOperation = () =>
  ({
    name: "DescribeDataset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DescribeDataset",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeDatasetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDatasetRequest,
    output: Schemas_DescribeDatasetResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const describeDatasetExportJobOperation = () =>
  ({
    name: "DescribeDatasetExportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DescribeDatasetExportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeDatasetExportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDatasetExportJobRequest,
    output: Schemas_DescribeDatasetExportJobResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const describeDatasetGroupOperation = () =>
  ({
    name: "DescribeDatasetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DescribeDatasetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeDatasetGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDatasetGroupRequest,
    output: Schemas_DescribeDatasetGroupResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const describeDatasetImportJobOperation = () =>
  ({
    name: "DescribeDatasetImportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DescribeDatasetImportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeDatasetImportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDatasetImportJobRequest,
    output: Schemas_DescribeDatasetImportJobResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const describeEventTrackerOperation = () =>
  ({
    name: "DescribeEventTracker",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DescribeEventTracker",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEventTrackerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEventTrackerRequest,
    output: Schemas_DescribeEventTrackerResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const describeFeatureTransformationOperation = () =>
  ({
    name: "DescribeFeatureTransformation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DescribeFeatureTransformation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeFeatureTransformationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFeatureTransformationRequest,
    output: Schemas_DescribeFeatureTransformationResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const describeFilterOperation = () =>
  ({
    name: "DescribeFilter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DescribeFilter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeFilterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFilterRequest,
    output: Schemas_DescribeFilterResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const describeMetricAttributionOperation = () =>
  ({
    name: "DescribeMetricAttribution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DescribeMetricAttribution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeMetricAttributionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeMetricAttributionRequest,
    output: Schemas_DescribeMetricAttributionResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const describeRecipeOperation = () =>
  ({
    name: "DescribeRecipe",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DescribeRecipe",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeRecipeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeRecipeRequest,
    output: Schemas_DescribeRecipeResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const describeRecommenderOperation = () =>
  ({
    name: "DescribeRecommender",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DescribeRecommender",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeRecommenderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeRecommenderRequest,
    output: Schemas_DescribeRecommenderResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const describeSchemaOperation = () =>
  ({
    name: "DescribeSchema",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DescribeSchema",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeSchemaRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeSchemaRequest,
    output: Schemas_DescribeSchemaResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const describeSolutionOperation = () =>
  ({
    name: "DescribeSolution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DescribeSolution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeSolutionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeSolutionRequest,
    output: Schemas_DescribeSolutionResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const describeSolutionVersionOperation = () =>
  ({
    name: "DescribeSolutionVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.DescribeSolutionVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeSolutionVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeSolutionVersionRequest,
    output: Schemas_DescribeSolutionVersionResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const getSolutionMetricsOperation = () =>
  ({
    name: "GetSolutionMetrics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.GetSolutionMetrics",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetSolutionMetricsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetSolutionMetricsRequest,
    output: Schemas_GetSolutionMetricsResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const listBatchInferenceJobsOperation = () =>
  ({
    name: "ListBatchInferenceJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.ListBatchInferenceJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListBatchInferenceJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListBatchInferenceJobsRequest,
    output: Schemas_ListBatchInferenceJobsResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorInvalidNextTokenException,
    ],
  }) as const;

const listBatchSegmentJobsOperation = () =>
  ({
    name: "ListBatchSegmentJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.ListBatchSegmentJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListBatchSegmentJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListBatchSegmentJobsRequest,
    output: Schemas_ListBatchSegmentJobsResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorInvalidNextTokenException,
    ],
  }) as const;

const listCampaignsOperation = () =>
  ({
    name: "ListCampaigns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.ListCampaigns",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListCampaignsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCampaignsRequest,
    output: Schemas_ListCampaignsResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorInvalidNextTokenException,
    ],
  }) as const;

const listDataDeletionJobsOperation = () =>
  ({
    name: "ListDataDeletionJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.ListDataDeletionJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListDataDeletionJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDataDeletionJobsRequest,
    output: Schemas_ListDataDeletionJobsResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorInvalidNextTokenException,
    ],
  }) as const;

const listDatasetExportJobsOperation = () =>
  ({
    name: "ListDatasetExportJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.ListDatasetExportJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDatasetExportJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDatasetExportJobsRequest,
    output: Schemas_ListDatasetExportJobsResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorInvalidNextTokenException,
    ],
  }) as const;

const listDatasetGroupsOperation = () =>
  ({
    name: "ListDatasetGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.ListDatasetGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDatasetGroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDatasetGroupsRequest,
    output: Schemas_ListDatasetGroupsResponse,
    errors: [personalizeErrorInvalidNextTokenException],
  }) as const;

const listDatasetImportJobsOperation = () =>
  ({
    name: "ListDatasetImportJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.ListDatasetImportJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDatasetImportJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDatasetImportJobsRequest,
    output: Schemas_ListDatasetImportJobsResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorInvalidNextTokenException,
    ],
  }) as const;

const listDatasetsOperation = () =>
  ({
    name: "ListDatasets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.ListDatasets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDatasetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDatasetsRequest,
    output: Schemas_ListDatasetsResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorInvalidNextTokenException,
    ],
  }) as const;

const listEventTrackersOperation = () =>
  ({
    name: "ListEventTrackers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.ListEventTrackers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListEventTrackersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListEventTrackersRequest,
    output: Schemas_ListEventTrackersResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorInvalidNextTokenException,
    ],
  }) as const;

const listFiltersOperation = () =>
  ({
    name: "ListFilters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.ListFilters",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListFiltersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListFiltersRequest,
    output: Schemas_ListFiltersResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorInvalidNextTokenException,
    ],
  }) as const;

const listMetricAttributionMetricsOperation = () =>
  ({
    name: "ListMetricAttributionMetrics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.ListMetricAttributionMetrics",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListMetricAttributionMetricsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListMetricAttributionMetricsRequest,
    output: Schemas_ListMetricAttributionMetricsResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorInvalidNextTokenException,
    ],
  }) as const;

const listMetricAttributionsOperation = () =>
  ({
    name: "ListMetricAttributions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.ListMetricAttributions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListMetricAttributionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListMetricAttributionsRequest,
    output: Schemas_ListMetricAttributionsResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorInvalidNextTokenException,
    ],
  }) as const;

const listRecipesOperation = () =>
  ({
    name: "ListRecipes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.ListRecipes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListRecipesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRecipesRequest,
    output: Schemas_ListRecipesResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorInvalidNextTokenException,
    ],
  }) as const;

const listRecommendersOperation = () =>
  ({
    name: "ListRecommenders",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.ListRecommenders",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListRecommendersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRecommendersRequest,
    output: Schemas_ListRecommendersResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorInvalidNextTokenException,
    ],
  }) as const;

const listSchemasOperation = () =>
  ({
    name: "ListSchemas",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.ListSchemas",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListSchemasRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListSchemasRequest,
    output: Schemas_ListSchemasResponse,
    errors: [personalizeErrorInvalidNextTokenException],
  }) as const;

const listSolutionVersionsOperation = () =>
  ({
    name: "ListSolutionVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.ListSolutionVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListSolutionVersionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListSolutionVersionsRequest,
    output: Schemas_ListSolutionVersionsResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorInvalidNextTokenException,
      personalizeErrorResourceNotFoundException,
    ],
  }) as const;

const listSolutionsOperation = () =>
  ({
    name: "ListSolutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.ListSolutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListSolutionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListSolutionsRequest,
    output: Schemas_ListSolutionsResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorInvalidNextTokenException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const startRecommenderOperation = () =>
  ({
    name: "StartRecommender",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.StartRecommender",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartRecommenderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartRecommenderRequest,
    output: Schemas_StartRecommenderResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const stopRecommenderOperation = () =>
  ({
    name: "StopRecommender",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.StopRecommender",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopRecommenderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopRecommenderRequest,
    output: Schemas_StopRecommenderResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const stopSolutionVersionCreationOperation = () =>
  ({
    name: "StopSolutionVersionCreation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.StopSolutionVersionCreation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopSolutionVersionCreationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopSolutionVersionCreationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorTooManyTagsException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorLimitExceededException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorTooManyTagKeysException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const updateCampaignOperation = () =>
  ({
    name: "UpdateCampaign",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.UpdateCampaign",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateCampaignRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateCampaignRequest,
    output: Schemas_UpdateCampaignResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const updateDatasetOperation = () =>
  ({
    name: "UpdateDataset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.UpdateDataset",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDatasetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDatasetRequest,
    output: Schemas_UpdateDatasetResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const updateMetricAttributionOperation = () =>
  ({
    name: "UpdateMetricAttribution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.UpdateMetricAttribution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateMetricAttributionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateMetricAttributionRequest,
    output: Schemas_UpdateMetricAttributionResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceAlreadyExistsException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const updateRecommenderOperation = () =>
  ({
    name: "UpdateRecommender",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.UpdateRecommender",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateRecommenderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateRecommenderRequest,
    output: Schemas_UpdateRecommenderResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

const updateSolutionOperation = () =>
  ({
    name: "UpdateSolution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonPersonalize.UpdateSolution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateSolutionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateSolutionRequest,
    output: Schemas_UpdateSolutionResponse,
    errors: [
      personalizeErrorInvalidInputException,
      personalizeErrorResourceNotFoundException,
      personalizeErrorLimitExceededException,
      personalizeErrorResourceInUseException,
    ],
  }) as const;

/** Generates batch recommendations based on a list of items or users stored in Amazon S3 and exports the recommendations to an Amazon S3 bucket. */
export const makeCreateBatchInferenceJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(createBatchInferenceJobOperation()),
  );

/** Creates a batch segment job. The operation can handle up to 50 million records and the input file must be in JSON format. For more information, see Getting batch recommendations and user segments. */
export const makeCreateBatchSegmentJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(createBatchSegmentJobOperation()),
  );

/** You incur campaign costs while it is active. To avoid unnecessary costs, make sure to delete the campaign when you are finished. For information about campaign costs, see Amazon Personalize pricing. */
export const makeCreateCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(createCampaignOperation()),
  );

/** Creates a batch job that deletes all references to specific users from an Amazon Personalize dataset group in batches. You specify the users to delete in a CSV file of userIds in an Amazon S3 bucket. After a job completes, Amazon Personalize no longer trains on the users’ data and no longer considers the users when generating user segments. For more information about creating a data deletion job, see Deleting users. */
export const makeCreateDataDeletionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(createDataDeletionJobOperation()),
  );

/** Creates an empty dataset and adds it to the specified dataset group. Use CreateDatasetImportJob to import your training data to a dataset. */
export const makeCreateDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(createDatasetOperation()),
  );

/** Creates a job that exports data from your dataset to an Amazon S3 bucket. To allow Amazon Personalize to export the training data, you must specify an service-linked IAM role that gives Amazon Personalize PutObject permissions for your Amazon S3 bucket. For information, see Exporting a dataset in the Amazon Personalize developer guide. */
export const makeCreateDatasetExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(createDatasetExportJobOperation()),
  );

/** Creates an empty dataset group. A dataset group is a container for Amazon Personalize resources. A dataset group can contain at most three datasets, one for each type of dataset: */
export const makeCreateDatasetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(createDatasetGroupOperation()),
  );

/** Creates a job that imports training data from your data source (an Amazon S3 bucket) to an Amazon Personalize dataset. To allow Amazon Personalize to import the training data, you must specify an IAM service role that has permission to read from the data source, as Amazon Personalize makes a copy of your data and processes it internally. For information on granting access to your Amazon S3 bucket, see Giving Amazon Personalize Access to Amazon S3 Resources. */
export const makeCreateDatasetImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(createDatasetImportJobOperation()),
  );

/** Creates an event tracker that you use when adding event data to a specified dataset group using the PutEvents API. */
export const makeCreateEventTracker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(createEventTrackerOperation()),
  );

/** Creates a recommendation filter. For more information, see Filtering recommendations and user segments. */
export const makeCreateFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(createFilterOperation()),
  );

/** Creates a metric attribution. A metric attribution creates reports on the data that you import into Amazon Personalize. Depending on how you imported the data, you can view reports in Amazon CloudWatch or Amazon S3. For more information, see Measuring impact of recommendations. */
export const makeCreateMetricAttribution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(createMetricAttributionOperation()),
  );

/** Creates a recommender with the recipe (a Domain dataset group use case) you specify. You create recommenders for a Domain dataset group and specify the recommender's Amazon Resource Name (ARN) when you make a GetRecommendations request. */
export const makeCreateRecommender = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(createRecommenderOperation()),
  );

/** Creates an Amazon Personalize schema from the specified schema string. The schema you create must be in Avro JSON format. */
export const makeCreateSchema = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(createSchemaOperation()),
  );

/** By default, all new solutions use automatic training. With automatic training, you incur training costs while your solution is active. To avoid unnecessary costs, when you are finished you can update the solution to turn off automatic training. For information about training costs, see Amazon Personalize pricing. */
export const makeCreateSolution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(createSolutionOperation()),
  );

/** Trains or retrains an active solution in a Custom dataset group. A solution is created using the CreateSolution operation and must be in the ACTIVE state before calling CreateSolutionVersion. A new version of the solution is created every time you call this operation. */
export const makeCreateSolutionVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(createSolutionVersionOperation()),
  );

/** Removes a campaign by deleting the solution deployment. The solution that the campaign is based on is not deleted and can be redeployed when needed. A deleted campaign can no longer be specified in a GetRecommendations request. For information on creating campaigns, see CreateCampaign. Success means AWS accepted the request. */
export const makeDeleteCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(deleteCampaignOperation()),
  );

/** Deletes a dataset. You can't delete a dataset if an associated DatasetImportJob or SolutionVersion is in the CREATE PENDING or IN PROGRESS state. For more information about deleting datasets, see Deleting a dataset. Success means AWS accepted the request. */
export const makeDeleteDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(deleteDatasetOperation()),
  );

/** Deletes a dataset group. Before you delete a dataset group, you must delete the following: Success means AWS accepted the request. */
export const makeDeleteDatasetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(deleteDatasetGroupOperation()),
  );

/** Deletes the event tracker. Does not delete the dataset from the dataset group. For more information on event trackers, see CreateEventTracker. Success means AWS accepted the request. */
export const makeDeleteEventTracker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(deleteEventTrackerOperation()),
  );

/** Deletes a filter. Success means AWS accepted the request. */
export const makeDeleteFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(deleteFilterOperation()),
  );

/** Deletes a metric attribution. Success means AWS accepted the request. */
export const makeDeleteMetricAttribution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(deleteMetricAttributionOperation()),
  );

/** Deactivates and removes a recommender. A deleted recommender can no longer be specified in a GetRecommendations request. Success means AWS accepted the request. */
export const makeDeleteRecommender = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(deleteRecommenderOperation()),
  );

/** Deletes a schema. Before deleting a schema, you must delete all datasets referencing the schema. For more information on schemas, see CreateSchema. Success means AWS accepted the request. */
export const makeDeleteSchema = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(deleteSchemaOperation()),
  );

/** Deletes all versions of a solution and the Solution object itself. Before deleting a solution, you must delete all campaigns based on the solution. To determine what campaigns are using the solution, call ListCampaigns and supply the Amazon Resource Name (ARN) of the solution. You can't delete a solution if an associated SolutionVersion is in the CREATE PENDING or IN PROGRESS state. For more information on solutions, see CreateSolution. Success means AWS accepted the request. */
export const makeDeleteSolution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(deleteSolutionOperation()),
  );

/** Describes the given algorithm. */
export const makeDescribeAlgorithm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(describeAlgorithmOperation()),
  );

/** Gets the properties of a batch inference job including name, Amazon Resource Name (ARN), status, input and output configurations, and the ARN of the solution version used to generate the recommendations. */
export const makeDescribeBatchInferenceJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(describeBatchInferenceJobOperation()),
  );

/** Gets the properties of a batch segment job including name, Amazon Resource Name (ARN), status, input and output configurations, and the ARN of the solution version used to generate segments. */
export const makeDescribeBatchSegmentJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(describeBatchSegmentJobOperation()),
  );

/** Describes the given campaign, including its status. */
export const makeDescribeCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(describeCampaignOperation()),
  );

/** Describes the data deletion job created by CreateDataDeletionJob, including the job status. */
export const makeDescribeDataDeletionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(describeDataDeletionJobOperation()),
  );

/** Describes the given dataset. For more information on datasets, see CreateDataset. */
export const makeDescribeDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(describeDatasetOperation()),
  );

/** Describes the dataset export job created by CreateDatasetExportJob, including the export job status. */
export const makeDescribeDatasetExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(describeDatasetExportJobOperation()),
  );

/** Describes the given dataset group. For more information on dataset groups, see CreateDatasetGroup. */
export const makeDescribeDatasetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(describeDatasetGroupOperation()),
  );

/** Describes the dataset import job created by CreateDatasetImportJob, including the import job status. */
export const makeDescribeDatasetImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(describeDatasetImportJobOperation()),
  );

/** Describes an event tracker. The response includes the trackingId and status of the event tracker. For more information on event trackers, see CreateEventTracker. */
export const makeDescribeEventTracker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(describeEventTrackerOperation()),
  );

/** Describes the given feature transformation. */
export const makeDescribeFeatureTransformation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(
      describeFeatureTransformationOperation(),
    ),
  );

/** Describes a filter's properties. */
export const makeDescribeFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(describeFilterOperation()),
  );

/** Describes a metric attribution. */
export const makeDescribeMetricAttribution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(describeMetricAttributionOperation()),
  );

/** Describes a recipe. */
export const makeDescribeRecipe = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(describeRecipeOperation()),
  );

/** Describes the given recommender, including its status. */
export const makeDescribeRecommender = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(describeRecommenderOperation()),
  );

/** Describes a schema. For more information on schemas, see CreateSchema. */
export const makeDescribeSchema = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(describeSchemaOperation()),
  );

/** Describes a solution. For more information on solutions, see CreateSolution. */
export const makeDescribeSolution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(describeSolutionOperation()),
  );

/** Describes a specific version of a solution. For more information on solutions, see CreateSolution */
export const makeDescribeSolutionVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(describeSolutionVersionOperation()),
  );

/** Gets the metrics for the specified solution version. */
export const makeGetSolutionMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(getSolutionMetricsOperation()),
  );

/** Gets a list of the batch inference jobs that have been performed off of a solution version. This call returns one page. Use listBatchInferenceJobsPages to read subsequent pages. */
export const makeListBatchInferenceJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(listBatchInferenceJobsOperation()),
  );

/** Gets a list of the batch segment jobs that have been performed off of a solution version that you specify. This call returns one page. Use listBatchSegmentJobsPages to read subsequent pages. */
export const makeListBatchSegmentJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(listBatchSegmentJobsOperation()),
  );

/** Returns a list of campaigns that use the given solution. When a solution is not specified, all the campaigns associated with the account are listed. The response provides the properties for each campaign, including the Amazon Resource Name (ARN). For more information on campaigns, see CreateCampaign. This call returns one page. Use listCampaignsPages to read subsequent pages. */
export const makeListCampaigns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(listCampaignsOperation()),
  );

/** Returns a list of data deletion jobs for a dataset group ordered by creation time, with the most recent first. When a dataset group is not specified, all the data deletion jobs associated with the account are listed. The response provides the properties for each job, including the Amazon Resource Name (ARN). For more information on data deletion jobs, see Deleting users. */
export const makeListDataDeletionJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(listDataDeletionJobsOperation()),
  );

/** Returns a list of dataset export jobs that use the given dataset. When a dataset is not specified, all the dataset export jobs associated with the account are listed. The response provides the properties for each dataset export job, including the Amazon Resource Name (ARN). For more information on dataset export jobs, see CreateDatasetExportJob. For more information on datasets, see CreateDataset. This call returns one page. Use listDatasetExportJobsPages to read subsequent pages. */
export const makeListDatasetExportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(listDatasetExportJobsOperation()),
  );

/** Returns a list of dataset groups. The response provides the properties for each dataset group, including the Amazon Resource Name (ARN). For more information on dataset groups, see CreateDatasetGroup. This call returns one page. Use listDatasetGroupsPages to read subsequent pages. */
export const makeListDatasetGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(listDatasetGroupsOperation()),
  );

/** Returns a list of dataset import jobs that use the given dataset. When a dataset is not specified, all the dataset import jobs associated with the account are listed. The response provides the properties for each dataset import job, including the Amazon Resource Name (ARN). For more information on dataset import jobs, see CreateDatasetImportJob. For more information on datasets, see CreateDataset. This call returns one page. Use listDatasetImportJobsPages to read subsequent pages. */
export const makeListDatasetImportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(listDatasetImportJobsOperation()),
  );

/** Returns the list of datasets contained in the given dataset group. The response provides the properties for each dataset, including the Amazon Resource Name (ARN). For more information on datasets, see CreateDataset. This call returns one page. Use listDatasetsPages to read subsequent pages. */
export const makeListDatasets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(listDatasetsOperation()),
  );

/** Returns the list of event trackers associated with the account. The response provides the properties for each event tracker, including the Amazon Resource Name (ARN) and tracking ID. For more information on event trackers, see CreateEventTracker. This call returns one page. Use listEventTrackersPages to read subsequent pages. */
export const makeListEventTrackers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(listEventTrackersOperation()),
  );

/** Lists all filters that belong to a given dataset group. This call returns one page. Use listFiltersPages to read subsequent pages. */
export const makeListFilters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(listFiltersOperation()),
  );

/** Lists the metrics for the metric attribution. This call returns one page. Use listMetricAttributionMetricsPages to read subsequent pages. */
export const makeListMetricAttributionMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(
      listMetricAttributionMetricsOperation(),
    ),
  );

/** Lists metric attributions. This call returns one page. Use listMetricAttributionsPages to read subsequent pages. */
export const makeListMetricAttributions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(listMetricAttributionsOperation()),
  );

/** Returns a list of available recipes. The response provides the properties for each recipe, including the recipe's Amazon Resource Name (ARN). This call returns one page. Use listRecipesPages to read subsequent pages. */
export const makeListRecipes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(listRecipesOperation()),
  );

/** Returns a list of recommenders in a given Domain dataset group. When a Domain dataset group is not specified, all the recommenders associated with the account are listed. The response provides the properties for each recommender, including the Amazon Resource Name (ARN). For more information on recommenders, see CreateRecommender. This call returns one page. Use listRecommendersPages to read subsequent pages. */
export const makeListRecommenders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(listRecommendersOperation()),
  );

/** Returns the list of schemas associated with the account. The response provides the properties for each schema, including the Amazon Resource Name (ARN). For more information on schemas, see CreateSchema. This call returns one page. Use listSchemasPages to read subsequent pages. */
export const makeListSchemas = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(listSchemasOperation()),
  );

/** Returns a list of solution versions for the given solution. When a solution is not specified, all the solution versions associated with the account are listed. The response provides the properties for each solution version, including the Amazon Resource Name (ARN). This call returns one page. Use listSolutionVersionsPages to read subsequent pages. */
export const makeListSolutionVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(listSolutionVersionsOperation()),
  );

/** Returns a list of solutions in a given dataset group. When a dataset group is not specified, all the solutions associated with the account are listed. The response provides the properties for each solution, including the Amazon Resource Name (ARN). For more information on solutions, see CreateSolution. This call returns one page. Use listSolutionsPages to read subsequent pages. */
export const makeListSolutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(listSolutionsOperation()),
  );

/** Get a list of tags attached to a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(listTagsForResourceOperation()),
  );

/** Starts a recommender that is INACTIVE. Starting a recommender does not create any new models, but resumes billing and automatic retraining for the recommender. */
export const makeStartRecommender = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(startRecommenderOperation()),
  );

/** Stops a recommender that is ACTIVE. Stopping a recommender halts billing and automatic retraining for the recommender. */
export const makeStopRecommender = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(stopRecommenderOperation()),
  );

/** Stops creating a solution version that is in a state of CREATE_PENDING or CREATE IN_PROGRESS. Success means AWS accepted the request. */
export const makeStopSolutionVersionCreation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(
      stopSolutionVersionCreationOperation(),
    ),
  );

/** Add a list of tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(tagResourceOperation()),
  );

/** Removes the specified tags that are attached to a resource. For more information, see Removing tags from Amazon Personalize resources. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(untagResourceOperation()),
  );

/** Updates a campaign to deploy a retrained solution version with an existing campaign, change your campaign's minProvisionedTPS, or modify your campaign's configuration. For example, you can set enableMetadataWithRecommendations to true for an existing campaign. */
export const makeUpdateCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(updateCampaignOperation()),
  );

/** Update a dataset to replace its schema with a new or existing one. For more information, see Replacing a dataset's schema. */
export const makeUpdateDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(updateDatasetOperation()),
  );

/** Updates a metric attribution. */
export const makeUpdateMetricAttribution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(updateMetricAttributionOperation()),
  );

/** Updates the recommender to modify the recommender configuration. If you update the recommender to modify the columns used in training, Amazon Personalize automatically starts a full retraining of the models backing your recommender. While the update completes, you can still get recommendations from the recommender. The recommender uses the previous configuration until the update completes. To track the status of this update, use the latestRecommenderUpdate returned in the DescribeRecommender operation. */
export const makeUpdateRecommender = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(updateRecommenderOperation()),
  );

/** Updates an Amazon Personalize solution to use a different automatic training configuration. When you update a solution, you can change whether the solution uses automatic training, and you can change the training frequency. For more information about updating a solution, see Updating a solution. */
export const makeUpdateSolution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(personalizeService)(updateSolutionOperation()),
  );

/** The makePersonalizeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePersonalizeClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(personalizeService);
    const bindOperationPages = aws.bindOperationPages(personalizeService);
    const listBatchInferenceJobsOperationDefinition =
      listBatchInferenceJobsOperation();
    const listBatchSegmentJobsOperationDefinition =
      listBatchSegmentJobsOperation();
    const listCampaignsOperationDefinition = listCampaignsOperation();
    const listDatasetExportJobsOperationDefinition =
      listDatasetExportJobsOperation();
    const listDatasetGroupsOperationDefinition = listDatasetGroupsOperation();
    const listDatasetImportJobsOperationDefinition =
      listDatasetImportJobsOperation();
    const listDatasetsOperationDefinition = listDatasetsOperation();
    const listEventTrackersOperationDefinition = listEventTrackersOperation();
    const listFiltersOperationDefinition = listFiltersOperation();
    const listMetricAttributionMetricsOperationDefinition =
      listMetricAttributionMetricsOperation();
    const listMetricAttributionsOperationDefinition =
      listMetricAttributionsOperation();
    const listRecipesOperationDefinition = listRecipesOperation();
    const listRecommendersOperationDefinition = listRecommendersOperation();
    const listSchemasOperationDefinition = listSchemasOperation();
    const listSolutionVersionsOperationDefinition =
      listSolutionVersionsOperation();
    const listSolutionsOperationDefinition = listSolutionsOperation();
    return {
      /** Generates batch recommendations based on a list of items or users stored in Amazon S3 and exports the recommendations to an Amazon S3 bucket. */
      createBatchInferenceJob: bindOperation(
        createBatchInferenceJobOperation(),
      ),
      /** Creates a batch segment job. The operation can handle up to 50 million records and the input file must be in JSON format. For more information, see Getting batch recommendations and user segments. */
      createBatchSegmentJob: bindOperation(createBatchSegmentJobOperation()),
      /** You incur campaign costs while it is active. To avoid unnecessary costs, make sure to delete the campaign when you are finished. For information about campaign costs, see Amazon Personalize pricing. */
      createCampaign: bindOperation(createCampaignOperation()),
      /** Creates a batch job that deletes all references to specific users from an Amazon Personalize dataset group in batches. You specify the users to delete in a CSV file of userIds in an Amazon S3 bucket. After a job completes, Amazon Personalize no longer trains on the users’ data and no longer considers the users when generating user segments. For more information about creating a data deletion job, see Deleting users. */
      createDataDeletionJob: bindOperation(createDataDeletionJobOperation()),
      /** Creates an empty dataset and adds it to the specified dataset group. Use CreateDatasetImportJob to import your training data to a dataset. */
      createDataset: bindOperation(createDatasetOperation()),
      /** Creates a job that exports data from your dataset to an Amazon S3 bucket. To allow Amazon Personalize to export the training data, you must specify an service-linked IAM role that gives Amazon Personalize PutObject permissions for your Amazon S3 bucket. For information, see Exporting a dataset in the Amazon Personalize developer guide. */
      createDatasetExportJob: bindOperation(createDatasetExportJobOperation()),
      /** Creates an empty dataset group. A dataset group is a container for Amazon Personalize resources. A dataset group can contain at most three datasets, one for each type of dataset: */
      createDatasetGroup: bindOperation(createDatasetGroupOperation()),
      /** Creates a job that imports training data from your data source (an Amazon S3 bucket) to an Amazon Personalize dataset. To allow Amazon Personalize to import the training data, you must specify an IAM service role that has permission to read from the data source, as Amazon Personalize makes a copy of your data and processes it internally. For information on granting access to your Amazon S3 bucket, see Giving Amazon Personalize Access to Amazon S3 Resources. */
      createDatasetImportJob: bindOperation(createDatasetImportJobOperation()),
      /** Creates an event tracker that you use when adding event data to a specified dataset group using the PutEvents API. */
      createEventTracker: bindOperation(createEventTrackerOperation()),
      /** Creates a recommendation filter. For more information, see Filtering recommendations and user segments. */
      createFilter: bindOperation(createFilterOperation()),
      /** Creates a metric attribution. A metric attribution creates reports on the data that you import into Amazon Personalize. Depending on how you imported the data, you can view reports in Amazon CloudWatch or Amazon S3. For more information, see Measuring impact of recommendations. */
      createMetricAttribution: bindOperation(
        createMetricAttributionOperation(),
      ),
      /** Creates a recommender with the recipe (a Domain dataset group use case) you specify. You create recommenders for a Domain dataset group and specify the recommender's Amazon Resource Name (ARN) when you make a GetRecommendations request. */
      createRecommender: bindOperation(createRecommenderOperation()),
      /** Creates an Amazon Personalize schema from the specified schema string. The schema you create must be in Avro JSON format. */
      createSchema: bindOperation(createSchemaOperation()),
      /** By default, all new solutions use automatic training. With automatic training, you incur training costs while your solution is active. To avoid unnecessary costs, when you are finished you can update the solution to turn off automatic training. For information about training costs, see Amazon Personalize pricing. */
      createSolution: bindOperation(createSolutionOperation()),
      /** Trains or retrains an active solution in a Custom dataset group. A solution is created using the CreateSolution operation and must be in the ACTIVE state before calling CreateSolutionVersion. A new version of the solution is created every time you call this operation. */
      createSolutionVersion: bindOperation(createSolutionVersionOperation()),
      /** Removes a campaign by deleting the solution deployment. The solution that the campaign is based on is not deleted and can be redeployed when needed. A deleted campaign can no longer be specified in a GetRecommendations request. For information on creating campaigns, see CreateCampaign. Success means AWS accepted the request. */
      deleteCampaign: bindOperation(deleteCampaignOperation()),
      /** Deletes a dataset. You can't delete a dataset if an associated DatasetImportJob or SolutionVersion is in the CREATE PENDING or IN PROGRESS state. For more information about deleting datasets, see Deleting a dataset. Success means AWS accepted the request. */
      deleteDataset: bindOperation(deleteDatasetOperation()),
      /** Deletes a dataset group. Before you delete a dataset group, you must delete the following: Success means AWS accepted the request. */
      deleteDatasetGroup: bindOperation(deleteDatasetGroupOperation()),
      /** Deletes the event tracker. Does not delete the dataset from the dataset group. For more information on event trackers, see CreateEventTracker. Success means AWS accepted the request. */
      deleteEventTracker: bindOperation(deleteEventTrackerOperation()),
      /** Deletes a filter. Success means AWS accepted the request. */
      deleteFilter: bindOperation(deleteFilterOperation()),
      /** Deletes a metric attribution. Success means AWS accepted the request. */
      deleteMetricAttribution: bindOperation(
        deleteMetricAttributionOperation(),
      ),
      /** Deactivates and removes a recommender. A deleted recommender can no longer be specified in a GetRecommendations request. Success means AWS accepted the request. */
      deleteRecommender: bindOperation(deleteRecommenderOperation()),
      /** Deletes a schema. Before deleting a schema, you must delete all datasets referencing the schema. For more information on schemas, see CreateSchema. Success means AWS accepted the request. */
      deleteSchema: bindOperation(deleteSchemaOperation()),
      /** Deletes all versions of a solution and the Solution object itself. Before deleting a solution, you must delete all campaigns based on the solution. To determine what campaigns are using the solution, call ListCampaigns and supply the Amazon Resource Name (ARN) of the solution. You can't delete a solution if an associated SolutionVersion is in the CREATE PENDING or IN PROGRESS state. For more information on solutions, see CreateSolution. Success means AWS accepted the request. */
      deleteSolution: bindOperation(deleteSolutionOperation()),
      /** Describes the given algorithm. */
      describeAlgorithm: bindOperation(describeAlgorithmOperation()),
      /** Gets the properties of a batch inference job including name, Amazon Resource Name (ARN), status, input and output configurations, and the ARN of the solution version used to generate the recommendations. */
      describeBatchInferenceJob: bindOperation(
        describeBatchInferenceJobOperation(),
      ),
      /** Gets the properties of a batch segment job including name, Amazon Resource Name (ARN), status, input and output configurations, and the ARN of the solution version used to generate segments. */
      describeBatchSegmentJob: bindOperation(
        describeBatchSegmentJobOperation(),
      ),
      /** Describes the given campaign, including its status. */
      describeCampaign: bindOperation(describeCampaignOperation()),
      /** Describes the data deletion job created by CreateDataDeletionJob, including the job status. */
      describeDataDeletionJob: bindOperation(
        describeDataDeletionJobOperation(),
      ),
      /** Describes the given dataset. For more information on datasets, see CreateDataset. */
      describeDataset: bindOperation(describeDatasetOperation()),
      /** Describes the dataset export job created by CreateDatasetExportJob, including the export job status. */
      describeDatasetExportJob: bindOperation(
        describeDatasetExportJobOperation(),
      ),
      /** Describes the given dataset group. For more information on dataset groups, see CreateDatasetGroup. */
      describeDatasetGroup: bindOperation(describeDatasetGroupOperation()),
      /** Describes the dataset import job created by CreateDatasetImportJob, including the import job status. */
      describeDatasetImportJob: bindOperation(
        describeDatasetImportJobOperation(),
      ),
      /** Describes an event tracker. The response includes the trackingId and status of the event tracker. For more information on event trackers, see CreateEventTracker. */
      describeEventTracker: bindOperation(describeEventTrackerOperation()),
      /** Describes the given feature transformation. */
      describeFeatureTransformation: bindOperation(
        describeFeatureTransformationOperation(),
      ),
      /** Describes a filter's properties. */
      describeFilter: bindOperation(describeFilterOperation()),
      /** Describes a metric attribution. */
      describeMetricAttribution: bindOperation(
        describeMetricAttributionOperation(),
      ),
      /** Describes a recipe. */
      describeRecipe: bindOperation(describeRecipeOperation()),
      /** Describes the given recommender, including its status. */
      describeRecommender: bindOperation(describeRecommenderOperation()),
      /** Describes a schema. For more information on schemas, see CreateSchema. */
      describeSchema: bindOperation(describeSchemaOperation()),
      /** Describes a solution. For more information on solutions, see CreateSolution. */
      describeSolution: bindOperation(describeSolutionOperation()),
      /** Describes a specific version of a solution. For more information on solutions, see CreateSolution */
      describeSolutionVersion: bindOperation(
        describeSolutionVersionOperation(),
      ),
      /** Gets the metrics for the specified solution version. */
      getSolutionMetrics: bindOperation(getSolutionMetricsOperation()),
      /** Gets a list of the batch inference jobs that have been performed off of a solution version. This call returns one page. Use listBatchInferenceJobsPages to read subsequent pages. */
      listBatchInferenceJobs: bindOperation(
        listBatchInferenceJobsOperationDefinition,
      ),
      /** Gets a list of the batch segment jobs that have been performed off of a solution version that you specify. This call returns one page. Use listBatchSegmentJobsPages to read subsequent pages. */
      listBatchSegmentJobs: bindOperation(
        listBatchSegmentJobsOperationDefinition,
      ),
      /** Returns a list of campaigns that use the given solution. When a solution is not specified, all the campaigns associated with the account are listed. The response provides the properties for each campaign, including the Amazon Resource Name (ARN). For more information on campaigns, see CreateCampaign. This call returns one page. Use listCampaignsPages to read subsequent pages. */
      listCampaigns: bindOperation(listCampaignsOperationDefinition),
      /** Returns a list of data deletion jobs for a dataset group ordered by creation time, with the most recent first. When a dataset group is not specified, all the data deletion jobs associated with the account are listed. The response provides the properties for each job, including the Amazon Resource Name (ARN). For more information on data deletion jobs, see Deleting users. */
      listDataDeletionJobs: bindOperation(listDataDeletionJobsOperation()),
      /** Returns a list of dataset export jobs that use the given dataset. When a dataset is not specified, all the dataset export jobs associated with the account are listed. The response provides the properties for each dataset export job, including the Amazon Resource Name (ARN). For more information on dataset export jobs, see CreateDatasetExportJob. For more information on datasets, see CreateDataset. This call returns one page. Use listDatasetExportJobsPages to read subsequent pages. */
      listDatasetExportJobs: bindOperation(
        listDatasetExportJobsOperationDefinition,
      ),
      /** Returns a list of dataset groups. The response provides the properties for each dataset group, including the Amazon Resource Name (ARN). For more information on dataset groups, see CreateDatasetGroup. This call returns one page. Use listDatasetGroupsPages to read subsequent pages. */
      listDatasetGroups: bindOperation(listDatasetGroupsOperationDefinition),
      /** Returns a list of dataset import jobs that use the given dataset. When a dataset is not specified, all the dataset import jobs associated with the account are listed. The response provides the properties for each dataset import job, including the Amazon Resource Name (ARN). For more information on dataset import jobs, see CreateDatasetImportJob. For more information on datasets, see CreateDataset. This call returns one page. Use listDatasetImportJobsPages to read subsequent pages. */
      listDatasetImportJobs: bindOperation(
        listDatasetImportJobsOperationDefinition,
      ),
      /** Returns the list of datasets contained in the given dataset group. The response provides the properties for each dataset, including the Amazon Resource Name (ARN). For more information on datasets, see CreateDataset. This call returns one page. Use listDatasetsPages to read subsequent pages. */
      listDatasets: bindOperation(listDatasetsOperationDefinition),
      /** Returns the list of event trackers associated with the account. The response provides the properties for each event tracker, including the Amazon Resource Name (ARN) and tracking ID. For more information on event trackers, see CreateEventTracker. This call returns one page. Use listEventTrackersPages to read subsequent pages. */
      listEventTrackers: bindOperation(listEventTrackersOperationDefinition),
      /** Lists all filters that belong to a given dataset group. This call returns one page. Use listFiltersPages to read subsequent pages. */
      listFilters: bindOperation(listFiltersOperationDefinition),
      /** Lists the metrics for the metric attribution. This call returns one page. Use listMetricAttributionMetricsPages to read subsequent pages. */
      listMetricAttributionMetrics: bindOperation(
        listMetricAttributionMetricsOperationDefinition,
      ),
      /** Lists metric attributions. This call returns one page. Use listMetricAttributionsPages to read subsequent pages. */
      listMetricAttributions: bindOperation(
        listMetricAttributionsOperationDefinition,
      ),
      /** Returns a list of available recipes. The response provides the properties for each recipe, including the recipe's Amazon Resource Name (ARN). This call returns one page. Use listRecipesPages to read subsequent pages. */
      listRecipes: bindOperation(listRecipesOperationDefinition),
      /** Returns a list of recommenders in a given Domain dataset group. When a Domain dataset group is not specified, all the recommenders associated with the account are listed. The response provides the properties for each recommender, including the Amazon Resource Name (ARN). For more information on recommenders, see CreateRecommender. This call returns one page. Use listRecommendersPages to read subsequent pages. */
      listRecommenders: bindOperation(listRecommendersOperationDefinition),
      /** Returns the list of schemas associated with the account. The response provides the properties for each schema, including the Amazon Resource Name (ARN). For more information on schemas, see CreateSchema. This call returns one page. Use listSchemasPages to read subsequent pages. */
      listSchemas: bindOperation(listSchemasOperationDefinition),
      /** Returns a list of solution versions for the given solution. When a solution is not specified, all the solution versions associated with the account are listed. The response provides the properties for each solution version, including the Amazon Resource Name (ARN). This call returns one page. Use listSolutionVersionsPages to read subsequent pages. */
      listSolutionVersions: bindOperation(
        listSolutionVersionsOperationDefinition,
      ),
      /** Returns a list of solutions in a given dataset group. When a dataset group is not specified, all the solutions associated with the account are listed. The response provides the properties for each solution, including the Amazon Resource Name (ARN). For more information on solutions, see CreateSolution. This call returns one page. Use listSolutionsPages to read subsequent pages. */
      listSolutions: bindOperation(listSolutionsOperationDefinition),
      /** Get a list of tags attached to a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Starts a recommender that is INACTIVE. Starting a recommender does not create any new models, but resumes billing and automatic retraining for the recommender. */
      startRecommender: bindOperation(startRecommenderOperation()),
      /** Stops a recommender that is ACTIVE. Stopping a recommender halts billing and automatic retraining for the recommender. */
      stopRecommender: bindOperation(stopRecommenderOperation()),
      /** Stops creating a solution version that is in a state of CREATE_PENDING or CREATE IN_PROGRESS. Success means AWS accepted the request. */
      stopSolutionVersionCreation: bindOperation(
        stopSolutionVersionCreationOperation(),
      ),
      /** Add a list of tags to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags that are attached to a resource. For more information, see Removing tags from Amazon Personalize resources. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a campaign to deploy a retrained solution version with an existing campaign, change your campaign's minProvisionedTPS, or modify your campaign's configuration. For example, you can set enableMetadataWithRecommendations to true for an existing campaign. */
      updateCampaign: bindOperation(updateCampaignOperation()),
      /** Update a dataset to replace its schema with a new or existing one. For more information, see Replacing a dataset's schema. */
      updateDataset: bindOperation(updateDatasetOperation()),
      /** Updates a metric attribution. */
      updateMetricAttribution: bindOperation(
        updateMetricAttributionOperation(),
      ),
      /** Updates the recommender to modify the recommender configuration. If you update the recommender to modify the columns used in training, Amazon Personalize automatically starts a full retraining of the models backing your recommender. While the update completes, you can still get recommendations from the recommender. The recommender uses the previous configuration until the update completes. To track the status of this update, use the latestRecommenderUpdate returned in the DescribeRecommender operation. */
      updateRecommender: bindOperation(updateRecommenderOperation()),
      /** Updates an Amazon Personalize solution to use a different automatic training configuration. When you update a solution, you can change whether the solution uses automatic training, and you can change the training frequency. For more information about updating a solution, see Updating a solution. */
      updateSolution: bindOperation(updateSolutionOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBatchInferenceJobsPages: bindOperationPages(
        listBatchInferenceJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBatchSegmentJobsPages: bindOperationPages(
        listBatchSegmentJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCampaignsPages: bindOperationPages(listCampaignsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatasetExportJobsPages: bindOperationPages(
        listDatasetExportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatasetGroupsPages: bindOperationPages(
        listDatasetGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatasetImportJobsPages: bindOperationPages(
        listDatasetImportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatasetsPages: bindOperationPages(listDatasetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventTrackersPages: bindOperationPages(
        listEventTrackersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFiltersPages: bindOperationPages(listFiltersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMetricAttributionMetricsPages: bindOperationPages(
        listMetricAttributionMetricsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMetricAttributionsPages: bindOperationPages(
        listMetricAttributionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecipesPages: bindOperationPages(listRecipesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommendersPages: bindOperationPages(
        listRecommendersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSchemasPages: bindOperationPages(listSchemasOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSolutionVersionsPages: bindOperationPages(
        listSolutionVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSolutionsPages: bindOperationPages(listSolutionsOperationDefinition),
    };
  },
);
