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
  DeleteRecommendationPreferencesRequest,
  DescribeRecommendationExportJobsRequest,
  DescribeRecommendationExportJobsResponse,
  ExportAutoScalingGroupRecommendationsRequest,
  ExportAutoScalingGroupRecommendationsResponse,
  ExportEBSVolumeRecommendationsRequest,
  ExportEBSVolumeRecommendationsResponse,
  ExportEC2InstanceRecommendationsRequest,
  ExportEC2InstanceRecommendationsResponse,
  ExportECSServiceRecommendationsRequest,
  ExportECSServiceRecommendationsResponse,
  ExportIdleRecommendationsRequest,
  ExportIdleRecommendationsResponse,
  ExportLambdaFunctionRecommendationsRequest,
  ExportLambdaFunctionRecommendationsResponse,
  ExportLicenseRecommendationsRequest,
  ExportLicenseRecommendationsResponse,
  ExportRDSDatabaseRecommendationsRequest,
  ExportRDSDatabaseRecommendationsResponse,
  GetAutoScalingGroupRecommendationsRequest,
  GetAutoScalingGroupRecommendationsResponse,
  GetEBSVolumeRecommendationsRequest,
  GetEBSVolumeRecommendationsResponse,
  GetEC2InstanceRecommendationsRequest,
  GetEC2InstanceRecommendationsResponse,
  GetEC2RecommendationProjectedMetricsRequest,
  GetEC2RecommendationProjectedMetricsResponse,
  GetECSServiceRecommendationProjectedMetricsRequest,
  GetECSServiceRecommendationProjectedMetricsResponse,
  GetECSServiceRecommendationsRequest,
  GetECSServiceRecommendationsResponse,
  GetEffectiveRecommendationPreferencesRequest,
  GetEffectiveRecommendationPreferencesResponse,
  GetEnrollmentStatusesForOrganizationRequest,
  GetEnrollmentStatusesForOrganizationResponse,
  GetEnrollmentStatusRequest,
  GetEnrollmentStatusResponse,
  GetIdleRecommendationsRequest,
  GetIdleRecommendationsResponse,
  GetLambdaFunctionRecommendationsRequest,
  GetLambdaFunctionRecommendationsResponse,
  GetLicenseRecommendationsRequest,
  GetLicenseRecommendationsResponse,
  GetRDSDatabaseRecommendationProjectedMetricsRequest,
  GetRDSDatabaseRecommendationProjectedMetricsResponse,
  GetRDSDatabaseRecommendationsRequest,
  GetRDSDatabaseRecommendationsResponse,
  GetRecommendationPreferencesRequest,
  GetRecommendationPreferencesResponse,
  GetRecommendationSummariesRequest,
  GetRecommendationSummariesResponse,
  InternalServerException,
  InvalidParameterValueException,
  LimitExceededException,
  MissingAuthenticationToken,
  OptInRequiredException,
  PutRecommendationPreferencesRequest,
  ResourceNotFoundException,
  ServiceUnavailableException,
  ThrottlingException,
  UpdateEnrollmentStatusRequest,
  UpdateEnrollmentStatusResponse,
} from "./schemas.js";

export const computeOptimizerService: AwsServiceDefinition = {
  service: "com.amazonaws.computeoptimizer#ComputeOptimizerService",
  version: "2019-11-01",
  protocol: "awsJson1_0",
  signingName: "compute-optimizer",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://compute-optimizer.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://compute-optimizer.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://compute-optimizer.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://compute-optimizer.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://compute-optimizer.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://compute-optimizer.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://compute-optimizer-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://compute-optimizer-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://compute-optimizer-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://compute-optimizer-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://compute-optimizer-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://compute-optimizer-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://compute-optimizer.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://compute-optimizer.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://compute-optimizer.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://compute-optimizer.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://compute-optimizer.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://compute-optimizer.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://compute-optimizer-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://compute-optimizer-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://compute-optimizer-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://compute-optimizer-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://compute-optimizer-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://compute-optimizer-fips.{region}.api.amazonwebservices.eu",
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

const computeOptimizerErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  retryable: null,
  schema: InvalidParameterValueException,
};

const computeOptimizerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const computeOptimizerErrorMissingAuthenticationToken = {
  name: "MissingAuthenticationToken",
  retryable: null,
  schema: MissingAuthenticationToken,
};

const computeOptimizerErrorOptInRequiredException = {
  name: "OptInRequiredException",
  retryable: null,
  schema: OptInRequiredException,
};

const computeOptimizerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const computeOptimizerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const computeOptimizerErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const computeOptimizerErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: ServiceUnavailableException,
};

const computeOptimizerErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const deleteRecommendationPreferencesOperation = () =>
  ({
    name: "DeleteRecommendationPreferences",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerService.DeleteRecommendationPreferences",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteRecommendationPreferencesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteRecommendationPreferencesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorResourceNotFoundException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const describeRecommendationExportJobsOperation = () =>
  ({
    name: "DescribeRecommendationExportJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerService.DescribeRecommendationExportJobs",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: DescribeRecommendationExportJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeRecommendationExportJobsRequest,
    output: DescribeRecommendationExportJobsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorResourceNotFoundException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const exportAutoScalingGroupRecommendationsOperation = () =>
  ({
    name: "ExportAutoScalingGroupRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerService.ExportAutoScalingGroupRecommendations",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: ExportAutoScalingGroupRecommendationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ExportAutoScalingGroupRecommendationsRequest,
    output: ExportAutoScalingGroupRecommendationsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorLimitExceededException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const exportEBSVolumeRecommendationsOperation = () =>
  ({
    name: "ExportEBSVolumeRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerService.ExportEBSVolumeRecommendations",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: ExportEBSVolumeRecommendationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ExportEBSVolumeRecommendationsRequest,
    output: ExportEBSVolumeRecommendationsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorLimitExceededException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const exportEC2InstanceRecommendationsOperation = () =>
  ({
    name: "ExportEC2InstanceRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerService.ExportEC2InstanceRecommendations",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: ExportEC2InstanceRecommendationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ExportEC2InstanceRecommendationsRequest,
    output: ExportEC2InstanceRecommendationsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorLimitExceededException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const exportECSServiceRecommendationsOperation = () =>
  ({
    name: "ExportECSServiceRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerService.ExportECSServiceRecommendations",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: ExportECSServiceRecommendationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ExportECSServiceRecommendationsRequest,
    output: ExportECSServiceRecommendationsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorLimitExceededException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const exportIdleRecommendationsOperation = () =>
  ({
    name: "ExportIdleRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerService.ExportIdleRecommendations",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: ExportIdleRecommendationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ExportIdleRecommendationsRequest,
    output: ExportIdleRecommendationsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorLimitExceededException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const exportLambdaFunctionRecommendationsOperation = () =>
  ({
    name: "ExportLambdaFunctionRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerService.ExportLambdaFunctionRecommendations",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: ExportLambdaFunctionRecommendationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ExportLambdaFunctionRecommendationsRequest,
    output: ExportLambdaFunctionRecommendationsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorLimitExceededException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const exportLicenseRecommendationsOperation = () =>
  ({
    name: "ExportLicenseRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerService.ExportLicenseRecommendations",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: ExportLicenseRecommendationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ExportLicenseRecommendationsRequest,
    output: ExportLicenseRecommendationsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorLimitExceededException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const exportRDSDatabaseRecommendationsOperation = () =>
  ({
    name: "ExportRDSDatabaseRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerService.ExportRDSDatabaseRecommendations",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: ExportRDSDatabaseRecommendationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ExportRDSDatabaseRecommendationsRequest,
    output: ExportRDSDatabaseRecommendationsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorLimitExceededException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const getAutoScalingGroupRecommendationsOperation = () =>
  ({
    name: "GetAutoScalingGroupRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerService.GetAutoScalingGroupRecommendations",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetAutoScalingGroupRecommendationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAutoScalingGroupRecommendationsRequest,
    output: GetAutoScalingGroupRecommendationsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorResourceNotFoundException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const getEBSVolumeRecommendationsOperation = () =>
  ({
    name: "GetEBSVolumeRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerService.GetEBSVolumeRecommendations",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetEBSVolumeRecommendationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetEBSVolumeRecommendationsRequest,
    output: GetEBSVolumeRecommendationsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorResourceNotFoundException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const getEC2InstanceRecommendationsOperation = () =>
  ({
    name: "GetEC2InstanceRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerService.GetEC2InstanceRecommendations",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetEC2InstanceRecommendationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetEC2InstanceRecommendationsRequest,
    output: GetEC2InstanceRecommendationsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorResourceNotFoundException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const getEC2RecommendationProjectedMetricsOperation = () =>
  ({
    name: "GetEC2RecommendationProjectedMetrics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerService.GetEC2RecommendationProjectedMetrics",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetEC2RecommendationProjectedMetricsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetEC2RecommendationProjectedMetricsRequest,
    output: GetEC2RecommendationProjectedMetricsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorResourceNotFoundException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const getECSServiceRecommendationProjectedMetricsOperation = () =>
  ({
    name: "GetECSServiceRecommendationProjectedMetrics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetECSServiceRecommendationProjectedMetricsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetECSServiceRecommendationProjectedMetricsRequest,
    output: GetECSServiceRecommendationProjectedMetricsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorResourceNotFoundException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const getECSServiceRecommendationsOperation = () =>
  ({
    name: "GetECSServiceRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerService.GetECSServiceRecommendations",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetECSServiceRecommendationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetECSServiceRecommendationsRequest,
    output: GetECSServiceRecommendationsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorResourceNotFoundException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const getEffectiveRecommendationPreferencesOperation = () =>
  ({
    name: "GetEffectiveRecommendationPreferences",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerService.GetEffectiveRecommendationPreferences",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetEffectiveRecommendationPreferencesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetEffectiveRecommendationPreferencesRequest,
    output: GetEffectiveRecommendationPreferencesResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorResourceNotFoundException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const getEnrollmentStatusOperation = () =>
  ({
    name: "GetEnrollmentStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerService.GetEnrollmentStatus",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetEnrollmentStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetEnrollmentStatusRequest,
    output: GetEnrollmentStatusResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const getEnrollmentStatusesForOrganizationOperation = () =>
  ({
    name: "GetEnrollmentStatusesForOrganization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerService.GetEnrollmentStatusesForOrganization",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: GetEnrollmentStatusesForOrganizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetEnrollmentStatusesForOrganizationRequest,
    output: GetEnrollmentStatusesForOrganizationResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const getIdleRecommendationsOperation = () =>
  ({
    name: "GetIdleRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerService.GetIdleRecommendations",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetIdleRecommendationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetIdleRecommendationsRequest,
    output: GetIdleRecommendationsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorResourceNotFoundException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const getLambdaFunctionRecommendationsOperation = () =>
  ({
    name: "GetLambdaFunctionRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerService.GetLambdaFunctionRecommendations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: GetLambdaFunctionRecommendationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetLambdaFunctionRecommendationsRequest,
    output: GetLambdaFunctionRecommendationsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorLimitExceededException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const getLicenseRecommendationsOperation = () =>
  ({
    name: "GetLicenseRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerService.GetLicenseRecommendations",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetLicenseRecommendationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetLicenseRecommendationsRequest,
    output: GetLicenseRecommendationsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorResourceNotFoundException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const getRDSDatabaseRecommendationProjectedMetricsOperation = () =>
  ({
    name: "GetRDSDatabaseRecommendationProjectedMetrics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerService.GetRDSDatabaseRecommendationProjectedMetrics",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetRDSDatabaseRecommendationProjectedMetricsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetRDSDatabaseRecommendationProjectedMetricsRequest,
    output: GetRDSDatabaseRecommendationProjectedMetricsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorResourceNotFoundException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const getRDSDatabaseRecommendationsOperation = () =>
  ({
    name: "GetRDSDatabaseRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerService.GetRDSDatabaseRecommendations",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetRDSDatabaseRecommendationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetRDSDatabaseRecommendationsRequest,
    output: GetRDSDatabaseRecommendationsResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorResourceNotFoundException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const getRecommendationPreferencesOperation = () =>
  ({
    name: "GetRecommendationPreferences",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerService.GetRecommendationPreferences",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: GetRecommendationPreferencesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetRecommendationPreferencesRequest,
    output: GetRecommendationPreferencesResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorResourceNotFoundException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const getRecommendationSummariesOperation = () =>
  ({
    name: "GetRecommendationSummaries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerService.GetRecommendationSummaries",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: GetRecommendationSummariesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetRecommendationSummariesRequest,
    output: GetRecommendationSummariesResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const putRecommendationPreferencesOperation = () =>
  ({
    name: "PutRecommendationPreferences",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerService.PutRecommendationPreferences",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: PutRecommendationPreferencesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutRecommendationPreferencesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorOptInRequiredException,
      computeOptimizerErrorResourceNotFoundException,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

const updateEnrollmentStatusOperation = () =>
  ({
    name: "UpdateEnrollmentStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerService.UpdateEnrollmentStatus",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateEnrollmentStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateEnrollmentStatusRequest,
    output: UpdateEnrollmentStatusResponse,
    errors: [
      computeOptimizerErrorInvalidParameterValueException,
      computeOptimizerErrorAccessDeniedException,
      computeOptimizerErrorMissingAuthenticationToken,
      computeOptimizerErrorThrottlingException,
      computeOptimizerErrorInternalServerException,
      computeOptimizerErrorServiceUnavailableException,
    ],
  }) as const;

/** Deletes a recommendation preference, such as enhanced infrastructure metrics. Success means AWS accepted the request. */
export const makeDeleteRecommendationPreferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      deleteRecommendationPreferencesOperation(),
    ),
  );

/** Describes recommendation export jobs created in the last seven days. This call returns one page. Use describeRecommendationExportJobsPages to read subsequent pages. */
export const makeDescribeRecommendationExportJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      describeRecommendationExportJobsOperation(),
    ),
  );

/** Exports optimization recommendations for Auto Scaling groups. */
export const makeExportAutoScalingGroupRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      exportAutoScalingGroupRecommendationsOperation(),
    ),
  );

/** Exports optimization recommendations for Amazon EBS volumes. */
export const makeExportEBSVolumeRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      exportEBSVolumeRecommendationsOperation(),
    ),
  );

/** Exports optimization recommendations for Amazon EC2 instances. */
export const makeExportEC2InstanceRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      exportEC2InstanceRecommendationsOperation(),
    ),
  );

/** Exports optimization recommendations for Amazon ECS services on Fargate. */
export const makeExportECSServiceRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      exportECSServiceRecommendationsOperation(),
    ),
  );

/** Export optimization recommendations for your idle resources. */
export const makeExportIdleRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      exportIdleRecommendationsOperation(),
    ),
  );

/** Exports optimization recommendations for Lambda functions. */
export const makeExportLambdaFunctionRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      exportLambdaFunctionRecommendationsOperation(),
    ),
  );

/** Export optimization recommendations for your licenses. */
export const makeExportLicenseRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      exportLicenseRecommendationsOperation(),
    ),
  );

/** Export optimization recommendations for your Amazon Aurora and Amazon Relational Database Service (Amazon RDS) databases. */
export const makeExportRDSDatabaseRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      exportRDSDatabaseRecommendationsOperation(),
    ),
  );

/** Returns Auto Scaling group recommendations. */
export const makeGetAutoScalingGroupRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getAutoScalingGroupRecommendationsOperation(),
    ),
  );

/** Returns Amazon Elastic Block Store (Amazon EBS) volume recommendations. */
export const makeGetEBSVolumeRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getEBSVolumeRecommendationsOperation(),
    ),
  );

/** Returns Amazon EC2 instance recommendations. */
export const makeGetEC2InstanceRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getEC2InstanceRecommendationsOperation(),
    ),
  );

/** Returns the projected utilization metrics of Amazon EC2 instance recommendations. */
export const makeGetEC2RecommendationProjectedMetrics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getEC2RecommendationProjectedMetricsOperation(),
    ),
  );

/** Returns the projected metrics of Amazon ECS service recommendations. */
export const makeGetECSServiceRecommendationProjectedMetrics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getECSServiceRecommendationProjectedMetricsOperation(),
    ),
  );

/** Returns Amazon ECS service recommendations. */
export const makeGetECSServiceRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getECSServiceRecommendationsOperation(),
    ),
  );

/** Returns the recommendation preferences that are in effect for a given resource, such as enhanced infrastructure metrics. Considers all applicable preferences that you might have set at the resource, account, and organization level. */
export const makeGetEffectiveRecommendationPreferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getEffectiveRecommendationPreferencesOperation(),
    ),
  );

/** Returns the enrollment (opt in) status of an account to the Compute Optimizer service. */
export const makeGetEnrollmentStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(getEnrollmentStatusOperation()),
  );

/** Returns the Compute Optimizer enrollment (opt-in) status of organization member accounts, if your account is an organization management account. This call returns one page. Use getEnrollmentStatusesForOrganizationPages to read subsequent pages. */
export const makeGetEnrollmentStatusesForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getEnrollmentStatusesForOrganizationOperation(),
    ),
  );

/** Returns idle resource recommendations. Compute Optimizer generates recommendations for idle resources that meet a specific set of requirements. For more information, see Resource requirements in the Compute Optimizer User Guide */
export const makeGetIdleRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getIdleRecommendationsOperation(),
    ),
  );

/** Returns Lambda function recommendations. This call returns one page. Use getLambdaFunctionRecommendationsPages to read subsequent pages. */
export const makeGetLambdaFunctionRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getLambdaFunctionRecommendationsOperation(),
    ),
  );

/** Returns license recommendations for Amazon EC2 instances that run on a specific license. */
export const makeGetLicenseRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getLicenseRecommendationsOperation(),
    ),
  );

/** Returns the projected metrics of Aurora and RDS database recommendations. */
export const makeGetRDSDatabaseRecommendationProjectedMetrics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getRDSDatabaseRecommendationProjectedMetricsOperation(),
    ),
  );

/** Returns Amazon Aurora and RDS database recommendations. */
export const makeGetRDSDatabaseRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getRDSDatabaseRecommendationsOperation(),
    ),
  );

/** Returns existing recommendation preferences, such as enhanced infrastructure metrics. This call returns one page. Use getRecommendationPreferencesPages to read subsequent pages. */
export const makeGetRecommendationPreferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getRecommendationPreferencesOperation(),
    ),
  );

/** Returns the optimization findings for an account. This call returns one page. Use getRecommendationSummariesPages to read subsequent pages. */
export const makeGetRecommendationSummaries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getRecommendationSummariesOperation(),
    ),
  );

/** Creates a new recommendation preference or updates an existing recommendation preference, such as enhanced infrastructure metrics. Success means AWS accepted the request. */
export const makePutRecommendationPreferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      putRecommendationPreferencesOperation(),
    ),
  );

/** Updates the enrollment (opt in and opt out) status of an account to the Compute Optimizer service. */
export const makeUpdateEnrollmentStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      updateEnrollmentStatusOperation(),
    ),
  );

/** The makeComputeOptimizerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeComputeOptimizerClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(computeOptimizerService);
    const bindOperationPages = aws.bindOperationPages(computeOptimizerService);
    const describeRecommendationExportJobsOperationDefinition =
      describeRecommendationExportJobsOperation();
    const getEnrollmentStatusesForOrganizationOperationDefinition =
      getEnrollmentStatusesForOrganizationOperation();
    const getLambdaFunctionRecommendationsOperationDefinition =
      getLambdaFunctionRecommendationsOperation();
    const getRecommendationPreferencesOperationDefinition =
      getRecommendationPreferencesOperation();
    const getRecommendationSummariesOperationDefinition =
      getRecommendationSummariesOperation();
    return {
      /** Deletes a recommendation preference, such as enhanced infrastructure metrics. Success means AWS accepted the request. */
      deleteRecommendationPreferences: bindOperation(
        deleteRecommendationPreferencesOperation(),
      ),
      /** Describes recommendation export jobs created in the last seven days. This call returns one page. Use describeRecommendationExportJobsPages to read subsequent pages. */
      describeRecommendationExportJobs: bindOperation(
        describeRecommendationExportJobsOperationDefinition,
      ),
      /** Exports optimization recommendations for Auto Scaling groups. */
      exportAutoScalingGroupRecommendations: bindOperation(
        exportAutoScalingGroupRecommendationsOperation(),
      ),
      /** Exports optimization recommendations for Amazon EBS volumes. */
      exportEBSVolumeRecommendations: bindOperation(
        exportEBSVolumeRecommendationsOperation(),
      ),
      /** Exports optimization recommendations for Amazon EC2 instances. */
      exportEC2InstanceRecommendations: bindOperation(
        exportEC2InstanceRecommendationsOperation(),
      ),
      /** Exports optimization recommendations for Amazon ECS services on Fargate. */
      exportECSServiceRecommendations: bindOperation(
        exportECSServiceRecommendationsOperation(),
      ),
      /** Export optimization recommendations for your idle resources. */
      exportIdleRecommendations: bindOperation(
        exportIdleRecommendationsOperation(),
      ),
      /** Exports optimization recommendations for Lambda functions. */
      exportLambdaFunctionRecommendations: bindOperation(
        exportLambdaFunctionRecommendationsOperation(),
      ),
      /** Export optimization recommendations for your licenses. */
      exportLicenseRecommendations: bindOperation(
        exportLicenseRecommendationsOperation(),
      ),
      /** Export optimization recommendations for your Amazon Aurora and Amazon Relational Database Service (Amazon RDS) databases. */
      exportRDSDatabaseRecommendations: bindOperation(
        exportRDSDatabaseRecommendationsOperation(),
      ),
      /** Returns Auto Scaling group recommendations. */
      getAutoScalingGroupRecommendations: bindOperation(
        getAutoScalingGroupRecommendationsOperation(),
      ),
      /** Returns Amazon Elastic Block Store (Amazon EBS) volume recommendations. */
      getEBSVolumeRecommendations: bindOperation(
        getEBSVolumeRecommendationsOperation(),
      ),
      /** Returns Amazon EC2 instance recommendations. */
      getEC2InstanceRecommendations: bindOperation(
        getEC2InstanceRecommendationsOperation(),
      ),
      /** Returns the projected utilization metrics of Amazon EC2 instance recommendations. */
      getEC2RecommendationProjectedMetrics: bindOperation(
        getEC2RecommendationProjectedMetricsOperation(),
      ),
      /** Returns the projected metrics of Amazon ECS service recommendations. */
      getECSServiceRecommendationProjectedMetrics: bindOperation(
        getECSServiceRecommendationProjectedMetricsOperation(),
      ),
      /** Returns Amazon ECS service recommendations. */
      getECSServiceRecommendations: bindOperation(
        getECSServiceRecommendationsOperation(),
      ),
      /** Returns the recommendation preferences that are in effect for a given resource, such as enhanced infrastructure metrics. Considers all applicable preferences that you might have set at the resource, account, and organization level. */
      getEffectiveRecommendationPreferences: bindOperation(
        getEffectiveRecommendationPreferencesOperation(),
      ),
      /** Returns the enrollment (opt in) status of an account to the Compute Optimizer service. */
      getEnrollmentStatus: bindOperation(getEnrollmentStatusOperation()),
      /** Returns the Compute Optimizer enrollment (opt-in) status of organization member accounts, if your account is an organization management account. This call returns one page. Use getEnrollmentStatusesForOrganizationPages to read subsequent pages. */
      getEnrollmentStatusesForOrganization: bindOperation(
        getEnrollmentStatusesForOrganizationOperationDefinition,
      ),
      /** Returns idle resource recommendations. Compute Optimizer generates recommendations for idle resources that meet a specific set of requirements. For more information, see Resource requirements in the Compute Optimizer User Guide */
      getIdleRecommendations: bindOperation(getIdleRecommendationsOperation()),
      /** Returns Lambda function recommendations. This call returns one page. Use getLambdaFunctionRecommendationsPages to read subsequent pages. */
      getLambdaFunctionRecommendations: bindOperation(
        getLambdaFunctionRecommendationsOperationDefinition,
      ),
      /** Returns license recommendations for Amazon EC2 instances that run on a specific license. */
      getLicenseRecommendations: bindOperation(
        getLicenseRecommendationsOperation(),
      ),
      /** Returns the projected metrics of Aurora and RDS database recommendations. */
      getRDSDatabaseRecommendationProjectedMetrics: bindOperation(
        getRDSDatabaseRecommendationProjectedMetricsOperation(),
      ),
      /** Returns Amazon Aurora and RDS database recommendations. */
      getRDSDatabaseRecommendations: bindOperation(
        getRDSDatabaseRecommendationsOperation(),
      ),
      /** Returns existing recommendation preferences, such as enhanced infrastructure metrics. This call returns one page. Use getRecommendationPreferencesPages to read subsequent pages. */
      getRecommendationPreferences: bindOperation(
        getRecommendationPreferencesOperationDefinition,
      ),
      /** Returns the optimization findings for an account. This call returns one page. Use getRecommendationSummariesPages to read subsequent pages. */
      getRecommendationSummaries: bindOperation(
        getRecommendationSummariesOperationDefinition,
      ),
      /** Creates a new recommendation preference or updates an existing recommendation preference, such as enhanced infrastructure metrics. Success means AWS accepted the request. */
      putRecommendationPreferences: bindOperation(
        putRecommendationPreferencesOperation(),
      ),
      /** Updates the enrollment (opt in and opt out) status of an account to the Compute Optimizer service. */
      updateEnrollmentStatus: bindOperation(updateEnrollmentStatusOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRecommendationExportJobsPages: bindOperationPages(
        describeRecommendationExportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getEnrollmentStatusesForOrganizationPages: bindOperationPages(
        getEnrollmentStatusesForOrganizationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getLambdaFunctionRecommendationsPages: bindOperationPages(
        getLambdaFunctionRecommendationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getRecommendationPreferencesPages: bindOperationPages(
        getRecommendationPreferencesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getRecommendationSummariesPages: bindOperationPages(
        getRecommendationSummariesOperationDefinition,
      ),
    };
  },
);
