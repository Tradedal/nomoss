import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  ConflictException as Schemas_ConflictException,
  CreateParallelDataRequest as Schemas_CreateParallelDataRequest,
  CreateParallelDataResponse as Schemas_CreateParallelDataResponse,
  DeleteParallelDataRequest as Schemas_DeleteParallelDataRequest,
  DeleteParallelDataResponse as Schemas_DeleteParallelDataResponse,
  DeleteTerminologyRequest as Schemas_DeleteTerminologyRequest,
  DescribeTextTranslationJobRequest as Schemas_DescribeTextTranslationJobRequest,
  DescribeTextTranslationJobResponse as Schemas_DescribeTextTranslationJobResponse,
  DetectedLanguageLowConfidenceException as Schemas_DetectedLanguageLowConfidenceException,
  GetParallelDataRequest as Schemas_GetParallelDataRequest,
  GetParallelDataResponse as Schemas_GetParallelDataResponse,
  GetTerminologyRequest as Schemas_GetTerminologyRequest,
  GetTerminologyResponse as Schemas_GetTerminologyResponse,
  ImportTerminologyRequest as Schemas_ImportTerminologyRequest,
  ImportTerminologyResponse as Schemas_ImportTerminologyResponse,
  InternalServerException as Schemas_InternalServerException,
  InvalidFilterException as Schemas_InvalidFilterException,
  InvalidParameterValueException as Schemas_InvalidParameterValueException,
  InvalidRequestException as Schemas_InvalidRequestException,
  LimitExceededException as Schemas_LimitExceededException,
  ListLanguagesRequest as Schemas_ListLanguagesRequest,
  ListLanguagesResponse as Schemas_ListLanguagesResponse,
  ListParallelDataRequest as Schemas_ListParallelDataRequest,
  ListParallelDataResponse as Schemas_ListParallelDataResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListTerminologiesRequest as Schemas_ListTerminologiesRequest,
  ListTerminologiesResponse as Schemas_ListTerminologiesResponse,
  ListTextTranslationJobsRequest as Schemas_ListTextTranslationJobsRequest,
  ListTextTranslationJobsResponse as Schemas_ListTextTranslationJobsResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StartTextTranslationJobRequest as Schemas_StartTextTranslationJobRequest,
  StartTextTranslationJobResponse as Schemas_StartTextTranslationJobResponse,
  StopTextTranslationJobRequest as Schemas_StopTextTranslationJobRequest,
  StopTextTranslationJobResponse as Schemas_StopTextTranslationJobResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  TextSizeLimitExceededException as Schemas_TextSizeLimitExceededException,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  TooManyTagsException as Schemas_TooManyTagsException,
  TranslateDocumentRequest as Schemas_TranslateDocumentRequest,
  TranslateDocumentResponse as Schemas_TranslateDocumentResponse,
  TranslateTextRequest as Schemas_TranslateTextRequest,
  TranslateTextResponse as Schemas_TranslateTextResponse,
  UnsupportedDisplayLanguageCodeException as Schemas_UnsupportedDisplayLanguageCodeException,
  UnsupportedLanguagePairException as Schemas_UnsupportedLanguagePairException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateParallelDataRequest as Schemas_UpdateParallelDataRequest,
  UpdateParallelDataResponse as Schemas_UpdateParallelDataResponse,
} from "./schemas.js";

export const translateService: AwsServiceDefinition = {
  service: "com.amazonaws.translate#AWSShineFrontendService_20170701",
  version: "2017-07-01",
  protocol: "awsJson1_1",
  signingName: "translate",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://translate.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://translate.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://translate.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://translate.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://translate.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://translate.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://translate-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://translate-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://translate-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://translate-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://translate-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://translate-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://translate.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://translate.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://translate.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://translate.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://translate.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://translate.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://translate-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://translate-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://translate-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://translate-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://translate-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://translate-fips.{region}.api.amazonwebservices.eu",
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

const translateErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  retryable: null,
  schema: Schemas_InvalidParameterValueException,
};

const translateErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const translateErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const translateErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const translateErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas_ConcurrentModificationException,
};

const translateErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const translateErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const translateErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const translateErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const translateErrorUnsupportedDisplayLanguageCodeException = {
  name: "UnsupportedDisplayLanguageCodeException",
  retryable: null,
  schema: Schemas_UnsupportedDisplayLanguageCodeException,
};

const translateErrorInvalidFilterException = {
  name: "InvalidFilterException",
  retryable: null,
  schema: Schemas_InvalidFilterException,
};

const translateErrorUnsupportedLanguagePairException = {
  name: "UnsupportedLanguagePairException",
  retryable: null,
  schema: Schemas_UnsupportedLanguagePairException,
};

const translateErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const translateErrorDetectedLanguageLowConfidenceException = {
  name: "DetectedLanguageLowConfidenceException",
  retryable: null,
  schema: Schemas_DetectedLanguageLowConfidenceException,
};

const translateErrorTextSizeLimitExceededException = {
  name: "TextSizeLimitExceededException",
  retryable: null,
  schema: Schemas_TextSizeLimitExceededException,
};

const createParallelDataOperation = () =>
  ({
    name: "CreateParallelData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShineFrontendService_20170701.CreateParallelData",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateParallelDataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateParallelDataRequest,
    output: Schemas_CreateParallelDataResponse,
    errors: [
      translateErrorInvalidParameterValueException,
      translateErrorInvalidRequestException,
      translateErrorLimitExceededException,
      translateErrorTooManyTagsException,
      translateErrorConcurrentModificationException,
      translateErrorConflictException,
      translateErrorTooManyRequestsException,
      translateErrorInternalServerException,
    ],
  }) as const;

const deleteParallelDataOperation = () =>
  ({
    name: "DeleteParallelData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShineFrontendService_20170701.DeleteParallelData",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteParallelDataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteParallelDataRequest,
    output: Schemas_DeleteParallelDataResponse,
    errors: [
      translateErrorResourceNotFoundException,
      translateErrorConcurrentModificationException,
      translateErrorTooManyRequestsException,
      translateErrorInternalServerException,
    ],
  }) as const;

const deleteTerminologyOperation = () =>
  ({
    name: "DeleteTerminology",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShineFrontendService_20170701.DeleteTerminology",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteTerminologyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteTerminologyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      translateErrorInvalidParameterValueException,
      translateErrorResourceNotFoundException,
      translateErrorTooManyRequestsException,
      translateErrorInternalServerException,
    ],
  }) as const;

const describeTextTranslationJobOperation = () =>
  ({
    name: "DescribeTextTranslationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSShineFrontendService_20170701.DescribeTextTranslationJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeTextTranslationJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeTextTranslationJobRequest,
    output: Schemas_DescribeTextTranslationJobResponse,
    errors: [
      translateErrorResourceNotFoundException,
      translateErrorTooManyRequestsException,
      translateErrorInternalServerException,
    ],
  }) as const;

const getParallelDataOperation = () =>
  ({
    name: "GetParallelData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShineFrontendService_20170701.GetParallelData",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetParallelDataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetParallelDataRequest,
    output: Schemas_GetParallelDataResponse,
    errors: [
      translateErrorInvalidParameterValueException,
      translateErrorResourceNotFoundException,
      translateErrorTooManyRequestsException,
      translateErrorInternalServerException,
    ],
  }) as const;

const getTerminologyOperation = () =>
  ({
    name: "GetTerminology",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShineFrontendService_20170701.GetTerminology",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetTerminologyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetTerminologyRequest,
    output: Schemas_GetTerminologyResponse,
    errors: [
      translateErrorInvalidParameterValueException,
      translateErrorResourceNotFoundException,
      translateErrorTooManyRequestsException,
      translateErrorInternalServerException,
    ],
  }) as const;

const importTerminologyOperation = () =>
  ({
    name: "ImportTerminology",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShineFrontendService_20170701.ImportTerminology",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ImportTerminologyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ImportTerminologyRequest,
    output: Schemas_ImportTerminologyResponse,
    errors: [
      translateErrorInvalidParameterValueException,
      translateErrorLimitExceededException,
      translateErrorTooManyTagsException,
      translateErrorConcurrentModificationException,
      translateErrorTooManyRequestsException,
      translateErrorInternalServerException,
    ],
  }) as const;

const listLanguagesOperation = () =>
  ({
    name: "ListLanguages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShineFrontendService_20170701.ListLanguages",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListLanguagesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLanguagesRequest,
    output: Schemas_ListLanguagesResponse,
    errors: [
      translateErrorInvalidParameterValueException,
      translateErrorUnsupportedDisplayLanguageCodeException,
      translateErrorTooManyRequestsException,
      translateErrorInternalServerException,
    ],
  }) as const;

const listParallelDataOperation = () =>
  ({
    name: "ListParallelData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShineFrontendService_20170701.ListParallelData",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListParallelDataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListParallelDataRequest,
    output: Schemas_ListParallelDataResponse,
    errors: [
      translateErrorInvalidParameterValueException,
      translateErrorTooManyRequestsException,
      translateErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShineFrontendService_20170701.ListTagsForResource",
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
      translateErrorInvalidParameterValueException,
      translateErrorResourceNotFoundException,
      translateErrorInternalServerException,
    ],
  }) as const;

const listTerminologiesOperation = () =>
  ({
    name: "ListTerminologies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShineFrontendService_20170701.ListTerminologies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListTerminologiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTerminologiesRequest,
    output: Schemas_ListTerminologiesResponse,
    errors: [
      translateErrorInvalidParameterValueException,
      translateErrorTooManyRequestsException,
      translateErrorInternalServerException,
    ],
  }) as const;

const listTextTranslationJobsOperation = () =>
  ({
    name: "ListTextTranslationJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSShineFrontendService_20170701.ListTextTranslationJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListTextTranslationJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTextTranslationJobsRequest,
    output: Schemas_ListTextTranslationJobsResponse,
    errors: [
      translateErrorInvalidFilterException,
      translateErrorInvalidRequestException,
      translateErrorTooManyRequestsException,
      translateErrorInternalServerException,
    ],
  }) as const;

const startTextTranslationJobOperation = () =>
  ({
    name: "StartTextTranslationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSShineFrontendService_20170701.StartTextTranslationJob",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_StartTextTranslationJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartTextTranslationJobRequest,
    output: Schemas_StartTextTranslationJobResponse,
    errors: [
      translateErrorInvalidParameterValueException,
      translateErrorInvalidRequestException,
      translateErrorUnsupportedLanguagePairException,
      translateErrorResourceNotFoundException,
      translateErrorTooManyRequestsException,
      translateErrorInternalServerException,
    ],
  }) as const;

const stopTextTranslationJobOperation = () =>
  ({
    name: "StopTextTranslationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShineFrontendService_20170701.StopTextTranslationJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopTextTranslationJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopTextTranslationJobRequest,
    output: Schemas_StopTextTranslationJobResponse,
    errors: [
      translateErrorResourceNotFoundException,
      translateErrorTooManyRequestsException,
      translateErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShineFrontendService_20170701.TagResource",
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
      translateErrorInvalidParameterValueException,
      translateErrorTooManyTagsException,
      translateErrorResourceNotFoundException,
      translateErrorConcurrentModificationException,
      translateErrorInternalServerException,
    ],
  }) as const;

const translateDocumentOperation = () =>
  ({
    name: "TranslateDocument",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShineFrontendService_20170701.TranslateDocument",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TranslateDocumentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TranslateDocumentRequest,
    output: Schemas_TranslateDocumentResponse,
    errors: [
      translateErrorInvalidRequestException,
      translateErrorLimitExceededException,
      translateErrorUnsupportedLanguagePairException,
      translateErrorResourceNotFoundException,
      translateErrorTooManyRequestsException,
      translateErrorInternalServerException,
      translateErrorServiceUnavailableException,
    ],
  }) as const;

const translateTextOperation = () =>
  ({
    name: "TranslateText",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShineFrontendService_20170701.TranslateText",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TranslateTextRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TranslateTextRequest,
    output: Schemas_TranslateTextResponse,
    errors: [
      translateErrorDetectedLanguageLowConfidenceException,
      translateErrorInvalidRequestException,
      translateErrorTextSizeLimitExceededException,
      translateErrorUnsupportedLanguagePairException,
      translateErrorResourceNotFoundException,
      translateErrorTooManyRequestsException,
      translateErrorInternalServerException,
      translateErrorServiceUnavailableException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShineFrontendService_20170701.UntagResource",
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
      translateErrorInvalidParameterValueException,
      translateErrorResourceNotFoundException,
      translateErrorConcurrentModificationException,
      translateErrorInternalServerException,
    ],
  }) as const;

const updateParallelDataOperation = () =>
  ({
    name: "UpdateParallelData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSShineFrontendService_20170701.UpdateParallelData",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_UpdateParallelDataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateParallelDataRequest,
    output: Schemas_UpdateParallelDataResponse,
    errors: [
      translateErrorInvalidParameterValueException,
      translateErrorInvalidRequestException,
      translateErrorLimitExceededException,
      translateErrorResourceNotFoundException,
      translateErrorConcurrentModificationException,
      translateErrorConflictException,
      translateErrorTooManyRequestsException,
      translateErrorInternalServerException,
    ],
  }) as const;

/** Creates a parallel data resource in Amazon Translate by importing an input file from Amazon S3. Parallel data files contain examples that show how you want segments of text to be translated. By adding parallel data, you can influence the style, tone, and word choice in your translation output. */
export const makeCreateParallelData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(createParallelDataOperation()),
  );

/** Deletes a parallel data resource in Amazon Translate. */
export const makeDeleteParallelData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(deleteParallelDataOperation()),
  );

/** A synchronous action that deletes a custom terminology. Success means AWS accepted the request. */
export const makeDeleteTerminology = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(deleteTerminologyOperation()),
  );

/** Gets the properties associated with an asynchronous batch translation job including name, ID, status, source and target languages, input/output S3 buckets, and so on. */
export const makeDescribeTextTranslationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(describeTextTranslationJobOperation()),
  );

/** Provides information about a parallel data resource. */
export const makeGetParallelData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(getParallelDataOperation()),
  );

/** Retrieves a custom terminology. */
export const makeGetTerminology = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(getTerminologyOperation()),
  );

/** Creates or updates a custom terminology, depending on whether one already exists for the given terminology name. Importing a terminology with the same name as an existing one will merge the terminologies based on the chosen merge strategy. The only supported merge strategy is OVERWRITE, where the imported terminology overwrites the existing terminology of the same name. */
export const makeImportTerminology = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(importTerminologyOperation()),
  );

/** Provides a list of languages (RFC-5646 codes and names) that Amazon Translate supports. This call returns one page. Use listLanguagesPages to read subsequent pages. */
export const makeListLanguages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(listLanguagesOperation()),
  );

/** Provides a list of your parallel data resources in Amazon Translate. This call returns one page. Use listParallelDataPages to read subsequent pages. */
export const makeListParallelData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(listParallelDataOperation()),
  );

/** Lists all tags associated with a given Amazon Translate resource. For more information, see Tagging your resources. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(listTagsForResourceOperation()),
  );

/** Provides a list of custom terminologies associated with your account. This call returns one page. Use listTerminologiesPages to read subsequent pages. */
export const makeListTerminologies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(listTerminologiesOperation()),
  );

/** Gets a list of the batch translation jobs that you have submitted. This call returns one page. Use listTextTranslationJobsPages to read subsequent pages. */
export const makeListTextTranslationJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(listTextTranslationJobsOperation()),
  );

/** Starts an asynchronous batch translation job. Use batch translation jobs to translate large volumes of text across multiple documents at once. For batch translation, you can input documents with different source languages (specify auto as the source language). You can specify one or more target languages. Batch translation translates each input document into each of the target languages. For more information, see Asynchronous batch processing. */
export const makeStartTextTranslationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(startTextTranslationJobOperation()),
  );

/** Stops an asynchronous batch translation job that is in progress. */
export const makeStopTextTranslationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(stopTextTranslationJobOperation()),
  );

/** Associates a specific tag with a resource. A tag is a key-value pair that adds as a metadata to a resource. For more information, see Tagging your resources. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(tagResourceOperation()),
  );

/** Translates the input document from the source language to the target language. This synchronous operation supports text, HTML, or Word documents as the input document. TranslateDocument supports translations from English to any supported language, and from any supported language to English. Therefore, specify either the source language code or the target language code as “en” (English). */
export const makeTranslateDocument = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(translateDocumentOperation()),
  );

/** Translates input text from the source language to the target language. For a list of available languages and language codes, see Supported languages. */
export const makeTranslateText = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(translateTextOperation()),
  );

/** Removes a specific tag associated with an Amazon Translate resource. For more information, see Tagging your resources. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(untagResourceOperation()),
  );

/** Updates a previously created parallel data resource by importing a new input file from Amazon S3. */
export const makeUpdateParallelData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(translateService)(updateParallelDataOperation()),
  );

/** The makeTranslateClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeTranslateClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(translateService);
    const bindOperationPages = aws.bindOperationPages(translateService);
    const listLanguagesOperationDefinition = listLanguagesOperation();
    const listParallelDataOperationDefinition = listParallelDataOperation();
    const listTerminologiesOperationDefinition = listTerminologiesOperation();
    const listTextTranslationJobsOperationDefinition =
      listTextTranslationJobsOperation();
    return {
      /** Creates a parallel data resource in Amazon Translate by importing an input file from Amazon S3. Parallel data files contain examples that show how you want segments of text to be translated. By adding parallel data, you can influence the style, tone, and word choice in your translation output. */
      createParallelData: bindOperation(createParallelDataOperation()),
      /** Deletes a parallel data resource in Amazon Translate. */
      deleteParallelData: bindOperation(deleteParallelDataOperation()),
      /** A synchronous action that deletes a custom terminology. Success means AWS accepted the request. */
      deleteTerminology: bindOperation(deleteTerminologyOperation()),
      /** Gets the properties associated with an asynchronous batch translation job including name, ID, status, source and target languages, input/output S3 buckets, and so on. */
      describeTextTranslationJob: bindOperation(
        describeTextTranslationJobOperation(),
      ),
      /** Provides information about a parallel data resource. */
      getParallelData: bindOperation(getParallelDataOperation()),
      /** Retrieves a custom terminology. */
      getTerminology: bindOperation(getTerminologyOperation()),
      /** Creates or updates a custom terminology, depending on whether one already exists for the given terminology name. Importing a terminology with the same name as an existing one will merge the terminologies based on the chosen merge strategy. The only supported merge strategy is OVERWRITE, where the imported terminology overwrites the existing terminology of the same name. */
      importTerminology: bindOperation(importTerminologyOperation()),
      /** Provides a list of languages (RFC-5646 codes and names) that Amazon Translate supports. This call returns one page. Use listLanguagesPages to read subsequent pages. */
      listLanguages: bindOperation(listLanguagesOperationDefinition),
      /** Provides a list of your parallel data resources in Amazon Translate. This call returns one page. Use listParallelDataPages to read subsequent pages. */
      listParallelData: bindOperation(listParallelDataOperationDefinition),
      /** Lists all tags associated with a given Amazon Translate resource. For more information, see Tagging your resources. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Provides a list of custom terminologies associated with your account. This call returns one page. Use listTerminologiesPages to read subsequent pages. */
      listTerminologies: bindOperation(listTerminologiesOperationDefinition),
      /** Gets a list of the batch translation jobs that you have submitted. This call returns one page. Use listTextTranslationJobsPages to read subsequent pages. */
      listTextTranslationJobs: bindOperation(
        listTextTranslationJobsOperationDefinition,
      ),
      /** Starts an asynchronous batch translation job. Use batch translation jobs to translate large volumes of text across multiple documents at once. For batch translation, you can input documents with different source languages (specify auto as the source language). You can specify one or more target languages. Batch translation translates each input document into each of the target languages. For more information, see Asynchronous batch processing. */
      startTextTranslationJob: bindOperation(
        startTextTranslationJobOperation(),
      ),
      /** Stops an asynchronous batch translation job that is in progress. */
      stopTextTranslationJob: bindOperation(stopTextTranslationJobOperation()),
      /** Associates a specific tag with a resource. A tag is a key-value pair that adds as a metadata to a resource. For more information, see Tagging your resources. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Translates the input document from the source language to the target language. This synchronous operation supports text, HTML, or Word documents as the input document. TranslateDocument supports translations from English to any supported language, and from any supported language to English. Therefore, specify either the source language code or the target language code as “en” (English). */
      translateDocument: bindOperation(translateDocumentOperation()),
      /** Translates input text from the source language to the target language. For a list of available languages and language codes, see Supported languages. */
      translateText: bindOperation(translateTextOperation()),
      /** Removes a specific tag associated with an Amazon Translate resource. For more information, see Tagging your resources. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a previously created parallel data resource by importing a new input file from Amazon S3. */
      updateParallelData: bindOperation(updateParallelDataOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLanguagesPages: bindOperationPages(listLanguagesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listParallelDataPages: bindOperationPages(
        listParallelDataOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTerminologiesPages: bindOperationPages(
        listTerminologiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTextTranslationJobsPages: bindOperationPages(
        listTextTranslationJobsOperationDefinition,
      ),
    };
  },
);
