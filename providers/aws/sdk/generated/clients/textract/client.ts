import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  AnalyzeDocumentRequest,
  AnalyzeDocumentResponse,
  AnalyzeExpenseRequest,
  AnalyzeExpenseResponse,
  AnalyzeIDRequest,
  AnalyzeIDResponse,
  BadDocumentException,
  ConflictException,
  CreateAdapterRequest,
  CreateAdapterResponse,
  CreateAdapterVersionRequest,
  CreateAdapterVersionResponse,
  CreateBlueprintRequest,
  CreateBlueprintResponse,
  CreateBlueprintVersionRequest,
  CreateBlueprintVersionResponse,
  CreateProjectRequest,
  CreateProjectResponse,
  DeleteAdapterRequest,
  DeleteAdapterVersionRequest,
  DeleteBlueprintRequest,
  DeleteProjectRequest,
  DetectDocumentTextRequest,
  DetectDocumentTextResponse,
  DocumentTooLargeException,
  GetAdapterRequest,
  GetAdapterResponse,
  GetAdapterVersionRequest,
  GetAdapterVersionResponse,
  GetBlueprintRequest,
  GetBlueprintResponse,
  GetDocumentAnalysisRequest,
  GetDocumentAnalysisResponse,
  GetDocumentInsightsRequest,
  GetDocumentInsightsResponse,
  GetDocumentTextDetectionRequest,
  GetDocumentTextDetectionResponse,
  GetExpenseAnalysisRequest,
  GetExpenseAnalysisResponse,
  GetLendingAnalysisRequest,
  GetLendingAnalysisResponse,
  GetLendingAnalysisSummaryRequest,
  GetLendingAnalysisSummaryResponse,
  GetProjectRequest,
  GetProjectResponse,
  HumanLoopQuotaExceededException,
  IdempotentParameterMismatchException,
  InternalServerError,
  InvalidJobIdException,
  InvalidKMSKeyException,
  InvalidParameterException,
  InvalidS3ObjectException,
  LimitExceededException,
  ListAdaptersRequest,
  ListAdaptersResponse,
  ListAdapterVersionsRequest,
  ListAdapterVersionsResponse,
  ListBlueprintsRequest,
  ListBlueprintsResponse,
  ListProjectsRequest,
  ListProjectsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ProvisionedThroughputExceededException,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartDocumentAnalysisRequest,
  StartDocumentAnalysisResponse,
  StartDocumentInsightsRequest,
  StartDocumentInsightsResponse,
  StartDocumentTextDetectionRequest,
  StartDocumentTextDetectionResponse,
  StartExpenseAnalysisRequest,
  StartExpenseAnalysisResponse,
  StartLendingAnalysisRequest,
  StartLendingAnalysisResponse,
  TagResourceRequest,
  ThrottlingException,
  UnsupportedDocumentException,
  UntagResourceRequest,
  UpdateAdapterRequest,
  UpdateAdapterResponse,
  UpdateBlueprintRequest,
  UpdateBlueprintResponse,
  UpdateProjectRequest,
  UpdateProjectResponse,
  ValidationException,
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
  schema: AccessDeniedException,
};

const textractErrorBadDocumentException = {
  name: "BadDocumentException",
  retryable: null,
  schema: BadDocumentException,
};

const textractErrorDocumentTooLargeException = {
  name: "DocumentTooLargeException",
  retryable: null,
  schema: DocumentTooLargeException,
};

const textractErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: InvalidParameterException,
};

const textractErrorInvalidS3ObjectException = {
  name: "InvalidS3ObjectException",
  retryable: null,
  schema: InvalidS3ObjectException,
};

const textractErrorProvisionedThroughputExceededException = {
  name: "ProvisionedThroughputExceededException",
  retryable: null,
  schema: ProvisionedThroughputExceededException,
};

const textractErrorUnsupportedDocumentException = {
  name: "UnsupportedDocumentException",
  retryable: null,
  schema: UnsupportedDocumentException,
};

const textractErrorHumanLoopQuotaExceededException = {
  name: "HumanLoopQuotaExceededException",
  retryable: null,
  schema: HumanLoopQuotaExceededException,
};

const textractErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: InternalServerError,
};

const textractErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const textractErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const textractErrorIdempotentParameterMismatchException = {
  name: "IdempotentParameterMismatchException",
  retryable: null,
  schema: IdempotentParameterMismatchException,
};

const textractErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const textractErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const textractErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const textractErrorInvalidKMSKeyException = {
  name: "InvalidKMSKeyException",
  retryable: null,
  schema: InvalidKMSKeyException,
};

const textractErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const textractErrorInvalidJobIdException = {
  name: "InvalidJobIdException",
  retryable: null,
  schema: InvalidJobIdException,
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
      payload: AnalyzeDocumentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AnalyzeDocumentRequest,
    output: AnalyzeDocumentResponse,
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
      payload: AnalyzeExpenseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AnalyzeExpenseRequest,
    output: AnalyzeExpenseResponse,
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
      payload: AnalyzeIDRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AnalyzeIDRequest,
    output: AnalyzeIDResponse,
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
      payload: CreateAdapterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAdapterRequest,
    output: CreateAdapterResponse,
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
      payload: CreateAdapterVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAdapterVersionRequest,
    output: CreateAdapterVersionResponse,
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

const createBlueprintOperation = () =>
  ({
    name: "CreateBlueprint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.CreateBlueprint",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: CreateBlueprintRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateBlueprintRequest,
    output: CreateBlueprintResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorConflictException,
      textractErrorInvalidParameterException,
      textractErrorLimitExceededException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorValidationException,
      textractErrorInternalServerError,
    ],
  }) as const;

const createBlueprintVersionOperation = () =>
  ({
    name: "CreateBlueprintVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.CreateBlueprintVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: CreateBlueprintVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateBlueprintVersionRequest,
    output: CreateBlueprintVersionResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorConflictException,
      textractErrorInvalidParameterException,
      textractErrorLimitExceededException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
    ],
  }) as const;

const createProjectOperation = () =>
  ({
    name: "CreateProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.CreateProject",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: CreateProjectRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateProjectRequest,
    output: CreateProjectResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorConflictException,
      textractErrorInvalidParameterException,
      textractErrorLimitExceededException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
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
      payload: DeleteAdapterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAdapterRequest,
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
      payload: DeleteAdapterVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAdapterVersionRequest,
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

const deleteBlueprintOperation = () =>
  ({
    name: "DeleteBlueprint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.DeleteBlueprint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteBlueprintRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteBlueprintRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      textractErrorAccessDeniedException,
      textractErrorConflictException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
    ],
  }) as const;

const deleteProjectOperation = () =>
  ({
    name: "DeleteProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.DeleteProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteProjectRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteProjectRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      textractErrorAccessDeniedException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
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
      payload: DetectDocumentTextRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DetectDocumentTextRequest,
    output: DetectDocumentTextResponse,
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
      payload: GetAdapterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAdapterRequest,
    output: GetAdapterResponse,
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
      payload: GetAdapterVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAdapterVersionRequest,
    output: GetAdapterVersionResponse,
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

const getBlueprintOperation = () =>
  ({
    name: "GetBlueprint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.GetBlueprint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetBlueprintRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetBlueprintRequest,
    output: GetBlueprintResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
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
      payload: GetDocumentAnalysisRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDocumentAnalysisRequest,
    output: GetDocumentAnalysisResponse,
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

const getDocumentInsightsOperation = () =>
  ({
    name: "GetDocumentInsights",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.GetDocumentInsights",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDocumentInsightsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDocumentInsightsRequest,
    output: GetDocumentInsightsResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorInvalidJobIdException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorValidationException,
      textractErrorInternalServerError,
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
      payload: GetDocumentTextDetectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDocumentTextDetectionRequest,
    output: GetDocumentTextDetectionResponse,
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
      payload: GetExpenseAnalysisRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetExpenseAnalysisRequest,
    output: GetExpenseAnalysisResponse,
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
      payload: GetLendingAnalysisRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetLendingAnalysisRequest,
    output: GetLendingAnalysisResponse,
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
      payload: GetLendingAnalysisSummaryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetLendingAnalysisSummaryRequest,
    output: GetLendingAnalysisSummaryResponse,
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

const getProjectOperation = () =>
  ({
    name: "GetProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.GetProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetProjectRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetProjectRequest,
    output: GetProjectResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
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
      payload: ListAdapterVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAdapterVersionsRequest,
    output: ListAdapterVersionsResponse,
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
      payload: ListAdaptersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAdaptersRequest,
    output: ListAdaptersResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorValidationException,
      textractErrorInternalServerError,
      textractErrorThrottlingException,
    ],
  }) as const;

const listBlueprintsOperation = () =>
  ({
    name: "ListBlueprints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.ListBlueprints",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListBlueprintsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListBlueprintsRequest,
    output: ListBlueprintsResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
    ],
  }) as const;

const listProjectsOperation = () =>
  ({
    name: "ListProjects",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.ListProjects",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListProjectsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListProjectsRequest,
    output: ListProjectsResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: StartDocumentAnalysisRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartDocumentAnalysisRequest,
    output: StartDocumentAnalysisResponse,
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

const startDocumentInsightsOperation = () =>
  ({
    name: "StartDocumentInsights",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.StartDocumentInsights",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartDocumentInsightsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartDocumentInsightsRequest,
    output: StartDocumentInsightsResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorInvalidParameterException,
      textractErrorLimitExceededException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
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
      payload: StartDocumentTextDetectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartDocumentTextDetectionRequest,
    output: StartDocumentTextDetectionResponse,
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
      payload: StartExpenseAnalysisRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartExpenseAnalysisRequest,
    output: StartExpenseAnalysisResponse,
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
      payload: StartLendingAnalysisRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartLendingAnalysisRequest,
    output: StartLendingAnalysisResponse,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateAdapterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateAdapterRequest,
    output: UpdateAdapterResponse,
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

const updateBlueprintOperation = () =>
  ({
    name: "UpdateBlueprint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.UpdateBlueprint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateBlueprintRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateBlueprintRequest,
    output: UpdateBlueprintResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorConflictException,
      textractErrorInvalidParameterException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
    ],
  }) as const;

const updateProjectOperation = () =>
  ({
    name: "UpdateProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Textract.UpdateProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateProjectRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateProjectRequest,
    output: UpdateProjectResponse,
    errors: [
      textractErrorAccessDeniedException,
      textractErrorConflictException,
      textractErrorInvalidParameterException,
      textractErrorLimitExceededException,
      textractErrorProvisionedThroughputExceededException,
      textractErrorResourceNotFoundException,
      textractErrorValidationException,
      textractErrorInternalServerError,
    ],
  }) as const;

/** Analyzes an input document for relationships between detected items. */
export const makeAnalyzeDocument = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(analyzeDocumentOperation()),
  );

/** AnalyzeExpense synchronously analyzes an input document for financially related relationships between text. */
export const makeAnalyzeExpense = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(analyzeExpenseOperation()),
  );

/** Analyzes identity documents for relevant information. This information is extracted and returned as IdentityDocumentFields, which records both the normalized field and value of the extracted text. Unlike other Amazon Textract operations, AnalyzeID doesn't return any Geometry data. */
export const makeAnalyzeID = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(analyzeIDOperation()),
  );

/** Creates an adapter, which can be fine-tuned for enhanced performance on user provided documents. Takes an AdapterName and FeatureType. Currently the only supported feature type is QUERIES. You can also provide a Description, Tags, and a ClientRequestToken. You can choose whether or not the adapter should be AutoUpdated with the AutoUpdate argument. By default, AutoUpdate is set to DISABLED. */
export const makeCreateAdapter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(createAdapterOperation()),
  );

/** Creates a new version of an adapter. Operates on a provided AdapterId and a specified dataset provided via the DatasetConfig argument. Requires that you specify an Amazon S3 bucket with the OutputConfig argument. You can provide an optional KMSKeyId, an optional ClientRequestToken, and optional tags. */
export const makeCreateAdapterVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(createAdapterVersionOperation()),
  );

/** Creates a blueprint that defines the schema Amazon Textract uses to extract structured data from a document during a document insights job. A blueprint describes the fields to extract and how to normalize them. */
export const makeCreateBlueprint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(createBlueprintOperation()),
  );

/** Creates a new, immutable version of an existing blueprint so that projects can pin to a specific version. */
export const makeCreateBlueprintVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(createBlueprintVersionOperation()),
  );

/** Creates a project that groups the configuration used to run document insights jobs. */
export const makeCreateProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(createProjectOperation()),
  );

/** Deletes an Amazon Textract adapter. Takes an AdapterId and deletes the adapter specified by the ID. Success means AWS accepted the request. */
export const makeDeleteAdapter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(deleteAdapterOperation()),
  );

/** Deletes an Amazon Textract adapter version. Requires that you specify both an AdapterId and a AdapterVersion. Deletes the adapter version specified by the AdapterId and the AdapterVersion. Success means AWS accepted the request. */
export const makeDeleteAdapterVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(deleteAdapterVersionOperation()),
  );

/** Deletes a blueprint, or a specific version of a blueprint. Success means AWS accepted the request. */
export const makeDeleteBlueprint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(deleteBlueprintOperation()),
  );

/** Deletes a project. Success means AWS accepted the request. */
export const makeDeleteProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(deleteProjectOperation()),
  );

/** Detects text in the input document. Amazon Textract can detect lines of text and the words that make up a line of text. The input document must be in one of the following image formats: JPEG, PNG, PDF, or TIFF. DetectDocumentText returns the detected text in an array of Block objects. */
export const makeDetectDocumentText = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(detectDocumentTextOperation()),
  );

/** Gets configuration information for an adapter specified by an AdapterId, returning information on AdapterName, Description, CreationTime, AutoUpdate status, and FeatureTypes. */
export const makeGetAdapter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(getAdapterOperation()),
  );

/** Gets configuration information for the specified adapter version, including: AdapterId, AdapterVersion, FeatureTypes, Status, StatusMessage, DatasetConfig, KMSKeyId, OutputConfig, Tags and EvaluationMetrics. */
export const makeGetAdapterVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(getAdapterVersionOperation()),
  );

/** Gets the details of a blueprint, including its schema, encryption settings, and timestamps. */
export const makeGetBlueprint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(getBlueprintOperation()),
  );

/** Gets the results for an Amazon Textract asynchronous operation that analyzes text in a document. */
export const makeGetDocumentAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(getDocumentAnalysisOperation()),
  );

/** Gets the status and results of a document insights job that was started by StartDocumentInsights. */
export const makeGetDocumentInsights = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(getDocumentInsightsOperation()),
  );

/** Gets the results for an Amazon Textract asynchronous operation that detects text in a document. Amazon Textract can detect lines of text and the words that make up a line of text. */
export const makeGetDocumentTextDetection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(getDocumentTextDetectionOperation()),
  );

/** Gets the results for an Amazon Textract asynchronous operation that analyzes invoices and receipts. Amazon Textract finds contact information, items purchased, and vendor name, from input invoices and receipts. */
export const makeGetExpenseAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(getExpenseAnalysisOperation()),
  );

/** Gets the results for an Amazon Textract asynchronous operation that analyzes text in a lending document. */
export const makeGetLendingAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(getLendingAnalysisOperation()),
  );

/** Gets summarized results for the StartLendingAnalysis operation, which analyzes text in a lending document. The returned summary consists of information about documents grouped together by a common document type. Information like detected signatures, page numbers, and split documents is returned with respect to the type of grouped document. */
export const makeGetLendingAnalysisSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(getLendingAnalysisSummaryOperation()),
  );

/** Gets the details of a project, including its configuration, status, and timestamps. */
export const makeGetProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(getProjectOperation()),
  );

/** List all version of an adapter that meet the specified filtration criteria. This call returns one page. Use listAdapterVersionsPages to read subsequent pages. */
export const makeListAdapterVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(listAdapterVersionsOperation()),
  );

/** Lists all adapters that match the specified filtration criteria. This call returns one page. Use listAdaptersPages to read subsequent pages. */
export const makeListAdapters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(listAdaptersOperation()),
  );

/** Lists the blueprints that are available to the caller, with optional filtering by project and resource owner. The results are paginated. If the response includes a NextToken value, pass it in a subsequent call to retrieve the next page of results. This call returns one page. Use listBlueprintsPages to read subsequent pages. */
export const makeListBlueprints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(listBlueprintsOperation()),
  );

/** Lists the projects that are available to the caller, with optional filtering by blueprint. The results are paginated. If the response includes a NextToken value, pass it in a subsequent call to retrieve the next page of results. This call returns one page. Use listProjectsPages to read subsequent pages. */
export const makeListProjects = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(listProjectsOperation()),
  );

/** Lists all tags for an Amazon Textract resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(listTagsForResourceOperation()),
  );

/** Starts the asynchronous analysis of an input document for relationships between detected items such as key-value pairs, tables, and selection elements. */
export const makeStartDocumentAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(startDocumentAnalysisOperation()),
  );

/** Starts an asynchronous job that analyzes a document using the configuration defined by a project or a set of blueprints. Use GetDocumentInsights to retrieve the results of the job. */
export const makeStartDocumentInsights = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(startDocumentInsightsOperation()),
  );

/** Starts the asynchronous detection of text in a document. Amazon Textract can detect lines of text and the words that make up a line of text. */
export const makeStartDocumentTextDetection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(startDocumentTextDetectionOperation()),
  );

/** Starts the asynchronous analysis of invoices or receipts for data like contact information, items purchased, and vendor names. */
export const makeStartExpenseAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(startExpenseAnalysisOperation()),
  );

/** Starts the classification and analysis of an input document. StartLendingAnalysis initiates the classification and analysis of a packet of lending documents. StartLendingAnalysis operates on a document file located in an Amazon S3 bucket. */
export const makeStartLendingAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(startLendingAnalysisOperation()),
  );

/** Adds one or more tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(tagResourceOperation()),
  );

/** Removes any tags with the specified keys from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(untagResourceOperation()),
  );

/** Update the configuration for an adapter. FeatureTypes configurations cannot be updated. At least one new parameter must be specified as an argument. */
export const makeUpdateAdapter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(updateAdapterOperation()),
  );

/** Updates an existing blueprint, replacing its schema and, optionally, its encryption configuration. */
export const makeUpdateBlueprint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(updateBlueprintOperation()),
  );

/** Updates the configuration of an existing project. If you omit a configuration, UpdateProject leaves it unchanged. A configuration that you supply replaces the stored one, so include every setting that you want to keep. */
export const makeUpdateProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(textractService)(updateProjectOperation()),
  );

/** The makeTextractClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeTextractClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(textractService);
  const bindOperationPages = aws.bindOperationPages(textractService);
  const listAdapterVersionsOperationDefinition = listAdapterVersionsOperation();
  const listAdaptersOperationDefinition = listAdaptersOperation();
  const listBlueprintsOperationDefinition = listBlueprintsOperation();
  const listProjectsOperationDefinition = listProjectsOperation();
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
    /** Creates a blueprint that defines the schema Amazon Textract uses to extract structured data from a document during a document insights job. A blueprint describes the fields to extract and how to normalize them. */
    createBlueprint: bindOperation(createBlueprintOperation()),
    /** Creates a new, immutable version of an existing blueprint so that projects can pin to a specific version. */
    createBlueprintVersion: bindOperation(createBlueprintVersionOperation()),
    /** Creates a project that groups the configuration used to run document insights jobs. */
    createProject: bindOperation(createProjectOperation()),
    /** Deletes an Amazon Textract adapter. Takes an AdapterId and deletes the adapter specified by the ID. Success means AWS accepted the request. */
    deleteAdapter: bindOperation(deleteAdapterOperation()),
    /** Deletes an Amazon Textract adapter version. Requires that you specify both an AdapterId and a AdapterVersion. Deletes the adapter version specified by the AdapterId and the AdapterVersion. Success means AWS accepted the request. */
    deleteAdapterVersion: bindOperation(deleteAdapterVersionOperation()),
    /** Deletes a blueprint, or a specific version of a blueprint. Success means AWS accepted the request. */
    deleteBlueprint: bindOperation(deleteBlueprintOperation()),
    /** Deletes a project. Success means AWS accepted the request. */
    deleteProject: bindOperation(deleteProjectOperation()),
    /** Detects text in the input document. Amazon Textract can detect lines of text and the words that make up a line of text. The input document must be in one of the following image formats: JPEG, PNG, PDF, or TIFF. DetectDocumentText returns the detected text in an array of Block objects. */
    detectDocumentText: bindOperation(detectDocumentTextOperation()),
    /** Gets configuration information for an adapter specified by an AdapterId, returning information on AdapterName, Description, CreationTime, AutoUpdate status, and FeatureTypes. */
    getAdapter: bindOperation(getAdapterOperation()),
    /** Gets configuration information for the specified adapter version, including: AdapterId, AdapterVersion, FeatureTypes, Status, StatusMessage, DatasetConfig, KMSKeyId, OutputConfig, Tags and EvaluationMetrics. */
    getAdapterVersion: bindOperation(getAdapterVersionOperation()),
    /** Gets the details of a blueprint, including its schema, encryption settings, and timestamps. */
    getBlueprint: bindOperation(getBlueprintOperation()),
    /** Gets the results for an Amazon Textract asynchronous operation that analyzes text in a document. */
    getDocumentAnalysis: bindOperation(getDocumentAnalysisOperation()),
    /** Gets the status and results of a document insights job that was started by StartDocumentInsights. */
    getDocumentInsights: bindOperation(getDocumentInsightsOperation()),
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
    /** Gets the details of a project, including its configuration, status, and timestamps. */
    getProject: bindOperation(getProjectOperation()),
    /** List all version of an adapter that meet the specified filtration criteria. This call returns one page. Use listAdapterVersionsPages to read subsequent pages. */
    listAdapterVersions: bindOperation(listAdapterVersionsOperationDefinition),
    /** Lists all adapters that match the specified filtration criteria. This call returns one page. Use listAdaptersPages to read subsequent pages. */
    listAdapters: bindOperation(listAdaptersOperationDefinition),
    /** Lists the blueprints that are available to the caller, with optional filtering by project and resource owner. The results are paginated. If the response includes a NextToken value, pass it in a subsequent call to retrieve the next page of results. This call returns one page. Use listBlueprintsPages to read subsequent pages. */
    listBlueprints: bindOperation(listBlueprintsOperationDefinition),
    /** Lists the projects that are available to the caller, with optional filtering by blueprint. The results are paginated. If the response includes a NextToken value, pass it in a subsequent call to retrieve the next page of results. This call returns one page. Use listProjectsPages to read subsequent pages. */
    listProjects: bindOperation(listProjectsOperationDefinition),
    /** Lists all tags for an Amazon Textract resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Starts the asynchronous analysis of an input document for relationships between detected items such as key-value pairs, tables, and selection elements. */
    startDocumentAnalysis: bindOperation(startDocumentAnalysisOperation()),
    /** Starts an asynchronous job that analyzes a document using the configuration defined by a project or a set of blueprints. Use GetDocumentInsights to retrieve the results of the job. */
    startDocumentInsights: bindOperation(startDocumentInsightsOperation()),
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
    /** Updates an existing blueprint, replacing its schema and, optionally, its encryption configuration. */
    updateBlueprint: bindOperation(updateBlueprintOperation()),
    /** Updates the configuration of an existing project. If you omit a configuration, UpdateProject leaves it unchanged. A configuration that you supply replaces the stored one, so include every setting that you want to keep. */
    updateProject: bindOperation(updateProjectOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAdapterVersionsPages: bindOperationPages(
      listAdapterVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAdaptersPages: bindOperationPages(listAdaptersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBlueprintsPages: bindOperationPages(listBlueprintsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProjectsPages: bindOperationPages(listProjectsOperationDefinition),
  };
});
