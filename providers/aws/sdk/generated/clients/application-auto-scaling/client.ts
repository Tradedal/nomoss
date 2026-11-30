import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  ConcurrentUpdateException,
  DeleteScalingPolicyRequest,
  DeleteScheduledActionRequest,
  DeregisterScalableTargetRequest,
  DescribeScalableTargetsRequest,
  DescribeScalableTargetsResponse,
  DescribeScalingActivitiesRequest,
  DescribeScalingActivitiesResponse,
  DescribeScalingPoliciesRequest,
  DescribeScalingPoliciesResponse,
  DescribeScheduledActionsRequest,
  DescribeScheduledActionsResponse,
  FailedResourceAccessException,
  GetPredictiveScalingForecastRequest,
  GetPredictiveScalingForecastResponse,
  InternalServiceException,
  InvalidNextTokenException,
  LimitExceededException,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ObjectNotFoundException,
  PutScalingPolicyRequest,
  PutScalingPolicyResponse,
  PutScheduledActionRequest,
  RegisterScalableTargetRequest,
  RegisterScalableTargetResponse,
  ResourceNotFoundException,
  TagResourceRequest,
  TooManyTagsException,
  UntagResourceRequest,
  ValidationException,
} from "./schemas.js";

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

const applicationAutoScalingErrors = {
  ObjectNotFoundException: {
    name: "ObjectNotFoundException",
    code: "ObjectNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ObjectNotFoundException,
  },
  ValidationException: {
    name: "ValidationException",
    code: "ValidationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ValidationException,
  },
  ConcurrentUpdateException: {
    name: "ConcurrentUpdateException",
    code: "ConcurrentUpdateException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: ConcurrentUpdateException,
  },
  InternalServiceException: {
    name: "InternalServiceException",
    code: "InternalServiceException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: InternalServiceException,
  },
  InvalidNextTokenException: {
    name: "InvalidNextTokenException",
    code: "InvalidNextTokenException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidNextTokenException,
  },
  FailedResourceAccessException: {
    name: "FailedResourceAccessException",
    code: "FailedResourceAccessException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: FailedResourceAccessException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    code: "LimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitExceededException,
  },
  TooManyTagsException: {
    name: "TooManyTagsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyTagsException,
  },
};

const deleteScalingPolicyOperation = {
  name: "DeleteScalingPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AnyScaleFrontendService.DeleteScalingPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteScalingPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteScalingPolicyRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    applicationAutoScalingErrors.ObjectNotFoundException,
    applicationAutoScalingErrors.ValidationException,
    applicationAutoScalingErrors.ConcurrentUpdateException,
    applicationAutoScalingErrors.InternalServiceException,
  ],
} as const;

const deleteScheduledActionOperation = {
  name: "DeleteScheduledAction",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AnyScaleFrontendService.DeleteScheduledAction",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteScheduledActionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteScheduledActionRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    applicationAutoScalingErrors.ObjectNotFoundException,
    applicationAutoScalingErrors.ValidationException,
    applicationAutoScalingErrors.ConcurrentUpdateException,
    applicationAutoScalingErrors.InternalServiceException,
  ],
} as const;

const deregisterScalableTargetOperation = {
  name: "DeregisterScalableTarget",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AnyScaleFrontendService.DeregisterScalableTarget",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeregisterScalableTargetRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeregisterScalableTargetRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    applicationAutoScalingErrors.ObjectNotFoundException,
    applicationAutoScalingErrors.ValidationException,
    applicationAutoScalingErrors.ConcurrentUpdateException,
    applicationAutoScalingErrors.InternalServiceException,
  ],
} as const;

const describeScalableTargetsOperation = {
  name: "DescribeScalableTargets",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AnyScaleFrontendService.DescribeScalableTargets",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ScalableTargets",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: DescribeScalableTargetsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeScalableTargetsRequest,
  output: DescribeScalableTargetsResponse,
  errors: [
    applicationAutoScalingErrors.InvalidNextTokenException,
    applicationAutoScalingErrors.ValidationException,
    applicationAutoScalingErrors.ConcurrentUpdateException,
    applicationAutoScalingErrors.InternalServiceException,
  ],
} as const;

const describeScalingActivitiesOperation = {
  name: "DescribeScalingActivities",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AnyScaleFrontendService.DescribeScalingActivities",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ScalingActivities",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: DescribeScalingActivitiesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeScalingActivitiesRequest,
  output: DescribeScalingActivitiesResponse,
  errors: [
    applicationAutoScalingErrors.InvalidNextTokenException,
    applicationAutoScalingErrors.ValidationException,
    applicationAutoScalingErrors.ConcurrentUpdateException,
    applicationAutoScalingErrors.InternalServiceException,
  ],
} as const;

const describeScalingPoliciesOperation = {
  name: "DescribeScalingPolicies",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AnyScaleFrontendService.DescribeScalingPolicies",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ScalingPolicies",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: DescribeScalingPoliciesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeScalingPoliciesRequest,
  output: DescribeScalingPoliciesResponse,
  errors: [
    applicationAutoScalingErrors.FailedResourceAccessException,
    applicationAutoScalingErrors.InvalidNextTokenException,
    applicationAutoScalingErrors.ValidationException,
    applicationAutoScalingErrors.ConcurrentUpdateException,
    applicationAutoScalingErrors.InternalServiceException,
  ],
} as const;

const describeScheduledActionsOperation = {
  name: "DescribeScheduledActions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AnyScaleFrontendService.DescribeScheduledActions",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ScheduledActions",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: DescribeScheduledActionsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeScheduledActionsRequest,
  output: DescribeScheduledActionsResponse,
  errors: [
    applicationAutoScalingErrors.InvalidNextTokenException,
    applicationAutoScalingErrors.ValidationException,
    applicationAutoScalingErrors.ConcurrentUpdateException,
    applicationAutoScalingErrors.InternalServiceException,
  ],
} as const;

const getPredictiveScalingForecastOperation = {
  name: "GetPredictiveScalingForecast",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AnyScaleFrontendService.GetPredictiveScalingForecast",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetPredictiveScalingForecastRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetPredictiveScalingForecastRequest,
  output: GetPredictiveScalingForecastResponse,
  errors: [
    applicationAutoScalingErrors.ValidationException,
    applicationAutoScalingErrors.InternalServiceException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AnyScaleFrontendService.ListTagsForResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListTagsForResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTagsForResourceRequest,
  output: ListTagsForResourceResponse,
  errors: [applicationAutoScalingErrors.ResourceNotFoundException],
} as const;

const putScalingPolicyOperation = {
  name: "PutScalingPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AnyScaleFrontendService.PutScalingPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutScalingPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutScalingPolicyRequest,
  output: PutScalingPolicyResponse,
  errors: [
    applicationAutoScalingErrors.FailedResourceAccessException,
    applicationAutoScalingErrors.LimitExceededException,
    applicationAutoScalingErrors.ObjectNotFoundException,
    applicationAutoScalingErrors.ValidationException,
    applicationAutoScalingErrors.ConcurrentUpdateException,
    applicationAutoScalingErrors.InternalServiceException,
  ],
} as const;

const putScheduledActionOperation = {
  name: "PutScheduledAction",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AnyScaleFrontendService.PutScheduledAction",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutScheduledActionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutScheduledActionRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    applicationAutoScalingErrors.LimitExceededException,
    applicationAutoScalingErrors.ObjectNotFoundException,
    applicationAutoScalingErrors.ValidationException,
    applicationAutoScalingErrors.ConcurrentUpdateException,
    applicationAutoScalingErrors.InternalServiceException,
  ],
} as const;

const registerScalableTargetOperation = {
  name: "RegisterScalableTarget",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AnyScaleFrontendService.RegisterScalableTarget",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RegisterScalableTargetRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RegisterScalableTargetRequest,
  output: RegisterScalableTargetResponse,
  errors: [
    applicationAutoScalingErrors.LimitExceededException,
    applicationAutoScalingErrors.ValidationException,
    applicationAutoScalingErrors.ConcurrentUpdateException,
    applicationAutoScalingErrors.InternalServiceException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AnyScaleFrontendService.TagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: TagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    applicationAutoScalingErrors.TooManyTagsException,
    applicationAutoScalingErrors.ValidationException,
    applicationAutoScalingErrors.ResourceNotFoundException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AnyScaleFrontendService.UntagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UntagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    applicationAutoScalingErrors.ValidationException,
    applicationAutoScalingErrors.ResourceNotFoundException,
  ],
} as const;

/** The makeApplicationAutoScalingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeApplicationAutoScalingClient = Fx.Effect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(applicationAutoScalingService);
    const bindOperationPages = aws.bindOperationPages(
      applicationAutoScalingService,
    );
    return {
      /** Deletes the specified scaling policy for an Application Auto Scaling scalable target. Success means AWS accepted the request. */
      deleteScalingPolicy: bindOperation(deleteScalingPolicyOperation),
      /** Deletes the specified scheduled action for an Application Auto Scaling scalable target. Success means AWS accepted the request. */
      deleteScheduledAction: bindOperation(deleteScheduledActionOperation),
      /** Deregisters an Application Auto Scaling scalable target when you have finished using it. To see which resources have been registered, use DescribeScalableTargets. Success means AWS accepted the request. */
      deregisterScalableTarget: bindOperation(
        deregisterScalableTargetOperation,
      ),
      /** Gets information about the scalable targets in the specified namespace. This call returns one page. Use describeScalableTargetsPages to read subsequent pages. */
      describeScalableTargets: bindOperation(describeScalableTargetsOperation),
      /** Provides descriptive information about the scaling activities in the specified namespace from the previous six weeks. This call returns one page. Use describeScalingActivitiesPages to read subsequent pages. */
      describeScalingActivities: bindOperation(
        describeScalingActivitiesOperation,
      ),
      /** Describes the Application Auto Scaling scaling policies for the specified service namespace. This call returns one page. Use describeScalingPoliciesPages to read subsequent pages. */
      describeScalingPolicies: bindOperation(describeScalingPoliciesOperation),
      /** Describes the Application Auto Scaling scheduled actions for the specified service namespace. This call returns one page. Use describeScheduledActionsPages to read subsequent pages. */
      describeScheduledActions: bindOperation(
        describeScheduledActionsOperation,
      ),
      /** Retrieves the forecast data for a predictive scaling policy. */
      getPredictiveScalingForecast: bindOperation(
        getPredictiveScalingForecastOperation,
      ),
      /** Returns all the tags on the specified Application Auto Scaling scalable target. */
      listTagsForResource: bindOperation(listTagsForResourceOperation),
      /** Creates or updates a scaling policy for an Application Auto Scaling scalable target. */
      putScalingPolicy: bindOperation(putScalingPolicyOperation),
      /** Creates or updates a scheduled action for an Application Auto Scaling scalable target. Success means AWS accepted the request. */
      putScheduledAction: bindOperation(putScheduledActionOperation),
      /** Registers or updates a scalable target, which is the resource that you want to scale. */
      registerScalableTarget: bindOperation(registerScalableTargetOperation),
      /** Adds or edits tags on an Application Auto Scaling scalable target. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation),
      /** Deletes tags from an Application Auto Scaling scalable target. To delete a tag, specify the tag key and the Application Auto Scaling scalable target. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeScalableTargetsPages: bindOperationPages(
        describeScalableTargetsOperation,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeScalingActivitiesPages: bindOperationPages(
        describeScalingActivitiesOperation,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeScalingPoliciesPages: bindOperationPages(
        describeScalingPoliciesOperation,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeScheduledActionsPages: bindOperationPages(
        describeScheduledActionsOperation,
      ),
    };
  },
);
