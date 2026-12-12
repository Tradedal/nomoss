import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  CreateAutoPredictorRequest as Schemas_CreateAutoPredictorRequest,
  CreateAutoPredictorResponse as Schemas_CreateAutoPredictorResponse,
  CreateDatasetGroupRequest as Schemas_CreateDatasetGroupRequest,
  CreateDatasetGroupResponse as Schemas_CreateDatasetGroupResponse,
  CreateDatasetImportJobRequest as Schemas_CreateDatasetImportJobRequest,
  CreateDatasetImportJobResponse as Schemas_CreateDatasetImportJobResponse,
  CreateDatasetRequest as Schemas_CreateDatasetRequest,
  CreateDatasetResponse as Schemas_CreateDatasetResponse,
  CreateExplainabilityExportRequest as Schemas_CreateExplainabilityExportRequest,
  CreateExplainabilityExportResponse as Schemas_CreateExplainabilityExportResponse,
  CreateExplainabilityRequest as Schemas_CreateExplainabilityRequest,
  CreateExplainabilityResponse as Schemas_CreateExplainabilityResponse,
  CreateForecastExportJobRequest as Schemas_CreateForecastExportJobRequest,
  CreateForecastExportJobResponse as Schemas_CreateForecastExportJobResponse,
  CreateForecastRequest as Schemas_CreateForecastRequest,
  CreateForecastResponse as Schemas_CreateForecastResponse,
  CreateMonitorRequest as Schemas_CreateMonitorRequest,
  CreateMonitorResponse as Schemas_CreateMonitorResponse,
  CreatePredictorBacktestExportJobRequest as Schemas_CreatePredictorBacktestExportJobRequest,
  CreatePredictorBacktestExportJobResponse as Schemas_CreatePredictorBacktestExportJobResponse,
  CreatePredictorRequest as Schemas_CreatePredictorRequest,
  CreatePredictorResponse as Schemas_CreatePredictorResponse,
  CreateWhatIfAnalysisRequest as Schemas_CreateWhatIfAnalysisRequest,
  CreateWhatIfAnalysisResponse as Schemas_CreateWhatIfAnalysisResponse,
  CreateWhatIfForecastExportRequest as Schemas_CreateWhatIfForecastExportRequest,
  CreateWhatIfForecastExportResponse as Schemas_CreateWhatIfForecastExportResponse,
  CreateWhatIfForecastRequest as Schemas_CreateWhatIfForecastRequest,
  CreateWhatIfForecastResponse as Schemas_CreateWhatIfForecastResponse,
  DeleteDatasetGroupRequest as Schemas_DeleteDatasetGroupRequest,
  DeleteDatasetImportJobRequest as Schemas_DeleteDatasetImportJobRequest,
  DeleteDatasetRequest as Schemas_DeleteDatasetRequest,
  DeleteExplainabilityExportRequest as Schemas_DeleteExplainabilityExportRequest,
  DeleteExplainabilityRequest as Schemas_DeleteExplainabilityRequest,
  DeleteForecastExportJobRequest as Schemas_DeleteForecastExportJobRequest,
  DeleteForecastRequest as Schemas_DeleteForecastRequest,
  DeleteMonitorRequest as Schemas_DeleteMonitorRequest,
  DeletePredictorBacktestExportJobRequest as Schemas_DeletePredictorBacktestExportJobRequest,
  DeletePredictorRequest as Schemas_DeletePredictorRequest,
  DeleteResourceTreeRequest as Schemas_DeleteResourceTreeRequest,
  DeleteWhatIfAnalysisRequest as Schemas_DeleteWhatIfAnalysisRequest,
  DeleteWhatIfForecastExportRequest as Schemas_DeleteWhatIfForecastExportRequest,
  DeleteWhatIfForecastRequest as Schemas_DeleteWhatIfForecastRequest,
  DescribeAutoPredictorRequest as Schemas_DescribeAutoPredictorRequest,
  DescribeAutoPredictorResponse as Schemas_DescribeAutoPredictorResponse,
  DescribeDatasetGroupRequest as Schemas_DescribeDatasetGroupRequest,
  DescribeDatasetGroupResponse as Schemas_DescribeDatasetGroupResponse,
  DescribeDatasetImportJobRequest as Schemas_DescribeDatasetImportJobRequest,
  DescribeDatasetImportJobResponse as Schemas_DescribeDatasetImportJobResponse,
  DescribeDatasetRequest as Schemas_DescribeDatasetRequest,
  DescribeDatasetResponse as Schemas_DescribeDatasetResponse,
  DescribeExplainabilityExportRequest as Schemas_DescribeExplainabilityExportRequest,
  DescribeExplainabilityExportResponse as Schemas_DescribeExplainabilityExportResponse,
  DescribeExplainabilityRequest as Schemas_DescribeExplainabilityRequest,
  DescribeExplainabilityResponse as Schemas_DescribeExplainabilityResponse,
  DescribeForecastExportJobRequest as Schemas_DescribeForecastExportJobRequest,
  DescribeForecastExportJobResponse as Schemas_DescribeForecastExportJobResponse,
  DescribeForecastRequest as Schemas_DescribeForecastRequest,
  DescribeForecastResponse as Schemas_DescribeForecastResponse,
  DescribeMonitorRequest as Schemas_DescribeMonitorRequest,
  DescribeMonitorResponse as Schemas_DescribeMonitorResponse,
  DescribePredictorBacktestExportJobRequest as Schemas_DescribePredictorBacktestExportJobRequest,
  DescribePredictorBacktestExportJobResponse as Schemas_DescribePredictorBacktestExportJobResponse,
  DescribePredictorRequest as Schemas_DescribePredictorRequest,
  DescribePredictorResponse as Schemas_DescribePredictorResponse,
  DescribeWhatIfAnalysisRequest as Schemas_DescribeWhatIfAnalysisRequest,
  DescribeWhatIfAnalysisResponse as Schemas_DescribeWhatIfAnalysisResponse,
  DescribeWhatIfForecastExportRequest as Schemas_DescribeWhatIfForecastExportRequest,
  DescribeWhatIfForecastExportResponse as Schemas_DescribeWhatIfForecastExportResponse,
  DescribeWhatIfForecastRequest as Schemas_DescribeWhatIfForecastRequest,
  DescribeWhatIfForecastResponse as Schemas_DescribeWhatIfForecastResponse,
  GetAccuracyMetricsRequest as Schemas_GetAccuracyMetricsRequest,
  GetAccuracyMetricsResponse as Schemas_GetAccuracyMetricsResponse,
  InvalidInputException as Schemas_InvalidInputException,
  InvalidNextTokenException as Schemas_InvalidNextTokenException,
  LimitExceededException as Schemas_LimitExceededException,
  ListDatasetGroupsRequest as Schemas_ListDatasetGroupsRequest,
  ListDatasetGroupsResponse as Schemas_ListDatasetGroupsResponse,
  ListDatasetImportJobsRequest as Schemas_ListDatasetImportJobsRequest,
  ListDatasetImportJobsResponse as Schemas_ListDatasetImportJobsResponse,
  ListDatasetsRequest as Schemas_ListDatasetsRequest,
  ListDatasetsResponse as Schemas_ListDatasetsResponse,
  ListExplainabilitiesRequest as Schemas_ListExplainabilitiesRequest,
  ListExplainabilitiesResponse as Schemas_ListExplainabilitiesResponse,
  ListExplainabilityExportsRequest as Schemas_ListExplainabilityExportsRequest,
  ListExplainabilityExportsResponse as Schemas_ListExplainabilityExportsResponse,
  ListForecastExportJobsRequest as Schemas_ListForecastExportJobsRequest,
  ListForecastExportJobsResponse as Schemas_ListForecastExportJobsResponse,
  ListForecastsRequest as Schemas_ListForecastsRequest,
  ListForecastsResponse as Schemas_ListForecastsResponse,
  ListMonitorEvaluationsRequest as Schemas_ListMonitorEvaluationsRequest,
  ListMonitorEvaluationsResponse as Schemas_ListMonitorEvaluationsResponse,
  ListMonitorsRequest as Schemas_ListMonitorsRequest,
  ListMonitorsResponse as Schemas_ListMonitorsResponse,
  ListPredictorBacktestExportJobsRequest as Schemas_ListPredictorBacktestExportJobsRequest,
  ListPredictorBacktestExportJobsResponse as Schemas_ListPredictorBacktestExportJobsResponse,
  ListPredictorsRequest as Schemas_ListPredictorsRequest,
  ListPredictorsResponse as Schemas_ListPredictorsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListWhatIfAnalysesRequest as Schemas_ListWhatIfAnalysesRequest,
  ListWhatIfAnalysesResponse as Schemas_ListWhatIfAnalysesResponse,
  ListWhatIfForecastExportsRequest as Schemas_ListWhatIfForecastExportsRequest,
  ListWhatIfForecastExportsResponse as Schemas_ListWhatIfForecastExportsResponse,
  ListWhatIfForecastsRequest as Schemas_ListWhatIfForecastsRequest,
  ListWhatIfForecastsResponse as Schemas_ListWhatIfForecastsResponse,
  ResourceAlreadyExistsException as Schemas_ResourceAlreadyExistsException,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResumeResourceRequest as Schemas_ResumeResourceRequest,
  StopResourceRequest as Schemas_StopResourceRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateDatasetGroupRequest as Schemas_UpdateDatasetGroupRequest,
} from "./schemas.js";

export const forecastService: AwsServiceDefinition = {
  service: "com.amazonaws.forecast#AmazonForecast",
  version: "2018-06-26",
  protocol: "awsJson1_1",
  signingName: "forecast",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://forecast.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://forecast.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://forecast.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://forecast.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://forecast.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://forecast.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://forecast-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://forecast-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://forecast-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://forecast-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://forecast-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://forecast-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://forecast.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://forecast.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://forecast.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://forecast.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://forecast.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://forecast.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://forecast-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://forecast-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://forecast-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://forecast-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://forecast-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://forecast-fips.{region}.api.amazonwebservices.eu",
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

const forecastErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: Schemas_InvalidInputException,
};

const forecastErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistsException,
};

const forecastErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const forecastErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const forecastErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const forecastErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas_InvalidNextTokenException,
};

const createAutoPredictorOperation = () =>
  ({
    name: "CreateAutoPredictor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.CreateAutoPredictor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateAutoPredictorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAutoPredictorRequest,
    output: Schemas_CreateAutoPredictorResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceAlreadyExistsException,
      forecastErrorResourceNotFoundException,
      forecastErrorLimitExceededException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const createDatasetOperation = () =>
  ({
    name: "CreateDataset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.CreateDataset",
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
      forecastErrorInvalidInputException,
      forecastErrorResourceAlreadyExistsException,
      forecastErrorLimitExceededException,
    ],
  }) as const;

const createDatasetGroupOperation = () =>
  ({
    name: "CreateDatasetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.CreateDatasetGroup",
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
      forecastErrorInvalidInputException,
      forecastErrorResourceAlreadyExistsException,
      forecastErrorResourceNotFoundException,
      forecastErrorLimitExceededException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const createDatasetImportJobOperation = () =>
  ({
    name: "CreateDatasetImportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.CreateDatasetImportJob",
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
      forecastErrorInvalidInputException,
      forecastErrorResourceAlreadyExistsException,
      forecastErrorResourceNotFoundException,
      forecastErrorLimitExceededException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const createExplainabilityOperation = () =>
  ({
    name: "CreateExplainability",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.CreateExplainability",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateExplainabilityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateExplainabilityRequest,
    output: Schemas_CreateExplainabilityResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceAlreadyExistsException,
      forecastErrorResourceNotFoundException,
      forecastErrorLimitExceededException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const createExplainabilityExportOperation = () =>
  ({
    name: "CreateExplainabilityExport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.CreateExplainabilityExport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateExplainabilityExportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateExplainabilityExportRequest,
    output: Schemas_CreateExplainabilityExportResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceAlreadyExistsException,
      forecastErrorResourceNotFoundException,
      forecastErrorLimitExceededException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const createForecastOperation = () =>
  ({
    name: "CreateForecast",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.CreateForecast",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateForecastRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateForecastRequest,
    output: Schemas_CreateForecastResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceAlreadyExistsException,
      forecastErrorResourceNotFoundException,
      forecastErrorLimitExceededException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const createForecastExportJobOperation = () =>
  ({
    name: "CreateForecastExportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.CreateForecastExportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateForecastExportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateForecastExportJobRequest,
    output: Schemas_CreateForecastExportJobResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceAlreadyExistsException,
      forecastErrorResourceNotFoundException,
      forecastErrorLimitExceededException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const createMonitorOperation = () =>
  ({
    name: "CreateMonitor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.CreateMonitor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateMonitorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateMonitorRequest,
    output: Schemas_CreateMonitorResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceAlreadyExistsException,
      forecastErrorResourceNotFoundException,
      forecastErrorLimitExceededException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const createPredictorOperation = () =>
  ({
    name: "CreatePredictor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.CreatePredictor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreatePredictorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreatePredictorRequest,
    output: Schemas_CreatePredictorResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceAlreadyExistsException,
      forecastErrorResourceNotFoundException,
      forecastErrorLimitExceededException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const createPredictorBacktestExportJobOperation = () =>
  ({
    name: "CreatePredictorBacktestExportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.CreatePredictorBacktestExportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreatePredictorBacktestExportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreatePredictorBacktestExportJobRequest,
    output: Schemas_CreatePredictorBacktestExportJobResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceAlreadyExistsException,
      forecastErrorResourceNotFoundException,
      forecastErrorLimitExceededException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const createWhatIfAnalysisOperation = () =>
  ({
    name: "CreateWhatIfAnalysis",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.CreateWhatIfAnalysis",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateWhatIfAnalysisRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateWhatIfAnalysisRequest,
    output: Schemas_CreateWhatIfAnalysisResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceAlreadyExistsException,
      forecastErrorResourceNotFoundException,
      forecastErrorLimitExceededException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const createWhatIfForecastOperation = () =>
  ({
    name: "CreateWhatIfForecast",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.CreateWhatIfForecast",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateWhatIfForecastRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateWhatIfForecastRequest,
    output: Schemas_CreateWhatIfForecastResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceAlreadyExistsException,
      forecastErrorResourceNotFoundException,
      forecastErrorLimitExceededException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const createWhatIfForecastExportOperation = () =>
  ({
    name: "CreateWhatIfForecastExport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.CreateWhatIfForecastExport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateWhatIfForecastExportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateWhatIfForecastExportRequest,
    output: Schemas_CreateWhatIfForecastExportResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceAlreadyExistsException,
      forecastErrorResourceNotFoundException,
      forecastErrorLimitExceededException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const deleteDatasetOperation = () =>
  ({
    name: "DeleteDataset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DeleteDataset",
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
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const deleteDatasetGroupOperation = () =>
  ({
    name: "DeleteDatasetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DeleteDatasetGroup",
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
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const deleteDatasetImportJobOperation = () =>
  ({
    name: "DeleteDatasetImportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DeleteDatasetImportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDatasetImportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDatasetImportJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const deleteExplainabilityOperation = () =>
  ({
    name: "DeleteExplainability",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DeleteExplainability",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteExplainabilityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteExplainabilityRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const deleteExplainabilityExportOperation = () =>
  ({
    name: "DeleteExplainabilityExport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DeleteExplainabilityExport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteExplainabilityExportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteExplainabilityExportRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const deleteForecastOperation = () =>
  ({
    name: "DeleteForecast",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DeleteForecast",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteForecastRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteForecastRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const deleteForecastExportJobOperation = () =>
  ({
    name: "DeleteForecastExportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DeleteForecastExportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteForecastExportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteForecastExportJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const deleteMonitorOperation = () =>
  ({
    name: "DeleteMonitor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DeleteMonitor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteMonitorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteMonitorRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const deletePredictorOperation = () =>
  ({
    name: "DeletePredictor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DeletePredictor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeletePredictorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeletePredictorRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const deletePredictorBacktestExportJobOperation = () =>
  ({
    name: "DeletePredictorBacktestExportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DeletePredictorBacktestExportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeletePredictorBacktestExportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeletePredictorBacktestExportJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const deleteResourceTreeOperation = () =>
  ({
    name: "DeleteResourceTree",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DeleteResourceTree",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteResourceTreeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteResourceTreeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const deleteWhatIfAnalysisOperation = () =>
  ({
    name: "DeleteWhatIfAnalysis",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DeleteWhatIfAnalysis",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteWhatIfAnalysisRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteWhatIfAnalysisRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const deleteWhatIfForecastOperation = () =>
  ({
    name: "DeleteWhatIfForecast",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DeleteWhatIfForecast",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteWhatIfForecastRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteWhatIfForecastRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const deleteWhatIfForecastExportOperation = () =>
  ({
    name: "DeleteWhatIfForecastExport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DeleteWhatIfForecastExport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteWhatIfForecastExportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteWhatIfForecastExportRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const describeAutoPredictorOperation = () =>
  ({
    name: "DescribeAutoPredictor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DescribeAutoPredictor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAutoPredictorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAutoPredictorRequest,
    output: Schemas_DescribeAutoPredictorResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
    ],
  }) as const;

const describeDatasetOperation = () =>
  ({
    name: "DescribeDataset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DescribeDataset",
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
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
    ],
  }) as const;

const describeDatasetGroupOperation = () =>
  ({
    name: "DescribeDatasetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DescribeDatasetGroup",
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
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
    ],
  }) as const;

const describeDatasetImportJobOperation = () =>
  ({
    name: "DescribeDatasetImportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DescribeDatasetImportJob",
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
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
    ],
  }) as const;

const describeExplainabilityOperation = () =>
  ({
    name: "DescribeExplainability",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DescribeExplainability",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeExplainabilityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeExplainabilityRequest,
    output: Schemas_DescribeExplainabilityResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
    ],
  }) as const;

const describeExplainabilityExportOperation = () =>
  ({
    name: "DescribeExplainabilityExport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DescribeExplainabilityExport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeExplainabilityExportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeExplainabilityExportRequest,
    output: Schemas_DescribeExplainabilityExportResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
    ],
  }) as const;

const describeForecastOperation = () =>
  ({
    name: "DescribeForecast",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DescribeForecast",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeForecastRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeForecastRequest,
    output: Schemas_DescribeForecastResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
    ],
  }) as const;

const describeForecastExportJobOperation = () =>
  ({
    name: "DescribeForecastExportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DescribeForecastExportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeForecastExportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeForecastExportJobRequest,
    output: Schemas_DescribeForecastExportJobResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
    ],
  }) as const;

const describeMonitorOperation = () =>
  ({
    name: "DescribeMonitor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DescribeMonitor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeMonitorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeMonitorRequest,
    output: Schemas_DescribeMonitorResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
    ],
  }) as const;

const describePredictorOperation = () =>
  ({
    name: "DescribePredictor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DescribePredictor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribePredictorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribePredictorRequest,
    output: Schemas_DescribePredictorResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
    ],
  }) as const;

const describePredictorBacktestExportJobOperation = () =>
  ({
    name: "DescribePredictorBacktestExportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DescribePredictorBacktestExportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribePredictorBacktestExportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribePredictorBacktestExportJobRequest,
    output: Schemas_DescribePredictorBacktestExportJobResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
    ],
  }) as const;

const describeWhatIfAnalysisOperation = () =>
  ({
    name: "DescribeWhatIfAnalysis",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DescribeWhatIfAnalysis",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeWhatIfAnalysisRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeWhatIfAnalysisRequest,
    output: Schemas_DescribeWhatIfAnalysisResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
    ],
  }) as const;

const describeWhatIfForecastOperation = () =>
  ({
    name: "DescribeWhatIfForecast",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DescribeWhatIfForecast",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeWhatIfForecastRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeWhatIfForecastRequest,
    output: Schemas_DescribeWhatIfForecastResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
    ],
  }) as const;

const describeWhatIfForecastExportOperation = () =>
  ({
    name: "DescribeWhatIfForecastExport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.DescribeWhatIfForecastExport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeWhatIfForecastExportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeWhatIfForecastExportRequest,
    output: Schemas_DescribeWhatIfForecastExportResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
    ],
  }) as const;

const getAccuracyMetricsOperation = () =>
  ({
    name: "GetAccuracyMetrics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.GetAccuracyMetrics",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAccuracyMetricsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAccuracyMetricsRequest,
    output: Schemas_GetAccuracyMetricsResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const listDatasetGroupsOperation = () =>
  ({
    name: "ListDatasetGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.ListDatasetGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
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
    errors: [forecastErrorInvalidNextTokenException],
  }) as const;

const listDatasetImportJobsOperation = () =>
  ({
    name: "ListDatasetImportJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.ListDatasetImportJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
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
      forecastErrorInvalidInputException,
      forecastErrorInvalidNextTokenException,
    ],
  }) as const;

const listDatasetsOperation = () =>
  ({
    name: "ListDatasets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.ListDatasets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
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
    errors: [forecastErrorInvalidNextTokenException],
  }) as const;

const listExplainabilitiesOperation = () =>
  ({
    name: "ListExplainabilities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.ListExplainabilities",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListExplainabilitiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListExplainabilitiesRequest,
    output: Schemas_ListExplainabilitiesResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorInvalidNextTokenException,
    ],
  }) as const;

const listExplainabilityExportsOperation = () =>
  ({
    name: "ListExplainabilityExports",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.ListExplainabilityExports",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListExplainabilityExportsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListExplainabilityExportsRequest,
    output: Schemas_ListExplainabilityExportsResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorInvalidNextTokenException,
    ],
  }) as const;

const listForecastExportJobsOperation = () =>
  ({
    name: "ListForecastExportJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.ListForecastExportJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListForecastExportJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListForecastExportJobsRequest,
    output: Schemas_ListForecastExportJobsResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorInvalidNextTokenException,
    ],
  }) as const;

const listForecastsOperation = () =>
  ({
    name: "ListForecasts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.ListForecasts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListForecastsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListForecastsRequest,
    output: Schemas_ListForecastsResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorInvalidNextTokenException,
    ],
  }) as const;

const listMonitorEvaluationsOperation = () =>
  ({
    name: "ListMonitorEvaluations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.ListMonitorEvaluations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListMonitorEvaluationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListMonitorEvaluationsRequest,
    output: Schemas_ListMonitorEvaluationsResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorInvalidNextTokenException,
      forecastErrorResourceNotFoundException,
    ],
  }) as const;

const listMonitorsOperation = () =>
  ({
    name: "ListMonitors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.ListMonitors",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListMonitorsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListMonitorsRequest,
    output: Schemas_ListMonitorsResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorInvalidNextTokenException,
    ],
  }) as const;

const listPredictorBacktestExportJobsOperation = () =>
  ({
    name: "ListPredictorBacktestExportJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.ListPredictorBacktestExportJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListPredictorBacktestExportJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPredictorBacktestExportJobsRequest,
    output: Schemas_ListPredictorBacktestExportJobsResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorInvalidNextTokenException,
    ],
  }) as const;

const listPredictorsOperation = () =>
  ({
    name: "ListPredictors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.ListPredictors",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListPredictorsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPredictorsRequest,
    output: Schemas_ListPredictorsResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorInvalidNextTokenException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.ListTagsForResource",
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
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
    ],
  }) as const;

const listWhatIfAnalysesOperation = () =>
  ({
    name: "ListWhatIfAnalyses",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.ListWhatIfAnalyses",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListWhatIfAnalysesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListWhatIfAnalysesRequest,
    output: Schemas_ListWhatIfAnalysesResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorInvalidNextTokenException,
    ],
  }) as const;

const listWhatIfForecastExportsOperation = () =>
  ({
    name: "ListWhatIfForecastExports",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.ListWhatIfForecastExports",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListWhatIfForecastExportsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListWhatIfForecastExportsRequest,
    output: Schemas_ListWhatIfForecastExportsResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorInvalidNextTokenException,
    ],
  }) as const;

const listWhatIfForecastsOperation = () =>
  ({
    name: "ListWhatIfForecasts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.ListWhatIfForecasts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListWhatIfForecastsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListWhatIfForecastsRequest,
    output: Schemas_ListWhatIfForecastsResponse,
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorInvalidNextTokenException,
    ],
  }) as const;

const resumeResourceOperation = () =>
  ({
    name: "ResumeResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.ResumeResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ResumeResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ResumeResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorLimitExceededException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

const stopResourceOperation = () =>
  ({
    name: "StopResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.StopResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorLimitExceededException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.TagResource",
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
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorLimitExceededException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.UntagResource",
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
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
    ],
  }) as const;

const updateDatasetGroupOperation = () =>
  ({
    name: "UpdateDatasetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonForecast.UpdateDatasetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDatasetGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDatasetGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      forecastErrorInvalidInputException,
      forecastErrorResourceNotFoundException,
      forecastErrorResourceInUseException,
    ],
  }) as const;

/** Creates an Amazon Forecast predictor. */
export const makeCreateAutoPredictor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(createAutoPredictorOperation()),
  );

/** Creates an Amazon Forecast dataset. The information about the dataset that you provide helps Forecast understand how to consume the data for model training. This includes the following: */
export const makeCreateDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(createDatasetOperation()),
  );

/** Creates a dataset group, which holds a collection of related datasets. You can add datasets to the dataset group when you create the dataset group, or later by using the UpdateDatasetGroup operation. */
export const makeCreateDatasetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(createDatasetGroupOperation()),
  );

/** Imports your training data to an Amazon Forecast dataset. You provide the location of your training data in an Amazon Simple Storage Service (Amazon S3) bucket and the Amazon Resource Name (ARN) of the dataset that you want to import the data to. */
export const makeCreateDatasetImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(createDatasetImportJobOperation()),
  );

/** Explainability is only available for Forecasts and Predictors generated from an AutoPredictor (CreateAutoPredictor) */
export const makeCreateExplainability = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(createExplainabilityOperation()),
  );

/** Exports an Explainability resource created by the CreateExplainability operation. Exported files are exported to an Amazon Simple Storage Service (Amazon S3) bucket. */
export const makeCreateExplainabilityExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(createExplainabilityExportOperation()),
  );

/** Creates a forecast for each item in the TARGET_TIME_SERIES dataset that was used to train the predictor. This is known as inference. To retrieve the forecast for a single item at low latency, use the operation. To export the complete forecast into your Amazon Simple Storage Service (Amazon S3) bucket, use the CreateForecastExportJob operation. */
export const makeCreateForecast = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(createForecastOperation()),
  );

/** Exports a forecast created by the CreateForecast operation to your Amazon Simple Storage Service (Amazon S3) bucket. The forecast file name will match the following conventions: */
export const makeCreateForecastExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(createForecastExportJobOperation()),
  );

/** Creates a predictor monitor resource for an existing auto predictor. Predictor monitoring allows you to see how your predictor's performance changes over time. For more information, see Predictor Monitoring. */
export const makeCreateMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(createMonitorOperation()),
  );

/** This operation creates a legacy predictor that does not include all the predictor functionalities provided by Amazon Forecast. To create a predictor that is compatible with all aspects of Forecast, use CreateAutoPredictor. */
export const makeCreatePredictor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(createPredictorOperation()),
  );

/** Exports backtest forecasts and accuracy metrics generated by the CreateAutoPredictor or CreatePredictor operations. Two folders containing CSV or Parquet files are exported to your specified S3 bucket. */
export const makeCreatePredictorBacktestExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(
      createPredictorBacktestExportJobOperation(),
    ),
  );

/** What-if analysis is a scenario modeling technique where you make a hypothetical change to a time series and compare the forecasts generated by these changes against the baseline, unchanged time series. It is important to remember that the purpose of a what-if analysis is to understand how a forecast can change given different modifications to the baseline time series. */
export const makeCreateWhatIfAnalysis = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(createWhatIfAnalysisOperation()),
  );

/** A what-if forecast is a forecast that is created from a modified version of the baseline forecast. Each what-if forecast incorporates either a replacement dataset or a set of transformations to the original dataset. */
export const makeCreateWhatIfForecast = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(createWhatIfForecastOperation()),
  );

/** Exports a forecast created by the CreateWhatIfForecast operation to your Amazon Simple Storage Service (Amazon S3) bucket. The forecast file name will match the following conventions: */
export const makeCreateWhatIfForecastExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(createWhatIfForecastExportOperation()),
  );

/** Deletes an Amazon Forecast dataset that was created using the CreateDataset operation. You can only delete datasets that have a status of ACTIVE or CREATE_FAILED. To get the status use the DescribeDataset operation. Success means AWS accepted the request. */
export const makeDeleteDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(deleteDatasetOperation()),
  );

/** Deletes a dataset group created using the CreateDatasetGroup operation. You can only delete dataset groups that have a status of ACTIVE, CREATE_FAILED, or UPDATE_FAILED. To get the status, use the DescribeDatasetGroup operation. Success means AWS accepted the request. */
export const makeDeleteDatasetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(deleteDatasetGroupOperation()),
  );

/** Deletes a dataset import job created using the CreateDatasetImportJob operation. You can delete only dataset import jobs that have a status of ACTIVE or CREATE_FAILED. To get the status, use the DescribeDatasetImportJob operation. Success means AWS accepted the request. */
export const makeDeleteDatasetImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(deleteDatasetImportJobOperation()),
  );

/** Deletes an Explainability resource. Success means AWS accepted the request. */
export const makeDeleteExplainability = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(deleteExplainabilityOperation()),
  );

/** Deletes an Explainability export. Success means AWS accepted the request. */
export const makeDeleteExplainabilityExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(deleteExplainabilityExportOperation()),
  );

/** Deletes a forecast created using the CreateForecast operation. You can delete only forecasts that have a status of ACTIVE or CREATE_FAILED. To get the status, use the DescribeForecast operation. Success means AWS accepted the request. */
export const makeDeleteForecast = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(deleteForecastOperation()),
  );

/** Deletes a forecast export job created using the CreateForecastExportJob operation. You can delete only export jobs that have a status of ACTIVE or CREATE_FAILED. To get the status, use the DescribeForecastExportJob operation. Success means AWS accepted the request. */
export const makeDeleteForecastExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(deleteForecastExportJobOperation()),
  );

/** Deletes a monitor resource. You can only delete a monitor resource with a status of ACTIVE, ACTIVE_STOPPED, CREATE_FAILED, or CREATE_STOPPED. Success means AWS accepted the request. */
export const makeDeleteMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(deleteMonitorOperation()),
  );

/** Deletes a predictor created using the DescribePredictor or CreatePredictor operations. You can delete only predictor that have a status of ACTIVE or CREATE_FAILED. To get the status, use the DescribePredictor operation. Success means AWS accepted the request. */
export const makeDeletePredictor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(deletePredictorOperation()),
  );

/** Deletes a predictor backtest export job. Success means AWS accepted the request. */
export const makeDeletePredictorBacktestExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(
      deletePredictorBacktestExportJobOperation(),
    ),
  );

/** Deletes an entire resource tree. This operation will delete the parent resource and its child resources. Success means AWS accepted the request. */
export const makeDeleteResourceTree = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(deleteResourceTreeOperation()),
  );

/** Deletes a what-if analysis created using the CreateWhatIfAnalysis operation. You can delete only what-if analyses that have a status of ACTIVE or CREATE_FAILED. To get the status, use the DescribeWhatIfAnalysis operation. Success means AWS accepted the request. */
export const makeDeleteWhatIfAnalysis = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(deleteWhatIfAnalysisOperation()),
  );

/** Deletes a what-if forecast created using the CreateWhatIfForecast operation. You can delete only what-if forecasts that have a status of ACTIVE or CREATE_FAILED. To get the status, use the DescribeWhatIfForecast operation. Success means AWS accepted the request. */
export const makeDeleteWhatIfForecast = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(deleteWhatIfForecastOperation()),
  );

/** Deletes a what-if forecast export created using the CreateWhatIfForecastExport operation. You can delete only what-if forecast exports that have a status of ACTIVE or CREATE_FAILED. To get the status, use the DescribeWhatIfForecastExport operation. Success means AWS accepted the request. */
export const makeDeleteWhatIfForecastExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(deleteWhatIfForecastExportOperation()),
  );

/** Describes a predictor created using the CreateAutoPredictor operation. */
export const makeDescribeAutoPredictor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(describeAutoPredictorOperation()),
  );

/** Describes an Amazon Forecast dataset created using the CreateDataset operation. */
export const makeDescribeDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(describeDatasetOperation()),
  );

/** Describes a dataset group created using the CreateDatasetGroup operation. */
export const makeDescribeDatasetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(describeDatasetGroupOperation()),
  );

/** Describes a dataset import job created using the CreateDatasetImportJob operation. */
export const makeDescribeDatasetImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(describeDatasetImportJobOperation()),
  );

/** Describes an Explainability resource created using the CreateExplainability operation. */
export const makeDescribeExplainability = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(describeExplainabilityOperation()),
  );

/** Describes an Explainability export created using the CreateExplainabilityExport operation. */
export const makeDescribeExplainabilityExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(describeExplainabilityExportOperation()),
  );

/** Describes a forecast created using the CreateForecast operation. */
export const makeDescribeForecast = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(describeForecastOperation()),
  );

/** Describes a forecast export job created using the CreateForecastExportJob operation. */
export const makeDescribeForecastExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(describeForecastExportJobOperation()),
  );

/** Describes a monitor resource. In addition to listing the properties provided in the CreateMonitor request, this operation lists the following properties: */
export const makeDescribeMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(describeMonitorOperation()),
  );

/** This operation is only valid for legacy predictors created with CreatePredictor. If you are not using a legacy predictor, use DescribeAutoPredictor. */
export const makeDescribePredictor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(describePredictorOperation()),
  );

/** Describes a predictor backtest export job created using the CreatePredictorBacktestExportJob operation. */
export const makeDescribePredictorBacktestExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(
      describePredictorBacktestExportJobOperation(),
    ),
  );

/** Describes the what-if analysis created using the CreateWhatIfAnalysis operation. */
export const makeDescribeWhatIfAnalysis = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(describeWhatIfAnalysisOperation()),
  );

/** Describes the what-if forecast created using the CreateWhatIfForecast operation. */
export const makeDescribeWhatIfForecast = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(describeWhatIfForecastOperation()),
  );

/** Describes the what-if forecast export created using the CreateWhatIfForecastExport operation. */
export const makeDescribeWhatIfForecastExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(describeWhatIfForecastExportOperation()),
  );

/** Provides metrics on the accuracy of the models that were trained by the CreatePredictor operation. Use metrics to see how well the model performed and to decide whether to use the predictor to generate a forecast. For more information, see Predictor Metrics. */
export const makeGetAccuracyMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(getAccuracyMetricsOperation()),
  );

/** Returns a list of dataset groups created using the CreateDatasetGroup operation. For each dataset group, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the dataset group ARN with the DescribeDatasetGroup operation. This call returns one page. Use listDatasetGroupsPages to read subsequent pages. */
export const makeListDatasetGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(listDatasetGroupsOperation()),
  );

/** Returns a list of dataset import jobs created using the CreateDatasetImportJob operation. For each import job, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the ARN with the DescribeDatasetImportJob operation. You can filter the list by providing an array of Filter objects. This call returns one page. Use listDatasetImportJobsPages to read subsequent pages. */
export const makeListDatasetImportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(listDatasetImportJobsOperation()),
  );

/** Returns a list of datasets created using the CreateDataset operation. For each dataset, a summary of its properties, including its Amazon Resource Name (ARN), is returned. To retrieve the complete set of properties, use the ARN with the DescribeDataset operation. This call returns one page. Use listDatasetsPages to read subsequent pages. */
export const makeListDatasets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(listDatasetsOperation()),
  );

/** Returns a list of Explainability resources created using the CreateExplainability operation. This operation returns a summary for each Explainability. You can filter the list using an array of Filter objects. This call returns one page. Use listExplainabilitiesPages to read subsequent pages. */
export const makeListExplainabilities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(listExplainabilitiesOperation()),
  );

/** Returns a list of Explainability exports created using the CreateExplainabilityExport operation. This operation returns a summary for each Explainability export. You can filter the list using an array of Filter objects. This call returns one page. Use listExplainabilityExportsPages to read subsequent pages. */
export const makeListExplainabilityExports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(listExplainabilityExportsOperation()),
  );

/** Returns a list of forecast export jobs created using the CreateForecastExportJob operation. For each forecast export job, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). To retrieve the complete set of properties, use the ARN with the DescribeForecastExportJob operation. You can filter the list using an array of Filter objects. This call returns one page. Use listForecastExportJobsPages to read subsequent pages. */
export const makeListForecastExportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(listForecastExportJobsOperation()),
  );

/** Returns a list of forecasts created using the CreateForecast operation. For each forecast, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). To retrieve the complete set of properties, specify the ARN with the DescribeForecast operation. You can filter the list using an array of Filter objects. This call returns one page. Use listForecastsPages to read subsequent pages. */
export const makeListForecasts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(listForecastsOperation()),
  );

/** Returns a list of the monitoring evaluation results and predictor events collected by the monitor resource during different windows of time. This call returns one page. Use listMonitorEvaluationsPages to read subsequent pages. */
export const makeListMonitorEvaluations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(listMonitorEvaluationsOperation()),
  );

/** Returns a list of monitors created with the CreateMonitor operation and CreateAutoPredictor operation. For each monitor resource, this operation returns of a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve a complete set of properties of a monitor resource by specify the monitor's ARN in the DescribeMonitor operation. This call returns one page. Use listMonitorsPages to read subsequent pages. */
export const makeListMonitors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(listMonitorsOperation()),
  );

/** Returns a list of predictor backtest export jobs created using the CreatePredictorBacktestExportJob operation. This operation returns a summary for each backtest export job. You can filter the list using an array of Filter objects. This call returns one page. Use listPredictorBacktestExportJobsPages to read subsequent pages. */
export const makeListPredictorBacktestExportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(
      listPredictorBacktestExportJobsOperation(),
    ),
  );

/** Returns a list of predictors created using the CreateAutoPredictor or CreatePredictor operations. For each predictor, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). This call returns one page. Use listPredictorsPages to read subsequent pages. */
export const makeListPredictors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(listPredictorsOperation()),
  );

/** Lists the tags for an Amazon Forecast resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(listTagsForResourceOperation()),
  );

/** Returns a list of what-if analyses created using the CreateWhatIfAnalysis operation. For each what-if analysis, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the what-if analysis ARN with the DescribeWhatIfAnalysis operation. This call returns one page. Use listWhatIfAnalysesPages to read subsequent pages. */
export const makeListWhatIfAnalyses = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(listWhatIfAnalysesOperation()),
  );

/** Returns a list of what-if forecast exports created using the CreateWhatIfForecastExport operation. For each what-if forecast export, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the what-if forecast export ARN with the DescribeWhatIfForecastExport operation. This call returns one page. Use listWhatIfForecastExportsPages to read subsequent pages. */
export const makeListWhatIfForecastExports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(listWhatIfForecastExportsOperation()),
  );

/** Returns a list of what-if forecasts created using the CreateWhatIfForecast operation. For each what-if forecast, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the what-if forecast ARN with the DescribeWhatIfForecast operation. This call returns one page. Use listWhatIfForecastsPages to read subsequent pages. */
export const makeListWhatIfForecasts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(listWhatIfForecastsOperation()),
  );

/** Resumes a stopped monitor resource. Success means AWS accepted the request. */
export const makeResumeResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(resumeResourceOperation()),
  );

/** Stops a resource. Success means AWS accepted the request. */
export const makeStopResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(stopResourceOperation()),
  );

/** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are also deleted. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(tagResourceOperation()),
  );

/** Deletes the specified tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(untagResourceOperation()),
  );

/** Replaces the datasets in a dataset group with the specified datasets. Success means AWS accepted the request. */
export const makeUpdateDatasetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(forecastService)(updateDatasetGroupOperation()),
  );

/** The makeforecastClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeforecastClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(forecastService);
    const bindOperationPages = aws.bindOperationPages(forecastService);
    const listDatasetGroupsOperationDefinition = listDatasetGroupsOperation();
    const listDatasetImportJobsOperationDefinition =
      listDatasetImportJobsOperation();
    const listDatasetsOperationDefinition = listDatasetsOperation();
    const listExplainabilitiesOperationDefinition =
      listExplainabilitiesOperation();
    const listExplainabilityExportsOperationDefinition =
      listExplainabilityExportsOperation();
    const listForecastExportJobsOperationDefinition =
      listForecastExportJobsOperation();
    const listForecastsOperationDefinition = listForecastsOperation();
    const listMonitorEvaluationsOperationDefinition =
      listMonitorEvaluationsOperation();
    const listMonitorsOperationDefinition = listMonitorsOperation();
    const listPredictorBacktestExportJobsOperationDefinition =
      listPredictorBacktestExportJobsOperation();
    const listPredictorsOperationDefinition = listPredictorsOperation();
    const listWhatIfAnalysesOperationDefinition = listWhatIfAnalysesOperation();
    const listWhatIfForecastExportsOperationDefinition =
      listWhatIfForecastExportsOperation();
    const listWhatIfForecastsOperationDefinition =
      listWhatIfForecastsOperation();
    return {
      /** Creates an Amazon Forecast predictor. */
      createAutoPredictor: bindOperation(createAutoPredictorOperation()),
      /** Creates an Amazon Forecast dataset. The information about the dataset that you provide helps Forecast understand how to consume the data for model training. This includes the following: */
      createDataset: bindOperation(createDatasetOperation()),
      /** Creates a dataset group, which holds a collection of related datasets. You can add datasets to the dataset group when you create the dataset group, or later by using the UpdateDatasetGroup operation. */
      createDatasetGroup: bindOperation(createDatasetGroupOperation()),
      /** Imports your training data to an Amazon Forecast dataset. You provide the location of your training data in an Amazon Simple Storage Service (Amazon S3) bucket and the Amazon Resource Name (ARN) of the dataset that you want to import the data to. */
      createDatasetImportJob: bindOperation(createDatasetImportJobOperation()),
      /** Explainability is only available for Forecasts and Predictors generated from an AutoPredictor (CreateAutoPredictor) */
      createExplainability: bindOperation(createExplainabilityOperation()),
      /** Exports an Explainability resource created by the CreateExplainability operation. Exported files are exported to an Amazon Simple Storage Service (Amazon S3) bucket. */
      createExplainabilityExport: bindOperation(
        createExplainabilityExportOperation(),
      ),
      /** Creates a forecast for each item in the TARGET_TIME_SERIES dataset that was used to train the predictor. This is known as inference. To retrieve the forecast for a single item at low latency, use the operation. To export the complete forecast into your Amazon Simple Storage Service (Amazon S3) bucket, use the CreateForecastExportJob operation. */
      createForecast: bindOperation(createForecastOperation()),
      /** Exports a forecast created by the CreateForecast operation to your Amazon Simple Storage Service (Amazon S3) bucket. The forecast file name will match the following conventions: */
      createForecastExportJob: bindOperation(
        createForecastExportJobOperation(),
      ),
      /** Creates a predictor monitor resource for an existing auto predictor. Predictor monitoring allows you to see how your predictor's performance changes over time. For more information, see Predictor Monitoring. */
      createMonitor: bindOperation(createMonitorOperation()),
      /** This operation creates a legacy predictor that does not include all the predictor functionalities provided by Amazon Forecast. To create a predictor that is compatible with all aspects of Forecast, use CreateAutoPredictor. */
      createPredictor: bindOperation(createPredictorOperation()),
      /** Exports backtest forecasts and accuracy metrics generated by the CreateAutoPredictor or CreatePredictor operations. Two folders containing CSV or Parquet files are exported to your specified S3 bucket. */
      createPredictorBacktestExportJob: bindOperation(
        createPredictorBacktestExportJobOperation(),
      ),
      /** What-if analysis is a scenario modeling technique where you make a hypothetical change to a time series and compare the forecasts generated by these changes against the baseline, unchanged time series. It is important to remember that the purpose of a what-if analysis is to understand how a forecast can change given different modifications to the baseline time series. */
      createWhatIfAnalysis: bindOperation(createWhatIfAnalysisOperation()),
      /** A what-if forecast is a forecast that is created from a modified version of the baseline forecast. Each what-if forecast incorporates either a replacement dataset or a set of transformations to the original dataset. */
      createWhatIfForecast: bindOperation(createWhatIfForecastOperation()),
      /** Exports a forecast created by the CreateWhatIfForecast operation to your Amazon Simple Storage Service (Amazon S3) bucket. The forecast file name will match the following conventions: */
      createWhatIfForecastExport: bindOperation(
        createWhatIfForecastExportOperation(),
      ),
      /** Deletes an Amazon Forecast dataset that was created using the CreateDataset operation. You can only delete datasets that have a status of ACTIVE or CREATE_FAILED. To get the status use the DescribeDataset operation. Success means AWS accepted the request. */
      deleteDataset: bindOperation(deleteDatasetOperation()),
      /** Deletes a dataset group created using the CreateDatasetGroup operation. You can only delete dataset groups that have a status of ACTIVE, CREATE_FAILED, or UPDATE_FAILED. To get the status, use the DescribeDatasetGroup operation. Success means AWS accepted the request. */
      deleteDatasetGroup: bindOperation(deleteDatasetGroupOperation()),
      /** Deletes a dataset import job created using the CreateDatasetImportJob operation. You can delete only dataset import jobs that have a status of ACTIVE or CREATE_FAILED. To get the status, use the DescribeDatasetImportJob operation. Success means AWS accepted the request. */
      deleteDatasetImportJob: bindOperation(deleteDatasetImportJobOperation()),
      /** Deletes an Explainability resource. Success means AWS accepted the request. */
      deleteExplainability: bindOperation(deleteExplainabilityOperation()),
      /** Deletes an Explainability export. Success means AWS accepted the request. */
      deleteExplainabilityExport: bindOperation(
        deleteExplainabilityExportOperation(),
      ),
      /** Deletes a forecast created using the CreateForecast operation. You can delete only forecasts that have a status of ACTIVE or CREATE_FAILED. To get the status, use the DescribeForecast operation. Success means AWS accepted the request. */
      deleteForecast: bindOperation(deleteForecastOperation()),
      /** Deletes a forecast export job created using the CreateForecastExportJob operation. You can delete only export jobs that have a status of ACTIVE or CREATE_FAILED. To get the status, use the DescribeForecastExportJob operation. Success means AWS accepted the request. */
      deleteForecastExportJob: bindOperation(
        deleteForecastExportJobOperation(),
      ),
      /** Deletes a monitor resource. You can only delete a monitor resource with a status of ACTIVE, ACTIVE_STOPPED, CREATE_FAILED, or CREATE_STOPPED. Success means AWS accepted the request. */
      deleteMonitor: bindOperation(deleteMonitorOperation()),
      /** Deletes a predictor created using the DescribePredictor or CreatePredictor operations. You can delete only predictor that have a status of ACTIVE or CREATE_FAILED. To get the status, use the DescribePredictor operation. Success means AWS accepted the request. */
      deletePredictor: bindOperation(deletePredictorOperation()),
      /** Deletes a predictor backtest export job. Success means AWS accepted the request. */
      deletePredictorBacktestExportJob: bindOperation(
        deletePredictorBacktestExportJobOperation(),
      ),
      /** Deletes an entire resource tree. This operation will delete the parent resource and its child resources. Success means AWS accepted the request. */
      deleteResourceTree: bindOperation(deleteResourceTreeOperation()),
      /** Deletes a what-if analysis created using the CreateWhatIfAnalysis operation. You can delete only what-if analyses that have a status of ACTIVE or CREATE_FAILED. To get the status, use the DescribeWhatIfAnalysis operation. Success means AWS accepted the request. */
      deleteWhatIfAnalysis: bindOperation(deleteWhatIfAnalysisOperation()),
      /** Deletes a what-if forecast created using the CreateWhatIfForecast operation. You can delete only what-if forecasts that have a status of ACTIVE or CREATE_FAILED. To get the status, use the DescribeWhatIfForecast operation. Success means AWS accepted the request. */
      deleteWhatIfForecast: bindOperation(deleteWhatIfForecastOperation()),
      /** Deletes a what-if forecast export created using the CreateWhatIfForecastExport operation. You can delete only what-if forecast exports that have a status of ACTIVE or CREATE_FAILED. To get the status, use the DescribeWhatIfForecastExport operation. Success means AWS accepted the request. */
      deleteWhatIfForecastExport: bindOperation(
        deleteWhatIfForecastExportOperation(),
      ),
      /** Describes a predictor created using the CreateAutoPredictor operation. */
      describeAutoPredictor: bindOperation(describeAutoPredictorOperation()),
      /** Describes an Amazon Forecast dataset created using the CreateDataset operation. */
      describeDataset: bindOperation(describeDatasetOperation()),
      /** Describes a dataset group created using the CreateDatasetGroup operation. */
      describeDatasetGroup: bindOperation(describeDatasetGroupOperation()),
      /** Describes a dataset import job created using the CreateDatasetImportJob operation. */
      describeDatasetImportJob: bindOperation(
        describeDatasetImportJobOperation(),
      ),
      /** Describes an Explainability resource created using the CreateExplainability operation. */
      describeExplainability: bindOperation(describeExplainabilityOperation()),
      /** Describes an Explainability export created using the CreateExplainabilityExport operation. */
      describeExplainabilityExport: bindOperation(
        describeExplainabilityExportOperation(),
      ),
      /** Describes a forecast created using the CreateForecast operation. */
      describeForecast: bindOperation(describeForecastOperation()),
      /** Describes a forecast export job created using the CreateForecastExportJob operation. */
      describeForecastExportJob: bindOperation(
        describeForecastExportJobOperation(),
      ),
      /** Describes a monitor resource. In addition to listing the properties provided in the CreateMonitor request, this operation lists the following properties: */
      describeMonitor: bindOperation(describeMonitorOperation()),
      /** This operation is only valid for legacy predictors created with CreatePredictor. If you are not using a legacy predictor, use DescribeAutoPredictor. */
      describePredictor: bindOperation(describePredictorOperation()),
      /** Describes a predictor backtest export job created using the CreatePredictorBacktestExportJob operation. */
      describePredictorBacktestExportJob: bindOperation(
        describePredictorBacktestExportJobOperation(),
      ),
      /** Describes the what-if analysis created using the CreateWhatIfAnalysis operation. */
      describeWhatIfAnalysis: bindOperation(describeWhatIfAnalysisOperation()),
      /** Describes the what-if forecast created using the CreateWhatIfForecast operation. */
      describeWhatIfForecast: bindOperation(describeWhatIfForecastOperation()),
      /** Describes the what-if forecast export created using the CreateWhatIfForecastExport operation. */
      describeWhatIfForecastExport: bindOperation(
        describeWhatIfForecastExportOperation(),
      ),
      /** Provides metrics on the accuracy of the models that were trained by the CreatePredictor operation. Use metrics to see how well the model performed and to decide whether to use the predictor to generate a forecast. For more information, see Predictor Metrics. */
      getAccuracyMetrics: bindOperation(getAccuracyMetricsOperation()),
      /** Returns a list of dataset groups created using the CreateDatasetGroup operation. For each dataset group, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the dataset group ARN with the DescribeDatasetGroup operation. This call returns one page. Use listDatasetGroupsPages to read subsequent pages. */
      listDatasetGroups: bindOperation(listDatasetGroupsOperationDefinition),
      /** Returns a list of dataset import jobs created using the CreateDatasetImportJob operation. For each import job, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the ARN with the DescribeDatasetImportJob operation. You can filter the list by providing an array of Filter objects. This call returns one page. Use listDatasetImportJobsPages to read subsequent pages. */
      listDatasetImportJobs: bindOperation(
        listDatasetImportJobsOperationDefinition,
      ),
      /** Returns a list of datasets created using the CreateDataset operation. For each dataset, a summary of its properties, including its Amazon Resource Name (ARN), is returned. To retrieve the complete set of properties, use the ARN with the DescribeDataset operation. This call returns one page. Use listDatasetsPages to read subsequent pages. */
      listDatasets: bindOperation(listDatasetsOperationDefinition),
      /** Returns a list of Explainability resources created using the CreateExplainability operation. This operation returns a summary for each Explainability. You can filter the list using an array of Filter objects. This call returns one page. Use listExplainabilitiesPages to read subsequent pages. */
      listExplainabilities: bindOperation(
        listExplainabilitiesOperationDefinition,
      ),
      /** Returns a list of Explainability exports created using the CreateExplainabilityExport operation. This operation returns a summary for each Explainability export. You can filter the list using an array of Filter objects. This call returns one page. Use listExplainabilityExportsPages to read subsequent pages. */
      listExplainabilityExports: bindOperation(
        listExplainabilityExportsOperationDefinition,
      ),
      /** Returns a list of forecast export jobs created using the CreateForecastExportJob operation. For each forecast export job, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). To retrieve the complete set of properties, use the ARN with the DescribeForecastExportJob operation. You can filter the list using an array of Filter objects. This call returns one page. Use listForecastExportJobsPages to read subsequent pages. */
      listForecastExportJobs: bindOperation(
        listForecastExportJobsOperationDefinition,
      ),
      /** Returns a list of forecasts created using the CreateForecast operation. For each forecast, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). To retrieve the complete set of properties, specify the ARN with the DescribeForecast operation. You can filter the list using an array of Filter objects. This call returns one page. Use listForecastsPages to read subsequent pages. */
      listForecasts: bindOperation(listForecastsOperationDefinition),
      /** Returns a list of the monitoring evaluation results and predictor events collected by the monitor resource during different windows of time. This call returns one page. Use listMonitorEvaluationsPages to read subsequent pages. */
      listMonitorEvaluations: bindOperation(
        listMonitorEvaluationsOperationDefinition,
      ),
      /** Returns a list of monitors created with the CreateMonitor operation and CreateAutoPredictor operation. For each monitor resource, this operation returns of a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve a complete set of properties of a monitor resource by specify the monitor's ARN in the DescribeMonitor operation. This call returns one page. Use listMonitorsPages to read subsequent pages. */
      listMonitors: bindOperation(listMonitorsOperationDefinition),
      /** Returns a list of predictor backtest export jobs created using the CreatePredictorBacktestExportJob operation. This operation returns a summary for each backtest export job. You can filter the list using an array of Filter objects. This call returns one page. Use listPredictorBacktestExportJobsPages to read subsequent pages. */
      listPredictorBacktestExportJobs: bindOperation(
        listPredictorBacktestExportJobsOperationDefinition,
      ),
      /** Returns a list of predictors created using the CreateAutoPredictor or CreatePredictor operations. For each predictor, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). This call returns one page. Use listPredictorsPages to read subsequent pages. */
      listPredictors: bindOperation(listPredictorsOperationDefinition),
      /** Lists the tags for an Amazon Forecast resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Returns a list of what-if analyses created using the CreateWhatIfAnalysis operation. For each what-if analysis, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the what-if analysis ARN with the DescribeWhatIfAnalysis operation. This call returns one page. Use listWhatIfAnalysesPages to read subsequent pages. */
      listWhatIfAnalyses: bindOperation(listWhatIfAnalysesOperationDefinition),
      /** Returns a list of what-if forecast exports created using the CreateWhatIfForecastExport operation. For each what-if forecast export, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the what-if forecast export ARN with the DescribeWhatIfForecastExport operation. This call returns one page. Use listWhatIfForecastExportsPages to read subsequent pages. */
      listWhatIfForecastExports: bindOperation(
        listWhatIfForecastExportsOperationDefinition,
      ),
      /** Returns a list of what-if forecasts created using the CreateWhatIfForecast operation. For each what-if forecast, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the what-if forecast ARN with the DescribeWhatIfForecast operation. This call returns one page. Use listWhatIfForecastsPages to read subsequent pages. */
      listWhatIfForecasts: bindOperation(
        listWhatIfForecastsOperationDefinition,
      ),
      /** Resumes a stopped monitor resource. Success means AWS accepted the request. */
      resumeResource: bindOperation(resumeResourceOperation()),
      /** Stops a resource. Success means AWS accepted the request. */
      stopResource: bindOperation(stopResourceOperation()),
      /** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are also deleted. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Deletes the specified tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Replaces the datasets in a dataset group with the specified datasets. Success means AWS accepted the request. */
      updateDatasetGroup: bindOperation(updateDatasetGroupOperation()),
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
      listExplainabilitiesPages: bindOperationPages(
        listExplainabilitiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExplainabilityExportsPages: bindOperationPages(
        listExplainabilityExportsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listForecastExportJobsPages: bindOperationPages(
        listForecastExportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listForecastsPages: bindOperationPages(listForecastsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMonitorEvaluationsPages: bindOperationPages(
        listMonitorEvaluationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMonitorsPages: bindOperationPages(listMonitorsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPredictorBacktestExportJobsPages: bindOperationPages(
        listPredictorBacktestExportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPredictorsPages: bindOperationPages(
        listPredictorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWhatIfAnalysesPages: bindOperationPages(
        listWhatIfAnalysesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWhatIfForecastExportsPages: bindOperationPages(
        listWhatIfForecastExportsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWhatIfForecastsPages: bindOperationPages(
        listWhatIfForecastsOperationDefinition,
      ),
    };
  },
);
