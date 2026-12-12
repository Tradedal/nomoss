import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  ConcurrentUpdateException as Schemas_ConcurrentUpdateException,
  CreateScalingPlanRequest as Schemas_CreateScalingPlanRequest,
  CreateScalingPlanResponse as Schemas_CreateScalingPlanResponse,
  DeleteScalingPlanRequest as Schemas_DeleteScalingPlanRequest,
  DescribeScalingPlanResourcesRequest as Schemas_DescribeScalingPlanResourcesRequest,
  DescribeScalingPlanResourcesResponse as Schemas_DescribeScalingPlanResourcesResponse,
  DescribeScalingPlansRequest as Schemas_DescribeScalingPlansRequest,
  DescribeScalingPlansResponse as Schemas_DescribeScalingPlansResponse,
  GetScalingPlanResourceForecastDataRequest as Schemas_GetScalingPlanResourceForecastDataRequest,
  GetScalingPlanResourceForecastDataResponse as Schemas_GetScalingPlanResourceForecastDataResponse,
  InternalServiceException as Schemas_InternalServiceException,
  InvalidNextTokenException as Schemas_InvalidNextTokenException,
  LimitExceededException as Schemas_LimitExceededException,
  ObjectNotFoundException as Schemas_ObjectNotFoundException,
  UpdateScalingPlanRequest as Schemas_UpdateScalingPlanRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const autoScalingPlansService: AwsServiceDefinition = {
  service:
    "com.amazonaws.autoscalingplans#AnyScaleScalingPlannerFrontendService",
  version: "2018-01-06",
  protocol: "awsJson1_1",
  signingName: "autoscaling-plans",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://autoscaling-plans.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://autoscaling-plans.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://autoscaling-plans.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://autoscaling-plans.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://autoscaling-plans.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://autoscaling-plans.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov-global"],
        url: "https://autoscaling-plans-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://autoscaling-plans.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://autoscaling-plans-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://autoscaling-plans-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://autoscaling-plans-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://autoscaling-plans-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://autoscaling-plans-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://autoscaling-plans.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://autoscaling-plans.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://autoscaling-plans.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://autoscaling-plans.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://autoscaling-plans.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://autoscaling-plans.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://autoscaling-plans-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://autoscaling-plans-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://autoscaling-plans-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://autoscaling-plans-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://autoscaling-plans-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://autoscaling-plans-fips.{region}.api.amazonwebservices.eu",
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

const autoScalingPlansErrorLimitExceededException = {
  name: "LimitExceededException",
  code: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const autoScalingPlansErrorValidationException = {
  name: "ValidationException",
  code: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const autoScalingPlansErrorConcurrentUpdateException = {
  name: "ConcurrentUpdateException",
  code: "ConcurrentUpdateException",
  retryable: null,
  schema: Schemas_ConcurrentUpdateException,
};

const autoScalingPlansErrorInternalServiceException = {
  name: "InternalServiceException",
  code: "InternalServiceException",
  retryable: null,
  schema: Schemas_InternalServiceException,
};

const autoScalingPlansErrorObjectNotFoundException = {
  name: "ObjectNotFoundException",
  code: "ObjectNotFoundException",
  retryable: null,
  schema: Schemas_ObjectNotFoundException,
};

const autoScalingPlansErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  code: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas_InvalidNextTokenException,
};

const createScalingPlanOperation = () =>
  ({
    name: "CreateScalingPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AnyScaleScalingPlannerFrontendService.CreateScalingPlan",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateScalingPlanRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateScalingPlanRequest,
    output: Schemas_CreateScalingPlanResponse,
    errors: [
      autoScalingPlansErrorLimitExceededException,
      autoScalingPlansErrorValidationException,
      autoScalingPlansErrorConcurrentUpdateException,
      autoScalingPlansErrorInternalServiceException,
    ],
  }) as const;

const deleteScalingPlanOperation = () =>
  ({
    name: "DeleteScalingPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AnyScaleScalingPlannerFrontendService.DeleteScalingPlan",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteScalingPlanRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteScalingPlanRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      autoScalingPlansErrorObjectNotFoundException,
      autoScalingPlansErrorValidationException,
      autoScalingPlansErrorConcurrentUpdateException,
      autoScalingPlansErrorInternalServiceException,
    ],
  }) as const;

const describeScalingPlanResourcesOperation = () =>
  ({
    name: "DescribeScalingPlanResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeScalingPlanResourcesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeScalingPlanResourcesRequest,
    output: Schemas_DescribeScalingPlanResourcesResponse,
    errors: [
      autoScalingPlansErrorInvalidNextTokenException,
      autoScalingPlansErrorValidationException,
      autoScalingPlansErrorConcurrentUpdateException,
      autoScalingPlansErrorInternalServiceException,
    ],
  }) as const;

const describeScalingPlansOperation = () =>
  ({
    name: "DescribeScalingPlans",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AnyScaleScalingPlannerFrontendService.DescribeScalingPlans",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeScalingPlansRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeScalingPlansRequest,
    output: Schemas_DescribeScalingPlansResponse,
    errors: [
      autoScalingPlansErrorInvalidNextTokenException,
      autoScalingPlansErrorValidationException,
      autoScalingPlansErrorConcurrentUpdateException,
      autoScalingPlansErrorInternalServiceException,
    ],
  }) as const;

const getScalingPlanResourceForecastDataOperation = () =>
  ({
    name: "GetScalingPlanResourceForecastData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetScalingPlanResourceForecastDataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetScalingPlanResourceForecastDataRequest,
    output: Schemas_GetScalingPlanResourceForecastDataResponse,
    errors: [
      autoScalingPlansErrorValidationException,
      autoScalingPlansErrorInternalServiceException,
    ],
  }) as const;

const updateScalingPlanOperation = () =>
  ({
    name: "UpdateScalingPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AnyScaleScalingPlannerFrontendService.UpdateScalingPlan",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateScalingPlanRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateScalingPlanRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      autoScalingPlansErrorObjectNotFoundException,
      autoScalingPlansErrorValidationException,
      autoScalingPlansErrorConcurrentUpdateException,
      autoScalingPlansErrorInternalServiceException,
    ],
  }) as const;

/** Creates a scaling plan. */
export const makeCreateScalingPlan = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(autoScalingPlansService)(createScalingPlanOperation()),
  );

/** Deletes the specified scaling plan. Success means AWS accepted the request. */
export const makeDeleteScalingPlan = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(autoScalingPlansService)(deleteScalingPlanOperation()),
  );

/** Describes the scalable resources in the specified scaling plan. */
export const makeDescribeScalingPlanResources = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(autoScalingPlansService)(
      describeScalingPlanResourcesOperation(),
    ),
  );

/** Describes one or more of your scaling plans. */
export const makeDescribeScalingPlans = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(autoScalingPlansService)(describeScalingPlansOperation()),
  );

/** Retrieves the forecast data for a scalable resource. */
export const makeGetScalingPlanResourceForecastData = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(autoScalingPlansService)(
      getScalingPlanResourceForecastDataOperation(),
    ),
  );

/** Updates the specified scaling plan. Success means AWS accepted the request. */
export const makeUpdateScalingPlan = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(autoScalingPlansService)(updateScalingPlanOperation()),
  );

/** The makeAutoScalingPlansClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAutoScalingPlansClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(autoScalingPlansService);
    return {
      /** Creates a scaling plan. */
      createScalingPlan: bindOperation(createScalingPlanOperation()),
      /** Deletes the specified scaling plan. Success means AWS accepted the request. */
      deleteScalingPlan: bindOperation(deleteScalingPlanOperation()),
      /** Describes the scalable resources in the specified scaling plan. */
      describeScalingPlanResources: bindOperation(
        describeScalingPlanResourcesOperation(),
      ),
      /** Describes one or more of your scaling plans. */
      describeScalingPlans: bindOperation(describeScalingPlansOperation()),
      /** Retrieves the forecast data for a scalable resource. */
      getScalingPlanResourceForecastData: bindOperation(
        getScalingPlanResourceForecastDataOperation(),
      ),
      /** Updates the specified scaling plan. Success means AWS accepted the request. */
      updateScalingPlan: bindOperation(updateScalingPlanOperation()),
    };
  },
);
