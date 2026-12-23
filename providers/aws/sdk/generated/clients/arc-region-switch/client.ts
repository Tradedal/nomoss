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
  ApprovePlanExecutionStepRequest,
  CancelPlanExecutionRequest,
  ConflictException,
  CreatePlanRequest,
  CreatePlanResponse,
  DeletePlanRequest,
  GetPlanEvaluationStatusRequest,
  GetPlanEvaluationStatusResponse,
  GetPlanExecutionRequest,
  GetPlanExecutionResponse,
  GetPlanInRegionRequest,
  GetPlanInRegionResponse,
  GetPlanRequest,
  GetPlanResponse,
  IllegalArgumentException,
  IllegalStateException,
  InternalServerException,
  ListPlanExecutionEventsRequest,
  ListPlanExecutionEventsResponse,
  ListPlanExecutionsRequest,
  ListPlanExecutionsResponse,
  ListPlansInRegionRequest,
  ListPlansInRegionResponse,
  ListPlansRequest,
  ListPlansResponse,
  ListRoute53HealthChecksInRegionRequest,
  ListRoute53HealthChecksInRegionResponse,
  ListRoute53HealthChecksRequest,
  ListRoute53HealthChecksResponse,
  ListServiceQuotaWarningsRequest,
  ListServiceQuotaWarningsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ResourceNotFoundException,
  RetryableConflictException,
  StartPlanExecutionRequest,
  StartPlanExecutionResponse,
  TagResourceRequest,
  UntagResourceRequest,
  UpdatePlanExecutionRequest,
  UpdatePlanExecutionStepRequest,
  UpdatePlanRequest,
  UpdatePlanResponse,
} from "./schemas.js";

export const arcRegionSwitchService: AwsServiceDefinition = {
  service: "com.amazonaws.arcregionswitch#ArcRegionSwitch",
  version: "2022-07-26",
  protocol: "awsJson1_0",
  signingName: "arc-region-switch",
  routes: [
    {
      operations: [
        "ApprovePlanExecutionStep",
        "CancelPlanExecution",
        "GetPlanEvaluationStatus",
        "GetPlanExecution",
        "GetPlanInRegion",
        "ListPlanExecutionEvents",
        "ListPlanExecutions",
        "ListPlansInRegion",
        "ListRoute53HealthChecksInRegion",
        "ListServiceQuotaWarnings",
        "StartPlanExecution",
        "UpdatePlanExecution",
        "UpdatePlanExecutionStep",
      ],
      routes: {
        standard: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://arc-region-switch.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://arc-region-switch.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://arc-region-switch.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://arc-region-switch.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://arc-region-switch.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://arc-region-switch.{region}.api.amazonwebservices.eu",
          },
        ],
        fips: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://arc-region-switch-fips.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://arc-region-switch-fips.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://arc-region-switch-fips.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://arc-region-switch-fips.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://arc-region-switch-fips.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://arc-region-switch-fips.{region}.api.amazonwebservices.eu",
          },
        ],
        dualStack: [],
        fipsDualStack: [],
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
    },
    {
      operations: [
        "CreatePlan",
        "DeletePlan",
        "GetPlan",
        "ListPlans",
        "ListRoute53HealthChecks",
        "ListTagsForResource",
        "TagResource",
        "UntagResource",
        "UpdatePlan",
      ],
      routes: {
        standard: [
          {
            locations: ["aws"],
            url: "https://arc-region-switch-control-plane.us-east-1.api.aws",
            signingRegion: "us-east-1",
          },
          {
            locations: ["us-east-1", "us-gov-west-1"],
            url: "https://arc-region-switch-control-plane.{region}.api.aws",
          },
          {
            locations: ["aws-us-gov"],
            url: "https://arc-region-switch-control-plane.us-gov-west-1.api.aws",
            signingRegion: "us-gov-west-1",
          },
          {
            locations: ["cn-north-1"],
            url: "https://arc-region-switch-control-plane.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-cn"],
            url: "https://arc-region-switch-control-plane.cn-north-1.api.amazonwebservices.com.cn",
            signingRegion: "cn-north-1",
          },
          {
            locations: ["us-iso-east-1"],
            url: "https://arc-region-switch-control-plane.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso"],
            url: "https://arc-region-switch-control-plane.us-iso-east-1.api.aws.ic.gov",
            signingRegion: "us-iso-east-1",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://arc-region-switch-control-plane.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-b-global"],
            url: "https://arc-region-switch-control-plane.us-isob-east-1.api.aws.scloud",
            signingRegion: "us-isob-east-1",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://arc-region-switch-control-plane.us-isof-south-1.api.aws.hci.ic.gov",
            signingRegion: "us-isof-south-1",
          },
          {
            locations: ["us-isof-south-1"],
            url: "https://arc-region-switch-control-plane.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://arc-region-switch-control-plane.{region}.api.amazonwebservices.eu",
          },
        ],
        fips: [
          {
            locations: ["aws"],
            url: "https://arc-region-switch-control-plane-fips.us-east-1.api.aws",
            signingRegion: "us-east-1",
          },
          {
            locations: ["us-east-1", "us-gov-west-1"],
            url: "https://arc-region-switch-control-plane-fips.{region}.api.aws",
          },
          {
            locations: ["aws-us-gov"],
            url: "https://arc-region-switch-control-plane-fips.us-gov-west-1.api.aws",
            signingRegion: "us-gov-west-1",
          },
          {
            locations: ["us-iso-east-1"],
            url: "https://arc-region-switch-control-plane-fips.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso"],
            url: "https://arc-region-switch-control-plane-fips.us-iso-east-1.api.aws.ic.gov",
            signingRegion: "us-iso-east-1",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://arc-region-switch-control-plane-fips.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-b-global"],
            url: "https://arc-region-switch-control-plane-fips.us-isob-east-1.api.aws.scloud",
            signingRegion: "us-isob-east-1",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://arc-region-switch-control-plane-fips.us-isof-south-1.api.aws.hci.ic.gov",
            signingRegion: "us-isof-south-1",
          },
          {
            locations: ["us-isof-south-1"],
            url: "https://arc-region-switch-control-plane-fips.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://arc-region-switch-control-plane-fips.{region}.api.amazonwebservices.eu",
          },
        ],
        dualStack: [],
        fipsDualStack: [],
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
    },
  ],
};

const arcRegionSwitchErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const arcRegionSwitchErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const arcRegionSwitchErrorIllegalStateException = {
  name: "IllegalStateException",
  retryable: null,
  schema: IllegalStateException,
};

const arcRegionSwitchErrorIllegalArgumentException = {
  name: "IllegalArgumentException",
  retryable: null,
  schema: IllegalArgumentException,
};

const arcRegionSwitchErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const arcRegionSwitchErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const arcRegionSwitchErrorRetryableConflictException = {
  name: "RetryableConflictException",
  retryable: {},
  schema: RetryableConflictException,
};

const approvePlanExecutionStepOperation = () =>
  ({
    name: "ApprovePlanExecutionStep",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.ApprovePlanExecutionStep",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: ApprovePlanExecutionStepRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ApprovePlanExecutionStepRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      arcRegionSwitchErrorAccessDeniedException,
      arcRegionSwitchErrorResourceNotFoundException,
    ],
  }) as const;

const cancelPlanExecutionOperation = () =>
  ({
    name: "CancelPlanExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.CancelPlanExecution",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: CancelPlanExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CancelPlanExecutionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      arcRegionSwitchErrorAccessDeniedException,
      arcRegionSwitchErrorResourceNotFoundException,
    ],
  }) as const;

const createPlanOperation = () =>
  ({
    name: "CreatePlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.CreatePlan",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: CreatePlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreatePlanRequest,
    output: CreatePlanResponse,
    errors: [],
  }) as const;

const deletePlanOperation = () =>
  ({
    name: "DeletePlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.DeletePlan",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeletePlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeletePlanRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      arcRegionSwitchErrorIllegalStateException,
      arcRegionSwitchErrorResourceNotFoundException,
    ],
  }) as const;

const getPlanOperation = () =>
  ({
    name: "GetPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.GetPlan",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetPlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetPlanRequest,
    output: GetPlanResponse,
    errors: [arcRegionSwitchErrorResourceNotFoundException],
  }) as const;

const getPlanEvaluationStatusOperation = () =>
  ({
    name: "GetPlanEvaluationStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.GetPlanEvaluationStatus",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: GetPlanEvaluationStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetPlanEvaluationStatusRequest,
    output: GetPlanEvaluationStatusResponse,
    errors: [
      arcRegionSwitchErrorAccessDeniedException,
      arcRegionSwitchErrorResourceNotFoundException,
    ],
  }) as const;

const getPlanExecutionOperation = () =>
  ({
    name: "GetPlanExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.GetPlanExecution",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: GetPlanExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetPlanExecutionRequest,
    output: GetPlanExecutionResponse,
    errors: [
      arcRegionSwitchErrorAccessDeniedException,
      arcRegionSwitchErrorResourceNotFoundException,
    ],
  }) as const;

const getPlanInRegionOperation = () =>
  ({
    name: "GetPlanInRegion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.GetPlanInRegion",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetPlanInRegionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetPlanInRegionRequest,
    output: GetPlanInRegionResponse,
    errors: [
      arcRegionSwitchErrorAccessDeniedException,
      arcRegionSwitchErrorResourceNotFoundException,
    ],
  }) as const;

const listPlanExecutionEventsOperation = () =>
  ({
    name: "ListPlanExecutionEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.ListPlanExecutionEvents",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListPlanExecutionEventsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListPlanExecutionEventsRequest,
    output: ListPlanExecutionEventsResponse,
    errors: [
      arcRegionSwitchErrorAccessDeniedException,
      arcRegionSwitchErrorResourceNotFoundException,
    ],
  }) as const;

const listPlanExecutionsOperation = () =>
  ({
    name: "ListPlanExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.ListPlanExecutions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListPlanExecutionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListPlanExecutionsRequest,
    output: ListPlanExecutionsResponse,
    errors: [
      arcRegionSwitchErrorAccessDeniedException,
      arcRegionSwitchErrorResourceNotFoundException,
    ],
  }) as const;

const listPlansOperation = () =>
  ({
    name: "ListPlans",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.ListPlans",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListPlansRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListPlansRequest,
    output: ListPlansResponse,
    errors: [],
  }) as const;

const listPlansInRegionOperation = () =>
  ({
    name: "ListPlansInRegion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.ListPlansInRegion",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListPlansInRegionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListPlansInRegionRequest,
    output: ListPlansInRegionResponse,
    errors: [arcRegionSwitchErrorAccessDeniedException],
  }) as const;

const listRoute53HealthChecksOperation = () =>
  ({
    name: "ListRoute53HealthChecks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.ListRoute53HealthChecks",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListRoute53HealthChecksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListRoute53HealthChecksRequest,
    output: ListRoute53HealthChecksResponse,
    errors: [
      arcRegionSwitchErrorIllegalArgumentException,
      arcRegionSwitchErrorAccessDeniedException,
      arcRegionSwitchErrorResourceNotFoundException,
      arcRegionSwitchErrorInternalServerException,
    ],
  }) as const;

const listRoute53HealthChecksInRegionOperation = () =>
  ({
    name: "ListRoute53HealthChecksInRegion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.ListRoute53HealthChecksInRegion",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListRoute53HealthChecksInRegionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListRoute53HealthChecksInRegionRequest,
    output: ListRoute53HealthChecksInRegionResponse,
    errors: [
      arcRegionSwitchErrorIllegalArgumentException,
      arcRegionSwitchErrorAccessDeniedException,
      arcRegionSwitchErrorResourceNotFoundException,
      arcRegionSwitchErrorInternalServerException,
    ],
  }) as const;

const listServiceQuotaWarningsOperation = () =>
  ({
    name: "ListServiceQuotaWarnings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.ListServiceQuotaWarnings",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListServiceQuotaWarningsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListServiceQuotaWarningsRequest,
    output: ListServiceQuotaWarningsResponse,
    errors: [
      arcRegionSwitchErrorAccessDeniedException,
      arcRegionSwitchErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
    errors: [
      arcRegionSwitchErrorResourceNotFoundException,
      arcRegionSwitchErrorInternalServerException,
    ],
  }) as const;

const startPlanExecutionOperation = () =>
  ({
    name: "StartPlanExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.StartPlanExecution",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: StartPlanExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartPlanExecutionRequest,
    output: StartPlanExecutionResponse,
    errors: [
      arcRegionSwitchErrorIllegalArgumentException,
      arcRegionSwitchErrorIllegalStateException,
      arcRegionSwitchErrorAccessDeniedException,
      arcRegionSwitchErrorResourceNotFoundException,
      arcRegionSwitchErrorConflictException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      arcRegionSwitchErrorResourceNotFoundException,
      arcRegionSwitchErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      arcRegionSwitchErrorResourceNotFoundException,
      arcRegionSwitchErrorInternalServerException,
    ],
  }) as const;

const updatePlanOperation = () =>
  ({
    name: "UpdatePlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.UpdatePlan",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdatePlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdatePlanRequest,
    output: UpdatePlanResponse,
    errors: [
      arcRegionSwitchErrorResourceNotFoundException,
      arcRegionSwitchErrorRetryableConflictException,
    ],
  }) as const;

const updatePlanExecutionOperation = () =>
  ({
    name: "UpdatePlanExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.UpdatePlanExecution",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdatePlanExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdatePlanExecutionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      arcRegionSwitchErrorIllegalStateException,
      arcRegionSwitchErrorAccessDeniedException,
      arcRegionSwitchErrorResourceNotFoundException,
    ],
  }) as const;

const updatePlanExecutionStepOperation = () =>
  ({
    name: "UpdatePlanExecutionStep",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ArcRegionSwitch.UpdatePlanExecutionStep",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdatePlanExecutionStepRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdatePlanExecutionStepRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      arcRegionSwitchErrorAccessDeniedException,
      arcRegionSwitchErrorResourceNotFoundException,
    ],
  }) as const;

/** Approves a step in a plan execution that requires manual approval. When you create a plan, you can include approval steps that require manual intervention before the execution can proceed. This operation allows you to provide that approval. Success means AWS accepted the request. */
export const makeApprovePlanExecutionStep = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(
      approvePlanExecutionStepOperation(),
    ),
  );

/** Cancels an in-progress plan execution. This operation stops the execution of the plan and prevents any further steps from being processed. Success means AWS accepted the request. */
export const makeCancelPlanExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(cancelPlanExecutionOperation()),
  );

/** Creates a new Region switch plan. A plan defines the steps required to shift traffic from one Amazon Web Services Region to another. */
export const makeCreatePlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(createPlanOperation()),
  );

/** Deletes a Region switch plan. You must specify the ARN of the plan to delete. Success means AWS accepted the request. */
export const makeDeletePlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(deletePlanOperation()),
  );

/** Retrieves detailed information about a Region switch plan. You must specify the ARN of the plan. */
export const makeGetPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(getPlanOperation()),
  );

/** Retrieves the evaluation status of a Region switch plan. The evaluation status provides information about the last time the plan was evaluated and any warnings or issues detected. This call returns one page. Use getPlanEvaluationStatusPages to read subsequent pages. */
export const makeGetPlanEvaluationStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(
      getPlanEvaluationStatusOperation(),
    ),
  );

/** Retrieves detailed information about a specific plan execution. You must specify the plan ARN and execution ID. This call returns one page. Use getPlanExecutionPages to read subsequent pages. */
export const makeGetPlanExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(getPlanExecutionOperation()),
  );

/** Retrieves information about a Region switch plan in a specific Amazon Web Services Region. This operation is useful for getting Region-specific information about a plan. */
export const makeGetPlanInRegion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(getPlanInRegionOperation()),
  );

/** Lists the events that occurred during a plan execution. These events provide a detailed timeline of the execution process. This call returns one page. Use listPlanExecutionEventsPages to read subsequent pages. */
export const makeListPlanExecutionEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(
      listPlanExecutionEventsOperation(),
    ),
  );

/** Lists the executions of a Region switch plan. This operation returns information about both current and historical executions. This call returns one page. Use listPlanExecutionsPages to read subsequent pages. */
export const makeListPlanExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(listPlanExecutionsOperation()),
  );

/** Lists all Region switch plans in your Amazon Web Services account. This call returns one page. Use listPlansPages to read subsequent pages. */
export const makeListPlans = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(listPlansOperation()),
  );

/** Lists all Region switch plans in your Amazon Web Services account that are available in the current Amazon Web Services Region. This call returns one page. Use listPlansInRegionPages to read subsequent pages. */
export const makeListPlansInRegion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(listPlansInRegionOperation()),
  );

/** List the Amazon Route 53 health checks. This call returns one page. Use listRoute53HealthChecksPages to read subsequent pages. */
export const makeListRoute53HealthChecks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(
      listRoute53HealthChecksOperation(),
    ),
  );

/** List the Amazon Route 53 health checks in a specific Amazon Web Services Region. This call returns one page. Use listRoute53HealthChecksInRegionPages to read subsequent pages. */
export const makeListRoute53HealthChecksInRegion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(
      listRoute53HealthChecksInRegionOperation(),
    ),
  );

/** Lists the service quota warnings for the plans that you can access. Region switch creates a warning when the applied quota value in one Region of a plan is lower than the value required for the matching resource in another Region or account in the plan. This call returns one page. Use listServiceQuotaWarningsPages to read subsequent pages. */
export const makeListServiceQuotaWarnings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(
      listServiceQuotaWarningsOperation(),
    ),
  );

/** Lists the tags attached to a Region switch resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(listTagsForResourceOperation()),
  );

/** Starts the execution of a Region switch plan. You can execute a plan in either graceful or ungraceful mode. */
export const makeStartPlanExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(startPlanExecutionOperation()),
  );

/** Adds or updates tags for a Region switch resource. You can assign metadata to your resources in the form of tags, which are key-value pairs. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(tagResourceOperation()),
  );

/** Removes tags from a Region switch resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(untagResourceOperation()),
  );

/** Updates an existing Region switch plan. You can modify the plan's description, workflows, execution role, recovery time objective, associated alarms, and triggers. */
export const makeUpdatePlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(updatePlanOperation()),
  );

/** Updates an in-progress plan execution. This operation allows you to modify certain aspects of the execution, such as adding a comment or changing the action. Success means AWS accepted the request. */
export const makeUpdatePlanExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(updatePlanExecutionOperation()),
  );

/** Updates a specific step in an in-progress plan execution. This operation allows you to modify the step's comment or action. Success means AWS accepted the request. */
export const makeUpdatePlanExecutionStep = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(arcRegionSwitchService)(
      updatePlanExecutionStepOperation(),
    ),
  );

/** The makeARCRegionSwitchClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeARCRegionSwitchClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(arcRegionSwitchService);
    const bindOperationPages = aws.bindOperationPages(arcRegionSwitchService);
    const getPlanEvaluationStatusOperationDefinition =
      getPlanEvaluationStatusOperation();
    const getPlanExecutionOperationDefinition = getPlanExecutionOperation();
    const listPlanExecutionEventsOperationDefinition =
      listPlanExecutionEventsOperation();
    const listPlanExecutionsOperationDefinition = listPlanExecutionsOperation();
    const listPlansOperationDefinition = listPlansOperation();
    const listPlansInRegionOperationDefinition = listPlansInRegionOperation();
    const listRoute53HealthChecksOperationDefinition =
      listRoute53HealthChecksOperation();
    const listRoute53HealthChecksInRegionOperationDefinition =
      listRoute53HealthChecksInRegionOperation();
    const listServiceQuotaWarningsOperationDefinition =
      listServiceQuotaWarningsOperation();
    return {
      /** Approves a step in a plan execution that requires manual approval. When you create a plan, you can include approval steps that require manual intervention before the execution can proceed. This operation allows you to provide that approval. Success means AWS accepted the request. */
      approvePlanExecutionStep: bindOperation(
        approvePlanExecutionStepOperation(),
      ),
      /** Cancels an in-progress plan execution. This operation stops the execution of the plan and prevents any further steps from being processed. Success means AWS accepted the request. */
      cancelPlanExecution: bindOperation(cancelPlanExecutionOperation()),
      /** Creates a new Region switch plan. A plan defines the steps required to shift traffic from one Amazon Web Services Region to another. */
      createPlan: bindOperation(createPlanOperation()),
      /** Deletes a Region switch plan. You must specify the ARN of the plan to delete. Success means AWS accepted the request. */
      deletePlan: bindOperation(deletePlanOperation()),
      /** Retrieves detailed information about a Region switch plan. You must specify the ARN of the plan. */
      getPlan: bindOperation(getPlanOperation()),
      /** Retrieves the evaluation status of a Region switch plan. The evaluation status provides information about the last time the plan was evaluated and any warnings or issues detected. This call returns one page. Use getPlanEvaluationStatusPages to read subsequent pages. */
      getPlanEvaluationStatus: bindOperation(
        getPlanEvaluationStatusOperationDefinition,
      ),
      /** Retrieves detailed information about a specific plan execution. You must specify the plan ARN and execution ID. This call returns one page. Use getPlanExecutionPages to read subsequent pages. */
      getPlanExecution: bindOperation(getPlanExecutionOperationDefinition),
      /** Retrieves information about a Region switch plan in a specific Amazon Web Services Region. This operation is useful for getting Region-specific information about a plan. */
      getPlanInRegion: bindOperation(getPlanInRegionOperation()),
      /** Lists the events that occurred during a plan execution. These events provide a detailed timeline of the execution process. This call returns one page. Use listPlanExecutionEventsPages to read subsequent pages. */
      listPlanExecutionEvents: bindOperation(
        listPlanExecutionEventsOperationDefinition,
      ),
      /** Lists the executions of a Region switch plan. This operation returns information about both current and historical executions. This call returns one page. Use listPlanExecutionsPages to read subsequent pages. */
      listPlanExecutions: bindOperation(listPlanExecutionsOperationDefinition),
      /** Lists all Region switch plans in your Amazon Web Services account. This call returns one page. Use listPlansPages to read subsequent pages. */
      listPlans: bindOperation(listPlansOperationDefinition),
      /** Lists all Region switch plans in your Amazon Web Services account that are available in the current Amazon Web Services Region. This call returns one page. Use listPlansInRegionPages to read subsequent pages. */
      listPlansInRegion: bindOperation(listPlansInRegionOperationDefinition),
      /** List the Amazon Route 53 health checks. This call returns one page. Use listRoute53HealthChecksPages to read subsequent pages. */
      listRoute53HealthChecks: bindOperation(
        listRoute53HealthChecksOperationDefinition,
      ),
      /** List the Amazon Route 53 health checks in a specific Amazon Web Services Region. This call returns one page. Use listRoute53HealthChecksInRegionPages to read subsequent pages. */
      listRoute53HealthChecksInRegion: bindOperation(
        listRoute53HealthChecksInRegionOperationDefinition,
      ),
      /** Lists the service quota warnings for the plans that you can access. Region switch creates a warning when the applied quota value in one Region of a plan is lower than the value required for the matching resource in another Region or account in the plan. This call returns one page. Use listServiceQuotaWarningsPages to read subsequent pages. */
      listServiceQuotaWarnings: bindOperation(
        listServiceQuotaWarningsOperationDefinition,
      ),
      /** Lists the tags attached to a Region switch resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Starts the execution of a Region switch plan. You can execute a plan in either graceful or ungraceful mode. */
      startPlanExecution: bindOperation(startPlanExecutionOperation()),
      /** Adds or updates tags for a Region switch resource. You can assign metadata to your resources in the form of tags, which are key-value pairs. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a Region switch resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing Region switch plan. You can modify the plan's description, workflows, execution role, recovery time objective, associated alarms, and triggers. */
      updatePlan: bindOperation(updatePlanOperation()),
      /** Updates an in-progress plan execution. This operation allows you to modify certain aspects of the execution, such as adding a comment or changing the action. Success means AWS accepted the request. */
      updatePlanExecution: bindOperation(updatePlanExecutionOperation()),
      /** Updates a specific step in an in-progress plan execution. This operation allows you to modify the step's comment or action. Success means AWS accepted the request. */
      updatePlanExecutionStep: bindOperation(
        updatePlanExecutionStepOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getPlanEvaluationStatusPages: bindOperationPages(
        getPlanEvaluationStatusOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getPlanExecutionPages: bindOperationPages(
        getPlanExecutionOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPlanExecutionEventsPages: bindOperationPages(
        listPlanExecutionEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPlanExecutionsPages: bindOperationPages(
        listPlanExecutionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPlansPages: bindOperationPages(listPlansOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPlansInRegionPages: bindOperationPages(
        listPlansInRegionOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRoute53HealthChecksPages: bindOperationPages(
        listRoute53HealthChecksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRoute53HealthChecksInRegionPages: bindOperationPages(
        listRoute53HealthChecksInRegionOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceQuotaWarningsPages: bindOperationPages(
        listServiceQuotaWarningsOperationDefinition,
      ),
    };
  },
);
