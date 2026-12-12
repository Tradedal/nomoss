import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  BadRequestException as Schemas_BadRequestException,
  ConflictException as Schemas_ConflictException,
  CreateCallAnalyticsCategoryRequest as Schemas_CreateCallAnalyticsCategoryRequest,
  CreateCallAnalyticsCategoryResponse as Schemas_CreateCallAnalyticsCategoryResponse,
  CreateLanguageModelRequest as Schemas_CreateLanguageModelRequest,
  CreateLanguageModelResponse as Schemas_CreateLanguageModelResponse,
  CreateMedicalVocabularyRequest as Schemas_CreateMedicalVocabularyRequest,
  CreateMedicalVocabularyResponse as Schemas_CreateMedicalVocabularyResponse,
  CreateVocabularyFilterRequest as Schemas_CreateVocabularyFilterRequest,
  CreateVocabularyFilterResponse as Schemas_CreateVocabularyFilterResponse,
  CreateVocabularyRequest as Schemas_CreateVocabularyRequest,
  CreateVocabularyResponse as Schemas_CreateVocabularyResponse,
  DeleteCallAnalyticsCategoryRequest as Schemas_DeleteCallAnalyticsCategoryRequest,
  DeleteCallAnalyticsJobRequest as Schemas_DeleteCallAnalyticsJobRequest,
  DeleteLanguageModelRequest as Schemas_DeleteLanguageModelRequest,
  DeleteMedicalScribeJobRequest as Schemas_DeleteMedicalScribeJobRequest,
  DeleteMedicalTranscriptionJobRequest as Schemas_DeleteMedicalTranscriptionJobRequest,
  DeleteMedicalVocabularyRequest as Schemas_DeleteMedicalVocabularyRequest,
  DeleteTranscriptionJobRequest as Schemas_DeleteTranscriptionJobRequest,
  DeleteVocabularyFilterRequest as Schemas_DeleteVocabularyFilterRequest,
  DeleteVocabularyRequest as Schemas_DeleteVocabularyRequest,
  DescribeLanguageModelRequest as Schemas_DescribeLanguageModelRequest,
  DescribeLanguageModelResponse as Schemas_DescribeLanguageModelResponse,
  GetCallAnalyticsCategoryRequest as Schemas_GetCallAnalyticsCategoryRequest,
  GetCallAnalyticsCategoryResponse as Schemas_GetCallAnalyticsCategoryResponse,
  GetCallAnalyticsJobRequest as Schemas_GetCallAnalyticsJobRequest,
  GetCallAnalyticsJobResponse as Schemas_GetCallAnalyticsJobResponse,
  GetMedicalScribeJobRequest as Schemas_GetMedicalScribeJobRequest,
  GetMedicalScribeJobResponse as Schemas_GetMedicalScribeJobResponse,
  GetMedicalTranscriptionJobRequest as Schemas_GetMedicalTranscriptionJobRequest,
  GetMedicalTranscriptionJobResponse as Schemas_GetMedicalTranscriptionJobResponse,
  GetMedicalVocabularyRequest as Schemas_GetMedicalVocabularyRequest,
  GetMedicalVocabularyResponse as Schemas_GetMedicalVocabularyResponse,
  GetTranscriptionJobRequest as Schemas_GetTranscriptionJobRequest,
  GetTranscriptionJobResponse as Schemas_GetTranscriptionJobResponse,
  GetVocabularyFilterRequest as Schemas_GetVocabularyFilterRequest,
  GetVocabularyFilterResponse as Schemas_GetVocabularyFilterResponse,
  GetVocabularyRequest as Schemas_GetVocabularyRequest,
  GetVocabularyResponse as Schemas_GetVocabularyResponse,
  InternalFailureException as Schemas_InternalFailureException,
  LimitExceededException as Schemas_LimitExceededException,
  ListCallAnalyticsCategoriesRequest as Schemas_ListCallAnalyticsCategoriesRequest,
  ListCallAnalyticsCategoriesResponse as Schemas_ListCallAnalyticsCategoriesResponse,
  ListCallAnalyticsJobsRequest as Schemas_ListCallAnalyticsJobsRequest,
  ListCallAnalyticsJobsResponse as Schemas_ListCallAnalyticsJobsResponse,
  ListLanguageModelsRequest as Schemas_ListLanguageModelsRequest,
  ListLanguageModelsResponse as Schemas_ListLanguageModelsResponse,
  ListMedicalScribeJobsRequest as Schemas_ListMedicalScribeJobsRequest,
  ListMedicalScribeJobsResponse as Schemas_ListMedicalScribeJobsResponse,
  ListMedicalTranscriptionJobsRequest as Schemas_ListMedicalTranscriptionJobsRequest,
  ListMedicalTranscriptionJobsResponse as Schemas_ListMedicalTranscriptionJobsResponse,
  ListMedicalVocabulariesRequest as Schemas_ListMedicalVocabulariesRequest,
  ListMedicalVocabulariesResponse as Schemas_ListMedicalVocabulariesResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListTranscriptionJobsRequest as Schemas_ListTranscriptionJobsRequest,
  ListTranscriptionJobsResponse as Schemas_ListTranscriptionJobsResponse,
  ListVocabulariesRequest as Schemas_ListVocabulariesRequest,
  ListVocabulariesResponse as Schemas_ListVocabulariesResponse,
  ListVocabularyFiltersRequest as Schemas_ListVocabularyFiltersRequest,
  ListVocabularyFiltersResponse as Schemas_ListVocabularyFiltersResponse,
  NotFoundException as Schemas_NotFoundException,
  StartCallAnalyticsJobRequest as Schemas_StartCallAnalyticsJobRequest,
  StartCallAnalyticsJobResponse as Schemas_StartCallAnalyticsJobResponse,
  StartMedicalScribeJobRequest as Schemas_StartMedicalScribeJobRequest,
  StartMedicalScribeJobResponse as Schemas_StartMedicalScribeJobResponse,
  StartMedicalTranscriptionJobRequest as Schemas_StartMedicalTranscriptionJobRequest,
  StartMedicalTranscriptionJobResponse as Schemas_StartMedicalTranscriptionJobResponse,
  StartTranscriptionJobRequest as Schemas_StartTranscriptionJobRequest,
  StartTranscriptionJobResponse as Schemas_StartTranscriptionJobResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateCallAnalyticsCategoryRequest as Schemas_UpdateCallAnalyticsCategoryRequest,
  UpdateCallAnalyticsCategoryResponse as Schemas_UpdateCallAnalyticsCategoryResponse,
  UpdateLanguageModelRequest as Schemas_UpdateLanguageModelRequest,
  UpdateLanguageModelResponse as Schemas_UpdateLanguageModelResponse,
  UpdateMedicalVocabularyRequest as Schemas_UpdateMedicalVocabularyRequest,
  UpdateMedicalVocabularyResponse as Schemas_UpdateMedicalVocabularyResponse,
  UpdateVocabularyFilterRequest as Schemas_UpdateVocabularyFilterRequest,
  UpdateVocabularyFilterResponse as Schemas_UpdateVocabularyFilterResponse,
  UpdateVocabularyRequest as Schemas_UpdateVocabularyRequest,
  UpdateVocabularyResponse as Schemas_UpdateVocabularyResponse,
} from "./schemas.js";

export const transcribeService: AwsServiceDefinition = {
  service: "com.amazonaws.transcribe#Transcribe",
  version: "2017-10-26",
  protocol: "awsJson1_1",
  signingName: "transcribe",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://transcribe.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cn.transcribe.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-cn-global"],
        url: "https://transcribe.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://transcribe.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://transcribe.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://transcribe.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://transcribe.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://fips.transcribe.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://transcribe-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://transcribe-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://transcribe-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://transcribe-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://transcribe-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://transcribe.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://transcribe.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://transcribe.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://transcribe.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://transcribe.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://transcribe.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://transcribe-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://transcribe-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://transcribe-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://transcribe-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://transcribe-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://transcribe-fips.{region}.api.amazonwebservices.eu",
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

const transcribeErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const transcribeErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const transcribeErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const transcribeErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: Schemas_InternalFailureException,
};

const transcribeErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const createCallAnalyticsCategoryOperation = () =>
  ({
    name: "CreateCallAnalyticsCategory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.CreateCallAnalyticsCategory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateCallAnalyticsCategoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateCallAnalyticsCategoryRequest,
    output: Schemas_CreateCallAnalyticsCategoryResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorConflictException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const createLanguageModelOperation = () =>
  ({
    name: "CreateLanguageModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.CreateLanguageModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateLanguageModelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateLanguageModelRequest,
    output: Schemas_CreateLanguageModelResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorConflictException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const createMedicalVocabularyOperation = () =>
  ({
    name: "CreateMedicalVocabulary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.CreateMedicalVocabulary",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateMedicalVocabularyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateMedicalVocabularyRequest,
    output: Schemas_CreateMedicalVocabularyResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorConflictException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const createVocabularyOperation = () =>
  ({
    name: "CreateVocabulary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.CreateVocabulary",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateVocabularyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateVocabularyRequest,
    output: Schemas_CreateVocabularyResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorConflictException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const createVocabularyFilterOperation = () =>
  ({
    name: "CreateVocabularyFilter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.CreateVocabularyFilter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateVocabularyFilterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateVocabularyFilterRequest,
    output: Schemas_CreateVocabularyFilterResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorConflictException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const deleteCallAnalyticsCategoryOperation = () =>
  ({
    name: "DeleteCallAnalyticsCategory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.DeleteCallAnalyticsCategory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteCallAnalyticsCategoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteCallAnalyticsCategoryRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const deleteCallAnalyticsJobOperation = () =>
  ({
    name: "DeleteCallAnalyticsJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.DeleteCallAnalyticsJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteCallAnalyticsJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteCallAnalyticsJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const deleteLanguageModelOperation = () =>
  ({
    name: "DeleteLanguageModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.DeleteLanguageModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteLanguageModelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteLanguageModelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const deleteMedicalScribeJobOperation = () =>
  ({
    name: "DeleteMedicalScribeJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.DeleteMedicalScribeJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteMedicalScribeJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteMedicalScribeJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const deleteMedicalTranscriptionJobOperation = () =>
  ({
    name: "DeleteMedicalTranscriptionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.DeleteMedicalTranscriptionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteMedicalTranscriptionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteMedicalTranscriptionJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const deleteMedicalVocabularyOperation = () =>
  ({
    name: "DeleteMedicalVocabulary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.DeleteMedicalVocabulary",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteMedicalVocabularyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteMedicalVocabularyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const deleteTranscriptionJobOperation = () =>
  ({
    name: "DeleteTranscriptionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.DeleteTranscriptionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteTranscriptionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteTranscriptionJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const deleteVocabularyOperation = () =>
  ({
    name: "DeleteVocabulary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.DeleteVocabulary",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteVocabularyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteVocabularyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const deleteVocabularyFilterOperation = () =>
  ({
    name: "DeleteVocabularyFilter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.DeleteVocabularyFilter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteVocabularyFilterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteVocabularyFilterRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const describeLanguageModelOperation = () =>
  ({
    name: "DescribeLanguageModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.DescribeLanguageModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeLanguageModelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeLanguageModelRequest,
    output: Schemas_DescribeLanguageModelResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const getCallAnalyticsCategoryOperation = () =>
  ({
    name: "GetCallAnalyticsCategory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.GetCallAnalyticsCategory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCallAnalyticsCategoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCallAnalyticsCategoryRequest,
    output: Schemas_GetCallAnalyticsCategoryResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const getCallAnalyticsJobOperation = () =>
  ({
    name: "GetCallAnalyticsJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.GetCallAnalyticsJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCallAnalyticsJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCallAnalyticsJobRequest,
    output: Schemas_GetCallAnalyticsJobResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const getMedicalScribeJobOperation = () =>
  ({
    name: "GetMedicalScribeJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.GetMedicalScribeJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetMedicalScribeJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetMedicalScribeJobRequest,
    output: Schemas_GetMedicalScribeJobResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const getMedicalTranscriptionJobOperation = () =>
  ({
    name: "GetMedicalTranscriptionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.GetMedicalTranscriptionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetMedicalTranscriptionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetMedicalTranscriptionJobRequest,
    output: Schemas_GetMedicalTranscriptionJobResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const getMedicalVocabularyOperation = () =>
  ({
    name: "GetMedicalVocabulary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.GetMedicalVocabulary",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetMedicalVocabularyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetMedicalVocabularyRequest,
    output: Schemas_GetMedicalVocabularyResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const getTranscriptionJobOperation = () =>
  ({
    name: "GetTranscriptionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.GetTranscriptionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetTranscriptionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetTranscriptionJobRequest,
    output: Schemas_GetTranscriptionJobResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const getVocabularyOperation = () =>
  ({
    name: "GetVocabulary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.GetVocabulary",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetVocabularyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetVocabularyRequest,
    output: Schemas_GetVocabularyResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const getVocabularyFilterOperation = () =>
  ({
    name: "GetVocabularyFilter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.GetVocabularyFilter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetVocabularyFilterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetVocabularyFilterRequest,
    output: Schemas_GetVocabularyFilterResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const listCallAnalyticsCategoriesOperation = () =>
  ({
    name: "ListCallAnalyticsCategories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.ListCallAnalyticsCategories",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListCallAnalyticsCategoriesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCallAnalyticsCategoriesRequest,
    output: Schemas_ListCallAnalyticsCategoriesResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const listCallAnalyticsJobsOperation = () =>
  ({
    name: "ListCallAnalyticsJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.ListCallAnalyticsJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListCallAnalyticsJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCallAnalyticsJobsRequest,
    output: Schemas_ListCallAnalyticsJobsResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const listLanguageModelsOperation = () =>
  ({
    name: "ListLanguageModels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.ListLanguageModels",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListLanguageModelsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLanguageModelsRequest,
    output: Schemas_ListLanguageModelsResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const listMedicalScribeJobsOperation = () =>
  ({
    name: "ListMedicalScribeJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.ListMedicalScribeJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListMedicalScribeJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListMedicalScribeJobsRequest,
    output: Schemas_ListMedicalScribeJobsResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const listMedicalTranscriptionJobsOperation = () =>
  ({
    name: "ListMedicalTranscriptionJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.ListMedicalTranscriptionJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListMedicalTranscriptionJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListMedicalTranscriptionJobsRequest,
    output: Schemas_ListMedicalTranscriptionJobsResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const listMedicalVocabulariesOperation = () =>
  ({
    name: "ListMedicalVocabularies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.ListMedicalVocabularies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListMedicalVocabulariesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListMedicalVocabulariesRequest,
    output: Schemas_ListMedicalVocabulariesResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.ListTagsForResource",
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
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const listTranscriptionJobsOperation = () =>
  ({
    name: "ListTranscriptionJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.ListTranscriptionJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListTranscriptionJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTranscriptionJobsRequest,
    output: Schemas_ListTranscriptionJobsResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const listVocabulariesOperation = () =>
  ({
    name: "ListVocabularies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.ListVocabularies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListVocabulariesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListVocabulariesRequest,
    output: Schemas_ListVocabulariesResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const listVocabularyFiltersOperation = () =>
  ({
    name: "ListVocabularyFilters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.ListVocabularyFilters",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListVocabularyFiltersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListVocabularyFiltersRequest,
    output: Schemas_ListVocabularyFiltersResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const startCallAnalyticsJobOperation = () =>
  ({
    name: "StartCallAnalyticsJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.StartCallAnalyticsJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartCallAnalyticsJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartCallAnalyticsJobRequest,
    output: Schemas_StartCallAnalyticsJobResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorConflictException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const startMedicalScribeJobOperation = () =>
  ({
    name: "StartMedicalScribeJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.StartMedicalScribeJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartMedicalScribeJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartMedicalScribeJobRequest,
    output: Schemas_StartMedicalScribeJobResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorConflictException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const startMedicalTranscriptionJobOperation = () =>
  ({
    name: "StartMedicalTranscriptionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.StartMedicalTranscriptionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartMedicalTranscriptionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartMedicalTranscriptionJobRequest,
    output: Schemas_StartMedicalTranscriptionJobResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorConflictException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const startTranscriptionJobOperation = () =>
  ({
    name: "StartTranscriptionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.StartTranscriptionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartTranscriptionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartTranscriptionJobRequest,
    output: Schemas_StartTranscriptionJobResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorConflictException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.TagResource",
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
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorConflictException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.UntagResource",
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
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorConflictException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const updateCallAnalyticsCategoryOperation = () =>
  ({
    name: "UpdateCallAnalyticsCategory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.UpdateCallAnalyticsCategory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateCallAnalyticsCategoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateCallAnalyticsCategoryRequest,
    output: Schemas_UpdateCallAnalyticsCategoryResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorConflictException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const updateLanguageModelOperation = () =>
  ({
    name: "UpdateLanguageModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.UpdateLanguageModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateLanguageModelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateLanguageModelRequest,
    output: Schemas_UpdateLanguageModelResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorConflictException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const updateMedicalVocabularyOperation = () =>
  ({
    name: "UpdateMedicalVocabulary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.UpdateMedicalVocabulary",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateMedicalVocabularyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateMedicalVocabularyRequest,
    output: Schemas_UpdateMedicalVocabularyResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorConflictException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const updateVocabularyOperation = () =>
  ({
    name: "UpdateVocabulary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.UpdateVocabulary",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateVocabularyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateVocabularyRequest,
    output: Schemas_UpdateVocabularyResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorConflictException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const updateVocabularyFilterOperation = () =>
  ({
    name: "UpdateVocabularyFilter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.UpdateVocabularyFilter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateVocabularyFilterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateVocabularyFilterRequest,
    output: Schemas_UpdateVocabularyFilterResponse,
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorConflictException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

/** Creates a new Call Analytics category. */
export const makeCreateCallAnalyticsCategory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(
      createCallAnalyticsCategoryOperation(),
    ),
  );

/** Creates a new custom language model. */
export const makeCreateLanguageModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(createLanguageModelOperation()),
  );

/** Creates a new custom medical vocabulary. */
export const makeCreateMedicalVocabulary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(createMedicalVocabularyOperation()),
  );

/** Creates a new custom vocabulary. */
export const makeCreateVocabulary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(createVocabularyOperation()),
  );

/** Creates a new custom vocabulary filter. */
export const makeCreateVocabularyFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(createVocabularyFilterOperation()),
  );

/** Deletes a Call Analytics category. To use this operation, specify the name of the category you want to delete using CategoryName. Category names are case sensitive. Success means AWS accepted the request. */
export const makeDeleteCallAnalyticsCategory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(
      deleteCallAnalyticsCategoryOperation(),
    ),
  );

/** Deletes a Call Analytics job. To use this operation, specify the name of the job you want to delete using CallAnalyticsJobName. Job names are case sensitive. Success means AWS accepted the request. */
export const makeDeleteCallAnalyticsJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(deleteCallAnalyticsJobOperation()),
  );

/** Deletes a custom language model. To use this operation, specify the name of the language model you want to delete using ModelName. custom language model names are case sensitive. Success means AWS accepted the request. */
export const makeDeleteLanguageModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(deleteLanguageModelOperation()),
  );

/** Deletes a Medical Scribe job. To use this operation, specify the name of the job you want to delete using MedicalScribeJobName. Job names are case sensitive. Success means AWS accepted the request. */
export const makeDeleteMedicalScribeJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(deleteMedicalScribeJobOperation()),
  );

/** Deletes a medical transcription job. To use this operation, specify the name of the job you want to delete using MedicalTranscriptionJobName. Job names are case sensitive. Success means AWS accepted the request. */
export const makeDeleteMedicalTranscriptionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(
      deleteMedicalTranscriptionJobOperation(),
    ),
  );

/** Deletes a custom medical vocabulary. To use this operation, specify the name of the custom vocabulary you want to delete using VocabularyName. Custom vocabulary names are case sensitive. Success means AWS accepted the request. */
export const makeDeleteMedicalVocabulary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(deleteMedicalVocabularyOperation()),
  );

/** Deletes a transcription job. To use this operation, specify the name of the job you want to delete using TranscriptionJobName. Job names are case sensitive. Success means AWS accepted the request. */
export const makeDeleteTranscriptionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(deleteTranscriptionJobOperation()),
  );

/** Deletes a custom vocabulary. To use this operation, specify the name of the custom vocabulary you want to delete using VocabularyName. Custom vocabulary names are case sensitive. Success means AWS accepted the request. */
export const makeDeleteVocabulary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(deleteVocabularyOperation()),
  );

/** Deletes a custom vocabulary filter. To use this operation, specify the name of the custom vocabulary filter you want to delete using VocabularyFilterName. Custom vocabulary filter names are case sensitive. Success means AWS accepted the request. */
export const makeDeleteVocabularyFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(deleteVocabularyFilterOperation()),
  );

/** Provides information about the specified custom language model. */
export const makeDescribeLanguageModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(describeLanguageModelOperation()),
  );

/** Provides information about the specified Call Analytics category. */
export const makeGetCallAnalyticsCategory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(getCallAnalyticsCategoryOperation()),
  );

/** Provides information about the specified Call Analytics job. */
export const makeGetCallAnalyticsJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(getCallAnalyticsJobOperation()),
  );

/** Provides information about the specified Medical Scribe job. */
export const makeGetMedicalScribeJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(getMedicalScribeJobOperation()),
  );

/** Provides information about the specified medical transcription job. */
export const makeGetMedicalTranscriptionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(getMedicalTranscriptionJobOperation()),
  );

/** Provides information about the specified custom medical vocabulary. */
export const makeGetMedicalVocabulary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(getMedicalVocabularyOperation()),
  );

/** Provides information about the specified transcription job. */
export const makeGetTranscriptionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(getTranscriptionJobOperation()),
  );

/** Provides information about the specified custom vocabulary. */
export const makeGetVocabulary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(getVocabularyOperation()),
  );

/** Provides information about the specified custom vocabulary filter. */
export const makeGetVocabularyFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(getVocabularyFilterOperation()),
  );

/** Provides a list of Call Analytics categories, including all rules that make up each category. This call returns one page. Use listCallAnalyticsCategoriesPages to read subsequent pages. */
export const makeListCallAnalyticsCategories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(
      listCallAnalyticsCategoriesOperation(),
    ),
  );

/** Provides a list of Call Analytics jobs that match the specified criteria. If no criteria are specified, all Call Analytics jobs are returned. This call returns one page. Use listCallAnalyticsJobsPages to read subsequent pages. */
export const makeListCallAnalyticsJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(listCallAnalyticsJobsOperation()),
  );

/** Provides a list of custom language models that match the specified criteria. If no criteria are specified, all custom language models are returned. This call returns one page. Use listLanguageModelsPages to read subsequent pages. */
export const makeListLanguageModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(listLanguageModelsOperation()),
  );

/** Provides a list of Medical Scribe jobs that match the specified criteria. If no criteria are specified, all Medical Scribe jobs are returned. This call returns one page. Use listMedicalScribeJobsPages to read subsequent pages. */
export const makeListMedicalScribeJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(listMedicalScribeJobsOperation()),
  );

/** Provides a list of medical transcription jobs that match the specified criteria. If no criteria are specified, all medical transcription jobs are returned. This call returns one page. Use listMedicalTranscriptionJobsPages to read subsequent pages. */
export const makeListMedicalTranscriptionJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(
      listMedicalTranscriptionJobsOperation(),
    ),
  );

/** Provides a list of custom medical vocabularies that match the specified criteria. If no criteria are specified, all custom medical vocabularies are returned. This call returns one page. Use listMedicalVocabulariesPages to read subsequent pages. */
export const makeListMedicalVocabularies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(listMedicalVocabulariesOperation()),
  );

/** Lists all tags associated with the specified transcription job, vocabulary, model, or resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(listTagsForResourceOperation()),
  );

/** Provides a list of transcription jobs that match the specified criteria. If no criteria are specified, all transcription jobs are returned. This call returns one page. Use listTranscriptionJobsPages to read subsequent pages. */
export const makeListTranscriptionJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(listTranscriptionJobsOperation()),
  );

/** Provides a list of custom vocabularies that match the specified criteria. If no criteria are specified, all custom vocabularies are returned. This call returns one page. Use listVocabulariesPages to read subsequent pages. */
export const makeListVocabularies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(listVocabulariesOperation()),
  );

/** Provides a list of custom vocabulary filters that match the specified criteria. If no criteria are specified, all custom vocabularies are returned. This call returns one page. Use listVocabularyFiltersPages to read subsequent pages. */
export const makeListVocabularyFilters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(listVocabularyFiltersOperation()),
  );

/** Transcribes the audio from a customer service call and applies any additional Request Parameters you choose to include in your request. */
export const makeStartCallAnalyticsJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(startCallAnalyticsJobOperation()),
  );

/** Transcribes patient-clinician conversations and generates clinical notes. */
export const makeStartMedicalScribeJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(startMedicalScribeJobOperation()),
  );

/** Transcribes the audio from a medical dictation or conversation and applies any additional Request Parameters you choose to include in your request. */
export const makeStartMedicalTranscriptionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(
      startMedicalTranscriptionJobOperation(),
    ),
  );

/** Transcribes the audio from a media file and applies any additional Request Parameters you choose to include in your request. */
export const makeStartTranscriptionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(startTranscriptionJobOperation()),
  );

/** Adds one or more custom tags, each in the form of a key:value pair, to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified Amazon Transcribe resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(untagResourceOperation()),
  );

/** Updates the specified Call Analytics category with new rules. Note that the UpdateCallAnalyticsCategory operation overwrites all existing rules contained in the specified category. You cannot append additional rules onto an existing category. */
export const makeUpdateCallAnalyticsCategory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(
      updateCallAnalyticsCategoryOperation(),
    ),
  );

/** Updates the encryption configuration for an existing custom language model. You can use this operation to change the KMS key used to encrypt your model artifacts. The model artifacts are re-encrypted in place. No model training is required. */
export const makeUpdateLanguageModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(updateLanguageModelOperation()),
  );

/** Updates an existing custom medical vocabulary with new values. This operation overwrites all existing information with your new values; you cannot append new terms onto an existing custom vocabulary. */
export const makeUpdateMedicalVocabulary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(updateMedicalVocabularyOperation()),
  );

/** Updates an existing custom vocabulary with new values. This operation overwrites all existing information with your new values; you cannot append new terms onto an existing custom vocabulary. */
export const makeUpdateVocabulary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(updateVocabularyOperation()),
  );

/** Updates an existing custom vocabulary filter with a new list of words. The new list you provide overwrites all previous entries; you cannot append new terms onto an existing custom vocabulary filter. */
export const makeUpdateVocabularyFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(updateVocabularyFilterOperation()),
  );

/** The makeTranscribeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeTranscribeClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(transcribeService);
    const bindOperationPages = aws.bindOperationPages(transcribeService);
    const listCallAnalyticsCategoriesOperationDefinition =
      listCallAnalyticsCategoriesOperation();
    const listCallAnalyticsJobsOperationDefinition =
      listCallAnalyticsJobsOperation();
    const listLanguageModelsOperationDefinition = listLanguageModelsOperation();
    const listMedicalScribeJobsOperationDefinition =
      listMedicalScribeJobsOperation();
    const listMedicalTranscriptionJobsOperationDefinition =
      listMedicalTranscriptionJobsOperation();
    const listMedicalVocabulariesOperationDefinition =
      listMedicalVocabulariesOperation();
    const listTranscriptionJobsOperationDefinition =
      listTranscriptionJobsOperation();
    const listVocabulariesOperationDefinition = listVocabulariesOperation();
    const listVocabularyFiltersOperationDefinition =
      listVocabularyFiltersOperation();
    return {
      /** Creates a new Call Analytics category. */
      createCallAnalyticsCategory: bindOperation(
        createCallAnalyticsCategoryOperation(),
      ),
      /** Creates a new custom language model. */
      createLanguageModel: bindOperation(createLanguageModelOperation()),
      /** Creates a new custom medical vocabulary. */
      createMedicalVocabulary: bindOperation(
        createMedicalVocabularyOperation(),
      ),
      /** Creates a new custom vocabulary. */
      createVocabulary: bindOperation(createVocabularyOperation()),
      /** Creates a new custom vocabulary filter. */
      createVocabularyFilter: bindOperation(createVocabularyFilterOperation()),
      /** Deletes a Call Analytics category. To use this operation, specify the name of the category you want to delete using CategoryName. Category names are case sensitive. Success means AWS accepted the request. */
      deleteCallAnalyticsCategory: bindOperation(
        deleteCallAnalyticsCategoryOperation(),
      ),
      /** Deletes a Call Analytics job. To use this operation, specify the name of the job you want to delete using CallAnalyticsJobName. Job names are case sensitive. Success means AWS accepted the request. */
      deleteCallAnalyticsJob: bindOperation(deleteCallAnalyticsJobOperation()),
      /** Deletes a custom language model. To use this operation, specify the name of the language model you want to delete using ModelName. custom language model names are case sensitive. Success means AWS accepted the request. */
      deleteLanguageModel: bindOperation(deleteLanguageModelOperation()),
      /** Deletes a Medical Scribe job. To use this operation, specify the name of the job you want to delete using MedicalScribeJobName. Job names are case sensitive. Success means AWS accepted the request. */
      deleteMedicalScribeJob: bindOperation(deleteMedicalScribeJobOperation()),
      /** Deletes a medical transcription job. To use this operation, specify the name of the job you want to delete using MedicalTranscriptionJobName. Job names are case sensitive. Success means AWS accepted the request. */
      deleteMedicalTranscriptionJob: bindOperation(
        deleteMedicalTranscriptionJobOperation(),
      ),
      /** Deletes a custom medical vocabulary. To use this operation, specify the name of the custom vocabulary you want to delete using VocabularyName. Custom vocabulary names are case sensitive. Success means AWS accepted the request. */
      deleteMedicalVocabulary: bindOperation(
        deleteMedicalVocabularyOperation(),
      ),
      /** Deletes a transcription job. To use this operation, specify the name of the job you want to delete using TranscriptionJobName. Job names are case sensitive. Success means AWS accepted the request. */
      deleteTranscriptionJob: bindOperation(deleteTranscriptionJobOperation()),
      /** Deletes a custom vocabulary. To use this operation, specify the name of the custom vocabulary you want to delete using VocabularyName. Custom vocabulary names are case sensitive. Success means AWS accepted the request. */
      deleteVocabulary: bindOperation(deleteVocabularyOperation()),
      /** Deletes a custom vocabulary filter. To use this operation, specify the name of the custom vocabulary filter you want to delete using VocabularyFilterName. Custom vocabulary filter names are case sensitive. Success means AWS accepted the request. */
      deleteVocabularyFilter: bindOperation(deleteVocabularyFilterOperation()),
      /** Provides information about the specified custom language model. */
      describeLanguageModel: bindOperation(describeLanguageModelOperation()),
      /** Provides information about the specified Call Analytics category. */
      getCallAnalyticsCategory: bindOperation(
        getCallAnalyticsCategoryOperation(),
      ),
      /** Provides information about the specified Call Analytics job. */
      getCallAnalyticsJob: bindOperation(getCallAnalyticsJobOperation()),
      /** Provides information about the specified Medical Scribe job. */
      getMedicalScribeJob: bindOperation(getMedicalScribeJobOperation()),
      /** Provides information about the specified medical transcription job. */
      getMedicalTranscriptionJob: bindOperation(
        getMedicalTranscriptionJobOperation(),
      ),
      /** Provides information about the specified custom medical vocabulary. */
      getMedicalVocabulary: bindOperation(getMedicalVocabularyOperation()),
      /** Provides information about the specified transcription job. */
      getTranscriptionJob: bindOperation(getTranscriptionJobOperation()),
      /** Provides information about the specified custom vocabulary. */
      getVocabulary: bindOperation(getVocabularyOperation()),
      /** Provides information about the specified custom vocabulary filter. */
      getVocabularyFilter: bindOperation(getVocabularyFilterOperation()),
      /** Provides a list of Call Analytics categories, including all rules that make up each category. This call returns one page. Use listCallAnalyticsCategoriesPages to read subsequent pages. */
      listCallAnalyticsCategories: bindOperation(
        listCallAnalyticsCategoriesOperationDefinition,
      ),
      /** Provides a list of Call Analytics jobs that match the specified criteria. If no criteria are specified, all Call Analytics jobs are returned. This call returns one page. Use listCallAnalyticsJobsPages to read subsequent pages. */
      listCallAnalyticsJobs: bindOperation(
        listCallAnalyticsJobsOperationDefinition,
      ),
      /** Provides a list of custom language models that match the specified criteria. If no criteria are specified, all custom language models are returned. This call returns one page. Use listLanguageModelsPages to read subsequent pages. */
      listLanguageModels: bindOperation(listLanguageModelsOperationDefinition),
      /** Provides a list of Medical Scribe jobs that match the specified criteria. If no criteria are specified, all Medical Scribe jobs are returned. This call returns one page. Use listMedicalScribeJobsPages to read subsequent pages. */
      listMedicalScribeJobs: bindOperation(
        listMedicalScribeJobsOperationDefinition,
      ),
      /** Provides a list of medical transcription jobs that match the specified criteria. If no criteria are specified, all medical transcription jobs are returned. This call returns one page. Use listMedicalTranscriptionJobsPages to read subsequent pages. */
      listMedicalTranscriptionJobs: bindOperation(
        listMedicalTranscriptionJobsOperationDefinition,
      ),
      /** Provides a list of custom medical vocabularies that match the specified criteria. If no criteria are specified, all custom medical vocabularies are returned. This call returns one page. Use listMedicalVocabulariesPages to read subsequent pages. */
      listMedicalVocabularies: bindOperation(
        listMedicalVocabulariesOperationDefinition,
      ),
      /** Lists all tags associated with the specified transcription job, vocabulary, model, or resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Provides a list of transcription jobs that match the specified criteria. If no criteria are specified, all transcription jobs are returned. This call returns one page. Use listTranscriptionJobsPages to read subsequent pages. */
      listTranscriptionJobs: bindOperation(
        listTranscriptionJobsOperationDefinition,
      ),
      /** Provides a list of custom vocabularies that match the specified criteria. If no criteria are specified, all custom vocabularies are returned. This call returns one page. Use listVocabulariesPages to read subsequent pages. */
      listVocabularies: bindOperation(listVocabulariesOperationDefinition),
      /** Provides a list of custom vocabulary filters that match the specified criteria. If no criteria are specified, all custom vocabularies are returned. This call returns one page. Use listVocabularyFiltersPages to read subsequent pages. */
      listVocabularyFilters: bindOperation(
        listVocabularyFiltersOperationDefinition,
      ),
      /** Transcribes the audio from a customer service call and applies any additional Request Parameters you choose to include in your request. */
      startCallAnalyticsJob: bindOperation(startCallAnalyticsJobOperation()),
      /** Transcribes patient-clinician conversations and generates clinical notes. */
      startMedicalScribeJob: bindOperation(startMedicalScribeJobOperation()),
      /** Transcribes the audio from a medical dictation or conversation and applies any additional Request Parameters you choose to include in your request. */
      startMedicalTranscriptionJob: bindOperation(
        startMedicalTranscriptionJobOperation(),
      ),
      /** Transcribes the audio from a media file and applies any additional Request Parameters you choose to include in your request. */
      startTranscriptionJob: bindOperation(startTranscriptionJobOperation()),
      /** Adds one or more custom tags, each in the form of a key:value pair, to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from the specified Amazon Transcribe resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the specified Call Analytics category with new rules. Note that the UpdateCallAnalyticsCategory operation overwrites all existing rules contained in the specified category. You cannot append additional rules onto an existing category. */
      updateCallAnalyticsCategory: bindOperation(
        updateCallAnalyticsCategoryOperation(),
      ),
      /** Updates the encryption configuration for an existing custom language model. You can use this operation to change the KMS key used to encrypt your model artifacts. The model artifacts are re-encrypted in place. No model training is required. */
      updateLanguageModel: bindOperation(updateLanguageModelOperation()),
      /** Updates an existing custom medical vocabulary with new values. This operation overwrites all existing information with your new values; you cannot append new terms onto an existing custom vocabulary. */
      updateMedicalVocabulary: bindOperation(
        updateMedicalVocabularyOperation(),
      ),
      /** Updates an existing custom vocabulary with new values. This operation overwrites all existing information with your new values; you cannot append new terms onto an existing custom vocabulary. */
      updateVocabulary: bindOperation(updateVocabularyOperation()),
      /** Updates an existing custom vocabulary filter with a new list of words. The new list you provide overwrites all previous entries; you cannot append new terms onto an existing custom vocabulary filter. */
      updateVocabularyFilter: bindOperation(updateVocabularyFilterOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCallAnalyticsCategoriesPages: bindOperationPages(
        listCallAnalyticsCategoriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCallAnalyticsJobsPages: bindOperationPages(
        listCallAnalyticsJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLanguageModelsPages: bindOperationPages(
        listLanguageModelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMedicalScribeJobsPages: bindOperationPages(
        listMedicalScribeJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMedicalTranscriptionJobsPages: bindOperationPages(
        listMedicalTranscriptionJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMedicalVocabulariesPages: bindOperationPages(
        listMedicalVocabulariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTranscriptionJobsPages: bindOperationPages(
        listTranscriptionJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVocabulariesPages: bindOperationPages(
        listVocabulariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVocabularyFiltersPages: bindOperationPages(
        listVocabularyFiltersOperationDefinition,
      ),
    };
  },
);
