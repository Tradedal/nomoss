import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  BadRequestException,
  ConflictException,
  CreateCallAnalyticsCategoryRequest,
  CreateCallAnalyticsCategoryResponse,
  CreateLanguageModelRequest,
  CreateLanguageModelResponse,
  CreateMedicalVocabularyRequest,
  CreateMedicalVocabularyResponse,
  CreateVocabularyFilterRequest,
  CreateVocabularyFilterResponse,
  CreateVocabularyRequest,
  CreateVocabularyResponse,
  DeleteCallAnalyticsCategoryRequest,
  DeleteCallAnalyticsJobRequest,
  DeleteLanguageModelRequest,
  DeleteMedicalScribeJobRequest,
  DeleteMedicalTranscriptionJobRequest,
  DeleteMedicalVocabularyRequest,
  DeleteTranscriptionJobRequest,
  DeleteVocabularyFilterRequest,
  DeleteVocabularyRequest,
  DescribeLanguageModelRequest,
  DescribeLanguageModelResponse,
  GetCallAnalyticsCategoryRequest,
  GetCallAnalyticsCategoryResponse,
  GetCallAnalyticsJobRequest,
  GetCallAnalyticsJobResponse,
  GetMedicalScribeJobRequest,
  GetMedicalScribeJobResponse,
  GetMedicalTranscriptionJobRequest,
  GetMedicalTranscriptionJobResponse,
  GetMedicalVocabularyRequest,
  GetMedicalVocabularyResponse,
  GetTranscriptionJobRequest,
  GetTranscriptionJobResponse,
  GetVocabularyFilterRequest,
  GetVocabularyFilterResponse,
  GetVocabularyRequest,
  GetVocabularyResponse,
  InternalFailureException,
  LimitExceededException,
  ListCallAnalyticsCategoriesRequest,
  ListCallAnalyticsCategoriesResponse,
  ListCallAnalyticsJobsRequest,
  ListCallAnalyticsJobsResponse,
  ListLanguageModelsRequest,
  ListLanguageModelsResponse,
  ListMedicalScribeJobsRequest,
  ListMedicalScribeJobsResponse,
  ListMedicalTranscriptionJobsRequest,
  ListMedicalTranscriptionJobsResponse,
  ListMedicalVocabulariesRequest,
  ListMedicalVocabulariesResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ListTranscriptionJobsRequest,
  ListTranscriptionJobsResponse,
  ListVocabulariesRequest,
  ListVocabulariesResponse,
  ListVocabularyFiltersRequest,
  ListVocabularyFiltersResponse,
  NotFoundException,
  StartCallAnalyticsJobRequest,
  StartCallAnalyticsJobResponse,
  StartMedicalScribeJobRequest,
  StartMedicalScribeJobResponse,
  StartMedicalTranscriptionJobRequest,
  StartMedicalTranscriptionJobResponse,
  StartTranscriptionJobRequest,
  StartTranscriptionJobResponse,
  TagResourceRequest,
  TranscribeAudioRequest,
  TranscribeAudioResponse,
  UntagResourceRequest,
  UpdateCallAnalyticsCategoryRequest,
  UpdateCallAnalyticsCategoryResponse,
  UpdateLanguageModelRequest,
  UpdateLanguageModelResponse,
  UpdateMedicalVocabularyRequest,
  UpdateMedicalVocabularyResponse,
  UpdateVocabularyFilterRequest,
  UpdateVocabularyFilterResponse,
  UpdateVocabularyRequest,
  UpdateVocabularyResponse,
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
  schema: BadRequestException,
};

const transcribeErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const transcribeErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const transcribeErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: InternalFailureException,
};

const transcribeErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: NotFoundException,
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
      payload: CreateCallAnalyticsCategoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCallAnalyticsCategoryRequest,
    output: CreateCallAnalyticsCategoryResponse,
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
      payload: CreateLanguageModelRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateLanguageModelRequest,
    output: CreateLanguageModelResponse,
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
      payload: CreateMedicalVocabularyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateMedicalVocabularyRequest,
    output: CreateMedicalVocabularyResponse,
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
      payload: CreateVocabularyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateVocabularyRequest,
    output: CreateVocabularyResponse,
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
      payload: CreateVocabularyFilterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateVocabularyFilterRequest,
    output: CreateVocabularyFilterResponse,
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
      payload: DeleteCallAnalyticsCategoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCallAnalyticsCategoryRequest,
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
      payload: DeleteCallAnalyticsJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCallAnalyticsJobRequest,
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
      payload: DeleteLanguageModelRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteLanguageModelRequest,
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
      payload: DeleteMedicalScribeJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteMedicalScribeJobRequest,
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
      payload: DeleteMedicalTranscriptionJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteMedicalTranscriptionJobRequest,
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
      payload: DeleteMedicalVocabularyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteMedicalVocabularyRequest,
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
      payload: DeleteTranscriptionJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteTranscriptionJobRequest,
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
      payload: DeleteVocabularyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteVocabularyRequest,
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
      payload: DeleteVocabularyFilterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteVocabularyFilterRequest,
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
      payload: DescribeLanguageModelRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeLanguageModelRequest,
    output: DescribeLanguageModelResponse,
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
      payload: GetCallAnalyticsCategoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCallAnalyticsCategoryRequest,
    output: GetCallAnalyticsCategoryResponse,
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
      payload: GetCallAnalyticsJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCallAnalyticsJobRequest,
    output: GetCallAnalyticsJobResponse,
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
      payload: GetMedicalScribeJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetMedicalScribeJobRequest,
    output: GetMedicalScribeJobResponse,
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
      payload: GetMedicalTranscriptionJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetMedicalTranscriptionJobRequest,
    output: GetMedicalTranscriptionJobResponse,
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
      payload: GetMedicalVocabularyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetMedicalVocabularyRequest,
    output: GetMedicalVocabularyResponse,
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
      payload: GetTranscriptionJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetTranscriptionJobRequest,
    output: GetTranscriptionJobResponse,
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
      payload: GetVocabularyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetVocabularyRequest,
    output: GetVocabularyResponse,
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
      payload: GetVocabularyFilterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetVocabularyFilterRequest,
    output: GetVocabularyFilterResponse,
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
      payload: ListCallAnalyticsCategoriesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCallAnalyticsCategoriesRequest,
    output: ListCallAnalyticsCategoriesResponse,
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
      payload: ListCallAnalyticsJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCallAnalyticsJobsRequest,
    output: ListCallAnalyticsJobsResponse,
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
      payload: ListLanguageModelsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListLanguageModelsRequest,
    output: ListLanguageModelsResponse,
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
      payload: ListMedicalScribeJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListMedicalScribeJobsRequest,
    output: ListMedicalScribeJobsResponse,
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
      payload: ListMedicalTranscriptionJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListMedicalTranscriptionJobsRequest,
    output: ListMedicalTranscriptionJobsResponse,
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
      payload: ListMedicalVocabulariesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListMedicalVocabulariesRequest,
    output: ListMedicalVocabulariesResponse,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: ListTranscriptionJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTranscriptionJobsRequest,
    output: ListTranscriptionJobsResponse,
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
      payload: ListVocabulariesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListVocabulariesRequest,
    output: ListVocabulariesResponse,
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
      payload: ListVocabularyFiltersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListVocabularyFiltersRequest,
    output: ListVocabularyFiltersResponse,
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
      payload: StartCallAnalyticsJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartCallAnalyticsJobRequest,
    output: StartCallAnalyticsJobResponse,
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
      payload: StartMedicalScribeJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartMedicalScribeJobRequest,
    output: StartMedicalScribeJobResponse,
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
      payload: StartMedicalTranscriptionJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartMedicalTranscriptionJobRequest,
    output: StartMedicalTranscriptionJobResponse,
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
      payload: StartTranscriptionJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartTranscriptionJobRequest,
    output: StartTranscriptionJobResponse,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transcribeErrorBadRequestException,
      transcribeErrorNotFoundException,
      transcribeErrorConflictException,
      transcribeErrorLimitExceededException,
      transcribeErrorInternalFailureException,
    ],
  }) as const;

const transcribeAudioOperation = () =>
  ({
    name: "TranscribeAudio",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Transcribe.TranscribeAudio",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: TranscribeAudioRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TranscribeAudioRequest,
    output: TranscribeAudioResponse,
    errors: [
      transcribeErrorBadRequestException,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateCallAnalyticsCategoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateCallAnalyticsCategoryRequest,
    output: UpdateCallAnalyticsCategoryResponse,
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
      payload: UpdateLanguageModelRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateLanguageModelRequest,
    output: UpdateLanguageModelResponse,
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
      payload: UpdateMedicalVocabularyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateMedicalVocabularyRequest,
    output: UpdateMedicalVocabularyResponse,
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
      payload: UpdateVocabularyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateVocabularyRequest,
    output: UpdateVocabularyResponse,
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
      payload: UpdateVocabularyFilterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateVocabularyFilterRequest,
    output: UpdateVocabularyFilterResponse,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(
      createCallAnalyticsCategoryOperation(),
    ),
  );

/** Creates a new custom language model. */
export const makeCreateLanguageModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(createLanguageModelOperation()),
  );

/** Creates a new custom medical vocabulary. */
export const makeCreateMedicalVocabulary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(createMedicalVocabularyOperation()),
  );

/** Creates a new custom vocabulary. */
export const makeCreateVocabulary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(createVocabularyOperation()),
  );

/** Creates a new custom vocabulary filter. */
export const makeCreateVocabularyFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(createVocabularyFilterOperation()),
  );

/** Deletes a Call Analytics category. To use this operation, specify the name of the category you want to delete using CategoryName. Category names are case sensitive. Success means AWS accepted the request. */
export const makeDeleteCallAnalyticsCategory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(
      deleteCallAnalyticsCategoryOperation(),
    ),
  );

/** Deletes a Call Analytics job. To use this operation, specify the name of the job you want to delete using CallAnalyticsJobName. Job names are case sensitive. Success means AWS accepted the request. */
export const makeDeleteCallAnalyticsJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(deleteCallAnalyticsJobOperation()),
  );

/** Deletes a custom language model. To use this operation, specify the name of the language model you want to delete using ModelName. custom language model names are case sensitive. Success means AWS accepted the request. */
export const makeDeleteLanguageModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(deleteLanguageModelOperation()),
  );

/** Deletes a Medical Scribe job. To use this operation, specify the name of the job you want to delete using MedicalScribeJobName. Job names are case sensitive. Success means AWS accepted the request. */
export const makeDeleteMedicalScribeJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(deleteMedicalScribeJobOperation()),
  );

/** Deletes a medical transcription job. To use this operation, specify the name of the job you want to delete using MedicalTranscriptionJobName. Job names are case sensitive. Success means AWS accepted the request. */
export const makeDeleteMedicalTranscriptionJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(
      deleteMedicalTranscriptionJobOperation(),
    ),
  );

/** Deletes a custom medical vocabulary. To use this operation, specify the name of the custom vocabulary you want to delete using VocabularyName. Custom vocabulary names are case sensitive. Success means AWS accepted the request. */
export const makeDeleteMedicalVocabulary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(deleteMedicalVocabularyOperation()),
  );

/** Deletes a transcription job. To use this operation, specify the name of the job you want to delete using TranscriptionJobName. Job names are case sensitive. Success means AWS accepted the request. */
export const makeDeleteTranscriptionJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(deleteTranscriptionJobOperation()),
  );

/** Deletes a custom vocabulary. To use this operation, specify the name of the custom vocabulary you want to delete using VocabularyName. Custom vocabulary names are case sensitive. Success means AWS accepted the request. */
export const makeDeleteVocabulary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(deleteVocabularyOperation()),
  );

/** Deletes a custom vocabulary filter. To use this operation, specify the name of the custom vocabulary filter you want to delete using VocabularyFilterName. Custom vocabulary filter names are case sensitive. Success means AWS accepted the request. */
export const makeDeleteVocabularyFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(deleteVocabularyFilterOperation()),
  );

/** Provides information about the specified custom language model. */
export const makeDescribeLanguageModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(describeLanguageModelOperation()),
  );

/** Provides information about the specified Call Analytics category. */
export const makeGetCallAnalyticsCategory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(getCallAnalyticsCategoryOperation()),
  );

/** Provides information about the specified Call Analytics job. */
export const makeGetCallAnalyticsJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(getCallAnalyticsJobOperation()),
  );

/** Provides information about the specified Medical Scribe job. */
export const makeGetMedicalScribeJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(getMedicalScribeJobOperation()),
  );

/** Provides information about the specified medical transcription job. */
export const makeGetMedicalTranscriptionJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(getMedicalTranscriptionJobOperation()),
  );

/** Provides information about the specified custom medical vocabulary. */
export const makeGetMedicalVocabulary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(getMedicalVocabularyOperation()),
  );

/** Provides information about the specified transcription job. */
export const makeGetTranscriptionJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(getTranscriptionJobOperation()),
  );

/** Provides information about the specified custom vocabulary. */
export const makeGetVocabulary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(getVocabularyOperation()),
  );

/** Provides information about the specified custom vocabulary filter. */
export const makeGetVocabularyFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(getVocabularyFilterOperation()),
  );

/** Provides a list of Call Analytics categories, including all rules that make up each category. This call returns one page. Use listCallAnalyticsCategoriesPages to read subsequent pages. */
export const makeListCallAnalyticsCategories = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(
      listCallAnalyticsCategoriesOperation(),
    ),
  );

/** Provides a list of Call Analytics jobs that match the specified criteria. If no criteria are specified, all Call Analytics jobs are returned. This call returns one page. Use listCallAnalyticsJobsPages to read subsequent pages. */
export const makeListCallAnalyticsJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(listCallAnalyticsJobsOperation()),
  );

/** Provides a list of custom language models that match the specified criteria. If no criteria are specified, all custom language models are returned. This call returns one page. Use listLanguageModelsPages to read subsequent pages. */
export const makeListLanguageModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(listLanguageModelsOperation()),
  );

/** Provides a list of Medical Scribe jobs that match the specified criteria. If no criteria are specified, all Medical Scribe jobs are returned. This call returns one page. Use listMedicalScribeJobsPages to read subsequent pages. */
export const makeListMedicalScribeJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(listMedicalScribeJobsOperation()),
  );

/** Provides a list of medical transcription jobs that match the specified criteria. If no criteria are specified, all medical transcription jobs are returned. This call returns one page. Use listMedicalTranscriptionJobsPages to read subsequent pages. */
export const makeListMedicalTranscriptionJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(
      listMedicalTranscriptionJobsOperation(),
    ),
  );

/** Provides a list of custom medical vocabularies that match the specified criteria. If no criteria are specified, all custom medical vocabularies are returned. This call returns one page. Use listMedicalVocabulariesPages to read subsequent pages. */
export const makeListMedicalVocabularies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(listMedicalVocabulariesOperation()),
  );

/** Lists all tags associated with the specified transcription job, vocabulary, model, or resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(listTagsForResourceOperation()),
  );

/** Provides a list of transcription jobs that match the specified criteria. If no criteria are specified, all transcription jobs are returned. This call returns one page. Use listTranscriptionJobsPages to read subsequent pages. */
export const makeListTranscriptionJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(listTranscriptionJobsOperation()),
  );

/** Provides a list of custom vocabularies that match the specified criteria. If no criteria are specified, all custom vocabularies are returned. This call returns one page. Use listVocabulariesPages to read subsequent pages. */
export const makeListVocabularies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(listVocabulariesOperation()),
  );

/** Provides a list of custom vocabulary filters that match the specified criteria. If no criteria are specified, all custom vocabularies are returned. This call returns one page. Use listVocabularyFiltersPages to read subsequent pages. */
export const makeListVocabularyFilters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(listVocabularyFiltersOperation()),
  );

/** Transcribes the audio from a customer service call and applies any additional Request Parameters you choose to include in your request. */
export const makeStartCallAnalyticsJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(startCallAnalyticsJobOperation()),
  );

/** Transcribes patient-clinician conversations and generates clinical notes. */
export const makeStartMedicalScribeJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(startMedicalScribeJobOperation()),
  );

/** Transcribes the audio from a medical dictation or conversation and applies any additional Request Parameters you choose to include in your request. */
export const makeStartMedicalTranscriptionJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(
      startMedicalTranscriptionJobOperation(),
    ),
  );

/** Transcribes the audio from a media file and applies any additional Request Parameters you choose to include in your request. */
export const makeStartTranscriptionJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(startTranscriptionJobOperation()),
  );

/** Adds one or more custom tags, each in the form of a key:value pair, to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(tagResourceOperation()),
  );

/** Transcribes a media file and returns the transcript in the same response. There is no job to start and no status to poll. */
export const makeTranscribeAudio = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(transcribeAudioOperation()),
  );

/** Removes the specified tags from the specified Amazon Transcribe resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(untagResourceOperation()),
  );

/** Updates the specified Call Analytics category with new rules. Note that the UpdateCallAnalyticsCategory operation overwrites all existing rules contained in the specified category. You cannot append additional rules onto an existing category. */
export const makeUpdateCallAnalyticsCategory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(
      updateCallAnalyticsCategoryOperation(),
    ),
  );

/** Updates the encryption configuration for an existing custom language model. You can use this operation to change the KMS key used to encrypt your model artifacts. The model artifacts are re-encrypted in place. No model training is required. */
export const makeUpdateLanguageModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(updateLanguageModelOperation()),
  );

/** Updates an existing custom medical vocabulary with new values. This operation overwrites all existing information with your new values; you cannot append new terms onto an existing custom vocabulary. */
export const makeUpdateMedicalVocabulary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(updateMedicalVocabularyOperation()),
  );

/** Updates an existing custom vocabulary with new values. This operation overwrites all existing information with your new values; you cannot append new terms onto an existing custom vocabulary. */
export const makeUpdateVocabulary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(updateVocabularyOperation()),
  );

/** Updates an existing custom vocabulary filter with a new list of words. The new list you provide overwrites all previous entries; you cannot append new terms onto an existing custom vocabulary filter. */
export const makeUpdateVocabularyFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeService)(updateVocabularyFilterOperation()),
  );

/** The makeTranscribeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeTranscribeClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
    createMedicalVocabulary: bindOperation(createMedicalVocabularyOperation()),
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
    deleteMedicalVocabulary: bindOperation(deleteMedicalVocabularyOperation()),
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
    /** Transcribes a media file and returns the transcript in the same response. There is no job to start and no status to poll. */
    transcribeAudio: bindOperation(transcribeAudioOperation()),
    /** Removes the specified tags from the specified Amazon Transcribe resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the specified Call Analytics category with new rules. Note that the UpdateCallAnalyticsCategory operation overwrites all existing rules contained in the specified category. You cannot append additional rules onto an existing category. */
    updateCallAnalyticsCategory: bindOperation(
      updateCallAnalyticsCategoryOperation(),
    ),
    /** Updates the encryption configuration for an existing custom language model. You can use this operation to change the KMS key used to encrypt your model artifacts. The model artifacts are re-encrypted in place. No model training is required. */
    updateLanguageModel: bindOperation(updateLanguageModelOperation()),
    /** Updates an existing custom medical vocabulary with new values. This operation overwrites all existing information with your new values; you cannot append new terms onto an existing custom vocabulary. */
    updateMedicalVocabulary: bindOperation(updateMedicalVocabularyOperation()),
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
});
