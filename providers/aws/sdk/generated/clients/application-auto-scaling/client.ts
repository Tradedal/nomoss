import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

export const applicationAutoScalingService: AwsServiceDefinition = {
  service: "com.amazonaws.applicationautoscaling#AnyScaleFrontendService",
  version: "2016-02-06",
  protocol: "awsJson1_1",
  signingName: "application-autoscaling",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://application-autoscaling.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://application-autoscaling.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://application-autoscaling.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://application-autoscaling.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://application-autoscaling.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://application-autoscaling.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://application-autoscaling-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://application-autoscaling.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://application-autoscaling-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://application-autoscaling-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://application-autoscaling-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://application-autoscaling-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://application-autoscaling-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://application-autoscaling.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://application-autoscaling.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://application-autoscaling.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://application-autoscaling.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://application-autoscaling.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://application-autoscaling.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://application-autoscaling-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://application-autoscaling-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://application-autoscaling-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://application-autoscaling-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://application-autoscaling-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://application-autoscaling-fips.{region}.api.amazonwebservices.eu",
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

const applicationAutoScalingErrorObjectNotFoundException = {
  name: "ObjectNotFoundException",
  code: "ObjectNotFoundException",
  retryable: null,
  schema: Schemas.ObjectNotFoundException,
};

const applicationAutoScalingErrorValidationException = {
  name: "ValidationException",
  code: "ValidationException",
  retryable: null,
  schema: Schemas.ValidationException,
};

const applicationAutoScalingErrorConcurrentUpdateException = {
  name: "ConcurrentUpdateException",
  code: "ConcurrentUpdateException",
  retryable: null,
  schema: Schemas.ConcurrentUpdateException,
};

const applicationAutoScalingErrorInternalServiceException = {
  name: "InternalServiceException",
  code: "InternalServiceException",
  retryable: null,
  schema: Schemas.InternalServiceException,
};

const applicationAutoScalingErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  code: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas.InvalidNextTokenException,
};

const applicationAutoScalingErrorFailedResourceAccessException = {
  name: "FailedResourceAccessException",
  code: "FailedResourceAccessException",
  retryable: null,
  schema: Schemas.FailedResourceAccessException,
};

const applicationAutoScalingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const applicationAutoScalingErrorLimitExceededException = {
  name: "LimitExceededException",
  code: "LimitExceededException",
  retryable: null,
  schema: Schemas.LimitExceededException,
};

const applicationAutoScalingErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas.TooManyTagsException,
};

const deleteScalingPolicyOperation = () =>
  ({
    name: "DeleteScalingPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AnyScaleFrontendService.DeleteScalingPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteScalingPolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteScalingPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationAutoScalingErrorObjectNotFoundException,
      applicationAutoScalingErrorValidationException,
      applicationAutoScalingErrorConcurrentUpdateException,
      applicationAutoScalingErrorInternalServiceException,
    ],
  }) as const;

const deleteScheduledActionOperation = () =>
  ({
    name: "DeleteScheduledAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AnyScaleFrontendService.DeleteScheduledAction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteScheduledActionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteScheduledActionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationAutoScalingErrorObjectNotFoundException,
      applicationAutoScalingErrorValidationException,
      applicationAutoScalingErrorConcurrentUpdateException,
      applicationAutoScalingErrorInternalServiceException,
    ],
  }) as const;

const deregisterScalableTargetOperation = () =>
  ({
    name: "DeregisterScalableTarget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AnyScaleFrontendService.DeregisterScalableTarget",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeregisterScalableTargetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeregisterScalableTargetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationAutoScalingErrorObjectNotFoundException,
      applicationAutoScalingErrorValidationException,
      applicationAutoScalingErrorConcurrentUpdateException,
      applicationAutoScalingErrorInternalServiceException,
    ],
  }) as const;

const describeScalableTargetsOperation = () =>
  ({
    name: "DescribeScalableTargets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AnyScaleFrontendService.DescribeScalableTargets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeScalableTargetsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeScalableTargetsRequest,
    output: Schemas.DescribeScalableTargetsResponse,
    errors: [
      applicationAutoScalingErrorInvalidNextTokenException,
      applicationAutoScalingErrorValidationException,
      applicationAutoScalingErrorConcurrentUpdateException,
      applicationAutoScalingErrorInternalServiceException,
    ],
  }) as const;

const describeScalingActivitiesOperation = () =>
  ({
    name: "DescribeScalingActivities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AnyScaleFrontendService.DescribeScalingActivities",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeScalingActivitiesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeScalingActivitiesRequest,
    output: Schemas.DescribeScalingActivitiesResponse,
    errors: [
      applicationAutoScalingErrorInvalidNextTokenException,
      applicationAutoScalingErrorValidationException,
      applicationAutoScalingErrorConcurrentUpdateException,
      applicationAutoScalingErrorInternalServiceException,
    ],
  }) as const;

const describeScalingPoliciesOperation = () =>
  ({
    name: "DescribeScalingPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AnyScaleFrontendService.DescribeScalingPolicies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeScalingPoliciesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeScalingPoliciesRequest,
    output: Schemas.DescribeScalingPoliciesResponse,
    errors: [
      applicationAutoScalingErrorFailedResourceAccessException,
      applicationAutoScalingErrorInvalidNextTokenException,
      applicationAutoScalingErrorValidationException,
      applicationAutoScalingErrorConcurrentUpdateException,
      applicationAutoScalingErrorInternalServiceException,
    ],
  }) as const;

const describeScheduledActionsOperation = () =>
  ({
    name: "DescribeScheduledActions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AnyScaleFrontendService.DescribeScheduledActions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeScheduledActionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeScheduledActionsRequest,
    output: Schemas.DescribeScheduledActionsResponse,
    errors: [
      applicationAutoScalingErrorInvalidNextTokenException,
      applicationAutoScalingErrorValidationException,
      applicationAutoScalingErrorConcurrentUpdateException,
      applicationAutoScalingErrorInternalServiceException,
    ],
  }) as const;

const getPredictiveScalingForecastOperation = () =>
  ({
    name: "GetPredictiveScalingForecast",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AnyScaleFrontendService.GetPredictiveScalingForecast",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetPredictiveScalingForecastRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetPredictiveScalingForecastRequest,
    output: Schemas.GetPredictiveScalingForecastResponse,
    errors: [
      applicationAutoScalingErrorValidationException,
      applicationAutoScalingErrorInternalServiceException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AnyScaleFrontendService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListTagsForResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTagsForResourceRequest,
    output: Schemas.ListTagsForResourceResponse,
    errors: [applicationAutoScalingErrorResourceNotFoundException],
  }) as const;

const putScalingPolicyOperation = () =>
  ({
    name: "PutScalingPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AnyScaleFrontendService.PutScalingPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutScalingPolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutScalingPolicyRequest,
    output: Schemas.PutScalingPolicyResponse,
    errors: [
      applicationAutoScalingErrorFailedResourceAccessException,
      applicationAutoScalingErrorLimitExceededException,
      applicationAutoScalingErrorObjectNotFoundException,
      applicationAutoScalingErrorValidationException,
      applicationAutoScalingErrorConcurrentUpdateException,
      applicationAutoScalingErrorInternalServiceException,
    ],
  }) as const;

const putScheduledActionOperation = () =>
  ({
    name: "PutScheduledAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AnyScaleFrontendService.PutScheduledAction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutScheduledActionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutScheduledActionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationAutoScalingErrorLimitExceededException,
      applicationAutoScalingErrorObjectNotFoundException,
      applicationAutoScalingErrorValidationException,
      applicationAutoScalingErrorConcurrentUpdateException,
      applicationAutoScalingErrorInternalServiceException,
    ],
  }) as const;

const registerScalableTargetOperation = () =>
  ({
    name: "RegisterScalableTarget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AnyScaleFrontendService.RegisterScalableTarget",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RegisterScalableTargetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RegisterScalableTargetRequest,
    output: Schemas.RegisterScalableTargetResponse,
    errors: [
      applicationAutoScalingErrorLimitExceededException,
      applicationAutoScalingErrorValidationException,
      applicationAutoScalingErrorConcurrentUpdateException,
      applicationAutoScalingErrorInternalServiceException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AnyScaleFrontendService.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.TagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationAutoScalingErrorTooManyTagsException,
      applicationAutoScalingErrorValidationException,
      applicationAutoScalingErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AnyScaleFrontendService.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UntagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      applicationAutoScalingErrorValidationException,
      applicationAutoScalingErrorResourceNotFoundException,
    ],
  }) as const;

/** Deletes the specified scaling policy for an Application Auto Scaling scalable target. Success means AWS accepted the request. */
export const makeDeleteScalingPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(applicationAutoScalingService)(
      deleteScalingPolicyOperation(),
    ),
  );

/** Deletes the specified scheduled action for an Application Auto Scaling scalable target. Success means AWS accepted the request. */
export const makeDeleteScheduledAction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(applicationAutoScalingService)(
      deleteScheduledActionOperation(),
    ),
  );

/** Deregisters an Application Auto Scaling scalable target when you have finished using it. To see which resources have been registered, use DescribeScalableTargets. Success means AWS accepted the request. */
export const makeDeregisterScalableTarget = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(applicationAutoScalingService)(
      deregisterScalableTargetOperation(),
    ),
  );

/** Gets information about the scalable targets in the specified namespace. This call returns one page. Use describeScalableTargetsPages to read subsequent pages. */
export const makeDescribeScalableTargets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(applicationAutoScalingService)(
      describeScalableTargetsOperation(),
    ),
  );

/** Provides descriptive information about the scaling activities in the specified namespace from the previous six weeks. This call returns one page. Use describeScalingActivitiesPages to read subsequent pages. */
export const makeDescribeScalingActivities = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(applicationAutoScalingService)(
      describeScalingActivitiesOperation(),
    ),
  );

/** Describes the Application Auto Scaling scaling policies for the specified service namespace. This call returns one page. Use describeScalingPoliciesPages to read subsequent pages. */
export const makeDescribeScalingPolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(applicationAutoScalingService)(
      describeScalingPoliciesOperation(),
    ),
  );

/** Describes the Application Auto Scaling scheduled actions for the specified service namespace. This call returns one page. Use describeScheduledActionsPages to read subsequent pages. */
export const makeDescribeScheduledActions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(applicationAutoScalingService)(
      describeScheduledActionsOperation(),
    ),
  );

/** Retrieves the forecast data for a predictive scaling policy. */
export const makeGetPredictiveScalingForecast = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(applicationAutoScalingService)(
      getPredictiveScalingForecastOperation(),
    ),
  );

/** Returns all the tags on the specified Application Auto Scaling scalable target. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(applicationAutoScalingService)(
      listTagsForResourceOperation(),
    ),
  );

/** Creates or updates a scaling policy for an Application Auto Scaling scalable target. */
export const makePutScalingPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(applicationAutoScalingService)(
      putScalingPolicyOperation(),
    ),
  );

/** Creates or updates a scheduled action for an Application Auto Scaling scalable target. Success means AWS accepted the request. */
export const makePutScheduledAction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(applicationAutoScalingService)(
      putScheduledActionOperation(),
    ),
  );

/** Registers or updates a scalable target, which is the resource that you want to scale. */
export const makeRegisterScalableTarget = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(applicationAutoScalingService)(
      registerScalableTargetOperation(),
    ),
  );

/** Adds or edits tags on an Application Auto Scaling scalable target. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(applicationAutoScalingService)(tagResourceOperation()),
  );

/** Deletes tags from an Application Auto Scaling scalable target. To delete a tag, specify the tag key and the Application Auto Scaling scalable target. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(applicationAutoScalingService)(untagResourceOperation()),
  );

/** The makeApplicationAutoScalingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeApplicationAutoScalingClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(applicationAutoScalingService);
    const bindOperationPages = aws.bindOperationPages(
      applicationAutoScalingService,
    );
    const describeScalableTargetsOperationDefinition =
      describeScalableTargetsOperation();
    const describeScalingActivitiesOperationDefinition =
      describeScalingActivitiesOperation();
    const describeScalingPoliciesOperationDefinition =
      describeScalingPoliciesOperation();
    const describeScheduledActionsOperationDefinition =
      describeScheduledActionsOperation();
    return {
      /** Deletes the specified scaling policy for an Application Auto Scaling scalable target. Success means AWS accepted the request. */
      deleteScalingPolicy: bindOperation(deleteScalingPolicyOperation()),
      /** Deletes the specified scheduled action for an Application Auto Scaling scalable target. Success means AWS accepted the request. */
      deleteScheduledAction: bindOperation(deleteScheduledActionOperation()),
      /** Deregisters an Application Auto Scaling scalable target when you have finished using it. To see which resources have been registered, use DescribeScalableTargets. Success means AWS accepted the request. */
      deregisterScalableTarget: bindOperation(
        deregisterScalableTargetOperation(),
      ),
      /** Gets information about the scalable targets in the specified namespace. This call returns one page. Use describeScalableTargetsPages to read subsequent pages. */
      describeScalableTargets: bindOperation(
        describeScalableTargetsOperationDefinition,
      ),
      /** Provides descriptive information about the scaling activities in the specified namespace from the previous six weeks. This call returns one page. Use describeScalingActivitiesPages to read subsequent pages. */
      describeScalingActivities: bindOperation(
        describeScalingActivitiesOperationDefinition,
      ),
      /** Describes the Application Auto Scaling scaling policies for the specified service namespace. This call returns one page. Use describeScalingPoliciesPages to read subsequent pages. */
      describeScalingPolicies: bindOperation(
        describeScalingPoliciesOperationDefinition,
      ),
      /** Describes the Application Auto Scaling scheduled actions for the specified service namespace. This call returns one page. Use describeScheduledActionsPages to read subsequent pages. */
      describeScheduledActions: bindOperation(
        describeScheduledActionsOperationDefinition,
      ),
      /** Retrieves the forecast data for a predictive scaling policy. */
      getPredictiveScalingForecast: bindOperation(
        getPredictiveScalingForecastOperation(),
      ),
      /** Returns all the tags on the specified Application Auto Scaling scalable target. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Creates or updates a scaling policy for an Application Auto Scaling scalable target. */
      putScalingPolicy: bindOperation(putScalingPolicyOperation()),
      /** Creates or updates a scheduled action for an Application Auto Scaling scalable target. Success means AWS accepted the request. */
      putScheduledAction: bindOperation(putScheduledActionOperation()),
      /** Registers or updates a scalable target, which is the resource that you want to scale. */
      registerScalableTarget: bindOperation(registerScalableTargetOperation()),
      /** Adds or edits tags on an Application Auto Scaling scalable target. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Deletes tags from an Application Auto Scaling scalable target. To delete a tag, specify the tag key and the Application Auto Scaling scalable target. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeScalableTargetsPages: bindOperationPages(
        describeScalableTargetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeScalingActivitiesPages: bindOperationPages(
        describeScalingActivitiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeScalingPoliciesPages: bindOperationPages(
        describeScalingPoliciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeScheduledActionsPages: bindOperationPages(
        describeScheduledActionsOperationDefinition,
      ),
    };
  },
);
