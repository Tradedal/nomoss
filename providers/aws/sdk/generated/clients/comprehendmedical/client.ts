import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  DescribeEntitiesDetectionV2JobRequest as Schemas_DescribeEntitiesDetectionV2JobRequest,
  DescribeEntitiesDetectionV2JobResponse as Schemas_DescribeEntitiesDetectionV2JobResponse,
  DescribeICD10CMInferenceJobRequest as Schemas_DescribeICD10CMInferenceJobRequest,
  DescribeICD10CMInferenceJobResponse as Schemas_DescribeICD10CMInferenceJobResponse,
  DescribePHIDetectionJobRequest as Schemas_DescribePHIDetectionJobRequest,
  DescribePHIDetectionJobResponse as Schemas_DescribePHIDetectionJobResponse,
  DescribeRxNormInferenceJobRequest as Schemas_DescribeRxNormInferenceJobRequest,
  DescribeRxNormInferenceJobResponse as Schemas_DescribeRxNormInferenceJobResponse,
  DescribeSNOMEDCTInferenceJobRequest as Schemas_DescribeSNOMEDCTInferenceJobRequest,
  DescribeSNOMEDCTInferenceJobResponse as Schemas_DescribeSNOMEDCTInferenceJobResponse,
  DetectEntitiesRequest as Schemas_DetectEntitiesRequest,
  DetectEntitiesResponse as Schemas_DetectEntitiesResponse,
  DetectEntitiesV2Request as Schemas_DetectEntitiesV2Request,
  DetectEntitiesV2Response as Schemas_DetectEntitiesV2Response,
  DetectPHIRequest as Schemas_DetectPHIRequest,
  DetectPHIResponse as Schemas_DetectPHIResponse,
  InferICD10CMRequest as Schemas_InferICD10CMRequest,
  InferICD10CMResponse as Schemas_InferICD10CMResponse,
  InferRxNormRequest as Schemas_InferRxNormRequest,
  InferRxNormResponse as Schemas_InferRxNormResponse,
  InferSNOMEDCTRequest as Schemas_InferSNOMEDCTRequest,
  InferSNOMEDCTResponse as Schemas_InferSNOMEDCTResponse,
  InternalServerException as Schemas_InternalServerException,
  InvalidEncodingException as Schemas_InvalidEncodingException,
  InvalidRequestException as Schemas_InvalidRequestException,
  ListEntitiesDetectionV2JobsRequest as Schemas_ListEntitiesDetectionV2JobsRequest,
  ListEntitiesDetectionV2JobsResponse as Schemas_ListEntitiesDetectionV2JobsResponse,
  ListICD10CMInferenceJobsRequest as Schemas_ListICD10CMInferenceJobsRequest,
  ListICD10CMInferenceJobsResponse as Schemas_ListICD10CMInferenceJobsResponse,
  ListPHIDetectionJobsRequest as Schemas_ListPHIDetectionJobsRequest,
  ListPHIDetectionJobsResponse as Schemas_ListPHIDetectionJobsResponse,
  ListRxNormInferenceJobsRequest as Schemas_ListRxNormInferenceJobsRequest,
  ListRxNormInferenceJobsResponse as Schemas_ListRxNormInferenceJobsResponse,
  ListSNOMEDCTInferenceJobsRequest as Schemas_ListSNOMEDCTInferenceJobsRequest,
  ListSNOMEDCTInferenceJobsResponse as Schemas_ListSNOMEDCTInferenceJobsResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StartEntitiesDetectionV2JobRequest as Schemas_StartEntitiesDetectionV2JobRequest,
  StartEntitiesDetectionV2JobResponse as Schemas_StartEntitiesDetectionV2JobResponse,
  StartICD10CMInferenceJobRequest as Schemas_StartICD10CMInferenceJobRequest,
  StartICD10CMInferenceJobResponse as Schemas_StartICD10CMInferenceJobResponse,
  StartPHIDetectionJobRequest as Schemas_StartPHIDetectionJobRequest,
  StartPHIDetectionJobResponse as Schemas_StartPHIDetectionJobResponse,
  StartRxNormInferenceJobRequest as Schemas_StartRxNormInferenceJobRequest,
  StartRxNormInferenceJobResponse as Schemas_StartRxNormInferenceJobResponse,
  StartSNOMEDCTInferenceJobRequest as Schemas_StartSNOMEDCTInferenceJobRequest,
  StartSNOMEDCTInferenceJobResponse as Schemas_StartSNOMEDCTInferenceJobResponse,
  StopEntitiesDetectionV2JobRequest as Schemas_StopEntitiesDetectionV2JobRequest,
  StopEntitiesDetectionV2JobResponse as Schemas_StopEntitiesDetectionV2JobResponse,
  StopICD10CMInferenceJobRequest as Schemas_StopICD10CMInferenceJobRequest,
  StopICD10CMInferenceJobResponse as Schemas_StopICD10CMInferenceJobResponse,
  StopPHIDetectionJobRequest as Schemas_StopPHIDetectionJobRequest,
  StopPHIDetectionJobResponse as Schemas_StopPHIDetectionJobResponse,
  StopRxNormInferenceJobRequest as Schemas_StopRxNormInferenceJobRequest,
  StopRxNormInferenceJobResponse as Schemas_StopRxNormInferenceJobResponse,
  StopSNOMEDCTInferenceJobRequest as Schemas_StopSNOMEDCTInferenceJobRequest,
  StopSNOMEDCTInferenceJobResponse as Schemas_StopSNOMEDCTInferenceJobResponse,
  TextSizeLimitExceededException as Schemas_TextSizeLimitExceededException,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const comprehendMedicalService: AwsServiceDefinition = {
  service: "com.amazonaws.comprehendmedical#ComprehendMedical_20181030",
  version: "2018-10-30",
  protocol: "awsJson1_1",
  signingName: "comprehendmedical",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://comprehendmedical.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://comprehendmedical.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://comprehendmedical.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://comprehendmedical.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://comprehendmedical.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://comprehendmedical.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://comprehendmedical-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://comprehendmedical-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://comprehendmedical-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://comprehendmedical-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://comprehendmedical-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://comprehendmedical-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://comprehendmedical.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://comprehendmedical.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://comprehendmedical.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://comprehendmedical.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://comprehendmedical.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://comprehendmedical.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://comprehendmedical-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://comprehendmedical-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://comprehendmedical-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://comprehendmedical-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://comprehendmedical-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://comprehendmedical-fips.{region}.api.amazonwebservices.eu",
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

const comprehendMedicalErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const comprehendMedicalErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const comprehendMedicalErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const comprehendMedicalErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const comprehendMedicalErrorInvalidEncodingException = {
  name: "InvalidEncodingException",
  retryable: null,
  schema: Schemas_InvalidEncodingException,
};

const comprehendMedicalErrorTextSizeLimitExceededException = {
  name: "TextSizeLimitExceededException",
  retryable: null,
  schema: Schemas_TextSizeLimitExceededException,
};

const comprehendMedicalErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const comprehendMedicalErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const describeEntitiesDetectionV2JobOperation = () =>
  ({
    name: "DescribeEntitiesDetectionV2Job",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEntitiesDetectionV2JobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEntitiesDetectionV2JobRequest,
    output: Schemas_DescribeEntitiesDetectionV2JobResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorResourceNotFoundException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const describeICD10CMInferenceJobOperation = () =>
  ({
    name: "DescribeICD10CMInferenceJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.DescribeICD10CMInferenceJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeICD10CMInferenceJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeICD10CMInferenceJobRequest,
    output: Schemas_DescribeICD10CMInferenceJobResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorResourceNotFoundException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const describePHIDetectionJobOperation = () =>
  ({
    name: "DescribePHIDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.DescribePHIDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribePHIDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribePHIDetectionJobRequest,
    output: Schemas_DescribePHIDetectionJobResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorResourceNotFoundException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const describeRxNormInferenceJobOperation = () =>
  ({
    name: "DescribeRxNormInferenceJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.DescribeRxNormInferenceJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeRxNormInferenceJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeRxNormInferenceJobRequest,
    output: Schemas_DescribeRxNormInferenceJobResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorResourceNotFoundException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const describeSNOMEDCTInferenceJobOperation = () =>
  ({
    name: "DescribeSNOMEDCTInferenceJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeSNOMEDCTInferenceJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeSNOMEDCTInferenceJobRequest,
    output: Schemas_DescribeSNOMEDCTInferenceJobResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorResourceNotFoundException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const detectEntitiesOperation = () =>
  ({
    name: "DetectEntities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.DetectEntities",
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
      comprehendMedicalErrorInvalidEncodingException,
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorTextSizeLimitExceededException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
      comprehendMedicalErrorServiceUnavailableException,
    ],
  }) as const;

const detectEntitiesV2Operation = () =>
  ({
    name: "DetectEntitiesV2",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.DetectEntitiesV2",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetectEntitiesV2Request.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetectEntitiesV2Request,
    output: Schemas_DetectEntitiesV2Response,
    errors: [
      comprehendMedicalErrorInvalidEncodingException,
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorTextSizeLimitExceededException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
      comprehendMedicalErrorServiceUnavailableException,
    ],
  }) as const;

const detectPHIOperation = () =>
  ({
    name: "DetectPHI",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.DetectPHI",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetectPHIRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetectPHIRequest,
    output: Schemas_DetectPHIResponse,
    errors: [
      comprehendMedicalErrorInvalidEncodingException,
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorTextSizeLimitExceededException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
      comprehendMedicalErrorServiceUnavailableException,
    ],
  }) as const;

const inferICD10CMOperation = () =>
  ({
    name: "InferICD10CM",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.InferICD10CM",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_InferICD10CMRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_InferICD10CMRequest,
    output: Schemas_InferICD10CMResponse,
    errors: [
      comprehendMedicalErrorInvalidEncodingException,
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorTextSizeLimitExceededException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
      comprehendMedicalErrorServiceUnavailableException,
    ],
  }) as const;

const inferRxNormOperation = () =>
  ({
    name: "InferRxNorm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.InferRxNorm",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_InferRxNormRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_InferRxNormRequest,
    output: Schemas_InferRxNormResponse,
    errors: [
      comprehendMedicalErrorInvalidEncodingException,
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorTextSizeLimitExceededException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
      comprehendMedicalErrorServiceUnavailableException,
    ],
  }) as const;

const inferSNOMEDCTOperation = () =>
  ({
    name: "InferSNOMEDCT",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.InferSNOMEDCT",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_InferSNOMEDCTRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_InferSNOMEDCTRequest,
    output: Schemas_InferSNOMEDCTResponse,
    errors: [
      comprehendMedicalErrorInvalidEncodingException,
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorTextSizeLimitExceededException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
      comprehendMedicalErrorServiceUnavailableException,
    ],
  }) as const;

const listEntitiesDetectionV2JobsOperation = () =>
  ({
    name: "ListEntitiesDetectionV2Jobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListEntitiesDetectionV2JobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListEntitiesDetectionV2JobsRequest,
    output: Schemas_ListEntitiesDetectionV2JobsResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorValidationException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const listICD10CMInferenceJobsOperation = () =>
  ({
    name: "ListICD10CMInferenceJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.ListICD10CMInferenceJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListICD10CMInferenceJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListICD10CMInferenceJobsRequest,
    output: Schemas_ListICD10CMInferenceJobsResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorValidationException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const listPHIDetectionJobsOperation = () =>
  ({
    name: "ListPHIDetectionJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.ListPHIDetectionJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListPHIDetectionJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPHIDetectionJobsRequest,
    output: Schemas_ListPHIDetectionJobsResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorValidationException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const listRxNormInferenceJobsOperation = () =>
  ({
    name: "ListRxNormInferenceJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.ListRxNormInferenceJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListRxNormInferenceJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRxNormInferenceJobsRequest,
    output: Schemas_ListRxNormInferenceJobsResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorValidationException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const listSNOMEDCTInferenceJobsOperation = () =>
  ({
    name: "ListSNOMEDCTInferenceJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListSNOMEDCTInferenceJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListSNOMEDCTInferenceJobsRequest,
    output: Schemas_ListSNOMEDCTInferenceJobsResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorValidationException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const startEntitiesDetectionV2JobOperation = () =>
  ({
    name: "StartEntitiesDetectionV2Job",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.StartEntitiesDetectionV2Job",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_StartEntitiesDetectionV2JobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartEntitiesDetectionV2JobRequest,
    output: Schemas_StartEntitiesDetectionV2JobResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorResourceNotFoundException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const startICD10CMInferenceJobOperation = () =>
  ({
    name: "StartICD10CMInferenceJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.StartICD10CMInferenceJob",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_StartICD10CMInferenceJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartICD10CMInferenceJobRequest,
    output: Schemas_StartICD10CMInferenceJobResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorResourceNotFoundException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const startPHIDetectionJobOperation = () =>
  ({
    name: "StartPHIDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.StartPHIDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_StartPHIDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartPHIDetectionJobRequest,
    output: Schemas_StartPHIDetectionJobResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorResourceNotFoundException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const startRxNormInferenceJobOperation = () =>
  ({
    name: "StartRxNormInferenceJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.StartRxNormInferenceJob",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_StartRxNormInferenceJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartRxNormInferenceJobRequest,
    output: Schemas_StartRxNormInferenceJobResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorResourceNotFoundException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const startSNOMEDCTInferenceJobOperation = () =>
  ({
    name: "StartSNOMEDCTInferenceJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.StartSNOMEDCTInferenceJob",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_StartSNOMEDCTInferenceJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartSNOMEDCTInferenceJobRequest,
    output: Schemas_StartSNOMEDCTInferenceJobResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorResourceNotFoundException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const stopEntitiesDetectionV2JobOperation = () =>
  ({
    name: "StopEntitiesDetectionV2Job",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.StopEntitiesDetectionV2Job",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopEntitiesDetectionV2JobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopEntitiesDetectionV2JobRequest,
    output: Schemas_StopEntitiesDetectionV2JobResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorResourceNotFoundException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const stopICD10CMInferenceJobOperation = () =>
  ({
    name: "StopICD10CMInferenceJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.StopICD10CMInferenceJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopICD10CMInferenceJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopICD10CMInferenceJobRequest,
    output: Schemas_StopICD10CMInferenceJobResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorResourceNotFoundException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const stopPHIDetectionJobOperation = () =>
  ({
    name: "StopPHIDetectionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.StopPHIDetectionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopPHIDetectionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopPHIDetectionJobRequest,
    output: Schemas_StopPHIDetectionJobResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorResourceNotFoundException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const stopRxNormInferenceJobOperation = () =>
  ({
    name: "StopRxNormInferenceJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.StopRxNormInferenceJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopRxNormInferenceJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopRxNormInferenceJobRequest,
    output: Schemas_StopRxNormInferenceJobResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorResourceNotFoundException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

const stopSNOMEDCTInferenceJobOperation = () =>
  ({
    name: "StopSNOMEDCTInferenceJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComprehendMedical_20181030.StopSNOMEDCTInferenceJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopSNOMEDCTInferenceJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopSNOMEDCTInferenceJobRequest,
    output: Schemas_StopSNOMEDCTInferenceJobResponse,
    errors: [
      comprehendMedicalErrorInvalidRequestException,
      comprehendMedicalErrorResourceNotFoundException,
      comprehendMedicalErrorTooManyRequestsException,
      comprehendMedicalErrorInternalServerException,
    ],
  }) as const;

/** Gets the properties associated with a medical entities detection job. Use this operation to get the status of a detection job. */
export const makeDescribeEntitiesDetectionV2Job = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      describeEntitiesDetectionV2JobOperation(),
    ),
  );

/** Gets the properties associated with an InferICD10CM job. Use this operation to get the status of an inference job. */
export const makeDescribeICD10CMInferenceJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      describeICD10CMInferenceJobOperation(),
    ),
  );

/** Gets the properties associated with a protected health information (PHI) detection job. Use this operation to get the status of a detection job. */
export const makeDescribePHIDetectionJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      describePHIDetectionJobOperation(),
    ),
  );

/** Gets the properties associated with an InferRxNorm job. Use this operation to get the status of an inference job. */
export const makeDescribeRxNormInferenceJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      describeRxNormInferenceJobOperation(),
    ),
  );

/** Gets the properties associated with an InferSNOMEDCT job. Use this operation to get the status of an inference job. */
export const makeDescribeSNOMEDCTInferenceJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      describeSNOMEDCTInferenceJobOperation(),
    ),
  );

/** The DetectEntities operation is deprecated. You should use the DetectEntitiesV2 operation instead. */
export const makeDetectEntities = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(detectEntitiesOperation()),
  );

/** Inspects the clinical text for a variety of medical entities and returns specific information about them such as entity category, location, and confidence score on that information. Amazon Comprehend Medical only detects medical entities in English language texts. */
export const makeDetectEntitiesV2 = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(detectEntitiesV2Operation()),
  );

/** Inspects the clinical text for protected health information (PHI) entities and returns the entity category, location, and confidence score for each entity. Amazon Comprehend Medical only detects entities in English language texts. */
export const makeDetectPHI = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(detectPHIOperation()),
  );

/** InferICD10CM detects medical conditions as entities listed in a patient record and links those entities to normalized concept identifiers in the ICD-10-CM knowledge base from the Centers for Disease Control. Amazon Comprehend Medical only detects medical entities in English language texts. */
export const makeInferICD10CM = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(inferICD10CMOperation()),
  );

/** InferRxNorm detects medications as entities listed in a patient record and links to the normalized concept identifiers in the RxNorm database from the National Library of Medicine. Amazon Comprehend Medical only detects medical entities in English language texts. */
export const makeInferRxNorm = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(inferRxNormOperation()),
  );

/** InferSNOMEDCT detects possible medical concepts as entities and links them to codes from the Systematized Nomenclature of Medicine, Clinical Terms (SNOMED-CT) ontology */
export const makeInferSNOMEDCT = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(inferSNOMEDCTOperation()),
  );

/** Gets a list of medical entity detection jobs that you have submitted. */
export const makeListEntitiesDetectionV2Jobs = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      listEntitiesDetectionV2JobsOperation(),
    ),
  );

/** Gets a list of InferICD10CM jobs that you have submitted. */
export const makeListICD10CMInferenceJobs = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      listICD10CMInferenceJobsOperation(),
    ),
  );

/** Gets a list of protected health information (PHI) detection jobs you have submitted. */
export const makeListPHIDetectionJobs = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      listPHIDetectionJobsOperation(),
    ),
  );

/** Gets a list of InferRxNorm jobs that you have submitted. */
export const makeListRxNormInferenceJobs = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      listRxNormInferenceJobsOperation(),
    ),
  );

/** Gets a list of InferSNOMEDCT jobs a user has submitted. */
export const makeListSNOMEDCTInferenceJobs = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      listSNOMEDCTInferenceJobsOperation(),
    ),
  );

/** Starts an asynchronous medical entity detection job for a collection of documents. Use the DescribeEntitiesDetectionV2Job operation to track the status of a job. */
export const makeStartEntitiesDetectionV2Job = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      startEntitiesDetectionV2JobOperation(),
    ),
  );

/** Starts an asynchronous job to detect medical conditions and link them to the ICD-10-CM ontology. Use the DescribeICD10CMInferenceJob operation to track the status of a job. */
export const makeStartICD10CMInferenceJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      startICD10CMInferenceJobOperation(),
    ),
  );

/** Starts an asynchronous job to detect protected health information (PHI). Use the DescribePHIDetectionJob operation to track the status of a job. */
export const makeStartPHIDetectionJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      startPHIDetectionJobOperation(),
    ),
  );

/** Starts an asynchronous job to detect medication entities and link them to the RxNorm ontology. Use the DescribeRxNormInferenceJob operation to track the status of a job. */
export const makeStartRxNormInferenceJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      startRxNormInferenceJobOperation(),
    ),
  );

/** Starts an asynchronous job to detect medical concepts and link them to the SNOMED-CT ontology. Use the DescribeSNOMEDCTInferenceJob operation to track the status of a job. */
export const makeStartSNOMEDCTInferenceJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      startSNOMEDCTInferenceJobOperation(),
    ),
  );

/** Stops a medical entities detection job in progress. */
export const makeStopEntitiesDetectionV2Job = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      stopEntitiesDetectionV2JobOperation(),
    ),
  );

/** Stops an InferICD10CM inference job in progress. */
export const makeStopICD10CMInferenceJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      stopICD10CMInferenceJobOperation(),
    ),
  );

/** Stops a protected health information (PHI) detection job in progress. */
export const makeStopPHIDetectionJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(stopPHIDetectionJobOperation()),
  );

/** Stops an InferRxNorm inference job in progress. */
export const makeStopRxNormInferenceJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      stopRxNormInferenceJobOperation(),
    ),
  );

/** Stops an InferSNOMEDCT inference job in progress. */
export const makeStopSNOMEDCTInferenceJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(comprehendMedicalService)(
      stopSNOMEDCTInferenceJobOperation(),
    ),
  );

/** The makeComprehendMedicalClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeComprehendMedicalClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(comprehendMedicalService);
    return {
      /** Gets the properties associated with a medical entities detection job. Use this operation to get the status of a detection job. */
      describeEntitiesDetectionV2Job: bindOperation(
        describeEntitiesDetectionV2JobOperation(),
      ),
      /** Gets the properties associated with an InferICD10CM job. Use this operation to get the status of an inference job. */
      describeICD10CMInferenceJob: bindOperation(
        describeICD10CMInferenceJobOperation(),
      ),
      /** Gets the properties associated with a protected health information (PHI) detection job. Use this operation to get the status of a detection job. */
      describePHIDetectionJob: bindOperation(
        describePHIDetectionJobOperation(),
      ),
      /** Gets the properties associated with an InferRxNorm job. Use this operation to get the status of an inference job. */
      describeRxNormInferenceJob: bindOperation(
        describeRxNormInferenceJobOperation(),
      ),
      /** Gets the properties associated with an InferSNOMEDCT job. Use this operation to get the status of an inference job. */
      describeSNOMEDCTInferenceJob: bindOperation(
        describeSNOMEDCTInferenceJobOperation(),
      ),
      /** The DetectEntities operation is deprecated. You should use the DetectEntitiesV2 operation instead. */
      detectEntities: bindOperation(detectEntitiesOperation()),
      /** Inspects the clinical text for a variety of medical entities and returns specific information about them such as entity category, location, and confidence score on that information. Amazon Comprehend Medical only detects medical entities in English language texts. */
      detectEntitiesV2: bindOperation(detectEntitiesV2Operation()),
      /** Inspects the clinical text for protected health information (PHI) entities and returns the entity category, location, and confidence score for each entity. Amazon Comprehend Medical only detects entities in English language texts. */
      detectPHI: bindOperation(detectPHIOperation()),
      /** InferICD10CM detects medical conditions as entities listed in a patient record and links those entities to normalized concept identifiers in the ICD-10-CM knowledge base from the Centers for Disease Control. Amazon Comprehend Medical only detects medical entities in English language texts. */
      inferICD10CM: bindOperation(inferICD10CMOperation()),
      /** InferRxNorm detects medications as entities listed in a patient record and links to the normalized concept identifiers in the RxNorm database from the National Library of Medicine. Amazon Comprehend Medical only detects medical entities in English language texts. */
      inferRxNorm: bindOperation(inferRxNormOperation()),
      /** InferSNOMEDCT detects possible medical concepts as entities and links them to codes from the Systematized Nomenclature of Medicine, Clinical Terms (SNOMED-CT) ontology */
      inferSNOMEDCT: bindOperation(inferSNOMEDCTOperation()),
      /** Gets a list of medical entity detection jobs that you have submitted. */
      listEntitiesDetectionV2Jobs: bindOperation(
        listEntitiesDetectionV2JobsOperation(),
      ),
      /** Gets a list of InferICD10CM jobs that you have submitted. */
      listICD10CMInferenceJobs: bindOperation(
        listICD10CMInferenceJobsOperation(),
      ),
      /** Gets a list of protected health information (PHI) detection jobs you have submitted. */
      listPHIDetectionJobs: bindOperation(listPHIDetectionJobsOperation()),
      /** Gets a list of InferRxNorm jobs that you have submitted. */
      listRxNormInferenceJobs: bindOperation(
        listRxNormInferenceJobsOperation(),
      ),
      /** Gets a list of InferSNOMEDCT jobs a user has submitted. */
      listSNOMEDCTInferenceJobs: bindOperation(
        listSNOMEDCTInferenceJobsOperation(),
      ),
      /** Starts an asynchronous medical entity detection job for a collection of documents. Use the DescribeEntitiesDetectionV2Job operation to track the status of a job. */
      startEntitiesDetectionV2Job: bindOperation(
        startEntitiesDetectionV2JobOperation(),
      ),
      /** Starts an asynchronous job to detect medical conditions and link them to the ICD-10-CM ontology. Use the DescribeICD10CMInferenceJob operation to track the status of a job. */
      startICD10CMInferenceJob: bindOperation(
        startICD10CMInferenceJobOperation(),
      ),
      /** Starts an asynchronous job to detect protected health information (PHI). Use the DescribePHIDetectionJob operation to track the status of a job. */
      startPHIDetectionJob: bindOperation(startPHIDetectionJobOperation()),
      /** Starts an asynchronous job to detect medication entities and link them to the RxNorm ontology. Use the DescribeRxNormInferenceJob operation to track the status of a job. */
      startRxNormInferenceJob: bindOperation(
        startRxNormInferenceJobOperation(),
      ),
      /** Starts an asynchronous job to detect medical concepts and link them to the SNOMED-CT ontology. Use the DescribeSNOMEDCTInferenceJob operation to track the status of a job. */
      startSNOMEDCTInferenceJob: bindOperation(
        startSNOMEDCTInferenceJobOperation(),
      ),
      /** Stops a medical entities detection job in progress. */
      stopEntitiesDetectionV2Job: bindOperation(
        stopEntitiesDetectionV2JobOperation(),
      ),
      /** Stops an InferICD10CM inference job in progress. */
      stopICD10CMInferenceJob: bindOperation(
        stopICD10CMInferenceJobOperation(),
      ),
      /** Stops a protected health information (PHI) detection job in progress. */
      stopPHIDetectionJob: bindOperation(stopPHIDetectionJobOperation()),
      /** Stops an InferRxNorm inference job in progress. */
      stopRxNormInferenceJob: bindOperation(stopRxNormInferenceJobOperation()),
      /** Stops an InferSNOMEDCT inference job in progress. */
      stopSNOMEDCTInferenceJob: bindOperation(
        stopSNOMEDCTInferenceJobOperation(),
      ),
    };
  },
);
