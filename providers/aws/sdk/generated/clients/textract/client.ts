import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AnalyzeDocumentRequest as Schemas_AnalyzeDocumentRequest,
  AnalyzeDocumentResponse as Schemas_AnalyzeDocumentResponse,
  AnalyzeExpenseRequest as Schemas_AnalyzeExpenseRequest,
  AnalyzeExpenseResponse as Schemas_AnalyzeExpenseResponse,
  AnalyzeIDRequest as Schemas_AnalyzeIDRequest,
  AnalyzeIDResponse as Schemas_AnalyzeIDResponse,
  BadDocumentException as Schemas_BadDocumentException,
  ConflictException as Schemas_ConflictException,
  CreateAdapterRequest as Schemas_CreateAdapterRequest,
  CreateAdapterResponse as Schemas_CreateAdapterResponse,
  CreateAdapterVersionRequest as Schemas_CreateAdapterVersionRequest,
  CreateAdapterVersionResponse as Schemas_CreateAdapterVersionResponse,
  DeleteAdapterRequest as Schemas_DeleteAdapterRequest,
  DeleteAdapterVersionRequest as Schemas_DeleteAdapterVersionRequest,
  DetectDocumentTextRequest as Schemas_DetectDocumentTextRequest,
  DetectDocumentTextResponse as Schemas_DetectDocumentTextResponse,
  DocumentTooLargeException as Schemas_DocumentTooLargeException,
  GetAdapterRequest as Schemas_GetAdapterRequest,
  GetAdapterResponse as Schemas_GetAdapterResponse,
  GetAdapterVersionRequest as Schemas_GetAdapterVersionRequest,
  GetAdapterVersionResponse as Schemas_GetAdapterVersionResponse,
  GetDocumentAnalysisRequest as Schemas_GetDocumentAnalysisRequest,
  GetDocumentAnalysisResponse as Schemas_GetDocumentAnalysisResponse,
  GetDocumentTextDetectionRequest as Schemas_GetDocumentTextDetectionRequest,
  GetDocumentTextDetectionResponse as Schemas_GetDocumentTextDetectionResponse,
  GetExpenseAnalysisRequest as Schemas_GetExpenseAnalysisRequest,
  GetExpenseAnalysisResponse as Schemas_GetExpenseAnalysisResponse,
  GetLendingAnalysisRequest as Schemas_GetLendingAnalysisRequest,
  GetLendingAnalysisResponse as Schemas_GetLendingAnalysisResponse,
  GetLendingAnalysisSummaryRequest as Schemas_GetLendingAnalysisSummaryRequest,
  GetLendingAnalysisSummaryResponse as Schemas_GetLendingAnalysisSummaryResponse,
  HumanLoopQuotaExceededException as Schemas_HumanLoopQuotaExceededException,
  IdempotentParameterMismatchException as Schemas_IdempotentParameterMismatchException,
  InternalServerError as Schemas_InternalServerError,
  InvalidJobIdException as Schemas_InvalidJobIdException,
  InvalidKMSKeyException as Schemas_InvalidKMSKeyException,
  InvalidParameterException as Schemas_InvalidParameterException,
  InvalidS3ObjectException as Schemas_InvalidS3ObjectException,
  LimitExceededException as Schemas_LimitExceededException,
  ListAdaptersRequest as Schemas_ListAdaptersRequest,
  ListAdaptersResponse as Schemas_ListAdaptersResponse,
  ListAdapterVersionsRequest as Schemas_ListAdapterVersionsRequest,
  ListAdapterVersionsResponse as Schemas_ListAdapterVersionsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ProvisionedThroughputExceededException as Schemas_ProvisionedThroughputExceededException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartDocumentAnalysisRequest as Schemas_StartDocumentAnalysisRequest,
  StartDocumentAnalysisResponse as Schemas_StartDocumentAnalysisResponse,
  StartDocumentTextDetectionRequest as Schemas_StartDocumentTextDetectionRequest,
  StartDocumentTextDetectionResponse as Schemas_StartDocumentTextDetectionResponse,
  StartExpenseAnalysisRequest as Schemas_StartExpenseAnalysisRequest,
  StartExpenseAnalysisResponse as Schemas_StartExpenseAnalysisResponse,
  StartLendingAnalysisRequest as Schemas_StartLendingAnalysisRequest,
  StartLendingAnalysisResponse as Schemas_StartLendingAnalysisResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UnsupportedDocumentException as Schemas_UnsupportedDocumentException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAdapterRequest as Schemas_UpdateAdapterRequest,
  UpdateAdapterResponse as Schemas_UpdateAdapterResponse,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const textractService: AwsServiceDefinition = {
  service: "com.amazonaws.textract#Textract",
  version: "2018-06-27",
  protocol: "awsJson1_1",
  signingName: "textract",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://textract.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://textract.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://textract.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://textract.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://textract.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://textract.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://textract-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://textract-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://textract-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://textract-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://textract-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://textract-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://textract.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://textract.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://textract.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://textract.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://textract.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://textract.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://textract-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://textract-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://textract-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://textract-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://textract-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://textract-fips.{region}.api.amazonwebservices.eu",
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

const textractErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const textractErrorBadDocumentException = {
  name: "BadDocumentException",
  retryable: null,
  schema: Schemas_BadDocumentException,
};

const textractErrorDocumentTooLargeException = {
  name: "DocumentTooLargeException",
  retryable: null,
  schema: Schemas_DocumentTooLargeException,
};

const textractErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const textractErrorInvalidS3ObjectException = {
  name: "InvalidS3ObjectException",
  retryable: null,
  schema: Schemas_InvalidS3ObjectException,
};

const textractErrorProvisionedThroughputExceededException = {
  name: "ProvisionedThroughputExceededException",
  retryable: null,
  schema: Schemas_ProvisionedThroughputExceededException,
};

const textractErrorUnsupportedDocumentException = {
  name: "UnsupportedDocumentException",
  retryable: null,
  schema: Schemas_UnsupportedDocumentException,
};

const textractErrorHumanLoopQuotaExceededException = {
  name: "HumanLoopQuotaExceededException",
  retryable: null,
  schema: Schemas_HumanLoopQuotaExceededException,
};

const textractErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: Schemas_InternalServerError,
};

const textractErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const textractErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const textractErrorIdempotentParameterMismatchException = {
  name: "IdempotentParameterMismatchException",
  retryable: null,
  schema: Schemas_IdempotentParameterMismatchException,
};

const textractErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const textractErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const textractErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const textractErrorInvalidKMSKeyException = {
  name: "InvalidKMSKeyException",
  retryable: null,
  schema: Schemas_InvalidKMSKeyException,
};

const textractErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const textractErrorInvalidJobIdException = {
  name: "InvalidJobIdException",
  retryable: null,
  schema: Schemas_InvalidJobIdException,
};

const analyzeDocumentOperation = () =>
  ({
    name: "AnalyzeDocument",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.AnalyzeDocument",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AnalyzeDocumentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AnalyzeDocumentRequest,
    output: Schemas_AnalyzeDocumentResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorBadDocumentException,
      textractErrorDocumentTooLargeException,
      textractErrorInvalidParameterException,
      textractErrorInvalidS3ObjectException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorUnsupportedDocumentException,
      textractErrorHumanLoopQuotaExceededException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const analyzeExpenseOperation = () =>
  ({
    name: "AnalyzeExpense",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.AnalyzeExpense",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AnalyzeExpenseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AnalyzeExpenseRequest,
    output: Schemas_AnalyzeExpenseResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorBadDocumentException,
      textractErrorDocumentTooLargeException,
      textractErrorInvalidParameterException,
      textractErrorInvalidS3ObjectException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorUnsupportedDocumentException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const analyzeIDOperation = () =>
  ({
    name: "AnalyzeID",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.AnalyzeID",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AnalyzeIDRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AnalyzeIDRequest,
    output: Schemas_AnalyzeIDResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorBadDocumentException,
      textractErrorDocumentTooLargeException,
      textractErrorInvalidParameterException,
      textractErrorInvalidS3ObjectException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorUnsupportedDocumentException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const createAdapterOperation = () =>
  ({
    name: "CreateAdapter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.CreateAdapter",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_CreateAdapterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAdapterRequest,
    output: Schemas_CreateAdapterResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorConflictException,
      textractErrorIdempotentParameterMismatchException,
      textractErrorInvalidParameterException,
      textractErrorLimitExceededException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorServiceQuotaExceededException,
      textractErrorValidationException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const createAdapterVersionOperation = () =>
  ({
    name: "CreateAdapterVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.CreateAdapterVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_CreateAdapterVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAdapterVersionRequest,
    output: Schemas_CreateAdapterVersionResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorConflictException,
      textractErrorIdempotentParameterMismatchException,
      textractErrorInvalidKMSKeyException,
      textractErrorInvalidParameterException,
      textractErrorInvalidS3ObjectException,
      textractErrorLimitExceededException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorServiceQuotaExceededException,
      textractErrorValidationException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const deleteAdapterOperation = () =>
  ({
    name: "DeleteAdapter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.DeleteAdapter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAdapterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAdapterRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      textractErrorAccessDeniedException,
      textractErrorConflictException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const deleteAdapterVersionOperation = () =>
  ({
    name: "DeleteAdapterVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.DeleteAdapterVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAdapterVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAdapterVersionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      textractErrorAccessDeniedException,
      textractErrorConflictException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const detectDocumentTextOperation = () =>
  ({
    name: "DetectDocumentText",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.DetectDocumentText",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetectDocumentTextRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetectDocumentTextRequest,
    output: Schemas_DetectDocumentTextResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorBadDocumentException,
      textractErrorDocumentTooLargeException,
      textractErrorInvalidParameterException,
      textractErrorInvalidS3ObjectException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorUnsupportedDocumentException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const getAdapterOperation = () =>
  ({
    name: "GetAdapter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.GetAdapter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAdapterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAdapterRequest,
    output: Schemas_GetAdapterResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const getAdapterVersionOperation = () =>
  ({
    name: "GetAdapterVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.GetAdapterVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAdapterVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAdapterVersionRequest,
    output: Schemas_GetAdapterVersionResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const getDocumentAnalysisOperation = () =>
  ({
    name: "GetDocumentAnalysis",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.GetDocumentAnalysis",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDocumentAnalysisRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDocumentAnalysisRequest,
    output: Schemas_GetDocumentAnalysisResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorInvalidJobIdException,
      textractErrorInvalidKMSKeyException,
      textractErrorInvalidParameterException,
      textractErrorInvalidS3ObjectException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const getDocumentTextDetectionOperation = () =>
  ({
    name: "GetDocumentTextDetection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.GetDocumentTextDetection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDocumentTextDetectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDocumentTextDetectionRequest,
    output: Schemas_GetDocumentTextDetectionResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorInvalidJobIdException,
      textractErrorInvalidKMSKeyException,
      textractErrorInvalidParameterException,
      textractErrorInvalidS3ObjectException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const getExpenseAnalysisOperation = () =>
  ({
    name: "GetExpenseAnalysis",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.GetExpenseAnalysis",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetExpenseAnalysisRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetExpenseAnalysisRequest,
    output: Schemas_GetExpenseAnalysisResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorInvalidJobIdException,
      textractErrorInvalidKMSKeyException,
      textractErrorInvalidParameterException,
      textractErrorInvalidS3ObjectException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const getLendingAnalysisOperation = () =>
  ({
    name: "GetLendingAnalysis",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.GetLendingAnalysis",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetLendingAnalysisRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetLendingAnalysisRequest,
    output: Schemas_GetLendingAnalysisResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorInvalidJobIdException,
      textractErrorInvalidKMSKeyException,
      textractErrorInvalidParameterException,
      textractErrorInvalidS3ObjectException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const getLendingAnalysisSummaryOperation = () =>
  ({
    name: "GetLendingAnalysisSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.GetLendingAnalysisSummary",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetLendingAnalysisSummaryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetLendingAnalysisSummaryRequest,
    output: Schemas_GetLendingAnalysisSummaryResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorInvalidJobIdException,
      textractErrorInvalidKMSKeyException,
      textractErrorInvalidParameterException,
      textractErrorInvalidS3ObjectException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const listAdapterVersionsOperation = () =>
  ({
    name: "ListAdapterVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.ListAdapterVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAdapterVersionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAdapterVersionsRequest,
    output: Schemas_ListAdapterVersionsResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const listAdaptersOperation = () =>
  ({
    name: "ListAdapters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.ListAdapters",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAdaptersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAdaptersRequest,
    output: Schemas_ListAdaptersResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorValidationException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.ListTagsForResource",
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
      textractErrorAccessDeniedException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const startDocumentAnalysisOperation = () =>
  ({
    name: "StartDocumentAnalysis",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.StartDocumentAnalysis",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartDocumentAnalysisRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartDocumentAnalysisRequest,
    output: Schemas_StartDocumentAnalysisResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorBadDocumentException,
      textractErrorDocumentTooLargeException,
      textractErrorIdempotentParameterMismatchException,
      textractErrorInvalidKMSKeyException,
      textractErrorInvalidParameterException,
      textractErrorInvalidS3ObjectException,
      textractErrorLimitExceededException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorUnsupportedDocumentException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const startDocumentTextDetectionOperation = () =>
  ({
    name: "StartDocumentTextDetection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.StartDocumentTextDetection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartDocumentTextDetectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartDocumentTextDetectionRequest,
    output: Schemas_StartDocumentTextDetectionResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorBadDocumentException,
      textractErrorDocumentTooLargeException,
      textractErrorIdempotentParameterMismatchException,
      textractErrorInvalidKMSKeyException,
      textractErrorInvalidParameterException,
      textractErrorInvalidS3ObjectException,
      textractErrorLimitExceededException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorUnsupportedDocumentException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const startExpenseAnalysisOperation = () =>
  ({
    name: "StartExpenseAnalysis",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.StartExpenseAnalysis",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartExpenseAnalysisRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartExpenseAnalysisRequest,
    output: Schemas_StartExpenseAnalysisResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorBadDocumentException,
      textractErrorDocumentTooLargeException,
      textractErrorIdempotentParameterMismatchException,
      textractErrorInvalidKMSKeyException,
      textractErrorInvalidParameterException,
      textractErrorInvalidS3ObjectException,
      textractErrorLimitExceededException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorUnsupportedDocumentException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const startLendingAnalysisOperation = () =>
  ({
    name: "StartLendingAnalysis",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.StartLendingAnalysis",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartLendingAnalysisRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartLendingAnalysisRequest,
    output: Schemas_StartLendingAnalysisResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorBadDocumentException,
      textractErrorDocumentTooLargeException,
      textractErrorIdempotentParameterMismatchException,
      textractErrorInvalidKMSKeyException,
      textractErrorInvalidParameterException,
      textractErrorInvalidS3ObjectException,
      textractErrorLimitExceededException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorUnsupportedDocumentException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.TagResource",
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
      textractErrorAccessDeniedException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorServiceQuotaExceededException,
      textractErrorValidationException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.UntagResource",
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
      textractErrorAccessDeniedException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const updateAdapterOperation = () =>
  ({
    name: "UpdateAdapter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.UpdateAdapter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateAdapterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateAdapterRequest,
    output: Schemas_UpdateAdapterResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorConflictException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

/** Analyzes an input document for relationships between detected items. */
export const makeAnalyzeDocument = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(analyzeDocumentOperation()),
  );

/** AnalyzeExpense synchronously analyzes an input document for financially related relationships between text. */
export const makeAnalyzeExpense = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(analyzeExpenseOperation()),
  );

/** Analyzes identity documents for relevant information. This information is extracted and returned as IdentityDocumentFields, which records both the normalized field and value of the extracted text. Unlike other Amazon Textract operations, AnalyzeID doesn't return any Geometry data. */
export const makeAnalyzeID = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(analyzeIDOperation()),
  );

/** Creates an adapter, which can be fine-tuned for enhanced performance on user provided documents. Takes an AdapterName and FeatureType. Currently the only supported feature type is QUERIES. You can also provide a Description, Tags, and a ClientRequestToken. You can choose whether or not the adapter should be AutoUpdated with the AutoUpdate argument. By default, AutoUpdate is set to DISABLED. */
export const makeCreateAdapter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(createAdapterOperation()),
  );

/** Creates a new version of an adapter. Operates on a provided AdapterId and a specified dataset provided via the DatasetConfig argument. Requires that you specify an Amazon S3 bucket with the OutputConfig argument. You can provide an optional KMSKeyId, an optional ClientRequestToken, and optional tags. */
export const makeCreateAdapterVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(createAdapterVersionOperation()),
  );

/** Deletes an Amazon Textract adapter. Takes an AdapterId and deletes the adapter specified by the ID. Success means AWS accepted the request. */
export const makeDeleteAdapter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(deleteAdapterOperation()),
  );

/** Deletes an Amazon Textract adapter version. Requires that you specify both an AdapterId and a AdapterVersion. Deletes the adapter version specified by the AdapterId and the AdapterVersion. Success means AWS accepted the request. */
export const makeDeleteAdapterVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(deleteAdapterVersionOperation()),
  );

/** Detects text in the input document. Amazon Textract can detect lines of text and the words that make up a line of text. The input document must be in one of the following image formats: JPEG, PNG, PDF, or TIFF. DetectDocumentText returns the detected text in an array of Block objects. */
export const makeDetectDocumentText = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(detectDocumentTextOperation()),
  );

/** Gets configuration information for an adapter specified by an AdapterId, returning information on AdapterName, Description, CreationTime, AutoUpdate status, and FeatureTypes. */
export const makeGetAdapter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(getAdapterOperation()),
  );

/** Gets configuration information for the specified adapter version, including: AdapterId, AdapterVersion, FeatureTypes, Status, StatusMessage, DatasetConfig, KMSKeyId, OutputConfig, Tags and EvaluationMetrics. */
export const makeGetAdapterVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(getAdapterVersionOperation()),
  );

/** Gets the results for an Amazon Textract asynchronous operation that analyzes text in a document. */
export const makeGetDocumentAnalysis = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(getDocumentAnalysisOperation()),
  );

/** Gets the results for an Amazon Textract asynchronous operation that detects text in a document. Amazon Textract can detect lines of text and the words that make up a line of text. */
export const makeGetDocumentTextDetection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(getDocumentTextDetectionOperation()),
  );

/** Gets the results for an Amazon Textract asynchronous operation that analyzes invoices and receipts. Amazon Textract finds contact information, items purchased, and vendor name, from input invoices and receipts. */
export const makeGetExpenseAnalysis = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(getExpenseAnalysisOperation()),
  );

/** Gets the results for an Amazon Textract asynchronous operation that analyzes text in a lending document. */
export const makeGetLendingAnalysis = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(getLendingAnalysisOperation()),
  );

/** Gets summarized results for the StartLendingAnalysis operation, which analyzes text in a lending document. The returned summary consists of information about documents grouped together by a common document type. Information like detected signatures, page numbers, and split documents is returned with respect to the type of grouped document. */
export const makeGetLendingAnalysisSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(getLendingAnalysisSummaryOperation()),
  );

/** List all version of an adapter that meet the specified filtration criteria. This call returns one page. Use listAdapterVersionsPages to read subsequent pages. */
export const makeListAdapterVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(listAdapterVersionsOperation()),
  );

/** Lists all adapters that match the specified filtration criteria. This call returns one page. Use listAdaptersPages to read subsequent pages. */
export const makeListAdapters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(listAdaptersOperation()),
  );

/** Lists all tags for an Amazon Textract resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(listTagsForResourceOperation()),
  );

/** Starts the asynchronous analysis of an input document for relationships between detected items such as key-value pairs, tables, and selection elements. */
export const makeStartDocumentAnalysis = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(startDocumentAnalysisOperation()),
  );

/** Starts the asynchronous detection of text in a document. Amazon Textract can detect lines of text and the words that make up a line of text. */
export const makeStartDocumentTextDetection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(startDocumentTextDetectionOperation()),
  );

/** Starts the asynchronous analysis of invoices or receipts for data like contact information, items purchased, and vendor names. */
export const makeStartExpenseAnalysis = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(startExpenseAnalysisOperation()),
  );

/** Starts the classification and analysis of an input document. StartLendingAnalysis initiates the classification and analysis of a packet of lending documents. StartLendingAnalysis operates on a document file located in an Amazon S3 bucket. */
export const makeStartLendingAnalysis = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(startLendingAnalysisOperation()),
  );

/** Adds one or more tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(tagResourceOperation()),
  );

/** Removes any tags with the specified keys from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(untagResourceOperation()),
  );

/** Update the configuration for an adapter. FeatureTypes configurations cannot be updated. At least one new parameter must be specified as an argument. */
export const makeUpdateAdapter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(updateAdapterOperation()),
  );

/** The makeTextractClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeTextractClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(textractService);
    const bindOperationPages = aws.bindOperationPages(textractService);
    const listAdapterVersionsOperationDefinition =
      listAdapterVersionsOperation();
    const listAdaptersOperationDefinition = listAdaptersOperation();
    return {
      /** Analyzes an input document for relationships between detected items. */
      analyzeDocument: bindOperation(analyzeDocumentOperation()),
      /** AnalyzeExpense synchronously analyzes an input document for financially related relationships between text. */
      analyzeExpense: bindOperation(analyzeExpenseOperation()),
      /** Analyzes identity documents for relevant information. This information is extracted and returned as IdentityDocumentFields, which records both the normalized field and value of the extracted text. Unlike other Amazon Textract operations, AnalyzeID doesn't return any Geometry data. */
      analyzeID: bindOperation(analyzeIDOperation()),
      /** Creates an adapter, which can be fine-tuned for enhanced performance on user provided documents. Takes an AdapterName and FeatureType. Currently the only supported feature type is QUERIES. You can also provide a Description, Tags, and a ClientRequestToken. You can choose whether or not the adapter should be AutoUpdated with the AutoUpdate argument. By default, AutoUpdate is set to DISABLED. */
      createAdapter: bindOperation(createAdapterOperation()),
      /** Creates a new version of an adapter. Operates on a provided AdapterId and a specified dataset provided via the DatasetConfig argument. Requires that you specify an Amazon S3 bucket with the OutputConfig argument. You can provide an optional KMSKeyId, an optional ClientRequestToken, and optional tags. */
      createAdapterVersion: bindOperation(createAdapterVersionOperation()),
      /** Deletes an Amazon Textract adapter. Takes an AdapterId and deletes the adapter specified by the ID. Success means AWS accepted the request. */
      deleteAdapter: bindOperation(deleteAdapterOperation()),
      /** Deletes an Amazon Textract adapter version. Requires that you specify both an AdapterId and a AdapterVersion. Deletes the adapter version specified by the AdapterId and the AdapterVersion. Success means AWS accepted the request. */
      deleteAdapterVersion: bindOperation(deleteAdapterVersionOperation()),
      /** Detects text in the input document. Amazon Textract can detect lines of text and the words that make up a line of text. The input document must be in one of the following image formats: JPEG, PNG, PDF, or TIFF. DetectDocumentText returns the detected text in an array of Block objects. */
      detectDocumentText: bindOperation(detectDocumentTextOperation()),
      /** Gets configuration information for an adapter specified by an AdapterId, returning information on AdapterName, Description, CreationTime, AutoUpdate status, and FeatureTypes. */
      getAdapter: bindOperation(getAdapterOperation()),
      /** Gets configuration information for the specified adapter version, including: AdapterId, AdapterVersion, FeatureTypes, Status, StatusMessage, DatasetConfig, KMSKeyId, OutputConfig, Tags and EvaluationMetrics. */
      getAdapterVersion: bindOperation(getAdapterVersionOperation()),
      /** Gets the results for an Amazon Textract asynchronous operation that analyzes text in a document. */
      getDocumentAnalysis: bindOperation(getDocumentAnalysisOperation()),
      /** Gets the results for an Amazon Textract asynchronous operation that detects text in a document. Amazon Textract can detect lines of text and the words that make up a line of text. */
      getDocumentTextDetection: bindOperation(
        getDocumentTextDetectionOperation(),
      ),
      /** Gets the results for an Amazon Textract asynchronous operation that analyzes invoices and receipts. Amazon Textract finds contact information, items purchased, and vendor name, from input invoices and receipts. */
      getExpenseAnalysis: bindOperation(getExpenseAnalysisOperation()),
      /** Gets the results for an Amazon Textract asynchronous operation that analyzes text in a lending document. */
      getLendingAnalysis: bindOperation(getLendingAnalysisOperation()),
      /** Gets summarized results for the StartLendingAnalysis operation, which analyzes text in a lending document. The returned summary consists of information about documents grouped together by a common document type. Information like detected signatures, page numbers, and split documents is returned with respect to the type of grouped document. */
      getLendingAnalysisSummary: bindOperation(
        getLendingAnalysisSummaryOperation(),
      ),
      /** List all version of an adapter that meet the specified filtration criteria. This call returns one page. Use listAdapterVersionsPages to read subsequent pages. */
      listAdapterVersions: bindOperation(
        listAdapterVersionsOperationDefinition,
      ),
      /** Lists all adapters that match the specified filtration criteria. This call returns one page. Use listAdaptersPages to read subsequent pages. */
      listAdapters: bindOperation(listAdaptersOperationDefinition),
      /** Lists all tags for an Amazon Textract resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Starts the asynchronous analysis of an input document for relationships between detected items such as key-value pairs, tables, and selection elements. */
      startDocumentAnalysis: bindOperation(startDocumentAnalysisOperation()),
      /** Starts the asynchronous detection of text in a document. Amazon Textract can detect lines of text and the words that make up a line of text. */
      startDocumentTextDetection: bindOperation(
        startDocumentTextDetectionOperation(),
      ),
      /** Starts the asynchronous analysis of invoices or receipts for data like contact information, items purchased, and vendor names. */
      startExpenseAnalysis: bindOperation(startExpenseAnalysisOperation()),
      /** Starts the classification and analysis of an input document. StartLendingAnalysis initiates the classification and analysis of a packet of lending documents. StartLendingAnalysis operates on a document file located in an Amazon S3 bucket. */
      startLendingAnalysis: bindOperation(startLendingAnalysisOperation()),
      /** Adds one or more tags to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes any tags with the specified keys from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Update the configuration for an adapter. FeatureTypes configurations cannot be updated. At least one new parameter must be specified as an argument. */
      updateAdapter: bindOperation(updateAdapterOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAdapterVersionsPages: bindOperationPages(
        listAdapterVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAdaptersPages: bindOperationPages(listAdaptersOperationDefinition),
    };
  },
);
