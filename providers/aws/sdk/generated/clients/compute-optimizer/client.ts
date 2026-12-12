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
  DeleteRecommendationPreferencesRequest as Schemas_DeleteRecommendationPreferencesRequest,
  DescribeRecommendationExportJobsRequest as Schemas_DescribeRecommendationExportJobsRequest,
  DescribeRecommendationExportJobsResponse as Schemas_DescribeRecommendationExportJobsResponse,
  ExportAutoScalingGroupRecommendationsRequest as Schemas_ExportAutoScalingGroupRecommendationsRequest,
  ExportAutoScalingGroupRecommendationsResponse as Schemas_ExportAutoScalingGroupRecommendationsResponse,
  ExportEBSVolumeRecommendationsRequest as Schemas_ExportEBSVolumeRecommendationsRequest,
  ExportEBSVolumeRecommendationsResponse as Schemas_ExportEBSVolumeRecommendationsResponse,
  ExportEC2InstanceRecommendationsRequest as Schemas_ExportEC2InstanceRecommendationsRequest,
  ExportEC2InstanceRecommendationsResponse as Schemas_ExportEC2InstanceRecommendationsResponse,
  ExportECSServiceRecommendationsRequest as Schemas_ExportECSServiceRecommendationsRequest,
  ExportECSServiceRecommendationsResponse as Schemas_ExportECSServiceRecommendationsResponse,
  ExportIdleRecommendationsRequest as Schemas_ExportIdleRecommendationsRequest,
  ExportIdleRecommendationsResponse as Schemas_ExportIdleRecommendationsResponse,
  ExportLambdaFunctionRecommendationsRequest as Schemas_ExportLambdaFunctionRecommendationsRequest,
  ExportLambdaFunctionRecommendationsResponse as Schemas_ExportLambdaFunctionRecommendationsResponse,
  ExportLicenseRecommendationsRequest as Schemas_ExportLicenseRecommendationsRequest,
  ExportLicenseRecommendationsResponse as Schemas_ExportLicenseRecommendationsResponse,
  ExportRDSDatabaseRecommendationsRequest as Schemas_ExportRDSDatabaseRecommendationsRequest,
  ExportRDSDatabaseRecommendationsResponse as Schemas_ExportRDSDatabaseRecommendationsResponse,
  GetAutoScalingGroupRecommendationsRequest as Schemas_GetAutoScalingGroupRecommendationsRequest,
  GetAutoScalingGroupRecommendationsResponse as Schemas_GetAutoScalingGroupRecommendationsResponse,
  GetEBSVolumeRecommendationsRequest as Schemas_GetEBSVolumeRecommendationsRequest,
  GetEBSVolumeRecommendationsResponse as Schemas_GetEBSVolumeRecommendationsResponse,
  GetEC2InstanceRecommendationsRequest as Schemas_GetEC2InstanceRecommendationsRequest,
  GetEC2InstanceRecommendationsResponse as Schemas_GetEC2InstanceRecommendationsResponse,
  GetEC2RecommendationProjectedMetricsRequest as Schemas_GetEC2RecommendationProjectedMetricsRequest,
  GetEC2RecommendationProjectedMetricsResponse as Schemas_GetEC2RecommendationProjectedMetricsResponse,
  GetECSServiceRecommendationProjectedMetricsRequest as Schemas_GetECSServiceRecommendationProjectedMetricsRequest,
  GetECSServiceRecommendationProjectedMetricsResponse as Schemas_GetECSServiceRecommendationProjectedMetricsResponse,
  GetECSServiceRecommendationsRequest as Schemas_GetECSServiceRecommendationsRequest,
  GetECSServiceRecommendationsResponse as Schemas_GetECSServiceRecommendationsResponse,
  GetEffectiveRecommendationPreferencesRequest as Schemas_GetEffectiveRecommendationPreferencesRequest,
  GetEffectiveRecommendationPreferencesResponse as Schemas_GetEffectiveRecommendationPreferencesResponse,
  GetEnrollmentStatusesForOrganizationRequest as Schemas_GetEnrollmentStatusesForOrganizationRequest,
  GetEnrollmentStatusesForOrganizationResponse as Schemas_GetEnrollmentStatusesForOrganizationResponse,
  GetEnrollmentStatusRequest as Schemas_GetEnrollmentStatusRequest,
  GetEnrollmentStatusResponse as Schemas_GetEnrollmentStatusResponse,
  GetIdleRecommendationsRequest as Schemas_GetIdleRecommendationsRequest,
  GetIdleRecommendationsResponse as Schemas_GetIdleRecommendationsResponse,
  GetLambdaFunctionRecommendationsRequest as Schemas_GetLambdaFunctionRecommendationsRequest,
  GetLambdaFunctionRecommendationsResponse as Schemas_GetLambdaFunctionRecommendationsResponse,
  GetLicenseRecommendationsRequest as Schemas_GetLicenseRecommendationsRequest,
  GetLicenseRecommendationsResponse as Schemas_GetLicenseRecommendationsResponse,
  GetRDSDatabaseRecommendationProjectedMetricsRequest as Schemas_GetRDSDatabaseRecommendationProjectedMetricsRequest,
  GetRDSDatabaseRecommendationProjectedMetricsResponse as Schemas_GetRDSDatabaseRecommendationProjectedMetricsResponse,
  GetRDSDatabaseRecommendationsRequest as Schemas_GetRDSDatabaseRecommendationsRequest,
  GetRDSDatabaseRecommendationsResponse as Schemas_GetRDSDatabaseRecommendationsResponse,
  GetRecommendationPreferencesRequest as Schemas_GetRecommendationPreferencesRequest,
  GetRecommendationPreferencesResponse as Schemas_GetRecommendationPreferencesResponse,
  GetRecommendationSummariesRequest as Schemas_GetRecommendationSummariesRequest,
  GetRecommendationSummariesResponse as Schemas_GetRecommendationSummariesResponse,
  InternalServerException as Schemas_InternalServerException,
  InvalidParameterValueException as Schemas_InvalidParameterValueException,
  LimitExceededException as Schemas_LimitExceededException,
  MissingAuthenticationToken as Schemas_MissingAuthenticationToken,
  OptInRequiredException as Schemas_OptInRequiredException,
  PutRecommendationPreferencesRequest as Schemas_PutRecommendationPreferencesRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  ThrottlingException as Schemas_ThrottlingException,
  UpdateEnrollmentStatusRequest as Schemas_UpdateEnrollmentStatusRequest,
  UpdateEnrollmentStatusResponse as Schemas_UpdateEnrollmentStatusResponse,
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
  schema: Schemas_InvalidParameterValueException,
};

const computeOptimizerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const computeOptimizerErrorMissingAuthenticationToken = {
  name: "MissingAuthenticationToken",
  retryable: null,
  schema: Schemas_MissingAuthenticationToken,
};

const computeOptimizerErrorOptInRequiredException = {
  name: "OptInRequiredException",
  retryable: null,
  schema: Schemas_OptInRequiredException,
};

const computeOptimizerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const computeOptimizerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const computeOptimizerErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const computeOptimizerErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const computeOptimizerErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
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
      payload: Schemas_DeleteRecommendationPreferencesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteRecommendationPreferencesRequest,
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
      payload: Schemas_DescribeRecommendationExportJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeRecommendationExportJobsRequest,
    output: Schemas_DescribeRecommendationExportJobsResponse,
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
      payload: Schemas_ExportAutoScalingGroupRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ExportAutoScalingGroupRecommendationsRequest,
    output: Schemas_ExportAutoScalingGroupRecommendationsResponse,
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
      payload: Schemas_ExportEBSVolumeRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ExportEBSVolumeRecommendationsRequest,
    output: Schemas_ExportEBSVolumeRecommendationsResponse,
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
      payload: Schemas_ExportEC2InstanceRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ExportEC2InstanceRecommendationsRequest,
    output: Schemas_ExportEC2InstanceRecommendationsResponse,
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
      payload: Schemas_ExportECSServiceRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ExportECSServiceRecommendationsRequest,
    output: Schemas_ExportECSServiceRecommendationsResponse,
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
      payload: Schemas_ExportIdleRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ExportIdleRecommendationsRequest,
    output: Schemas_ExportIdleRecommendationsResponse,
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
      payload: Schemas_ExportLambdaFunctionRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ExportLambdaFunctionRecommendationsRequest,
    output: Schemas_ExportLambdaFunctionRecommendationsResponse,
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
      payload: Schemas_ExportLicenseRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ExportLicenseRecommendationsRequest,
    output: Schemas_ExportLicenseRecommendationsResponse,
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
      payload: Schemas_ExportRDSDatabaseRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ExportRDSDatabaseRecommendationsRequest,
    output: Schemas_ExportRDSDatabaseRecommendationsResponse,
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
      payload: Schemas_GetAutoScalingGroupRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAutoScalingGroupRecommendationsRequest,
    output: Schemas_GetAutoScalingGroupRecommendationsResponse,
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
      payload: Schemas_GetEBSVolumeRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetEBSVolumeRecommendationsRequest,
    output: Schemas_GetEBSVolumeRecommendationsResponse,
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
      payload: Schemas_GetEC2InstanceRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetEC2InstanceRecommendationsRequest,
    output: Schemas_GetEC2InstanceRecommendationsResponse,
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
      payload: Schemas_GetEC2RecommendationProjectedMetricsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetEC2RecommendationProjectedMetricsRequest,
    output: Schemas_GetEC2RecommendationProjectedMetricsResponse,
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
      payload: Schemas_GetECSServiceRecommendationProjectedMetricsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetECSServiceRecommendationProjectedMetricsRequest,
    output: Schemas_GetECSServiceRecommendationProjectedMetricsResponse,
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
      payload: Schemas_GetECSServiceRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetECSServiceRecommendationsRequest,
    output: Schemas_GetECSServiceRecommendationsResponse,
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
      payload: Schemas_GetEffectiveRecommendationPreferencesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetEffectiveRecommendationPreferencesRequest,
    output: Schemas_GetEffectiveRecommendationPreferencesResponse,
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
      payload: Schemas_GetEnrollmentStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetEnrollmentStatusRequest,
    output: Schemas_GetEnrollmentStatusResponse,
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
      payload: Schemas_GetEnrollmentStatusesForOrganizationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetEnrollmentStatusesForOrganizationRequest,
    output: Schemas_GetEnrollmentStatusesForOrganizationResponse,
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
      payload: Schemas_GetIdleRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetIdleRecommendationsRequest,
    output: Schemas_GetIdleRecommendationsResponse,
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
      payload: Schemas_GetLambdaFunctionRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetLambdaFunctionRecommendationsRequest,
    output: Schemas_GetLambdaFunctionRecommendationsResponse,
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
      payload: Schemas_GetLicenseRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetLicenseRecommendationsRequest,
    output: Schemas_GetLicenseRecommendationsResponse,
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
      payload: Schemas_GetRDSDatabaseRecommendationProjectedMetricsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetRDSDatabaseRecommendationProjectedMetricsRequest,
    output: Schemas_GetRDSDatabaseRecommendationProjectedMetricsResponse,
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
      payload: Schemas_GetRDSDatabaseRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetRDSDatabaseRecommendationsRequest,
    output: Schemas_GetRDSDatabaseRecommendationsResponse,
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
      payload: Schemas_GetRecommendationPreferencesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetRecommendationPreferencesRequest,
    output: Schemas_GetRecommendationPreferencesResponse,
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
      payload: Schemas_GetRecommendationSummariesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetRecommendationSummariesRequest,
    output: Schemas_GetRecommendationSummariesResponse,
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
      payload: Schemas_PutRecommendationPreferencesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutRecommendationPreferencesRequest,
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
      payload: Schemas_UpdateEnrollmentStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateEnrollmentStatusRequest,
    output: Schemas_UpdateEnrollmentStatusResponse,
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
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      deleteRecommendationPreferencesOperation(),
    ),
  );

/** Describes recommendation export jobs created in the last seven days. This call returns one page. Use describeRecommendationExportJobsPages to read subsequent pages. */
export const makeDescribeRecommendationExportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      describeRecommendationExportJobsOperation(),
    ),
  );

/** Exports optimization recommendations for Auto Scaling groups. */
export const makeExportAutoScalingGroupRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      exportAutoScalingGroupRecommendationsOperation(),
    ),
  );

/** Exports optimization recommendations for Amazon EBS volumes. */
export const makeExportEBSVolumeRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      exportEBSVolumeRecommendationsOperation(),
    ),
  );

/** Exports optimization recommendations for Amazon EC2 instances. */
export const makeExportEC2InstanceRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      exportEC2InstanceRecommendationsOperation(),
    ),
  );

/** Exports optimization recommendations for Amazon ECS services on Fargate. */
export const makeExportECSServiceRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      exportECSServiceRecommendationsOperation(),
    ),
  );

/** Export optimization recommendations for your idle resources. */
export const makeExportIdleRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      exportIdleRecommendationsOperation(),
    ),
  );

/** Exports optimization recommendations for Lambda functions. */
export const makeExportLambdaFunctionRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      exportLambdaFunctionRecommendationsOperation(),
    ),
  );

/** Export optimization recommendations for your licenses. */
export const makeExportLicenseRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      exportLicenseRecommendationsOperation(),
    ),
  );

/** Export optimization recommendations for your Amazon Aurora and Amazon Relational Database Service (Amazon RDS) databases. */
export const makeExportRDSDatabaseRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      exportRDSDatabaseRecommendationsOperation(),
    ),
  );

/** Returns Auto Scaling group recommendations. */
export const makeGetAutoScalingGroupRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getAutoScalingGroupRecommendationsOperation(),
    ),
  );

/** Returns Amazon Elastic Block Store (Amazon EBS) volume recommendations. */
export const makeGetEBSVolumeRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getEBSVolumeRecommendationsOperation(),
    ),
  );

/** Returns Amazon EC2 instance recommendations. */
export const makeGetEC2InstanceRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getEC2InstanceRecommendationsOperation(),
    ),
  );

/** Returns the projected utilization metrics of Amazon EC2 instance recommendations. */
export const makeGetEC2RecommendationProjectedMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getEC2RecommendationProjectedMetricsOperation(),
    ),
  );

/** Returns the projected metrics of Amazon ECS service recommendations. */
export const makeGetECSServiceRecommendationProjectedMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getECSServiceRecommendationProjectedMetricsOperation(),
    ),
  );

/** Returns Amazon ECS service recommendations. */
export const makeGetECSServiceRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getECSServiceRecommendationsOperation(),
    ),
  );

/** Returns the recommendation preferences that are in effect for a given resource, such as enhanced infrastructure metrics. Considers all applicable preferences that you might have set at the resource, account, and organization level. */
export const makeGetEffectiveRecommendationPreferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getEffectiveRecommendationPreferencesOperation(),
    ),
  );

/** Returns the enrollment (opt in) status of an account to the Compute Optimizer service. */
export const makeGetEnrollmentStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(getEnrollmentStatusOperation()),
  );

/** Returns the Compute Optimizer enrollment (opt-in) status of organization member accounts, if your account is an organization management account. This call returns one page. Use getEnrollmentStatusesForOrganizationPages to read subsequent pages. */
export const makeGetEnrollmentStatusesForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getEnrollmentStatusesForOrganizationOperation(),
    ),
  );

/** Returns idle resource recommendations. Compute Optimizer generates recommendations for idle resources that meet a specific set of requirements. For more information, see Resource requirements in the Compute Optimizer User Guide */
export const makeGetIdleRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getIdleRecommendationsOperation(),
    ),
  );

/** Returns Lambda function recommendations. This call returns one page. Use getLambdaFunctionRecommendationsPages to read subsequent pages. */
export const makeGetLambdaFunctionRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getLambdaFunctionRecommendationsOperation(),
    ),
  );

/** Returns license recommendations for Amazon EC2 instances that run on a specific license. */
export const makeGetLicenseRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getLicenseRecommendationsOperation(),
    ),
  );

/** Returns the projected metrics of Aurora and RDS database recommendations. */
export const makeGetRDSDatabaseRecommendationProjectedMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getRDSDatabaseRecommendationProjectedMetricsOperation(),
    ),
  );

/** Returns Amazon Aurora and RDS database recommendations. */
export const makeGetRDSDatabaseRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getRDSDatabaseRecommendationsOperation(),
    ),
  );

/** Returns existing recommendation preferences, such as enhanced infrastructure metrics. This call returns one page. Use getRecommendationPreferencesPages to read subsequent pages. */
export const makeGetRecommendationPreferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getRecommendationPreferencesOperation(),
    ),
  );

/** Returns the optimization findings for an account. This call returns one page. Use getRecommendationSummariesPages to read subsequent pages. */
export const makeGetRecommendationSummaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      getRecommendationSummariesOperation(),
    ),
  );

/** Creates a new recommendation preference or updates an existing recommendation preference, such as enhanced infrastructure metrics. Success means AWS accepted the request. */
export const makePutRecommendationPreferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      putRecommendationPreferencesOperation(),
    ),
  );

/** Updates the enrollment (opt in and opt out) status of an account to the Compute Optimizer service. */
export const makeUpdateEnrollmentStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerService)(
      updateEnrollmentStatusOperation(),
    ),
  );

/** The makeComputeOptimizerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeComputeOptimizerClient = /* @__PURE__ */ FxEffect_map(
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
