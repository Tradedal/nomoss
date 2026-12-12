import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AddTagsInput as Schemas_AddTagsInput,
  AddTagsOutput as Schemas_AddTagsOutput,
  CreateBatchPredictionInput as Schemas_CreateBatchPredictionInput,
  CreateBatchPredictionOutput as Schemas_CreateBatchPredictionOutput,
  CreateDataSourceFromRDSInput as Schemas_CreateDataSourceFromRDSInput,
  CreateDataSourceFromRDSOutput as Schemas_CreateDataSourceFromRDSOutput,
  CreateDataSourceFromRedshiftInput as Schemas_CreateDataSourceFromRedshiftInput,
  CreateDataSourceFromRedshiftOutput as Schemas_CreateDataSourceFromRedshiftOutput,
  CreateDataSourceFromS3Input as Schemas_CreateDataSourceFromS3Input,
  CreateDataSourceFromS3Output as Schemas_CreateDataSourceFromS3Output,
  CreateEvaluationInput as Schemas_CreateEvaluationInput,
  CreateEvaluationOutput as Schemas_CreateEvaluationOutput,
  CreateMLModelInput as Schemas_CreateMLModelInput,
  CreateMLModelOutput as Schemas_CreateMLModelOutput,
  CreateRealtimeEndpointInput as Schemas_CreateRealtimeEndpointInput,
  CreateRealtimeEndpointOutput as Schemas_CreateRealtimeEndpointOutput,
  DeleteBatchPredictionInput as Schemas_DeleteBatchPredictionInput,
  DeleteBatchPredictionOutput as Schemas_DeleteBatchPredictionOutput,
  DeleteDataSourceInput as Schemas_DeleteDataSourceInput,
  DeleteDataSourceOutput as Schemas_DeleteDataSourceOutput,
  DeleteEvaluationInput as Schemas_DeleteEvaluationInput,
  DeleteEvaluationOutput as Schemas_DeleteEvaluationOutput,
  DeleteMLModelInput as Schemas_DeleteMLModelInput,
  DeleteMLModelOutput as Schemas_DeleteMLModelOutput,
  DeleteRealtimeEndpointInput as Schemas_DeleteRealtimeEndpointInput,
  DeleteRealtimeEndpointOutput as Schemas_DeleteRealtimeEndpointOutput,
  DeleteTagsInput as Schemas_DeleteTagsInput,
  DeleteTagsOutput as Schemas_DeleteTagsOutput,
  DescribeBatchPredictionsInput as Schemas_DescribeBatchPredictionsInput,
  DescribeBatchPredictionsOutput as Schemas_DescribeBatchPredictionsOutput,
  DescribeDataSourcesInput as Schemas_DescribeDataSourcesInput,
  DescribeDataSourcesOutput as Schemas_DescribeDataSourcesOutput,
  DescribeEvaluationsInput as Schemas_DescribeEvaluationsInput,
  DescribeEvaluationsOutput as Schemas_DescribeEvaluationsOutput,
  DescribeMLModelsInput as Schemas_DescribeMLModelsInput,
  DescribeMLModelsOutput as Schemas_DescribeMLModelsOutput,
  DescribeTagsInput as Schemas_DescribeTagsInput,
  DescribeTagsOutput as Schemas_DescribeTagsOutput,
  GetBatchPredictionInput as Schemas_GetBatchPredictionInput,
  GetBatchPredictionOutput as Schemas_GetBatchPredictionOutput,
  GetDataSourceInput as Schemas_GetDataSourceInput,
  GetDataSourceOutput as Schemas_GetDataSourceOutput,
  GetEvaluationInput as Schemas_GetEvaluationInput,
  GetEvaluationOutput as Schemas_GetEvaluationOutput,
  GetMLModelInput as Schemas_GetMLModelInput,
  GetMLModelOutput as Schemas_GetMLModelOutput,
  IdempotentParameterMismatchException as Schemas_IdempotentParameterMismatchException,
  InternalServerException as Schemas_InternalServerException,
  InvalidInputException as Schemas_InvalidInputException,
  InvalidTagException as Schemas_InvalidTagException,
  LimitExceededException as Schemas_LimitExceededException,
  PredictInput as Schemas_PredictInput,
  PredictOutput as Schemas_PredictOutput,
  PredictorNotMountedException as Schemas_PredictorNotMountedException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  TagLimitExceededException as Schemas_TagLimitExceededException,
  UpdateBatchPredictionInput as Schemas_UpdateBatchPredictionInput,
  UpdateBatchPredictionOutput as Schemas_UpdateBatchPredictionOutput,
  UpdateDataSourceInput as Schemas_UpdateDataSourceInput,
  UpdateDataSourceOutput as Schemas_UpdateDataSourceOutput,
  UpdateEvaluationInput as Schemas_UpdateEvaluationInput,
  UpdateEvaluationOutput as Schemas_UpdateEvaluationOutput,
  UpdateMLModelInput as Schemas_UpdateMLModelInput,
  UpdateMLModelOutput as Schemas_UpdateMLModelOutput,
} from "./schemas.js";

export const machineLearningService: AwsServiceDefinition = {
  service: "com.amazonaws.machinelearning#AmazonML_20141212",
  version: "2014-12-12",
  protocol: "awsJson1_1",
  signingName: "machinelearning",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://machinelearning.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://machinelearning.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://machinelearning.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://machinelearning.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://machinelearning.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://machinelearning.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://machinelearning-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://machinelearning-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://machinelearning-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://machinelearning-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://machinelearning-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://machinelearning-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://machinelearning.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://machinelearning.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://machinelearning.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://machinelearning.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://machinelearning.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://machinelearning.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://machinelearning-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://machinelearning-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://machinelearning-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://machinelearning-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://machinelearning-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://machinelearning-fips.{region}.api.amazonwebservices.eu",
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

const machineLearningErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: Schemas_InvalidInputException,
};

const machineLearningErrorInvalidTagException = {
  name: "InvalidTagException",
  retryable: null,
  schema: Schemas_InvalidTagException,
};

const machineLearningErrorTagLimitExceededException = {
  name: "TagLimitExceededException",
  retryable: null,
  schema: Schemas_TagLimitExceededException,
};

const machineLearningErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const machineLearningErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const machineLearningErrorIdempotentParameterMismatchException = {
  name: "IdempotentParameterMismatchException",
  retryable: null,
  schema: Schemas_IdempotentParameterMismatchException,
};

const machineLearningErrorPredictorNotMountedException = {
  name: "PredictorNotMountedException",
  retryable: null,
  schema: Schemas_PredictorNotMountedException,
};

const machineLearningErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const addTagsOperation = () =>
  ({
    name: "AddTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.AddTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddTagsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddTagsInput,
    output: Schemas_AddTagsOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorInvalidTagException,
      machineLearningErrorTagLimitExceededException,
      machineLearningErrorResourceNotFoundException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const createBatchPredictionOperation = () =>
  ({
    name: "CreateBatchPrediction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.CreateBatchPrediction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateBatchPredictionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateBatchPredictionInput,
    output: Schemas_CreateBatchPredictionOutput,
    errors: [
      machineLearningErrorIdempotentParameterMismatchException,
      machineLearningErrorInvalidInputException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const createDataSourceFromRDSOperation = () =>
  ({
    name: "CreateDataSourceFromRDS",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.CreateDataSourceFromRDS",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDataSourceFromRDSInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDataSourceFromRDSInput,
    output: Schemas_CreateDataSourceFromRDSOutput,
    errors: [
      machineLearningErrorIdempotentParameterMismatchException,
      machineLearningErrorInvalidInputException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const createDataSourceFromRedshiftOperation = () =>
  ({
    name: "CreateDataSourceFromRedshift",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.CreateDataSourceFromRedshift",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDataSourceFromRedshiftInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDataSourceFromRedshiftInput,
    output: Schemas_CreateDataSourceFromRedshiftOutput,
    errors: [
      machineLearningErrorIdempotentParameterMismatchException,
      machineLearningErrorInvalidInputException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const createDataSourceFromS3Operation = () =>
  ({
    name: "CreateDataSourceFromS3",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.CreateDataSourceFromS3",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDataSourceFromS3Input.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDataSourceFromS3Input,
    output: Schemas_CreateDataSourceFromS3Output,
    errors: [
      machineLearningErrorIdempotentParameterMismatchException,
      machineLearningErrorInvalidInputException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const createEvaluationOperation = () =>
  ({
    name: "CreateEvaluation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.CreateEvaluation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateEvaluationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateEvaluationInput,
    output: Schemas_CreateEvaluationOutput,
    errors: [
      machineLearningErrorIdempotentParameterMismatchException,
      machineLearningErrorInvalidInputException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const createMLModelOperation = () =>
  ({
    name: "CreateMLModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.CreateMLModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateMLModelInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateMLModelInput,
    output: Schemas_CreateMLModelOutput,
    errors: [
      machineLearningErrorIdempotentParameterMismatchException,
      machineLearningErrorInvalidInputException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const createRealtimeEndpointOperation = () =>
  ({
    name: "CreateRealtimeEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.CreateRealtimeEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateRealtimeEndpointInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateRealtimeEndpointInput,
    output: Schemas_CreateRealtimeEndpointOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorResourceNotFoundException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const deleteBatchPredictionOperation = () =>
  ({
    name: "DeleteBatchPrediction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.DeleteBatchPrediction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteBatchPredictionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteBatchPredictionInput,
    output: Schemas_DeleteBatchPredictionOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorResourceNotFoundException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const deleteDataSourceOperation = () =>
  ({
    name: "DeleteDataSource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.DeleteDataSource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDataSourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDataSourceInput,
    output: Schemas_DeleteDataSourceOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorResourceNotFoundException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const deleteEvaluationOperation = () =>
  ({
    name: "DeleteEvaluation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.DeleteEvaluation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteEvaluationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteEvaluationInput,
    output: Schemas_DeleteEvaluationOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorResourceNotFoundException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const deleteMLModelOperation = () =>
  ({
    name: "DeleteMLModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.DeleteMLModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteMLModelInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteMLModelInput,
    output: Schemas_DeleteMLModelOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorResourceNotFoundException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const deleteRealtimeEndpointOperation = () =>
  ({
    name: "DeleteRealtimeEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.DeleteRealtimeEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRealtimeEndpointInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRealtimeEndpointInput,
    output: Schemas_DeleteRealtimeEndpointOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorResourceNotFoundException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const deleteTagsOperation = () =>
  ({
    name: "DeleteTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.DeleteTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteTagsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteTagsInput,
    output: Schemas_DeleteTagsOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorInvalidTagException,
      machineLearningErrorResourceNotFoundException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const describeBatchPredictionsOperation = () =>
  ({
    name: "DescribeBatchPredictions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.DescribeBatchPredictions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeBatchPredictionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeBatchPredictionsInput,
    output: Schemas_DescribeBatchPredictionsOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const describeDataSourcesOperation = () =>
  ({
    name: "DescribeDataSources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.DescribeDataSources",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeDataSourcesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDataSourcesInput,
    output: Schemas_DescribeDataSourcesOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const describeEvaluationsOperation = () =>
  ({
    name: "DescribeEvaluations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.DescribeEvaluations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeEvaluationsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEvaluationsInput,
    output: Schemas_DescribeEvaluationsOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const describeMLModelsOperation = () =>
  ({
    name: "DescribeMLModels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.DescribeMLModels",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeMLModelsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeMLModelsInput,
    output: Schemas_DescribeMLModelsOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const describeTagsOperation = () =>
  ({
    name: "DescribeTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.DescribeTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeTagsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeTagsInput,
    output: Schemas_DescribeTagsOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorResourceNotFoundException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const getBatchPredictionOperation = () =>
  ({
    name: "GetBatchPrediction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.GetBatchPrediction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetBatchPredictionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetBatchPredictionInput,
    output: Schemas_GetBatchPredictionOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorResourceNotFoundException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const getDataSourceOperation = () =>
  ({
    name: "GetDataSource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.GetDataSource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDataSourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDataSourceInput,
    output: Schemas_GetDataSourceOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorResourceNotFoundException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const getEvaluationOperation = () =>
  ({
    name: "GetEvaluation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.GetEvaluation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetEvaluationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetEvaluationInput,
    output: Schemas_GetEvaluationOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorResourceNotFoundException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const getMLModelOperation = () =>
  ({
    name: "GetMLModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.GetMLModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetMLModelInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetMLModelInput,
    output: Schemas_GetMLModelOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorResourceNotFoundException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const predictOperation = () =>
  ({
    name: "Predict",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.Predict",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PredictInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PredictInput,
    output: Schemas_PredictOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorPredictorNotMountedException,
      machineLearningErrorResourceNotFoundException,
      machineLearningErrorLimitExceededException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const updateBatchPredictionOperation = () =>
  ({
    name: "UpdateBatchPrediction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.UpdateBatchPrediction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateBatchPredictionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateBatchPredictionInput,
    output: Schemas_UpdateBatchPredictionOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorResourceNotFoundException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const updateDataSourceOperation = () =>
  ({
    name: "UpdateDataSource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.UpdateDataSource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDataSourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDataSourceInput,
    output: Schemas_UpdateDataSourceOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorResourceNotFoundException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const updateEvaluationOperation = () =>
  ({
    name: "UpdateEvaluation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.UpdateEvaluation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateEvaluationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateEvaluationInput,
    output: Schemas_UpdateEvaluationOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorResourceNotFoundException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

const updateMLModelOperation = () =>
  ({
    name: "UpdateMLModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonML_20141212.UpdateMLModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateMLModelInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateMLModelInput,
    output: Schemas_UpdateMLModelOutput,
    errors: [
      machineLearningErrorInvalidInputException,
      machineLearningErrorResourceNotFoundException,
      machineLearningErrorInternalServerException,
    ],
  }) as const;

/** Adds one or more tags to an object, up to a limit of 10. Each tag consists of a key and an optional value. If you add a tag using a key that is already associated with the ML object, AddTags updates the tag's value. */
export const makeAddTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(addTagsOperation()),
  );

/** Generates predictions for a group of observations. The observations to process exist in one or more data files referenced by a DataSource. This operation creates a new BatchPrediction, and uses an MLModel and the data files referenced by the DataSource as information sources. */
export const makeCreateBatchPrediction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(createBatchPredictionOperation()),
  );

/** Creates a DataSource object from an Amazon Relational Database Service (Amazon RDS). A DataSource references data that can be used to perform CreateMLModel, CreateEvaluation, or CreateBatchPrediction operations. */
export const makeCreateDataSourceFromRDS = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(
      createDataSourceFromRDSOperation(),
    ),
  );

/** Creates a DataSource from a database hosted on an Amazon Redshift cluster. A DataSource references data that can be used to perform either CreateMLModel, CreateEvaluation, or CreateBatchPrediction operations. */
export const makeCreateDataSourceFromRedshift = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(
      createDataSourceFromRedshiftOperation(),
    ),
  );

/** Creates a DataSource object. A DataSource references data that can be used to perform CreateMLModel, CreateEvaluation, or CreateBatchPrediction operations. */
export const makeCreateDataSourceFromS3 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(
      createDataSourceFromS3Operation(),
    ),
  );

/** Creates a new Evaluation of an MLModel. An MLModel is evaluated on a set of observations associated to a DataSource. Like a DataSource for an MLModel, the DataSource for an Evaluation contains values for the Target Variable. The Evaluation compares the predicted result for each observation to the actual outcome and provides a summary so that you know how effective the MLModel functions on the test data. Evaluation generates a relevant performance metric, such as BinaryAUC, RegressionRMSE or MulticlassAvgFScore based on the corresponding MLModelType: BINARY, REGRESSION or MULTICLASS. */
export const makeCreateEvaluation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(createEvaluationOperation()),
  );

/** Creates a new MLModel using the DataSource and the recipe as information sources. */
export const makeCreateMLModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(createMLModelOperation()),
  );

/** Creates a real-time endpoint for the MLModel. The endpoint contains the URI of the MLModel; that is, the location to send real-time prediction requests for the specified MLModel. */
export const makeCreateRealtimeEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(
      createRealtimeEndpointOperation(),
    ),
  );

/** Assigns the DELETED status to a BatchPrediction, rendering it unusable. */
export const makeDeleteBatchPrediction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(deleteBatchPredictionOperation()),
  );

/** Assigns the DELETED status to a DataSource, rendering it unusable. */
export const makeDeleteDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(deleteDataSourceOperation()),
  );

/** Assigns the DELETED status to an Evaluation, rendering it unusable. */
export const makeDeleteEvaluation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(deleteEvaluationOperation()),
  );

/** Assigns the DELETED status to an MLModel, rendering it unusable. */
export const makeDeleteMLModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(deleteMLModelOperation()),
  );

/** Deletes a real time endpoint of an MLModel. */
export const makeDeleteRealtimeEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(
      deleteRealtimeEndpointOperation(),
    ),
  );

/** Deletes the specified tags associated with an ML object. After this operation is complete, you can't recover deleted tags. */
export const makeDeleteTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(deleteTagsOperation()),
  );

/** Returns a list of BatchPrediction operations that match the search criteria in the request. This call returns one page. Use describeBatchPredictionsPages to read subsequent pages. */
export const makeDescribeBatchPredictions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(
      describeBatchPredictionsOperation(),
    ),
  );

/** Returns a list of DataSource that match the search criteria in the request. This call returns one page. Use describeDataSourcesPages to read subsequent pages. */
export const makeDescribeDataSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(describeDataSourcesOperation()),
  );

/** Returns a list of DescribeEvaluations that match the search criteria in the request. This call returns one page. Use describeEvaluationsPages to read subsequent pages. */
export const makeDescribeEvaluations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(describeEvaluationsOperation()),
  );

/** Returns a list of MLModel that match the search criteria in the request. This call returns one page. Use describeMLModelsPages to read subsequent pages. */
export const makeDescribeMLModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(describeMLModelsOperation()),
  );

/** Describes one or more of the tags for your Amazon ML object. */
export const makeDescribeTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(describeTagsOperation()),
  );

/** Returns a BatchPrediction that includes detailed metadata, status, and data file information for a Batch Prediction request. */
export const makeGetBatchPrediction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(getBatchPredictionOperation()),
  );

/** Returns a DataSource that includes metadata and data file information, as well as the current status of the DataSource. */
export const makeGetDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(getDataSourceOperation()),
  );

/** Returns an Evaluation that includes metadata as well as the current status of the Evaluation. */
export const makeGetEvaluation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(getEvaluationOperation()),
  );

/** Returns an MLModel that includes detailed metadata, data source information, and the current status of the MLModel. */
export const makeGetMLModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(getMLModelOperation()),
  );

/** Generates a prediction for the observation using the specified ML Model. */
export const makePredict = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(predictOperation()),
  );

/** Updates the BatchPredictionName of a BatchPrediction. */
export const makeUpdateBatchPrediction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(updateBatchPredictionOperation()),
  );

/** Updates the DataSourceName of a DataSource. */
export const makeUpdateDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(updateDataSourceOperation()),
  );

/** Updates the EvaluationName of an Evaluation. */
export const makeUpdateEvaluation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(updateEvaluationOperation()),
  );

/** Updates the MLModelName and the ScoreThreshold of an MLModel. */
export const makeUpdateMLModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(machineLearningService)(updateMLModelOperation()),
  );

/** The makeMachineLearningClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMachineLearningClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(machineLearningService);
    const bindOperationPages = aws.bindOperationPages(machineLearningService);
    const describeBatchPredictionsOperationDefinition =
      describeBatchPredictionsOperation();
    const describeDataSourcesOperationDefinition =
      describeDataSourcesOperation();
    const describeEvaluationsOperationDefinition =
      describeEvaluationsOperation();
    const describeMLModelsOperationDefinition = describeMLModelsOperation();
    return {
      /** Adds one or more tags to an object, up to a limit of 10. Each tag consists of a key and an optional value. If you add a tag using a key that is already associated with the ML object, AddTags updates the tag's value. */
      addTags: bindOperation(addTagsOperation()),
      /** Generates predictions for a group of observations. The observations to process exist in one or more data files referenced by a DataSource. This operation creates a new BatchPrediction, and uses an MLModel and the data files referenced by the DataSource as information sources. */
      createBatchPrediction: bindOperation(createBatchPredictionOperation()),
      /** Creates a DataSource object from an Amazon Relational Database Service (Amazon RDS). A DataSource references data that can be used to perform CreateMLModel, CreateEvaluation, or CreateBatchPrediction operations. */
      createDataSourceFromRDS: bindOperation(
        createDataSourceFromRDSOperation(),
      ),
      /** Creates a DataSource from a database hosted on an Amazon Redshift cluster. A DataSource references data that can be used to perform either CreateMLModel, CreateEvaluation, or CreateBatchPrediction operations. */
      createDataSourceFromRedshift: bindOperation(
        createDataSourceFromRedshiftOperation(),
      ),
      /** Creates a DataSource object. A DataSource references data that can be used to perform CreateMLModel, CreateEvaluation, or CreateBatchPrediction operations. */
      createDataSourceFromS3: bindOperation(createDataSourceFromS3Operation()),
      /** Creates a new Evaluation of an MLModel. An MLModel is evaluated on a set of observations associated to a DataSource. Like a DataSource for an MLModel, the DataSource for an Evaluation contains values for the Target Variable. The Evaluation compares the predicted result for each observation to the actual outcome and provides a summary so that you know how effective the MLModel functions on the test data. Evaluation generates a relevant performance metric, such as BinaryAUC, RegressionRMSE or MulticlassAvgFScore based on the corresponding MLModelType: BINARY, REGRESSION or MULTICLASS. */
      createEvaluation: bindOperation(createEvaluationOperation()),
      /** Creates a new MLModel using the DataSource and the recipe as information sources. */
      createMLModel: bindOperation(createMLModelOperation()),
      /** Creates a real-time endpoint for the MLModel. The endpoint contains the URI of the MLModel; that is, the location to send real-time prediction requests for the specified MLModel. */
      createRealtimeEndpoint: bindOperation(createRealtimeEndpointOperation()),
      /** Assigns the DELETED status to a BatchPrediction, rendering it unusable. */
      deleteBatchPrediction: bindOperation(deleteBatchPredictionOperation()),
      /** Assigns the DELETED status to a DataSource, rendering it unusable. */
      deleteDataSource: bindOperation(deleteDataSourceOperation()),
      /** Assigns the DELETED status to an Evaluation, rendering it unusable. */
      deleteEvaluation: bindOperation(deleteEvaluationOperation()),
      /** Assigns the DELETED status to an MLModel, rendering it unusable. */
      deleteMLModel: bindOperation(deleteMLModelOperation()),
      /** Deletes a real time endpoint of an MLModel. */
      deleteRealtimeEndpoint: bindOperation(deleteRealtimeEndpointOperation()),
      /** Deletes the specified tags associated with an ML object. After this operation is complete, you can't recover deleted tags. */
      deleteTags: bindOperation(deleteTagsOperation()),
      /** Returns a list of BatchPrediction operations that match the search criteria in the request. This call returns one page. Use describeBatchPredictionsPages to read subsequent pages. */
      describeBatchPredictions: bindOperation(
        describeBatchPredictionsOperationDefinition,
      ),
      /** Returns a list of DataSource that match the search criteria in the request. This call returns one page. Use describeDataSourcesPages to read subsequent pages. */
      describeDataSources: bindOperation(
        describeDataSourcesOperationDefinition,
      ),
      /** Returns a list of DescribeEvaluations that match the search criteria in the request. This call returns one page. Use describeEvaluationsPages to read subsequent pages. */
      describeEvaluations: bindOperation(
        describeEvaluationsOperationDefinition,
      ),
      /** Returns a list of MLModel that match the search criteria in the request. This call returns one page. Use describeMLModelsPages to read subsequent pages. */
      describeMLModels: bindOperation(describeMLModelsOperationDefinition),
      /** Describes one or more of the tags for your Amazon ML object. */
      describeTags: bindOperation(describeTagsOperation()),
      /** Returns a BatchPrediction that includes detailed metadata, status, and data file information for a Batch Prediction request. */
      getBatchPrediction: bindOperation(getBatchPredictionOperation()),
      /** Returns a DataSource that includes metadata and data file information, as well as the current status of the DataSource. */
      getDataSource: bindOperation(getDataSourceOperation()),
      /** Returns an Evaluation that includes metadata as well as the current status of the Evaluation. */
      getEvaluation: bindOperation(getEvaluationOperation()),
      /** Returns an MLModel that includes detailed metadata, data source information, and the current status of the MLModel. */
      getMLModel: bindOperation(getMLModelOperation()),
      /** Generates a prediction for the observation using the specified ML Model. */
      predict: bindOperation(predictOperation()),
      /** Updates the BatchPredictionName of a BatchPrediction. */
      updateBatchPrediction: bindOperation(updateBatchPredictionOperation()),
      /** Updates the DataSourceName of a DataSource. */
      updateDataSource: bindOperation(updateDataSourceOperation()),
      /** Updates the EvaluationName of an Evaluation. */
      updateEvaluation: bindOperation(updateEvaluationOperation()),
      /** Updates the MLModelName and the ScoreThreshold of an MLModel. */
      updateMLModel: bindOperation(updateMLModelOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeBatchPredictionsPages: bindOperationPages(
        describeBatchPredictionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDataSourcesPages: bindOperationPages(
        describeDataSourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEvaluationsPages: bindOperationPages(
        describeEvaluationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeMLModelsPages: bindOperationPages(
        describeMLModelsOperationDefinition,
      ),
    };
  },
);
