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
  AddWorkloadRequest as Schemas_AddWorkloadRequest,
  AddWorkloadResponse as Schemas_AddWorkloadResponse,
  BadRequestException as Schemas_BadRequestException,
  CreateApplicationRequest as Schemas_CreateApplicationRequest,
  CreateApplicationResponse as Schemas_CreateApplicationResponse,
  CreateComponentRequest as Schemas_CreateComponentRequest,
  CreateLogPatternRequest as Schemas_CreateLogPatternRequest,
  CreateLogPatternResponse as Schemas_CreateLogPatternResponse,
  DeleteApplicationRequest as Schemas_DeleteApplicationRequest,
  DeleteComponentRequest as Schemas_DeleteComponentRequest,
  DeleteLogPatternRequest as Schemas_DeleteLogPatternRequest,
  DescribeApplicationRequest as Schemas_DescribeApplicationRequest,
  DescribeApplicationResponse as Schemas_DescribeApplicationResponse,
  DescribeComponentConfigurationRecommendationRequest as Schemas_DescribeComponentConfigurationRecommendationRequest,
  DescribeComponentConfigurationRecommendationResponse as Schemas_DescribeComponentConfigurationRecommendationResponse,
  DescribeComponentConfigurationRequest as Schemas_DescribeComponentConfigurationRequest,
  DescribeComponentConfigurationResponse as Schemas_DescribeComponentConfigurationResponse,
  DescribeComponentRequest as Schemas_DescribeComponentRequest,
  DescribeComponentResponse as Schemas_DescribeComponentResponse,
  DescribeLogPatternRequest as Schemas_DescribeLogPatternRequest,
  DescribeLogPatternResponse as Schemas_DescribeLogPatternResponse,
  DescribeObservationRequest as Schemas_DescribeObservationRequest,
  DescribeObservationResponse as Schemas_DescribeObservationResponse,
  DescribeProblemObservationsRequest as Schemas_DescribeProblemObservationsRequest,
  DescribeProblemObservationsResponse as Schemas_DescribeProblemObservationsResponse,
  DescribeProblemRequest as Schemas_DescribeProblemRequest,
  DescribeProblemResponse as Schemas_DescribeProblemResponse,
  DescribeWorkloadRequest as Schemas_DescribeWorkloadRequest,
  DescribeWorkloadResponse as Schemas_DescribeWorkloadResponse,
  InternalServerException as Schemas_InternalServerException,
  ListApplicationsRequest as Schemas_ListApplicationsRequest,
  ListApplicationsResponse as Schemas_ListApplicationsResponse,
  ListComponentsRequest as Schemas_ListComponentsRequest,
  ListComponentsResponse as Schemas_ListComponentsResponse,
  ListConfigurationHistoryRequest as Schemas_ListConfigurationHistoryRequest,
  ListConfigurationHistoryResponse as Schemas_ListConfigurationHistoryResponse,
  ListLogPatternSetsRequest as Schemas_ListLogPatternSetsRequest,
  ListLogPatternSetsResponse as Schemas_ListLogPatternSetsResponse,
  ListLogPatternsRequest as Schemas_ListLogPatternsRequest,
  ListLogPatternsResponse as Schemas_ListLogPatternsResponse,
  ListProblemsRequest as Schemas_ListProblemsRequest,
  ListProblemsResponse as Schemas_ListProblemsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListWorkloadsRequest as Schemas_ListWorkloadsRequest,
  ListWorkloadsResponse as Schemas_ListWorkloadsResponse,
  RemoveWorkloadRequest as Schemas_RemoveWorkloadRequest,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  TagResourceRequest as Schemas_TagResourceRequest,
  TagsAlreadyExistException as Schemas_TagsAlreadyExistException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateApplicationRequest as Schemas_UpdateApplicationRequest,
  UpdateApplicationResponse as Schemas_UpdateApplicationResponse,
  UpdateComponentConfigurationRequest as Schemas_UpdateComponentConfigurationRequest,
  UpdateComponentRequest as Schemas_UpdateComponentRequest,
  UpdateLogPatternRequest as Schemas_UpdateLogPatternRequest,
  UpdateLogPatternResponse as Schemas_UpdateLogPatternResponse,
  UpdateProblemRequest as Schemas_UpdateProblemRequest,
  UpdateWorkloadRequest as Schemas_UpdateWorkloadRequest,
  UpdateWorkloadResponse as Schemas_UpdateWorkloadResponse,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const applicationInsightsService: AwsServiceDefinition = {
  service: "com.amazonaws.applicationinsights#EC2WindowsBarleyService",
  version: "2018-11-25",
  protocol: "awsJson1_1",
  signingName: "applicationinsights",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://applicationinsights.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://applicationinsights.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://applicationinsights.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://applicationinsights.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://applicationinsights.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://applicationinsights.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://applicationinsights-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://applicationinsights-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://applicationinsights-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://applicationinsights-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://applicationinsights-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://applicationinsights-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://applicationinsights.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://applicationinsights.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://applicationinsights.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://applicationinsights.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://applicationinsights.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://applicationinsights.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://applicationinsights-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://applicationinsights-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://applicationinsights-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://applicationinsights-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://applicationinsights-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://applicationinsights-fips.{region}.api.amazonwebservices.eu",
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

const applicationInsightsErrorResourceInUseException = {
  name: "ResourceInUseException",
  code: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const applicationInsightsErrorValidationException = {
  name: "ValidationException",
  code: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const applicationInsightsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const applicationInsightsErrorInternalServerException = {
  name: "InternalServerException",
  code: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const applicationInsightsErrorTagsAlreadyExistException = {
  name: "TagsAlreadyExistException",
  retryable: null,
  schema: Schemas_TagsAlreadyExistException,
};

const applicationInsightsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const applicationInsightsErrorBadRequestException = {
  name: "BadRequestException",
  code: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const applicationInsightsErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const addWorkloadOperation = () =>
  ({
    name: "AddWorkload",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.AddWorkload",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddWorkloadRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddWorkloadRequest,
    output: Schemas_AddWorkloadResponse,
    errors: [
      applicationInsightsErrorResourceInUseException,
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.CreateApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateApplicationRequest,
    output: Schemas_CreateApplicationResponse,
    errors: [
      applicationInsightsErrorResourceInUseException,
      applicationInsightsErrorTagsAlreadyExistException,
      applicationInsightsErrorValidationException,
      applicationInsightsErrorAccessDeniedException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const createComponentOperation = () =>
  ({
    name: "CreateComponent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.CreateComponent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateComponentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateComponentRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationInsightsErrorResourceInUseException,
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const createLogPatternOperation = () =>
  ({
    name: "CreateLogPattern",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.CreateLogPattern",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateLogPatternRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateLogPatternRequest,
    output: Schemas_CreateLogPatternResponse,
    errors: [
      applicationInsightsErrorResourceInUseException,
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    name: "DeleteApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.DeleteApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteApplicationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationInsightsErrorBadRequestException,
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const deleteComponentOperation = () =>
  ({
    name: "DeleteComponent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.DeleteComponent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteComponentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteComponentRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const deleteLogPatternOperation = () =>
  ({
    name: "DeleteLogPattern",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.DeleteLogPattern",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteLogPatternRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteLogPatternRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationInsightsErrorBadRequestException,
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const describeApplicationOperation = () =>
  ({
    name: "DescribeApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.DescribeApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeApplicationRequest,
    output: Schemas_DescribeApplicationResponse,
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const describeComponentOperation = () =>
  ({
    name: "DescribeComponent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.DescribeComponent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeComponentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeComponentRequest,
    output: Schemas_DescribeComponentResponse,
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const describeComponentConfigurationOperation = () =>
  ({
    name: "DescribeComponentConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.DescribeComponentConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeComponentConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeComponentConfigurationRequest,
    output: Schemas_DescribeComponentConfigurationResponse,
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const describeComponentConfigurationRecommendationOperation = () =>
  ({
    name: "DescribeComponentConfigurationRecommendation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeComponentConfigurationRecommendationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeComponentConfigurationRecommendationRequest,
    output: Schemas_DescribeComponentConfigurationRecommendationResponse,
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const describeLogPatternOperation = () =>
  ({
    name: "DescribeLogPattern",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.DescribeLogPattern",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeLogPatternRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeLogPatternRequest,
    output: Schemas_DescribeLogPatternResponse,
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const describeObservationOperation = () =>
  ({
    name: "DescribeObservation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.DescribeObservation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeObservationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeObservationRequest,
    output: Schemas_DescribeObservationResponse,
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const describeProblemOperation = () =>
  ({
    name: "DescribeProblem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.DescribeProblem",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeProblemRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeProblemRequest,
    output: Schemas_DescribeProblemResponse,
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const describeProblemObservationsOperation = () =>
  ({
    name: "DescribeProblemObservations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.DescribeProblemObservations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeProblemObservationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeProblemObservationsRequest,
    output: Schemas_DescribeProblemObservationsResponse,
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const describeWorkloadOperation = () =>
  ({
    name: "DescribeWorkload",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.DescribeWorkload",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeWorkloadRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeWorkloadRequest,
    output: Schemas_DescribeWorkloadResponse,
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const listApplicationsOperation = () =>
  ({
    name: "ListApplications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.ListApplications",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListApplicationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListApplicationsRequest,
    output: Schemas_ListApplicationsResponse,
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const listComponentsOperation = () =>
  ({
    name: "ListComponents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.ListComponents",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListComponentsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListComponentsRequest,
    output: Schemas_ListComponentsResponse,
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const listConfigurationHistoryOperation = () =>
  ({
    name: "ListConfigurationHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.ListConfigurationHistory",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListConfigurationHistoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListConfigurationHistoryRequest,
    output: Schemas_ListConfigurationHistoryResponse,
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const listLogPatternSetsOperation = () =>
  ({
    name: "ListLogPatternSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.ListLogPatternSets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListLogPatternSetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLogPatternSetsRequest,
    output: Schemas_ListLogPatternSetsResponse,
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const listLogPatternsOperation = () =>
  ({
    name: "ListLogPatterns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.ListLogPatterns",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListLogPatternsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLogPatternsRequest,
    output: Schemas_ListLogPatternsResponse,
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const listProblemsOperation = () =>
  ({
    name: "ListProblems",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.ListProblems",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListProblemsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListProblemsRequest,
    output: Schemas_ListProblemsResponse,
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.ListTagsForResource",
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
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
    ],
  }) as const;

const listWorkloadsOperation = () =>
  ({
    name: "ListWorkloads",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.ListWorkloads",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListWorkloadsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListWorkloadsRequest,
    output: Schemas_ListWorkloadsResponse,
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const removeWorkloadOperation = () =>
  ({
    name: "RemoveWorkload",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.RemoveWorkload",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RemoveWorkloadRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RemoveWorkloadRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.TagResource",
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
      applicationInsightsErrorTooManyTagsException,
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.UntagResource",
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
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
    ],
  }) as const;

const updateApplicationOperation = () =>
  ({
    name: "UpdateApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.UpdateApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateApplicationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateApplicationRequest,
    output: Schemas_UpdateApplicationResponse,
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const updateComponentOperation = () =>
  ({
    name: "UpdateComponent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.UpdateComponent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateComponentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateComponentRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationInsightsErrorResourceInUseException,
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const updateComponentConfigurationOperation = () =>
  ({
    name: "UpdateComponentConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.UpdateComponentConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateComponentConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateComponentConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationInsightsErrorResourceInUseException,
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const updateLogPatternOperation = () =>
  ({
    name: "UpdateLogPattern",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.UpdateLogPattern",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateLogPatternRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateLogPatternRequest,
    output: Schemas_UpdateLogPatternResponse,
    errors: [
      applicationInsightsErrorResourceInUseException,
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const updateProblemOperation = () =>
  ({
    name: "UpdateProblem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.UpdateProblem",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateProblemRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateProblemRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

const updateWorkloadOperation = () =>
  ({
    name: "UpdateWorkload",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EC2WindowsBarleyService.UpdateWorkload",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateWorkloadRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateWorkloadRequest,
    output: Schemas_UpdateWorkloadResponse,
    errors: [
      applicationInsightsErrorValidationException,
      applicationInsightsErrorResourceNotFoundException,
      applicationInsightsErrorInternalServerException,
    ],
  }) as const;

/** Adds a workload to a component. Each component can have at most five workloads. */
export const makeAddWorkload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(addWorkloadOperation()),
  );

/** Adds an application that is created from a resource group. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(createApplicationOperation()),
  );

/** Creates a custom component by grouping similar standalone instances to monitor. Success means AWS accepted the request. */
export const makeCreateComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(createComponentOperation()),
  );

/** Adds an log pattern to a LogPatternSet. */
export const makeCreateLogPattern = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(createLogPatternOperation()),
  );

/** Removes the specified application from monitoring. Does not delete the application. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(deleteApplicationOperation()),
  );

/** Ungroups a custom component. When you ungroup custom components, all applicable monitors that are set up for the component are removed and the instances revert to their standalone status. Success means AWS accepted the request. */
export const makeDeleteComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(deleteComponentOperation()),
  );

/** Removes the specified log pattern from a LogPatternSet. Success means AWS accepted the request. */
export const makeDeleteLogPattern = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(deleteLogPatternOperation()),
  );

/** Describes the application. */
export const makeDescribeApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(
      describeApplicationOperation(),
    ),
  );

/** Describes a component and lists the resources that are grouped together in a component. */
export const makeDescribeComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(describeComponentOperation()),
  );

/** Describes the monitoring configuration of the component. */
export const makeDescribeComponentConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(
      describeComponentConfigurationOperation(),
    ),
  );

/** Describes the recommended monitoring configuration of the component. */
export const makeDescribeComponentConfigurationRecommendation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(
      describeComponentConfigurationRecommendationOperation(),
    ),
  );

/** Describe a specific log pattern from a LogPatternSet. */
export const makeDescribeLogPattern = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(
      describeLogPatternOperation(),
    ),
  );

/** Describes an anomaly or error with the application. */
export const makeDescribeObservation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(
      describeObservationOperation(),
    ),
  );

/** Describes an application problem. */
export const makeDescribeProblem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(describeProblemOperation()),
  );

/** Describes the anomalies or errors associated with the problem. */
export const makeDescribeProblemObservations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(
      describeProblemObservationsOperation(),
    ),
  );

/** Describes a workload and its configuration. */
export const makeDescribeWorkload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(describeWorkloadOperation()),
  );

/** Lists the IDs of the applications that you are monitoring. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(listApplicationsOperation()),
  );

/** Lists the auto-grouped, standalone, and custom components of the application. This call returns one page. Use listComponentsPages to read subsequent pages. */
export const makeListComponents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(listComponentsOperation()),
  );

/** Lists the INFO, WARN, and ERROR events for periodic configuration updates performed by Application Insights. Examples of events represented are: This call returns one page. Use listConfigurationHistoryPages to read subsequent pages. */
export const makeListConfigurationHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(
      listConfigurationHistoryOperation(),
    ),
  );

/** Lists the log pattern sets in the specific application. This call returns one page. Use listLogPatternSetsPages to read subsequent pages. */
export const makeListLogPatternSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(
      listLogPatternSetsOperation(),
    ),
  );

/** Lists the log patterns in the specific log LogPatternSet. This call returns one page. Use listLogPatternsPages to read subsequent pages. */
export const makeListLogPatterns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(listLogPatternsOperation()),
  );

/** Lists the problems with your application. This call returns one page. Use listProblemsPages to read subsequent pages. */
export const makeListProblems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(listProblemsOperation()),
  );

/** Retrieve a list of the tags (keys and values) that are associated with a specified application. A tag is a label that you optionally define and associate with an application. Each tag consists of a required tag key and an optional associated tag value. A tag key is a general label that acts as a category for more specific tag values. A tag value acts as a descriptor within a tag key. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(
      listTagsForResourceOperation(),
    ),
  );

/** Lists the workloads that are configured on a given component. This call returns one page. Use listWorkloadsPages to read subsequent pages. */
export const makeListWorkloads = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(listWorkloadsOperation()),
  );

/** Remove workload from a component. Success means AWS accepted the request. */
export const makeRemoveWorkload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(removeWorkloadOperation()),
  );

/** Add one or more tags (keys and values) to a specified application. A tag is a label that you optionally define and associate with an application. Tags can help you categorize and manage application in different ways, such as by purpose, owner, environment, or other criteria. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(tagResourceOperation()),
  );

/** Remove one or more tags (keys and values) from a specified application. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(untagResourceOperation()),
  );

/** Updates the application. */
export const makeUpdateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(updateApplicationOperation()),
  );

/** Updates the custom component name and/or the list of resources that make up the component. Success means AWS accepted the request. */
export const makeUpdateComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(updateComponentOperation()),
  );

/** Updates the monitoring configurations for the component. The configuration input parameter is an escaped JSON of the configuration and should match the schema of what is returned by DescribeComponentConfigurationRecommendation. Success means AWS accepted the request. */
export const makeUpdateComponentConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(
      updateComponentConfigurationOperation(),
    ),
  );

/** Adds a log pattern to a LogPatternSet. */
export const makeUpdateLogPattern = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(updateLogPatternOperation()),
  );

/** Updates the visibility of the problem or specifies the problem as RESOLVED. Success means AWS accepted the request. */
export const makeUpdateProblem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(updateProblemOperation()),
  );

/** Adds a workload to a component. Each component can have at most five workloads. */
export const makeUpdateWorkload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationInsightsService)(updateWorkloadOperation()),
  );

/** The makeApplicationInsightsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeApplicationInsightsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(applicationInsightsService);
    const bindOperationPages = aws.bindOperationPages(
      applicationInsightsService,
    );
    const listApplicationsOperationDefinition = listApplicationsOperation();
    const listComponentsOperationDefinition = listComponentsOperation();
    const listConfigurationHistoryOperationDefinition =
      listConfigurationHistoryOperation();
    const listLogPatternSetsOperationDefinition = listLogPatternSetsOperation();
    const listLogPatternsOperationDefinition = listLogPatternsOperation();
    const listProblemsOperationDefinition = listProblemsOperation();
    const listWorkloadsOperationDefinition = listWorkloadsOperation();
    return {
      /** Adds a workload to a component. Each component can have at most five workloads. */
      addWorkload: bindOperation(addWorkloadOperation()),
      /** Adds an application that is created from a resource group. */
      createApplication: bindOperation(createApplicationOperation()),
      /** Creates a custom component by grouping similar standalone instances to monitor. Success means AWS accepted the request. */
      createComponent: bindOperation(createComponentOperation()),
      /** Adds an log pattern to a LogPatternSet. */
      createLogPattern: bindOperation(createLogPatternOperation()),
      /** Removes the specified application from monitoring. Does not delete the application. Success means AWS accepted the request. */
      deleteApplication: bindOperation(deleteApplicationOperation()),
      /** Ungroups a custom component. When you ungroup custom components, all applicable monitors that are set up for the component are removed and the instances revert to their standalone status. Success means AWS accepted the request. */
      deleteComponent: bindOperation(deleteComponentOperation()),
      /** Removes the specified log pattern from a LogPatternSet. Success means AWS accepted the request. */
      deleteLogPattern: bindOperation(deleteLogPatternOperation()),
      /** Describes the application. */
      describeApplication: bindOperation(describeApplicationOperation()),
      /** Describes a component and lists the resources that are grouped together in a component. */
      describeComponent: bindOperation(describeComponentOperation()),
      /** Describes the monitoring configuration of the component. */
      describeComponentConfiguration: bindOperation(
        describeComponentConfigurationOperation(),
      ),
      /** Describes the recommended monitoring configuration of the component. */
      describeComponentConfigurationRecommendation: bindOperation(
        describeComponentConfigurationRecommendationOperation(),
      ),
      /** Describe a specific log pattern from a LogPatternSet. */
      describeLogPattern: bindOperation(describeLogPatternOperation()),
      /** Describes an anomaly or error with the application. */
      describeObservation: bindOperation(describeObservationOperation()),
      /** Describes an application problem. */
      describeProblem: bindOperation(describeProblemOperation()),
      /** Describes the anomalies or errors associated with the problem. */
      describeProblemObservations: bindOperation(
        describeProblemObservationsOperation(),
      ),
      /** Describes a workload and its configuration. */
      describeWorkload: bindOperation(describeWorkloadOperation()),
      /** Lists the IDs of the applications that you are monitoring. This call returns one page. Use listApplicationsPages to read subsequent pages. */
      listApplications: bindOperation(listApplicationsOperationDefinition),
      /** Lists the auto-grouped, standalone, and custom components of the application. This call returns one page. Use listComponentsPages to read subsequent pages. */
      listComponents: bindOperation(listComponentsOperationDefinition),
      /** Lists the INFO, WARN, and ERROR events for periodic configuration updates performed by Application Insights. Examples of events represented are: This call returns one page. Use listConfigurationHistoryPages to read subsequent pages. */
      listConfigurationHistory: bindOperation(
        listConfigurationHistoryOperationDefinition,
      ),
      /** Lists the log pattern sets in the specific application. This call returns one page. Use listLogPatternSetsPages to read subsequent pages. */
      listLogPatternSets: bindOperation(listLogPatternSetsOperationDefinition),
      /** Lists the log patterns in the specific log LogPatternSet. This call returns one page. Use listLogPatternsPages to read subsequent pages. */
      listLogPatterns: bindOperation(listLogPatternsOperationDefinition),
      /** Lists the problems with your application. This call returns one page. Use listProblemsPages to read subsequent pages. */
      listProblems: bindOperation(listProblemsOperationDefinition),
      /** Retrieve a list of the tags (keys and values) that are associated with a specified application. A tag is a label that you optionally define and associate with an application. Each tag consists of a required tag key and an optional associated tag value. A tag key is a general label that acts as a category for more specific tag values. A tag value acts as a descriptor within a tag key. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists the workloads that are configured on a given component. This call returns one page. Use listWorkloadsPages to read subsequent pages. */
      listWorkloads: bindOperation(listWorkloadsOperationDefinition),
      /** Remove workload from a component. Success means AWS accepted the request. */
      removeWorkload: bindOperation(removeWorkloadOperation()),
      /** Add one or more tags (keys and values) to a specified application. A tag is a label that you optionally define and associate with an application. Tags can help you categorize and manage application in different ways, such as by purpose, owner, environment, or other criteria. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Remove one or more tags (keys and values) from a specified application. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the application. */
      updateApplication: bindOperation(updateApplicationOperation()),
      /** Updates the custom component name and/or the list of resources that make up the component. Success means AWS accepted the request. */
      updateComponent: bindOperation(updateComponentOperation()),
      /** Updates the monitoring configurations for the component. The configuration input parameter is an escaped JSON of the configuration and should match the schema of what is returned by DescribeComponentConfigurationRecommendation. Success means AWS accepted the request. */
      updateComponentConfiguration: bindOperation(
        updateComponentConfigurationOperation(),
      ),
      /** Adds a log pattern to a LogPatternSet. */
      updateLogPattern: bindOperation(updateLogPatternOperation()),
      /** Updates the visibility of the problem or specifies the problem as RESOLVED. Success means AWS accepted the request. */
      updateProblem: bindOperation(updateProblemOperation()),
      /** Adds a workload to a component. Each component can have at most five workloads. */
      updateWorkload: bindOperation(updateWorkloadOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationsPages: bindOperationPages(
        listApplicationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listComponentsPages: bindOperationPages(
        listComponentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConfigurationHistoryPages: bindOperationPages(
        listConfigurationHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLogPatternSetsPages: bindOperationPages(
        listLogPatternSetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLogPatternsPages: bindOperationPages(
        listLogPatternsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProblemsPages: bindOperationPages(listProblemsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkloadsPages: bindOperationPages(listWorkloadsOperationDefinition),
    };
  },
);
