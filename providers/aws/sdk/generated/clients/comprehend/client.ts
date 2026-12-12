import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  BatchDetectDominantLanguageRequest as Schemas_BatchDetectDominantLanguageRequest,
  BatchDetectDominantLanguageResponse as Schemas_BatchDetectDominantLanguageResponse,
  BatchDetectEntitiesRequest as Schemas_BatchDetectEntitiesRequest,
  BatchDetectEntitiesResponse as Schemas_BatchDetectEntitiesResponse,
  BatchDetectKeyPhrasesRequest as Schemas_BatchDetectKeyPhrasesRequest,
  BatchDetectKeyPhrasesResponse as Schemas_BatchDetectKeyPhrasesResponse,
  BatchDetectSentimentRequest as Schemas_BatchDetectSentimentRequest,
  BatchDetectSentimentResponse as Schemas_BatchDetectSentimentResponse,
  BatchDetectSyntaxRequest as Schemas_BatchDetectSyntaxRequest,
  BatchDetectSyntaxResponse as Schemas_BatchDetectSyntaxResponse,
  BatchDetectTargetedSentimentRequest as Schemas_BatchDetectTargetedSentimentRequest,
  BatchDetectTargetedSentimentResponse as Schemas_BatchDetectTargetedSentimentResponse,
  BatchSizeLimitExceededException as Schemas_BatchSizeLimitExceededException,
  ClassifyDocumentRequest as Schemas_ClassifyDocumentRequest,
  ClassifyDocumentResponse as Schemas_ClassifyDocumentResponse,
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  ContainsPiiEntitiesRequest as Schemas_ContainsPiiEntitiesRequest,
  ContainsPiiEntitiesResponse as Schemas_ContainsPiiEntitiesResponse,
  CreateDatasetRequest as Schemas_CreateDatasetRequest,
  CreateDatasetResponse as Schemas_CreateDatasetResponse,
  CreateDocumentClassifierRequest as Schemas_CreateDocumentClassifierRequest,
  CreateDocumentClassifierResponse as Schemas_CreateDocumentClassifierResponse,
  CreateEndpointRequest as Schemas_CreateEndpointRequest,
  CreateEndpointResponse as Schemas_CreateEndpointResponse,
  CreateEntityRecognizerRequest as Schemas_CreateEntityRecognizerRequest,
  CreateEntityRecognizerResponse as Schemas_CreateEntityRecognizerResponse,
  CreateFlywheelRequest as Schemas_CreateFlywheelRequest,
  CreateFlywheelResponse as Schemas_CreateFlywheelResponse,
  DeleteDocumentClassifierRequest as Schemas_DeleteDocumentClassifierRequest,
  DeleteEndpointRequest as Schemas_DeleteEndpointRequest,
  DeleteEntityRecognizerRequest as Schemas_DeleteEntityRecognizerRequest,
  DeleteFlywheelRequest as Schemas_DeleteFlywheelRequest,
  DeleteResourcePolicyRequest as Schemas_DeleteResourcePolicyRequest,
  DescribeDatasetRequest as Schemas_DescribeDatasetRequest,
  DescribeDatasetResponse as Schemas_DescribeDatasetResponse,
  DescribeDocumentClassificationJobRequest as Schemas_DescribeDocumentClassificationJobRequest,
  DescribeDocumentClassificationJobResponse as Schemas_DescribeDocumentClassificationJobResponse,
  DescribeDocumentClassifierRequest as Schemas_DescribeDocumentClassifierRequest,
  DescribeDocumentClassifierResponse as Schemas_DescribeDocumentClassifierResponse,
  DescribeDominantLanguageDetectionJobRequest as Schemas_DescribeDominantLanguageDetectionJobRequest,
  DescribeDominantLanguageDetectionJobResponse as Schemas_DescribeDominantLanguageDetectionJobResponse,
  DescribeEndpointRequest as Schemas_DescribeEndpointRequest,
  DescribeEndpointResponse as Schemas_DescribeEndpointResponse,
  DescribeEntitiesDetectionJobRequest as Schemas_DescribeEntitiesDetectionJobRequest,
  DescribeEntitiesDetectionJobResponse as Schemas_DescribeEntitiesDetectionJobResponse,
  DescribeEntityRecognizerRequest as Schemas_DescribeEntityRecognizerRequest,
  DescribeEntityRecognizerResponse as Schemas_DescribeEntityRecognizerResponse,
  DescribeEventsDetectionJobRequest as Schemas_DescribeEventsDetectionJobRequest,
  DescribeEventsDetectionJobResponse as Schemas_DescribeEventsDetectionJobResponse,
  DescribeFlywheelIterationRequest as Schemas_DescribeFlywheelIterationRequest,
  DescribeFlywheelIterationResponse as Schemas_DescribeFlywheelIterationResponse,
  DescribeFlywheelRequest as Schemas_DescribeFlywheelRequest,
  DescribeFlywheelResponse as Schemas_DescribeFlywheelResponse,
  DescribeKeyPhrasesDetectionJobRequest as Schemas_DescribeKeyPhrasesDetectionJobRequest,
  DescribeKeyPhrasesDetectionJobResponse as Schemas_DescribeKeyPhrasesDetectionJobResponse,
  DescribePiiEntitiesDetectionJobRequest as Schemas_DescribePiiEntitiesDetectionJobRequest,
  DescribePiiEntitiesDetectionJobResponse as Schemas_DescribePiiEntitiesDetectionJobResponse,
  DescribeResourcePolicyRequest as Schemas_DescribeResourcePolicyRequest,
  DescribeResourcePolicyResponse as Schemas_DescribeResourcePolicyResponse,
  DescribeSentimentDetectionJobRequest as Schemas_DescribeSentimentDetectionJobRequest,
  DescribeSentimentDetectionJobResponse as Schemas_DescribeSentimentDetectionJobResponse,
  DescribeTargetedSentimentDetectionJobRequest as Schemas_DescribeTargetedSentimentDetectionJobRequest,
  DescribeTargetedSentimentDetectionJobResponse as Schemas_DescribeTargetedSentimentDetectionJobResponse,
  DescribeTopicsDetectionJobRequest as Schemas_DescribeTopicsDetectionJobRequest,
  DescribeTopicsDetectionJobResponse as Schemas_DescribeTopicsDetectionJobResponse,
  DetectDominantLanguageRequest as Schemas_DetectDominantLanguageRequest,
  DetectDominantLanguageResponse as Schemas_DetectDominantLanguageResponse,
  DetectEntitiesRequest as Schemas_DetectEntitiesRequest,
  DetectEntitiesResponse as Schemas_DetectEntitiesResponse,
  DetectKeyPhrasesRequest as Schemas_DetectKeyPhrasesRequest,
  DetectKeyPhrasesResponse as Schemas_DetectKeyPhrasesResponse,
  DetectPiiEntitiesRequest as Schemas_DetectPiiEntitiesRequest,
  DetectPiiEntitiesResponse as Schemas_DetectPiiEntitiesResponse,
  DetectSentimentRequest as Schemas_DetectSentimentRequest,
  DetectSentimentResponse as Schemas_DetectSentimentResponse,
  DetectSyntaxRequest as Schemas_DetectSyntaxRequest,
  DetectSyntaxResponse as Schemas_DetectSyntaxResponse,
  DetectTargetedSentimentRequest as Schemas_DetectTargetedSentimentRequest,
  DetectTargetedSentimentResponse as Schemas_DetectTargetedSentimentResponse,
  DetectToxicContentRequest as Schemas_DetectToxicContentRequest,
  DetectToxicContentResponse as Schemas_DetectToxicContentResponse,
  ImportModelRequest as Schemas_ImportModelRequest,
  ImportModelResponse as Schemas_ImportModelResponse,
  InternalServerException as Schemas_InternalServerException,
  InvalidFilterException as Schemas_InvalidFilterException,
  InvalidRequestException as Schemas_InvalidRequestException,
  JobNotFoundException as Schemas_JobNotFoundException,
  KmsKeyValidationException as Schemas_KmsKeyValidationException,
  ListDatasetsRequest as Schemas_ListDatasetsRequest,
  ListDatasetsResponse as Schemas_ListDatasetsResponse,
  ListDocumentClassificationJobsRequest as Schemas_ListDocumentClassificationJobsRequest,
  ListDocumentClassificationJobsResponse as Schemas_ListDocumentClassificationJobsResponse,
  ListDocumentClassifierSummariesRequest as Schemas_ListDocumentClassifierSummariesRequest,
  ListDocumentClassifierSummariesResponse as Schemas_ListDocumentClassifierSummariesResponse,
  ListDocumentClassifiersRequest as Schemas_ListDocumentClassifiersRequest,
  ListDocumentClassifiersResponse as Schemas_ListDocumentClassifiersResponse,
  ListDominantLanguageDetectionJobsRequest as Schemas_ListDominantLanguageDetectionJobsRequest,
  ListDominantLanguageDetectionJobsResponse as Schemas_ListDominantLanguageDetectionJobsResponse,
  ListEndpointsRequest as Schemas_ListEndpointsRequest,
  ListEndpointsResponse as Schemas_ListEndpointsResponse,
  ListEntitiesDetectionJobsRequest as Schemas_ListEntitiesDetectionJobsRequest,
  ListEntitiesDetectionJobsResponse as Schemas_ListEntitiesDetectionJobsResponse,
  ListEntityRecognizerSummariesRequest as Schemas_ListEntityRecognizerSummariesRequest,
  ListEntityRecognizerSummariesResponse as Schemas_ListEntityRecognizerSummariesResponse,
  ListEntityRecognizersRequest as Schemas_ListEntityRecognizersRequest,
  ListEntityRecognizersResponse as Schemas_ListEntityRecognizersResponse,
  ListEventsDetectionJobsRequest as Schemas_ListEventsDetectionJobsRequest,
  ListEventsDetectionJobsResponse as Schemas_ListEventsDetectionJobsResponse,
  ListFlywheelIterationHistoryRequest as Schemas_ListFlywheelIterationHistoryRequest,
  ListFlywheelIterationHistoryResponse as Schemas_ListFlywheelIterationHistoryResponse,
  ListFlywheelsRequest as Schemas_ListFlywheelsRequest,
  ListFlywheelsResponse as Schemas_ListFlywheelsResponse,
  ListKeyPhrasesDetectionJobsRequest as Schemas_ListKeyPhrasesDetectionJobsRequest,
  ListKeyPhrasesDetectionJobsResponse as Schemas_ListKeyPhrasesDetectionJobsResponse,
  ListPiiEntitiesDetectionJobsRequest as Schemas_ListPiiEntitiesDetectionJobsRequest,
  ListPiiEntitiesDetectionJobsResponse as Schemas_ListPiiEntitiesDetectionJobsResponse,
  ListSentimentDetectionJobsRequest as Schemas_ListSentimentDetectionJobsRequest,
  ListSentimentDetectionJobsResponse as Schemas_ListSentimentDetectionJobsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListTargetedSentimentDetectionJobsRequest as Schemas_ListTargetedSentimentDetectionJobsRequest,
  ListTargetedSentimentDetectionJobsResponse as Schemas_ListTargetedSentimentDetectionJobsResponse,
  ListTopicsDetectionJobsRequest as Schemas_ListTopicsDetectionJobsRequest,
  ListTopicsDetectionJobsResponse as Schemas_ListTopicsDetectionJobsResponse,
  PutResourcePolicyRequest as Schemas_PutResourcePolicyRequest,
  PutResourcePolicyResponse as Schemas_PutResourcePolicyResponse,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceLimitExceededException as Schemas_ResourceLimitExceededException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResourceUnavailableException as Schemas_ResourceUnavailableException,
  StartDocumentClassificationJobRequest as Schemas_StartDocumentClassificationJobRequest,
  StartDocumentClassificationJobResponse as Schemas_StartDocumentClassificationJobResponse,
  StartDominantLanguageDetectionJobRequest as Schemas_StartDominantLanguageDetectionJobRequest,
  StartDominantLanguageDetectionJobResponse as Schemas_StartDominantLanguageDetectionJobResponse,
  StartEntitiesDetectionJobRequest as Schemas_StartEntitiesDetectionJobRequest,
  StartEntitiesDetectionJobResponse as Schemas_StartEntitiesDetectionJobResponse,
  StartEventsDetectionJobRequest as Schemas_StartEventsDetectionJobRequest,
  StartEventsDetectionJobResponse as Schemas_StartEventsDetectionJobResponse,
  StartFlywheelIterationRequest as Schemas_StartFlywheelIterationRequest,
  StartFlywheelIterationResponse as Schemas_StartFlywheelIterationResponse,
  StartKeyPhrasesDetectionJobRequest as Schemas_StartKeyPhrasesDetectionJobRequest,
  StartKeyPhrasesDetectionJobResponse as Schemas_StartKeyPhrasesDetectionJobResponse,
  StartPiiEntitiesDetectionJobRequest as Schemas_StartPiiEntitiesDetectionJobRequest,
  StartPiiEntitiesDetectionJobResponse as Schemas_StartPiiEntitiesDetectionJobResponse,
  StartSentimentDetectionJobRequest as Schemas_StartSentimentDetectionJobRequest,
  StartSentimentDetectionJobResponse as Schemas_StartSentimentDetectionJobResponse,
  StartTargetedSentimentDetectionJobRequest as Schemas_StartTargetedSentimentDetectionJobRequest,
  StartTargetedSentimentDetectionJobResponse as Schemas_StartTargetedSentimentDetectionJobResponse,
  StartTopicsDetectionJobRequest as Schemas_StartTopicsDetectionJobRequest,
  StartTopicsDetectionJobResponse as Schemas_StartTopicsDetectionJobResponse,
  StopDominantLanguageDetectionJobRequest as Schemas_StopDominantLanguageDetectionJobRequest,
  StopDominantLanguageDetectionJobResponse as Schemas_StopDominantLanguageDetectionJobResponse,
  StopEntitiesDetectionJobRequest as Schemas_StopEntitiesDetectionJobRequest,
  StopEntitiesDetectionJobResponse as Schemas_StopEntitiesDetectionJobResponse,
  StopEventsDetectionJobRequest as Schemas_StopEventsDetectionJobRequest,
  StopEventsDetectionJobResponse as Schemas_StopEventsDetectionJobResponse,
  StopKeyPhrasesDetectionJobRequest as Schemas_StopKeyPhrasesDetectionJobRequest,
  StopKeyPhrasesDetectionJobResponse as Schemas_StopKeyPhrasesDetectionJobResponse,
  StopPiiEntitiesDetectionJobRequest as Schemas_StopPiiEntitiesDetectionJobRequest,
  StopPiiEntitiesDetectionJobResponse as Schemas_StopPiiEntitiesDetectionJobResponse,
  StopSentimentDetectionJobRequest as Schemas_StopSentimentDetectionJobRequest,
  StopSentimentDetectionJobResponse as Schemas_StopSentimentDetectionJobResponse,
  StopTargetedSentimentDetectionJobRequest as Schemas_StopTargetedSentimentDetectionJobRequest,
  StopTargetedSentimentDetectionJobResponse as Schemas_StopTargetedSentimentDetectionJobResponse,
  StopTrainingDocumentClassifierRequest as Schemas_StopTrainingDocumentClassifierRequest,
  StopTrainingEntityRecognizerRequest as Schemas_StopTrainingEntityRecognizerRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  TextSizeLimitExceededException as Schemas_TextSizeLimitExceededException,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  TooManyTagKeysException as Schemas_TooManyTagKeysException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UnsupportedLanguageException as Schemas_UnsupportedLanguageException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateEndpointRequest as Schemas_UpdateEndpointRequest,
  UpdateEndpointResponse as Schemas_UpdateEndpointResponse,
  UpdateFlywheelRequest as Schemas_UpdateFlywheelRequest,
  UpdateFlywheelResponse as Schemas_UpdateFlywheelResponse,
} from "./schemas.js";

export const comprehendService: AwsServiceDefinition = {
  service: "com.amazonaws.comprehend#Comprehend_20171127",
  version: "2017-11-27",
  protocol: "awsJson1_1",
  signingName: "comprehend",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://comprehend.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://comprehend.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://comprehend.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://comprehend.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://comprehend.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://comprehend.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://comprehend-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://comprehend-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://comprehend-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://comprehend-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://comprehend-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://comprehend-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://comprehend.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://comprehend.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://comprehend.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://comprehend.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://comprehend.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://comprehend.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://comprehend-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://comprehend-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://comprehend-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://comprehend-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://comprehend-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://comprehend-fips.{region}.api.amazonwebservices.eu",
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

const comprehendErrorBatchSizeLimitExceededException = {
  name: "BatchSizeLimitExceededException",
  retryable: null,
  schema: Schemas_BatchSizeLimitExceededException,
};

const comprehendErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const comprehendErrorTextSizeLimitExceededException = {
  name: "TextSizeLimitExceededException",
  retryable: null,
  schema: Schemas_TextSizeLimitExceededException,
};

const comprehendErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const comprehendErrorUnsupportedLanguageException = {
  name: "UnsupportedLanguageException",
  retryable: null,
  schema: Schemas_UnsupportedLanguageException,
};

const comprehendErrorResourceUnavailableException = {
  name: "ResourceUnavailableException",
  retryable: null,
  schema: Schemas_ResourceUnavailableException,
};

const comprehendErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const comprehendErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  retryable: null,
  schema: Schemas_ResourceLimitExceededException,
};

const comprehendErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const comprehendErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const comprehendErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const comprehendErrorKmsKeyValidationException = {
  name: "KmsKeyValidationException",
  retryable: null,
  schema: Schemas_KmsKeyValidationException,
};

const comprehendErrorJobNotFoundException = {
  name: "JobNotFoundException",
  retryable: null,
  schema: Schemas_JobNotFoundException,
};

const comprehendErrorInvalidFilterException = {
  name: "InvalidFilterException",
  retryable: null,
  schema: Schemas_InvalidFilterException,
};

const comprehendErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas_ConcurrentModificationException,
};

const comprehendErrorTooManyTagKeysException = {
  name: "TooManyTagKeysException",
  retryable: null,
  schema: Schemas_TooManyTagKeysException,
};

const batchDetectDominantLanguageOperation = () =>
  ({
    name: "BatchDetectDominantLanguage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.BatchDetectDominantLanguage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchDetectDominantLanguageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchDetectDominantLanguageRequest,
    output: Schemas_BatchDetectDominantLanguageResponse,
    errors: [
      comprehendErrorBatchSizeLimitExceededException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTextSizeLimitExceededException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const batchDetectEntitiesOperation = () =>
  ({
    name: "BatchDetectEntities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.BatchDetectEntities",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchDetectEntitiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchDetectEntitiesRequest,
    output: Schemas_BatchDetectEntitiesResponse,
    errors: [
      comprehendErrorBatchSizeLimitExceededException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTextSizeLimitExceededException,
      comprehendErrorUnsupportedLanguageException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const batchDetectKeyPhrasesOperation = () =>
  ({
    name: "BatchDetectKeyPhrases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.BatchDetectKeyPhrases",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchDetectKeyPhrasesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchDetectKeyPhrasesRequest,
    output: Schemas_BatchDetectKeyPhrasesResponse,
    errors: [
      comprehendErrorBatchSizeLimitExceededException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTextSizeLimitExceededException,
      comprehendErrorUnsupportedLanguageException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const batchDetectSentimentOperation = () =>
  ({
    name: "BatchDetectSentiment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.BatchDetectSentiment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchDetectSentimentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchDetectSentimentRequest,
    output: Schemas_BatchDetectSentimentResponse,
    errors: [
      comprehendErrorBatchSizeLimitExceededException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTextSizeLimitExceededException,
      comprehendErrorUnsupportedLanguageException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const batchDetectSyntaxOperation = () =>
  ({
    name: "BatchDetectSyntax",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.BatchDetectSyntax",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchDetectSyntaxRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchDetectSyntaxRequest,
    output: Schemas_BatchDetectSyntaxResponse,
    errors: [
      comprehendErrorBatchSizeLimitExceededException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTextSizeLimitExceededException,
      comprehendErrorUnsupportedLanguageException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const batchDetectTargetedSentimentOperation = () =>
  ({
    name: "BatchDetectTargetedSentiment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.BatchDetectTargetedSentiment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchDetectTargetedSentimentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchDetectTargetedSentimentRequest,
    output: Schemas_BatchDetectTargetedSentimentResponse,
    errors: [
      comprehendErrorBatchSizeLimitExceededException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTextSizeLimitExceededException,
      comprehendErrorUnsupportedLanguageException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const classifyDocumentOperation = () =>
  ({
    name: "ClassifyDocument",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ClassifyDocument",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ClassifyDocumentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ClassifyDocumentRequest,
    output: Schemas_ClassifyDocumentResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorTextSizeLimitExceededException,
      comprehendErrorResourceUnavailableException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const containsPiiEntitiesOperation = () =>
  ({
    name: "ContainsPiiEntities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ContainsPiiEntities",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ContainsPiiEntitiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ContainsPiiEntitiesRequest,
    output: Schemas_ContainsPiiEntitiesResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorTextSizeLimitExceededException,
      comprehendErrorUnsupportedLanguageException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const createDatasetOperation = () =>
  ({
    name: "CreateDataset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.CreateDataset",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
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
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceInUseException,
      comprehendErrorResourceLimitExceededException,
      comprehendErrorTooManyTagsException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const createDocumentClassifierOperation = () =>
  ({
    name: "CreateDocumentClassifier",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.CreateDocumentClassifier",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_CreateDocumentClassifierRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDocumentClassifierRequest,
    output: Schemas_CreateDocumentClassifierResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorKmsKeyValidationException,
      comprehendErrorResourceInUseException,
      comprehendErrorResourceLimitExceededException,
      comprehendErrorTooManyTagsException,
      comprehendErrorUnsupportedLanguageException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const createEndpointOperation = () =>
  ({
    name: "CreateEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.CreateEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_CreateEndpointRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateEndpointRequest,
    output: Schemas_CreateEndpointResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceInUseException,
      comprehendErrorResourceLimitExceededException,
      comprehendErrorTooManyTagsException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorResourceUnavailableException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const createEntityRecognizerOperation = () =>
  ({
    name: "CreateEntityRecognizer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.CreateEntityRecognizer",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_CreateEntityRecognizerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateEntityRecognizerRequest,
    output: Schemas_CreateEntityRecognizerResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorKmsKeyValidationException,
      comprehendErrorResourceInUseException,
      comprehendErrorResourceLimitExceededException,
      comprehendErrorTooManyTagsException,
      comprehendErrorUnsupportedLanguageException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const createFlywheelOperation = () =>
  ({
    name: "CreateFlywheel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.CreateFlywheel",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_CreateFlywheelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateFlywheelRequest,
    output: Schemas_CreateFlywheelResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorKmsKeyValidationException,
      comprehendErrorResourceInUseException,
      comprehendErrorResourceLimitExceededException,
      comprehendErrorTooManyTagsException,
      comprehendErrorUnsupportedLanguageException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorResourceUnavailableException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const deleteDocumentClassifierOperation = () =>
  ({
    name: "DeleteDocumentClassifier",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DeleteDocumentClassifier",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDocumentClassifierRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDocumentClassifierRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceInUseException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorResourceUnavailableException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const deleteEndpointOperation = () =>
  ({
    name: "DeleteEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DeleteEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteEndpointRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteEndpointRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceInUseException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const deleteEntityRecognizerOperation = () =>
  ({
    name: "DeleteEntityRecognizer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DeleteEntityRecognizer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteEntityRecognizerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteEntityRecognizerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceInUseException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorResourceUnavailableException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const deleteFlywheelOperation = () =>
  ({
    name: "DeleteFlywheel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DeleteFlywheel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteFlywheelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteFlywheelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceInUseException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorResourceUnavailableException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DeleteResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteResourcePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteResourcePolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const describeDatasetOperation = () =>
  ({
    name: "DescribeDataset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DescribeDataset",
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
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const describeDocumentClassificationJobOperation = () =>
  ({
    name: "DescribeDocumentClassificationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DescribeDocumentClassificationJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeDocumentClassificationJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDocumentClassificationJobRequest,
    output: Schemas_DescribeDocumentClassificationJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorJobNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const describeDocumentClassifierOperation = () =>
  ({
    name: "DescribeDocumentClassifier",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DescribeDocumentClassifier",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeDocumentClassifierRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDocumentClassifierRequest,
    output: Schemas_DescribeDocumentClassifierResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const describeDominantLanguageDetectionJobOperation = () =>
  ({
    name: "DescribeDominantLanguageDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "Comprehend_20171127.DescribeDominantLanguageDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeDominantLanguageDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDominantLanguageDetectionJobRequest,
    output: Schemas_DescribeDominantLanguageDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorJobNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const describeEndpointOperation = () =>
  ({
    name: "DescribeEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DescribeEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEndpointRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEndpointRequest,
    output: Schemas_DescribeEndpointResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const describeEntitiesDetectionJobOperation = () =>
  ({
    name: "DescribeEntitiesDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DescribeEntitiesDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEntitiesDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEntitiesDetectionJobRequest,
    output: Schemas_DescribeEntitiesDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorJobNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const describeEntityRecognizerOperation = () =>
  ({
    name: "DescribeEntityRecognizer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DescribeEntityRecognizer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEntityRecognizerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEntityRecognizerRequest,
    output: Schemas_DescribeEntityRecognizerResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const describeEventsDetectionJobOperation = () =>
  ({
    name: "DescribeEventsDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DescribeEventsDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEventsDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEventsDetectionJobRequest,
    output: Schemas_DescribeEventsDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorJobNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const describeFlywheelOperation = () =>
  ({
    name: "DescribeFlywheel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DescribeFlywheel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeFlywheelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFlywheelRequest,
    output: Schemas_DescribeFlywheelResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const describeFlywheelIterationOperation = () =>
  ({
    name: "DescribeFlywheelIteration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DescribeFlywheelIteration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeFlywheelIterationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFlywheelIterationRequest,
    output: Schemas_DescribeFlywheelIterationResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const describeKeyPhrasesDetectionJobOperation = () =>
  ({
    name: "DescribeKeyPhrasesDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DescribeKeyPhrasesDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeKeyPhrasesDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeKeyPhrasesDetectionJobRequest,
    output: Schemas_DescribeKeyPhrasesDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorJobNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const describePiiEntitiesDetectionJobOperation = () =>
  ({
    name: "DescribePiiEntitiesDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DescribePiiEntitiesDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribePiiEntitiesDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribePiiEntitiesDetectionJobRequest,
    output: Schemas_DescribePiiEntitiesDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorJobNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const describeResourcePolicyOperation = () =>
  ({
    name: "DescribeResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DescribeResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeResourcePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeResourcePolicyRequest,
    output: Schemas_DescribeResourcePolicyResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const describeSentimentDetectionJobOperation = () =>
  ({
    name: "DescribeSentimentDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DescribeSentimentDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeSentimentDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeSentimentDetectionJobRequest,
    output: Schemas_DescribeSentimentDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorJobNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const describeTargetedSentimentDetectionJobOperation = () =>
  ({
    name: "DescribeTargetedSentimentDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "Comprehend_20171127.DescribeTargetedSentimentDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeTargetedSentimentDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeTargetedSentimentDetectionJobRequest,
    output: Schemas_DescribeTargetedSentimentDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorJobNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const describeTopicsDetectionJobOperation = () =>
  ({
    name: "DescribeTopicsDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DescribeTopicsDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeTopicsDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeTopicsDetectionJobRequest,
    output: Schemas_DescribeTopicsDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorJobNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const detectDominantLanguageOperation = () =>
  ({
    name: "DetectDominantLanguage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DetectDominantLanguage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetectDominantLanguageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetectDominantLanguageRequest,
    output: Schemas_DetectDominantLanguageResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorTextSizeLimitExceededException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const detectEntitiesOperation = () =>
  ({
    name: "DetectEntities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DetectEntities",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetectEntitiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetectEntitiesRequest,
    output: Schemas_DetectEntitiesResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorTextSizeLimitExceededException,
      comprehendErrorUnsupportedLanguageException,
      comprehendErrorResourceUnavailableException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const detectKeyPhrasesOperation = () =>
  ({
    name: "DetectKeyPhrases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DetectKeyPhrases",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetectKeyPhrasesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetectKeyPhrasesRequest,
    output: Schemas_DetectKeyPhrasesResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorTextSizeLimitExceededException,
      comprehendErrorUnsupportedLanguageException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const detectPiiEntitiesOperation = () =>
  ({
    name: "DetectPiiEntities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DetectPiiEntities",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetectPiiEntitiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetectPiiEntitiesRequest,
    output: Schemas_DetectPiiEntitiesResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorTextSizeLimitExceededException,
      comprehendErrorUnsupportedLanguageException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const detectSentimentOperation = () =>
  ({
    name: "DetectSentiment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DetectSentiment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetectSentimentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetectSentimentRequest,
    output: Schemas_DetectSentimentResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorTextSizeLimitExceededException,
      comprehendErrorUnsupportedLanguageException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const detectSyntaxOperation = () =>
  ({
    name: "DetectSyntax",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DetectSyntax",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetectSyntaxRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetectSyntaxRequest,
    output: Schemas_DetectSyntaxResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorTextSizeLimitExceededException,
      comprehendErrorUnsupportedLanguageException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const detectTargetedSentimentOperation = () =>
  ({
    name: "DetectTargetedSentiment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DetectTargetedSentiment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetectTargetedSentimentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetectTargetedSentimentRequest,
    output: Schemas_DetectTargetedSentimentResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorTextSizeLimitExceededException,
      comprehendErrorUnsupportedLanguageException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const detectToxicContentOperation = () =>
  ({
    name: "DetectToxicContent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.DetectToxicContent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetectToxicContentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetectToxicContentRequest,
    output: Schemas_DetectToxicContentResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorTextSizeLimitExceededException,
      comprehendErrorUnsupportedLanguageException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const importModelOperation = () =>
  ({
    name: "ImportModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ImportModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ImportModelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ImportModelRequest,
    output: Schemas_ImportModelResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorKmsKeyValidationException,
      comprehendErrorResourceInUseException,
      comprehendErrorResourceLimitExceededException,
      comprehendErrorTooManyTagsException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorResourceUnavailableException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const listDatasetsOperation = () =>
  ({
    name: "ListDatasets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ListDatasets",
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
    errors: [
      comprehendErrorInvalidFilterException,
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const listDocumentClassificationJobsOperation = () =>
  ({
    name: "ListDocumentClassificationJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ListDocumentClassificationJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListDocumentClassificationJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDocumentClassificationJobsRequest,
    output: Schemas_ListDocumentClassificationJobsResponse,
    errors: [
      comprehendErrorInvalidFilterException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const listDocumentClassifierSummariesOperation = () =>
  ({
    name: "ListDocumentClassifierSummaries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ListDocumentClassifierSummaries",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListDocumentClassifierSummariesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDocumentClassifierSummariesRequest,
    output: Schemas_ListDocumentClassifierSummariesResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const listDocumentClassifiersOperation = () =>
  ({
    name: "ListDocumentClassifiers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ListDocumentClassifiers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListDocumentClassifiersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDocumentClassifiersRequest,
    output: Schemas_ListDocumentClassifiersResponse,
    errors: [
      comprehendErrorInvalidFilterException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const listDominantLanguageDetectionJobsOperation = () =>
  ({
    name: "ListDominantLanguageDetectionJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ListDominantLanguageDetectionJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListDominantLanguageDetectionJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDominantLanguageDetectionJobsRequest,
    output: Schemas_ListDominantLanguageDetectionJobsResponse,
    errors: [
      comprehendErrorInvalidFilterException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const listEndpointsOperation = () =>
  ({
    name: "ListEndpoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ListEndpoints",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListEndpointsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListEndpointsRequest,
    output: Schemas_ListEndpointsResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const listEntitiesDetectionJobsOperation = () =>
  ({
    name: "ListEntitiesDetectionJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ListEntitiesDetectionJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListEntitiesDetectionJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListEntitiesDetectionJobsRequest,
    output: Schemas_ListEntitiesDetectionJobsResponse,
    errors: [
      comprehendErrorInvalidFilterException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const listEntityRecognizerSummariesOperation = () =>
  ({
    name: "ListEntityRecognizerSummaries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ListEntityRecognizerSummaries",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListEntityRecognizerSummariesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListEntityRecognizerSummariesRequest,
    output: Schemas_ListEntityRecognizerSummariesResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const listEntityRecognizersOperation = () =>
  ({
    name: "ListEntityRecognizers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ListEntityRecognizers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListEntityRecognizersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListEntityRecognizersRequest,
    output: Schemas_ListEntityRecognizersResponse,
    errors: [
      comprehendErrorInvalidFilterException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const listEventsDetectionJobsOperation = () =>
  ({
    name: "ListEventsDetectionJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ListEventsDetectionJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListEventsDetectionJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListEventsDetectionJobsRequest,
    output: Schemas_ListEventsDetectionJobsResponse,
    errors: [
      comprehendErrorInvalidFilterException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const listFlywheelIterationHistoryOperation = () =>
  ({
    name: "ListFlywheelIterationHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ListFlywheelIterationHistory",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListFlywheelIterationHistoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListFlywheelIterationHistoryRequest,
    output: Schemas_ListFlywheelIterationHistoryResponse,
    errors: [
      comprehendErrorInvalidFilterException,
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const listFlywheelsOperation = () =>
  ({
    name: "ListFlywheels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ListFlywheels",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListFlywheelsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListFlywheelsRequest,
    output: Schemas_ListFlywheelsResponse,
    errors: [
      comprehendErrorInvalidFilterException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const listKeyPhrasesDetectionJobsOperation = () =>
  ({
    name: "ListKeyPhrasesDetectionJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ListKeyPhrasesDetectionJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListKeyPhrasesDetectionJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListKeyPhrasesDetectionJobsRequest,
    output: Schemas_ListKeyPhrasesDetectionJobsResponse,
    errors: [
      comprehendErrorInvalidFilterException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const listPiiEntitiesDetectionJobsOperation = () =>
  ({
    name: "ListPiiEntitiesDetectionJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ListPiiEntitiesDetectionJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListPiiEntitiesDetectionJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPiiEntitiesDetectionJobsRequest,
    output: Schemas_ListPiiEntitiesDetectionJobsResponse,
    errors: [
      comprehendErrorInvalidFilterException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const listSentimentDetectionJobsOperation = () =>
  ({
    name: "ListSentimentDetectionJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ListSentimentDetectionJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListSentimentDetectionJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListSentimentDetectionJobsRequest,
    output: Schemas_ListSentimentDetectionJobsResponse,
    errors: [
      comprehendErrorInvalidFilterException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ListTagsForResource",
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
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const listTargetedSentimentDetectionJobsOperation = () =>
  ({
    name: "ListTargetedSentimentDetectionJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ListTargetedSentimentDetectionJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListTargetedSentimentDetectionJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTargetedSentimentDetectionJobsRequest,
    output: Schemas_ListTargetedSentimentDetectionJobsResponse,
    errors: [
      comprehendErrorInvalidFilterException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const listTopicsDetectionJobsOperation = () =>
  ({
    name: "ListTopicsDetectionJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.ListTopicsDetectionJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListTopicsDetectionJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTopicsDetectionJobsRequest,
    output: Schemas_ListTopicsDetectionJobsResponse,
    errors: [
      comprehendErrorInvalidFilterException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.PutResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutResourcePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutResourcePolicyRequest,
    output: Schemas_PutResourcePolicyResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const startDocumentClassificationJobOperation = () =>
  ({
    name: "StartDocumentClassificationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StartDocumentClassificationJob",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_StartDocumentClassificationJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartDocumentClassificationJobRequest,
    output: Schemas_StartDocumentClassificationJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorKmsKeyValidationException,
      comprehendErrorResourceInUseException,
      comprehendErrorTooManyTagsException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorResourceUnavailableException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const startDominantLanguageDetectionJobOperation = () =>
  ({
    name: "StartDominantLanguageDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StartDominantLanguageDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_StartDominantLanguageDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartDominantLanguageDetectionJobRequest,
    output: Schemas_StartDominantLanguageDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorKmsKeyValidationException,
      comprehendErrorResourceInUseException,
      comprehendErrorTooManyTagsException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const startEntitiesDetectionJobOperation = () =>
  ({
    name: "StartEntitiesDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StartEntitiesDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_StartEntitiesDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartEntitiesDetectionJobRequest,
    output: Schemas_StartEntitiesDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorKmsKeyValidationException,
      comprehendErrorResourceInUseException,
      comprehendErrorTooManyTagsException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorResourceUnavailableException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const startEventsDetectionJobOperation = () =>
  ({
    name: "StartEventsDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StartEventsDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_StartEventsDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartEventsDetectionJobRequest,
    output: Schemas_StartEventsDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorKmsKeyValidationException,
      comprehendErrorResourceInUseException,
      comprehendErrorTooManyTagsException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const startFlywheelIterationOperation = () =>
  ({
    name: "StartFlywheelIteration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StartFlywheelIteration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartFlywheelIterationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartFlywheelIterationRequest,
    output: Schemas_StartFlywheelIterationResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceInUseException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const startKeyPhrasesDetectionJobOperation = () =>
  ({
    name: "StartKeyPhrasesDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StartKeyPhrasesDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_StartKeyPhrasesDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartKeyPhrasesDetectionJobRequest,
    output: Schemas_StartKeyPhrasesDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorKmsKeyValidationException,
      comprehendErrorResourceInUseException,
      comprehendErrorTooManyTagsException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const startPiiEntitiesDetectionJobOperation = () =>
  ({
    name: "StartPiiEntitiesDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StartPiiEntitiesDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_StartPiiEntitiesDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartPiiEntitiesDetectionJobRequest,
    output: Schemas_StartPiiEntitiesDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorKmsKeyValidationException,
      comprehendErrorResourceInUseException,
      comprehendErrorTooManyTagsException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const startSentimentDetectionJobOperation = () =>
  ({
    name: "StartSentimentDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StartSentimentDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_StartSentimentDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartSentimentDetectionJobRequest,
    output: Schemas_StartSentimentDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorKmsKeyValidationException,
      comprehendErrorResourceInUseException,
      comprehendErrorTooManyTagsException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const startTargetedSentimentDetectionJobOperation = () =>
  ({
    name: "StartTargetedSentimentDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StartTargetedSentimentDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_StartTargetedSentimentDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartTargetedSentimentDetectionJobRequest,
    output: Schemas_StartTargetedSentimentDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorKmsKeyValidationException,
      comprehendErrorResourceInUseException,
      comprehendErrorTooManyTagsException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const startTopicsDetectionJobOperation = () =>
  ({
    name: "StartTopicsDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StartTopicsDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_StartTopicsDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartTopicsDetectionJobRequest,
    output: Schemas_StartTopicsDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorKmsKeyValidationException,
      comprehendErrorResourceInUseException,
      comprehendErrorTooManyTagsException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const stopDominantLanguageDetectionJobOperation = () =>
  ({
    name: "StopDominantLanguageDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StopDominantLanguageDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopDominantLanguageDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopDominantLanguageDetectionJobRequest,
    output: Schemas_StopDominantLanguageDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorJobNotFoundException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const stopEntitiesDetectionJobOperation = () =>
  ({
    name: "StopEntitiesDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StopEntitiesDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopEntitiesDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopEntitiesDetectionJobRequest,
    output: Schemas_StopEntitiesDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorJobNotFoundException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const stopEventsDetectionJobOperation = () =>
  ({
    name: "StopEventsDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StopEventsDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopEventsDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopEventsDetectionJobRequest,
    output: Schemas_StopEventsDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorJobNotFoundException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const stopKeyPhrasesDetectionJobOperation = () =>
  ({
    name: "StopKeyPhrasesDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StopKeyPhrasesDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopKeyPhrasesDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopKeyPhrasesDetectionJobRequest,
    output: Schemas_StopKeyPhrasesDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorJobNotFoundException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const stopPiiEntitiesDetectionJobOperation = () =>
  ({
    name: "StopPiiEntitiesDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StopPiiEntitiesDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopPiiEntitiesDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopPiiEntitiesDetectionJobRequest,
    output: Schemas_StopPiiEntitiesDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorJobNotFoundException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const stopSentimentDetectionJobOperation = () =>
  ({
    name: "StopSentimentDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StopSentimentDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopSentimentDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopSentimentDetectionJobRequest,
    output: Schemas_StopSentimentDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorJobNotFoundException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const stopTargetedSentimentDetectionJobOperation = () =>
  ({
    name: "StopTargetedSentimentDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StopTargetedSentimentDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopTargetedSentimentDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopTargetedSentimentDetectionJobRequest,
    output: Schemas_StopTargetedSentimentDetectionJobResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorJobNotFoundException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const stopTrainingDocumentClassifierOperation = () =>
  ({
    name: "StopTrainingDocumentClassifier",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StopTrainingDocumentClassifier",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopTrainingDocumentClassifierRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopTrainingDocumentClassifierRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const stopTrainingEntityRecognizerOperation = () =>
  ({
    name: "StopTrainingEntityRecognizer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.StopTrainingEntityRecognizer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopTrainingEntityRecognizerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopTrainingEntityRecognizerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.TagResource",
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
      comprehendErrorConcurrentModificationException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTooManyTagsException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.UntagResource",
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
      comprehendErrorConcurrentModificationException,
      comprehendErrorInvalidRequestException,
      comprehendErrorTooManyTagKeysException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const updateEndpointOperation = () =>
  ({
    name: "UpdateEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.UpdateEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateEndpointRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateEndpointRequest,
    output: Schemas_UpdateEndpointResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorResourceInUseException,
      comprehendErrorResourceLimitExceededException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorResourceUnavailableException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

const updateFlywheelOperation = () =>
  ({
    name: "UpdateFlywheel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Comprehend_20171127.UpdateFlywheel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateFlywheelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateFlywheelRequest,
    output: Schemas_UpdateFlywheelResponse,
    errors: [
      comprehendErrorInvalidRequestException,
      comprehendErrorKmsKeyValidationException,
      comprehendErrorResourceNotFoundException,
      comprehendErrorTooManyRequestsException,
      comprehendErrorInternalServerException,
    ],
  }) as const;

/** Determines the dominant language of the input text for a batch of documents. For a list of languages that Amazon Comprehend can detect, see Amazon Comprehend Supported Languages. */
export const makeBatchDetectDominantLanguage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      batchDetectDominantLanguageOperation(),
    ),
  );

/** Inspects the text of a batch of documents for named entities and returns information about them. For more information about named entities, see Entities in the Comprehend Developer Guide. */
export const makeBatchDetectEntities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(batchDetectEntitiesOperation()),
  );

/** Detects the key noun phrases found in a batch of documents. */
export const makeBatchDetectKeyPhrases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(batchDetectKeyPhrasesOperation()),
  );

/** Inspects a batch of documents and returns an inference of the prevailing sentiment, POSITIVE, NEUTRAL, MIXED, or NEGATIVE, in each one. */
export const makeBatchDetectSentiment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(batchDetectSentimentOperation()),
  );

/** Inspects the text of a batch of documents for the syntax and part of speech of the words in the document and returns information about them. For more information, see Syntax in the Comprehend Developer Guide. */
export const makeBatchDetectSyntax = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(batchDetectSyntaxOperation()),
  );

/** Inspects a batch of documents and returns a sentiment analysis for each entity identified in the documents. */
export const makeBatchDetectTargetedSentiment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      batchDetectTargetedSentimentOperation(),
    ),
  );

/** Creates a classification request to analyze a single document in real-time. ClassifyDocument supports the following model types: */
export const makeClassifyDocument = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(classifyDocumentOperation()),
  );

/** Analyzes input text for the presence of personally identifiable information (PII) and returns the labels of identified PII entity types such as name, address, bank account number, or phone number. */
export const makeContainsPiiEntities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(containsPiiEntitiesOperation()),
  );

/** Creates a dataset to upload training or test data for a model associated with a flywheel. For more information about datasets, see Flywheel overview in the Amazon Comprehend Developer Guide. */
export const makeCreateDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(createDatasetOperation()),
  );

/** Creates a new document classifier that you can use to categorize documents. To create a classifier, you provide a set of training documents that are labeled with the categories that you want to use. For more information, see Training classifier models in the Comprehend Developer Guide. */
export const makeCreateDocumentClassifier = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(createDocumentClassifierOperation()),
  );

/** Creates a model-specific endpoint for synchronous inference for a previously trained custom model For information about endpoints, see Managing endpoints. */
export const makeCreateEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(createEndpointOperation()),
  );

/** Creates an entity recognizer using submitted files. After your CreateEntityRecognizer request is submitted, you can check job status using the DescribeEntityRecognizer API. */
export const makeCreateEntityRecognizer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(createEntityRecognizerOperation()),
  );

/** A flywheel is an Amazon Web Services resource that orchestrates the ongoing training of a model for custom classification or custom entity recognition. You can create a flywheel to start with an existing trained model, or Comprehend can create and train a new model. */
export const makeCreateFlywheel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(createFlywheelOperation()),
  );

/** Deletes a previously created document classifier Success means AWS accepted the request. */
export const makeDeleteDocumentClassifier = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(deleteDocumentClassifierOperation()),
  );

/** Deletes a model-specific endpoint for a previously-trained custom model. All endpoints must be deleted in order for the model to be deleted. For information about endpoints, see Managing endpoints. Success means AWS accepted the request. */
export const makeDeleteEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(deleteEndpointOperation()),
  );

/** Deletes an entity recognizer. Success means AWS accepted the request. */
export const makeDeleteEntityRecognizer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(deleteEntityRecognizerOperation()),
  );

/** Deletes a flywheel. When you delete the flywheel, Amazon Comprehend does not delete the data lake or the model associated with the flywheel. Success means AWS accepted the request. */
export const makeDeleteFlywheel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(deleteFlywheelOperation()),
  );

/** Deletes a resource-based policy that is attached to a custom model. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(deleteResourcePolicyOperation()),
  );

/** Returns information about the dataset that you specify. For more information about datasets, see Flywheel overview in the Amazon Comprehend Developer Guide. */
export const makeDescribeDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(describeDatasetOperation()),
  );

/** Gets the properties associated with a document classification job. Use this operation to get the status of a classification job. */
export const makeDescribeDocumentClassificationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      describeDocumentClassificationJobOperation(),
    ),
  );

/** Gets the properties associated with a document classifier. */
export const makeDescribeDocumentClassifier = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(describeDocumentClassifierOperation()),
  );

/** Gets the properties associated with a dominant language detection job. Use this operation to get the status of a detection job. */
export const makeDescribeDominantLanguageDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      describeDominantLanguageDetectionJobOperation(),
    ),
  );

/** Gets the properties associated with a specific endpoint. Use this operation to get the status of an endpoint. For information about endpoints, see Managing endpoints. */
export const makeDescribeEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(describeEndpointOperation()),
  );

/** Gets the properties associated with an entities detection job. Use this operation to get the status of a detection job. */
export const makeDescribeEntitiesDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      describeEntitiesDetectionJobOperation(),
    ),
  );

/** Provides details about an entity recognizer including status, S3 buckets containing training data, recognizer metadata, metrics, and so on. */
export const makeDescribeEntityRecognizer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(describeEntityRecognizerOperation()),
  );

/** Gets the status and details of an events detection job. */
export const makeDescribeEventsDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(describeEventsDetectionJobOperation()),
  );

/** Provides configuration information about the flywheel. For more information about flywheels, see Flywheel overview in the Amazon Comprehend Developer Guide. */
export const makeDescribeFlywheel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(describeFlywheelOperation()),
  );

/** Retrieve the configuration properties of a flywheel iteration. For more information about flywheels, see Flywheel overview in the Amazon Comprehend Developer Guide. */
export const makeDescribeFlywheelIteration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(describeFlywheelIterationOperation()),
  );

/** Gets the properties associated with a key phrases detection job. Use this operation to get the status of a detection job. */
export const makeDescribeKeyPhrasesDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      describeKeyPhrasesDetectionJobOperation(),
    ),
  );

/** Gets the properties associated with a PII entities detection job. For example, you can use this operation to get the job status. */
export const makeDescribePiiEntitiesDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      describePiiEntitiesDetectionJobOperation(),
    ),
  );

/** Gets the details of a resource-based policy that is attached to a custom model, including the JSON body of the policy. */
export const makeDescribeResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(describeResourcePolicyOperation()),
  );

/** Gets the properties associated with a sentiment detection job. Use this operation to get the status of a detection job. */
export const makeDescribeSentimentDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      describeSentimentDetectionJobOperation(),
    ),
  );

/** Gets the properties associated with a targeted sentiment detection job. Use this operation to get the status of the job. */
export const makeDescribeTargetedSentimentDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      describeTargetedSentimentDetectionJobOperation(),
    ),
  );

/** Gets the properties associated with a topic detection job. Use this operation to get the status of a detection job. */
export const makeDescribeTopicsDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(describeTopicsDetectionJobOperation()),
  );

/** Determines the dominant language of the input text. For a list of languages that Amazon Comprehend can detect, see Amazon Comprehend Supported Languages. */
export const makeDetectDominantLanguage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(detectDominantLanguageOperation()),
  );

/** Detects named entities in input text when you use the pre-trained model. Detects custom entities if you have a custom entity recognition model. */
export const makeDetectEntities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(detectEntitiesOperation()),
  );

/** Detects the key noun phrases found in the text. */
export const makeDetectKeyPhrases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(detectKeyPhrasesOperation()),
  );

/** Inspects the input text for entities that contain personally identifiable information (PII) and returns information about them. */
export const makeDetectPiiEntities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(detectPiiEntitiesOperation()),
  );

/** Inspects text and returns an inference of the prevailing sentiment (POSITIVE, NEUTRAL, MIXED, or NEGATIVE). */
export const makeDetectSentiment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(detectSentimentOperation()),
  );

/** Inspects text for syntax and the part of speech of words in the document. For more information, see Syntax in the Comprehend Developer Guide. */
export const makeDetectSyntax = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(detectSyntaxOperation()),
  );

/** Inspects the input text and returns a sentiment analysis for each entity identified in the text. */
export const makeDetectTargetedSentiment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(detectTargetedSentimentOperation()),
  );

/** Performs toxicity analysis on the list of text strings that you provide as input. The API response contains a results list that matches the size of the input list. For more information about toxicity detection, see Toxicity detection in the Amazon Comprehend Developer Guide. */
export const makeDetectToxicContent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(detectToxicContentOperation()),
  );

/** Creates a new custom model that replicates a source custom model that you import. The source model can be in your Amazon Web Services account or another one. */
export const makeImportModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(importModelOperation()),
  );

/** List the datasets that you have configured in this Region. For more information about datasets, see Flywheel overview in the Amazon Comprehend Developer Guide. This call returns one page. Use listDatasetsPages to read subsequent pages. */
export const makeListDatasets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(listDatasetsOperation()),
  );

/** Gets a list of the documentation classification jobs that you have submitted. This call returns one page. Use listDocumentClassificationJobsPages to read subsequent pages. */
export const makeListDocumentClassificationJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      listDocumentClassificationJobsOperation(),
    ),
  );

/** Gets a list of summaries of the document classifiers that you have created This call returns one page. Use listDocumentClassifierSummariesPages to read subsequent pages. */
export const makeListDocumentClassifierSummaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      listDocumentClassifierSummariesOperation(),
    ),
  );

/** Gets a list of the document classifiers that you have created. This call returns one page. Use listDocumentClassifiersPages to read subsequent pages. */
export const makeListDocumentClassifiers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(listDocumentClassifiersOperation()),
  );

/** Gets a list of the dominant language detection jobs that you have submitted. This call returns one page. Use listDominantLanguageDetectionJobsPages to read subsequent pages. */
export const makeListDominantLanguageDetectionJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      listDominantLanguageDetectionJobsOperation(),
    ),
  );

/** Gets a list of all existing endpoints that you've created. For information about endpoints, see Managing endpoints. This call returns one page. Use listEndpointsPages to read subsequent pages. */
export const makeListEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(listEndpointsOperation()),
  );

/** Gets a list of the entity detection jobs that you have submitted. This call returns one page. Use listEntitiesDetectionJobsPages to read subsequent pages. */
export const makeListEntitiesDetectionJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(listEntitiesDetectionJobsOperation()),
  );

/** Gets a list of summaries for the entity recognizers that you have created. This call returns one page. Use listEntityRecognizerSummariesPages to read subsequent pages. */
export const makeListEntityRecognizerSummaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      listEntityRecognizerSummariesOperation(),
    ),
  );

/** Gets a list of the properties of all entity recognizers that you created, including recognizers currently in training. Allows you to filter the list of recognizers based on criteria such as status and submission time. This call returns up to 500 entity recognizers in the list, with a default number of 100 recognizers in the list. This call returns one page. Use listEntityRecognizersPages to read subsequent pages. */
export const makeListEntityRecognizers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(listEntityRecognizersOperation()),
  );

/** Gets a list of the events detection jobs that you have submitted. This call returns one page. Use listEventsDetectionJobsPages to read subsequent pages. */
export const makeListEventsDetectionJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(listEventsDetectionJobsOperation()),
  );

/** Information about the history of a flywheel iteration. For more information about flywheels, see Flywheel overview in the Amazon Comprehend Developer Guide. This call returns one page. Use listFlywheelIterationHistoryPages to read subsequent pages. */
export const makeListFlywheelIterationHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      listFlywheelIterationHistoryOperation(),
    ),
  );

/** Gets a list of the flywheels that you have created. This call returns one page. Use listFlywheelsPages to read subsequent pages. */
export const makeListFlywheels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(listFlywheelsOperation()),
  );

/** Get a list of key phrase detection jobs that you have submitted. This call returns one page. Use listKeyPhrasesDetectionJobsPages to read subsequent pages. */
export const makeListKeyPhrasesDetectionJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      listKeyPhrasesDetectionJobsOperation(),
    ),
  );

/** Gets a list of the PII entity detection jobs that you have submitted. This call returns one page. Use listPiiEntitiesDetectionJobsPages to read subsequent pages. */
export const makeListPiiEntitiesDetectionJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      listPiiEntitiesDetectionJobsOperation(),
    ),
  );

/** Gets a list of sentiment detection jobs that you have submitted. This call returns one page. Use listSentimentDetectionJobsPages to read subsequent pages. */
export const makeListSentimentDetectionJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(listSentimentDetectionJobsOperation()),
  );

/** Lists all tags associated with a given Amazon Comprehend resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(listTagsForResourceOperation()),
  );

/** Gets a list of targeted sentiment detection jobs that you have submitted. This call returns one page. Use listTargetedSentimentDetectionJobsPages to read subsequent pages. */
export const makeListTargetedSentimentDetectionJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      listTargetedSentimentDetectionJobsOperation(),
    ),
  );

/** Gets a list of the topic detection jobs that you have submitted. This call returns one page. Use listTopicsDetectionJobsPages to read subsequent pages. */
export const makeListTopicsDetectionJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(listTopicsDetectionJobsOperation()),
  );

/** Attaches a resource-based policy to a custom model. You can use this policy to authorize an entity in another Amazon Web Services account to import the custom model, which replicates it in Amazon Comprehend in their account. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(putResourcePolicyOperation()),
  );

/** Starts an asynchronous document classification job using a custom classification model. Use the DescribeDocumentClassificationJob operation to track the progress of the job. */
export const makeStartDocumentClassificationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      startDocumentClassificationJobOperation(),
    ),
  );

/** Starts an asynchronous dominant language detection job for a collection of documents. Use the operation to track the status of a job. */
export const makeStartDominantLanguageDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      startDominantLanguageDetectionJobOperation(),
    ),
  );

/** Starts an asynchronous entity detection job for a collection of documents. Use the operation to track the status of a job. */
export const makeStartEntitiesDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(startEntitiesDetectionJobOperation()),
  );

/** Starts an asynchronous event detection job for a collection of documents. */
export const makeStartEventsDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(startEventsDetectionJobOperation()),
  );

/** Start the flywheel iteration.This operation uses any new datasets to train a new model version. For more information about flywheels, see Flywheel overview in the Amazon Comprehend Developer Guide. */
export const makeStartFlywheelIteration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(startFlywheelIterationOperation()),
  );

/** Starts an asynchronous key phrase detection job for a collection of documents. Use the operation to track the status of a job. */
export const makeStartKeyPhrasesDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      startKeyPhrasesDetectionJobOperation(),
    ),
  );

/** Starts an asynchronous PII entity detection job for a collection of documents. */
export const makeStartPiiEntitiesDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      startPiiEntitiesDetectionJobOperation(),
    ),
  );

/** Starts an asynchronous sentiment detection job for a collection of documents. Use the operation to track the status of a job. */
export const makeStartSentimentDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(startSentimentDetectionJobOperation()),
  );

/** Starts an asynchronous targeted sentiment detection job for a collection of documents. Use the DescribeTargetedSentimentDetectionJob operation to track the status of a job. */
export const makeStartTargetedSentimentDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      startTargetedSentimentDetectionJobOperation(),
    ),
  );

/** Starts an asynchronous topic detection job. Use the DescribeTopicDetectionJob operation to track the status of a job. */
export const makeStartTopicsDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(startTopicsDetectionJobOperation()),
  );

/** Stops a dominant language detection job in progress. */
export const makeStopDominantLanguageDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      stopDominantLanguageDetectionJobOperation(),
    ),
  );

/** Stops an entities detection job in progress. */
export const makeStopEntitiesDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(stopEntitiesDetectionJobOperation()),
  );

/** Stops an events detection job in progress. */
export const makeStopEventsDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(stopEventsDetectionJobOperation()),
  );

/** Stops a key phrases detection job in progress. */
export const makeStopKeyPhrasesDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(stopKeyPhrasesDetectionJobOperation()),
  );

/** Stops a PII entities detection job in progress. */
export const makeStopPiiEntitiesDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      stopPiiEntitiesDetectionJobOperation(),
    ),
  );

/** Stops a sentiment detection job in progress. */
export const makeStopSentimentDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(stopSentimentDetectionJobOperation()),
  );

/** Stops a targeted sentiment detection job in progress. */
export const makeStopTargetedSentimentDetectionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      stopTargetedSentimentDetectionJobOperation(),
    ),
  );

/** Stops a document classifier training job while in progress. Success means AWS accepted the request. */
export const makeStopTrainingDocumentClassifier = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      stopTrainingDocumentClassifierOperation(),
    ),
  );

/** Stops an entity recognizer training job while in progress. Success means AWS accepted the request. */
export const makeStopTrainingEntityRecognizer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(
      stopTrainingEntityRecognizerOperation(),
    ),
  );

/** Associates a specific tag with an Amazon Comprehend resource. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(tagResourceOperation()),
  );

/** Removes a specific tag associated with an Amazon Comprehend resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(untagResourceOperation()),
  );

/** Updates information about the specified endpoint. For information about endpoints, see Managing endpoints. */
export const makeUpdateEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(updateEndpointOperation()),
  );

/** Update the configuration information for an existing flywheel. */
export const makeUpdateFlywheel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(comprehendService)(updateFlywheelOperation()),
  );

/** The makeComprehendClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeComprehendClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(comprehendService);
    const bindOperationPages = aws.bindOperationPages(comprehendService);
    const listDatasetsOperationDefinition = listDatasetsOperation();
    const listDocumentClassificationJobsOperationDefinition =
      listDocumentClassificationJobsOperation();
    const listDocumentClassifierSummariesOperationDefinition =
      listDocumentClassifierSummariesOperation();
    const listDocumentClassifiersOperationDefinition =
      listDocumentClassifiersOperation();
    const listDominantLanguageDetectionJobsOperationDefinition =
      listDominantLanguageDetectionJobsOperation();
    const listEndpointsOperationDefinition = listEndpointsOperation();
    const listEntitiesDetectionJobsOperationDefinition =
      listEntitiesDetectionJobsOperation();
    const listEntityRecognizerSummariesOperationDefinition =
      listEntityRecognizerSummariesOperation();
    const listEntityRecognizersOperationDefinition =
      listEntityRecognizersOperation();
    const listEventsDetectionJobsOperationDefinition =
      listEventsDetectionJobsOperation();
    const listFlywheelIterationHistoryOperationDefinition =
      listFlywheelIterationHistoryOperation();
    const listFlywheelsOperationDefinition = listFlywheelsOperation();
    const listKeyPhrasesDetectionJobsOperationDefinition =
      listKeyPhrasesDetectionJobsOperation();
    const listPiiEntitiesDetectionJobsOperationDefinition =
      listPiiEntitiesDetectionJobsOperation();
    const listSentimentDetectionJobsOperationDefinition =
      listSentimentDetectionJobsOperation();
    const listTargetedSentimentDetectionJobsOperationDefinition =
      listTargetedSentimentDetectionJobsOperation();
    const listTopicsDetectionJobsOperationDefinition =
      listTopicsDetectionJobsOperation();
    return {
      /** Determines the dominant language of the input text for a batch of documents. For a list of languages that Amazon Comprehend can detect, see Amazon Comprehend Supported Languages. */
      batchDetectDominantLanguage: bindOperation(
        batchDetectDominantLanguageOperation(),
      ),
      /** Inspects the text of a batch of documents for named entities and returns information about them. For more information about named entities, see Entities in the Comprehend Developer Guide. */
      batchDetectEntities: bindOperation(batchDetectEntitiesOperation()),
      /** Detects the key noun phrases found in a batch of documents. */
      batchDetectKeyPhrases: bindOperation(batchDetectKeyPhrasesOperation()),
      /** Inspects a batch of documents and returns an inference of the prevailing sentiment, POSITIVE, NEUTRAL, MIXED, or NEGATIVE, in each one. */
      batchDetectSentiment: bindOperation(batchDetectSentimentOperation()),
      /** Inspects the text of a batch of documents for the syntax and part of speech of the words in the document and returns information about them. For more information, see Syntax in the Comprehend Developer Guide. */
      batchDetectSyntax: bindOperation(batchDetectSyntaxOperation()),
      /** Inspects a batch of documents and returns a sentiment analysis for each entity identified in the documents. */
      batchDetectTargetedSentiment: bindOperation(
        batchDetectTargetedSentimentOperation(),
      ),
      /** Creates a classification request to analyze a single document in real-time. ClassifyDocument supports the following model types: */
      classifyDocument: bindOperation(classifyDocumentOperation()),
      /** Analyzes input text for the presence of personally identifiable information (PII) and returns the labels of identified PII entity types such as name, address, bank account number, or phone number. */
      containsPiiEntities: bindOperation(containsPiiEntitiesOperation()),
      /** Creates a dataset to upload training or test data for a model associated with a flywheel. For more information about datasets, see Flywheel overview in the Amazon Comprehend Developer Guide. */
      createDataset: bindOperation(createDatasetOperation()),
      /** Creates a new document classifier that you can use to categorize documents. To create a classifier, you provide a set of training documents that are labeled with the categories that you want to use. For more information, see Training classifier models in the Comprehend Developer Guide. */
      createDocumentClassifier: bindOperation(
        createDocumentClassifierOperation(),
      ),
      /** Creates a model-specific endpoint for synchronous inference for a previously trained custom model For information about endpoints, see Managing endpoints. */
      createEndpoint: bindOperation(createEndpointOperation()),
      /** Creates an entity recognizer using submitted files. After your CreateEntityRecognizer request is submitted, you can check job status using the DescribeEntityRecognizer API. */
      createEntityRecognizer: bindOperation(createEntityRecognizerOperation()),
      /** A flywheel is an Amazon Web Services resource that orchestrates the ongoing training of a model for custom classification or custom entity recognition. You can create a flywheel to start with an existing trained model, or Comprehend can create and train a new model. */
      createFlywheel: bindOperation(createFlywheelOperation()),
      /** Deletes a previously created document classifier Success means AWS accepted the request. */
      deleteDocumentClassifier: bindOperation(
        deleteDocumentClassifierOperation(),
      ),
      /** Deletes a model-specific endpoint for a previously-trained custom model. All endpoints must be deleted in order for the model to be deleted. For information about endpoints, see Managing endpoints. Success means AWS accepted the request. */
      deleteEndpoint: bindOperation(deleteEndpointOperation()),
      /** Deletes an entity recognizer. Success means AWS accepted the request. */
      deleteEntityRecognizer: bindOperation(deleteEntityRecognizerOperation()),
      /** Deletes a flywheel. When you delete the flywheel, Amazon Comprehend does not delete the data lake or the model associated with the flywheel. Success means AWS accepted the request. */
      deleteFlywheel: bindOperation(deleteFlywheelOperation()),
      /** Deletes a resource-based policy that is attached to a custom model. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Returns information about the dataset that you specify. For more information about datasets, see Flywheel overview in the Amazon Comprehend Developer Guide. */
      describeDataset: bindOperation(describeDatasetOperation()),
      /** Gets the properties associated with a document classification job. Use this operation to get the status of a classification job. */
      describeDocumentClassificationJob: bindOperation(
        describeDocumentClassificationJobOperation(),
      ),
      /** Gets the properties associated with a document classifier. */
      describeDocumentClassifier: bindOperation(
        describeDocumentClassifierOperation(),
      ),
      /** Gets the properties associated with a dominant language detection job. Use this operation to get the status of a detection job. */
      describeDominantLanguageDetectionJob: bindOperation(
        describeDominantLanguageDetectionJobOperation(),
      ),
      /** Gets the properties associated with a specific endpoint. Use this operation to get the status of an endpoint. For information about endpoints, see Managing endpoints. */
      describeEndpoint: bindOperation(describeEndpointOperation()),
      /** Gets the properties associated with an entities detection job. Use this operation to get the status of a detection job. */
      describeEntitiesDetectionJob: bindOperation(
        describeEntitiesDetectionJobOperation(),
      ),
      /** Provides details about an entity recognizer including status, S3 buckets containing training data, recognizer metadata, metrics, and so on. */
      describeEntityRecognizer: bindOperation(
        describeEntityRecognizerOperation(),
      ),
      /** Gets the status and details of an events detection job. */
      describeEventsDetectionJob: bindOperation(
        describeEventsDetectionJobOperation(),
      ),
      /** Provides configuration information about the flywheel. For more information about flywheels, see Flywheel overview in the Amazon Comprehend Developer Guide. */
      describeFlywheel: bindOperation(describeFlywheelOperation()),
      /** Retrieve the configuration properties of a flywheel iteration. For more information about flywheels, see Flywheel overview in the Amazon Comprehend Developer Guide. */
      describeFlywheelIteration: bindOperation(
        describeFlywheelIterationOperation(),
      ),
      /** Gets the properties associated with a key phrases detection job. Use this operation to get the status of a detection job. */
      describeKeyPhrasesDetectionJob: bindOperation(
        describeKeyPhrasesDetectionJobOperation(),
      ),
      /** Gets the properties associated with a PII entities detection job. For example, you can use this operation to get the job status. */
      describePiiEntitiesDetectionJob: bindOperation(
        describePiiEntitiesDetectionJobOperation(),
      ),
      /** Gets the details of a resource-based policy that is attached to a custom model, including the JSON body of the policy. */
      describeResourcePolicy: bindOperation(describeResourcePolicyOperation()),
      /** Gets the properties associated with a sentiment detection job. Use this operation to get the status of a detection job. */
      describeSentimentDetectionJob: bindOperation(
        describeSentimentDetectionJobOperation(),
      ),
      /** Gets the properties associated with a targeted sentiment detection job. Use this operation to get the status of the job. */
      describeTargetedSentimentDetectionJob: bindOperation(
        describeTargetedSentimentDetectionJobOperation(),
      ),
      /** Gets the properties associated with a topic detection job. Use this operation to get the status of a detection job. */
      describeTopicsDetectionJob: bindOperation(
        describeTopicsDetectionJobOperation(),
      ),
      /** Determines the dominant language of the input text. For a list of languages that Amazon Comprehend can detect, see Amazon Comprehend Supported Languages. */
      detectDominantLanguage: bindOperation(detectDominantLanguageOperation()),
      /** Detects named entities in input text when you use the pre-trained model. Detects custom entities if you have a custom entity recognition model. */
      detectEntities: bindOperation(detectEntitiesOperation()),
      /** Detects the key noun phrases found in the text. */
      detectKeyPhrases: bindOperation(detectKeyPhrasesOperation()),
      /** Inspects the input text for entities that contain personally identifiable information (PII) and returns information about them. */
      detectPiiEntities: bindOperation(detectPiiEntitiesOperation()),
      /** Inspects text and returns an inference of the prevailing sentiment (POSITIVE, NEUTRAL, MIXED, or NEGATIVE). */
      detectSentiment: bindOperation(detectSentimentOperation()),
      /** Inspects text for syntax and the part of speech of words in the document. For more information, see Syntax in the Comprehend Developer Guide. */
      detectSyntax: bindOperation(detectSyntaxOperation()),
      /** Inspects the input text and returns a sentiment analysis for each entity identified in the text. */
      detectTargetedSentiment: bindOperation(
        detectTargetedSentimentOperation(),
      ),
      /** Performs toxicity analysis on the list of text strings that you provide as input. The API response contains a results list that matches the size of the input list. For more information about toxicity detection, see Toxicity detection in the Amazon Comprehend Developer Guide. */
      detectToxicContent: bindOperation(detectToxicContentOperation()),
      /** Creates a new custom model that replicates a source custom model that you import. The source model can be in your Amazon Web Services account or another one. */
      importModel: bindOperation(importModelOperation()),
      /** List the datasets that you have configured in this Region. For more information about datasets, see Flywheel overview in the Amazon Comprehend Developer Guide. This call returns one page. Use listDatasetsPages to read subsequent pages. */
      listDatasets: bindOperation(listDatasetsOperationDefinition),
      /** Gets a list of the documentation classification jobs that you have submitted. This call returns one page. Use listDocumentClassificationJobsPages to read subsequent pages. */
      listDocumentClassificationJobs: bindOperation(
        listDocumentClassificationJobsOperationDefinition,
      ),
      /** Gets a list of summaries of the document classifiers that you have created This call returns one page. Use listDocumentClassifierSummariesPages to read subsequent pages. */
      listDocumentClassifierSummaries: bindOperation(
        listDocumentClassifierSummariesOperationDefinition,
      ),
      /** Gets a list of the document classifiers that you have created. This call returns one page. Use listDocumentClassifiersPages to read subsequent pages. */
      listDocumentClassifiers: bindOperation(
        listDocumentClassifiersOperationDefinition,
      ),
      /** Gets a list of the dominant language detection jobs that you have submitted. This call returns one page. Use listDominantLanguageDetectionJobsPages to read subsequent pages. */
      listDominantLanguageDetectionJobs: bindOperation(
        listDominantLanguageDetectionJobsOperationDefinition,
      ),
      /** Gets a list of all existing endpoints that you've created. For information about endpoints, see Managing endpoints. This call returns one page. Use listEndpointsPages to read subsequent pages. */
      listEndpoints: bindOperation(listEndpointsOperationDefinition),
      /** Gets a list of the entity detection jobs that you have submitted. This call returns one page. Use listEntitiesDetectionJobsPages to read subsequent pages. */
      listEntitiesDetectionJobs: bindOperation(
        listEntitiesDetectionJobsOperationDefinition,
      ),
      /** Gets a list of summaries for the entity recognizers that you have created. This call returns one page. Use listEntityRecognizerSummariesPages to read subsequent pages. */
      listEntityRecognizerSummaries: bindOperation(
        listEntityRecognizerSummariesOperationDefinition,
      ),
      /** Gets a list of the properties of all entity recognizers that you created, including recognizers currently in training. Allows you to filter the list of recognizers based on criteria such as status and submission time. This call returns up to 500 entity recognizers in the list, with a default number of 100 recognizers in the list. This call returns one page. Use listEntityRecognizersPages to read subsequent pages. */
      listEntityRecognizers: bindOperation(
        listEntityRecognizersOperationDefinition,
      ),
      /** Gets a list of the events detection jobs that you have submitted. This call returns one page. Use listEventsDetectionJobsPages to read subsequent pages. */
      listEventsDetectionJobs: bindOperation(
        listEventsDetectionJobsOperationDefinition,
      ),
      /** Information about the history of a flywheel iteration. For more information about flywheels, see Flywheel overview in the Amazon Comprehend Developer Guide. This call returns one page. Use listFlywheelIterationHistoryPages to read subsequent pages. */
      listFlywheelIterationHistory: bindOperation(
        listFlywheelIterationHistoryOperationDefinition,
      ),
      /** Gets a list of the flywheels that you have created. This call returns one page. Use listFlywheelsPages to read subsequent pages. */
      listFlywheels: bindOperation(listFlywheelsOperationDefinition),
      /** Get a list of key phrase detection jobs that you have submitted. This call returns one page. Use listKeyPhrasesDetectionJobsPages to read subsequent pages. */
      listKeyPhrasesDetectionJobs: bindOperation(
        listKeyPhrasesDetectionJobsOperationDefinition,
      ),
      /** Gets a list of the PII entity detection jobs that you have submitted. This call returns one page. Use listPiiEntitiesDetectionJobsPages to read subsequent pages. */
      listPiiEntitiesDetectionJobs: bindOperation(
        listPiiEntitiesDetectionJobsOperationDefinition,
      ),
      /** Gets a list of sentiment detection jobs that you have submitted. This call returns one page. Use listSentimentDetectionJobsPages to read subsequent pages. */
      listSentimentDetectionJobs: bindOperation(
        listSentimentDetectionJobsOperationDefinition,
      ),
      /** Lists all tags associated with a given Amazon Comprehend resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Gets a list of targeted sentiment detection jobs that you have submitted. This call returns one page. Use listTargetedSentimentDetectionJobsPages to read subsequent pages. */
      listTargetedSentimentDetectionJobs: bindOperation(
        listTargetedSentimentDetectionJobsOperationDefinition,
      ),
      /** Gets a list of the topic detection jobs that you have submitted. This call returns one page. Use listTopicsDetectionJobsPages to read subsequent pages. */
      listTopicsDetectionJobs: bindOperation(
        listTopicsDetectionJobsOperationDefinition,
      ),
      /** Attaches a resource-based policy to a custom model. You can use this policy to authorize an entity in another Amazon Web Services account to import the custom model, which replicates it in Amazon Comprehend in their account. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Starts an asynchronous document classification job using a custom classification model. Use the DescribeDocumentClassificationJob operation to track the progress of the job. */
      startDocumentClassificationJob: bindOperation(
        startDocumentClassificationJobOperation(),
      ),
      /** Starts an asynchronous dominant language detection job for a collection of documents. Use the operation to track the status of a job. */
      startDominantLanguageDetectionJob: bindOperation(
        startDominantLanguageDetectionJobOperation(),
      ),
      /** Starts an asynchronous entity detection job for a collection of documents. Use the operation to track the status of a job. */
      startEntitiesDetectionJob: bindOperation(
        startEntitiesDetectionJobOperation(),
      ),
      /** Starts an asynchronous event detection job for a collection of documents. */
      startEventsDetectionJob: bindOperation(
        startEventsDetectionJobOperation(),
      ),
      /** Start the flywheel iteration.This operation uses any new datasets to train a new model version. For more information about flywheels, see Flywheel overview in the Amazon Comprehend Developer Guide. */
      startFlywheelIteration: bindOperation(startFlywheelIterationOperation()),
      /** Starts an asynchronous key phrase detection job for a collection of documents. Use the operation to track the status of a job. */
      startKeyPhrasesDetectionJob: bindOperation(
        startKeyPhrasesDetectionJobOperation(),
      ),
      /** Starts an asynchronous PII entity detection job for a collection of documents. */
      startPiiEntitiesDetectionJob: bindOperation(
        startPiiEntitiesDetectionJobOperation(),
      ),
      /** Starts an asynchronous sentiment detection job for a collection of documents. Use the operation to track the status of a job. */
      startSentimentDetectionJob: bindOperation(
        startSentimentDetectionJobOperation(),
      ),
      /** Starts an asynchronous targeted sentiment detection job for a collection of documents. Use the DescribeTargetedSentimentDetectionJob operation to track the status of a job. */
      startTargetedSentimentDetectionJob: bindOperation(
        startTargetedSentimentDetectionJobOperation(),
      ),
      /** Starts an asynchronous topic detection job. Use the DescribeTopicDetectionJob operation to track the status of a job. */
      startTopicsDetectionJob: bindOperation(
        startTopicsDetectionJobOperation(),
      ),
      /** Stops a dominant language detection job in progress. */
      stopDominantLanguageDetectionJob: bindOperation(
        stopDominantLanguageDetectionJobOperation(),
      ),
      /** Stops an entities detection job in progress. */
      stopEntitiesDetectionJob: bindOperation(
        stopEntitiesDetectionJobOperation(),
      ),
      /** Stops an events detection job in progress. */
      stopEventsDetectionJob: bindOperation(stopEventsDetectionJobOperation()),
      /** Stops a key phrases detection job in progress. */
      stopKeyPhrasesDetectionJob: bindOperation(
        stopKeyPhrasesDetectionJobOperation(),
      ),
      /** Stops a PII entities detection job in progress. */
      stopPiiEntitiesDetectionJob: bindOperation(
        stopPiiEntitiesDetectionJobOperation(),
      ),
      /** Stops a sentiment detection job in progress. */
      stopSentimentDetectionJob: bindOperation(
        stopSentimentDetectionJobOperation(),
      ),
      /** Stops a targeted sentiment detection job in progress. */
      stopTargetedSentimentDetectionJob: bindOperation(
        stopTargetedSentimentDetectionJobOperation(),
      ),
      /** Stops a document classifier training job while in progress. Success means AWS accepted the request. */
      stopTrainingDocumentClassifier: bindOperation(
        stopTrainingDocumentClassifierOperation(),
      ),
      /** Stops an entity recognizer training job while in progress. Success means AWS accepted the request. */
      stopTrainingEntityRecognizer: bindOperation(
        stopTrainingEntityRecognizerOperation(),
      ),
      /** Associates a specific tag with an Amazon Comprehend resource. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Comprehend. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a specific tag associated with an Amazon Comprehend resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates information about the specified endpoint. For information about endpoints, see Managing endpoints. */
      updateEndpoint: bindOperation(updateEndpointOperation()),
      /** Update the configuration information for an existing flywheel. */
      updateFlywheel: bindOperation(updateFlywheelOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatasetsPages: bindOperationPages(listDatasetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDocumentClassificationJobsPages: bindOperationPages(
        listDocumentClassificationJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDocumentClassifierSummariesPages: bindOperationPages(
        listDocumentClassifierSummariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDocumentClassifiersPages: bindOperationPages(
        listDocumentClassifiersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDominantLanguageDetectionJobsPages: bindOperationPages(
        listDominantLanguageDetectionJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEndpointsPages: bindOperationPages(listEndpointsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEntitiesDetectionJobsPages: bindOperationPages(
        listEntitiesDetectionJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEntityRecognizerSummariesPages: bindOperationPages(
        listEntityRecognizerSummariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEntityRecognizersPages: bindOperationPages(
        listEntityRecognizersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventsDetectionJobsPages: bindOperationPages(
        listEventsDetectionJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFlywheelIterationHistoryPages: bindOperationPages(
        listFlywheelIterationHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFlywheelsPages: bindOperationPages(listFlywheelsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listKeyPhrasesDetectionJobsPages: bindOperationPages(
        listKeyPhrasesDetectionJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPiiEntitiesDetectionJobsPages: bindOperationPages(
        listPiiEntitiesDetectionJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSentimentDetectionJobsPages: bindOperationPages(
        listSentimentDetectionJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTargetedSentimentDetectionJobsPages: bindOperationPages(
        listTargetedSentimentDetectionJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTopicsDetectionJobsPages: bindOperationPages(
        listTopicsDetectionJobsOperationDefinition,
      ),
    };
  },
);
