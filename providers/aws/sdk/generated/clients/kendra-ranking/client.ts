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
  ConflictException as Schemas_ConflictException,
  CreateRescoreExecutionPlanRequest as Schemas_CreateRescoreExecutionPlanRequest,
  CreateRescoreExecutionPlanResponse as Schemas_CreateRescoreExecutionPlanResponse,
  DeleteRescoreExecutionPlanRequest as Schemas_DeleteRescoreExecutionPlanRequest,
  DescribeRescoreExecutionPlanRequest as Schemas_DescribeRescoreExecutionPlanRequest,
  DescribeRescoreExecutionPlanResponse as Schemas_DescribeRescoreExecutionPlanResponse,
  InternalServerException as Schemas_InternalServerException,
  ListRescoreExecutionPlansRequest as Schemas_ListRescoreExecutionPlansRequest,
  ListRescoreExecutionPlansResponse as Schemas_ListRescoreExecutionPlansResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  RescoreRequest as Schemas_RescoreRequest,
  RescoreResult as Schemas_RescoreResult,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResourceUnavailableException as Schemas_ResourceUnavailableException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateRescoreExecutionPlanRequest as Schemas_UpdateRescoreExecutionPlanRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const kendraRankingService: AwsServiceDefinition = {
  service: "com.amazonaws.kendraranking#AWSKendraRerankingFrontendService",
  version: "2022-10-19",
  protocol: "awsJson1_0",
  signingName: "kendra-ranking",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kendra-ranking.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://kendra-ranking.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kendra-ranking.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kendra-ranking.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kendra-ranking.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kendra-ranking.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kendra-ranking-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://kendra-ranking-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kendra-ranking-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kendra-ranking-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kendra-ranking-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kendra-ranking-fips.{region}.api.amazonwebservices.eu",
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
};

const kendraRankingErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const kendraRankingErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const kendraRankingErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const kendraRankingErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const kendraRankingErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const kendraRankingErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const kendraRankingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const kendraRankingErrorResourceUnavailableException = {
  name: "ResourceUnavailableException",
  retryable: null,
  schema: Schemas_ResourceUnavailableException,
};

const createRescoreExecutionPlanOperation = () =>
  ({
    name: "CreateRescoreExecutionPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSKendraRerankingFrontendService.CreateRescoreExecutionPlan",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateRescoreExecutionPlanRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateRescoreExecutionPlanRequest,
    output: Schemas_CreateRescoreExecutionPlanResponse,
    errors: [
      kendraRankingErrorValidationException,
      kendraRankingErrorServiceQuotaExceededException,
      kendraRankingErrorAccessDeniedException,
      kendraRankingErrorConflictException,
      kendraRankingErrorThrottlingException,
      kendraRankingErrorInternalServerException,
    ],
  }) as const;

const deleteRescoreExecutionPlanOperation = () =>
  ({
    name: "DeleteRescoreExecutionPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSKendraRerankingFrontendService.DeleteRescoreExecutionPlan",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteRescoreExecutionPlanRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteRescoreExecutionPlanRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      kendraRankingErrorValidationException,
      kendraRankingErrorAccessDeniedException,
      kendraRankingErrorResourceNotFoundException,
      kendraRankingErrorConflictException,
      kendraRankingErrorThrottlingException,
      kendraRankingErrorInternalServerException,
    ],
  }) as const;

const describeRescoreExecutionPlanOperation = () =>
  ({
    name: "DescribeRescoreExecutionPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSKendraRerankingFrontendService.DescribeRescoreExecutionPlan",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeRescoreExecutionPlanRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeRescoreExecutionPlanRequest,
    output: Schemas_DescribeRescoreExecutionPlanResponse,
    errors: [
      kendraRankingErrorValidationException,
      kendraRankingErrorAccessDeniedException,
      kendraRankingErrorResourceNotFoundException,
      kendraRankingErrorThrottlingException,
      kendraRankingErrorInternalServerException,
    ],
  }) as const;

const listRescoreExecutionPlansOperation = () =>
  ({
    name: "ListRescoreExecutionPlans",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSKendraRerankingFrontendService.ListRescoreExecutionPlans",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListRescoreExecutionPlansRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListRescoreExecutionPlansRequest,
    output: Schemas_ListRescoreExecutionPlansResponse,
    errors: [
      kendraRankingErrorValidationException,
      kendraRankingErrorAccessDeniedException,
      kendraRankingErrorThrottlingException,
      kendraRankingErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraRerankingFrontendService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      kendraRankingErrorValidationException,
      kendraRankingErrorAccessDeniedException,
      kendraRankingErrorResourceUnavailableException,
      kendraRankingErrorThrottlingException,
      kendraRankingErrorInternalServerException,
    ],
  }) as const;

const rescoreOperation = () =>
  ({
    name: "Rescore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraRerankingFrontendService.Rescore",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RescoreRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RescoreRequest,
    output: Schemas_RescoreResult,
    errors: [
      kendraRankingErrorValidationException,
      kendraRankingErrorAccessDeniedException,
      kendraRankingErrorResourceNotFoundException,
      kendraRankingErrorConflictException,
      kendraRankingErrorThrottlingException,
      kendraRankingErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraRerankingFrontendService.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      kendraRankingErrorValidationException,
      kendraRankingErrorAccessDeniedException,
      kendraRankingErrorResourceUnavailableException,
      kendraRankingErrorThrottlingException,
      kendraRankingErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraRerankingFrontendService.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      kendraRankingErrorValidationException,
      kendraRankingErrorAccessDeniedException,
      kendraRankingErrorResourceUnavailableException,
      kendraRankingErrorThrottlingException,
      kendraRankingErrorInternalServerException,
    ],
  }) as const;

const updateRescoreExecutionPlanOperation = () =>
  ({
    name: "UpdateRescoreExecutionPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSKendraRerankingFrontendService.UpdateRescoreExecutionPlan",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateRescoreExecutionPlanRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateRescoreExecutionPlanRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      kendraRankingErrorValidationException,
      kendraRankingErrorServiceQuotaExceededException,
      kendraRankingErrorAccessDeniedException,
      kendraRankingErrorResourceNotFoundException,
      kendraRankingErrorConflictException,
      kendraRankingErrorThrottlingException,
      kendraRankingErrorInternalServerException,
    ],
  }) as const;

/** Creates a rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore API. You set the number of capacity units that you require for Amazon Kendra Intelligent Ranking to rescore or re-rank a search service's results. */
export const makeCreateRescoreExecutionPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraRankingService)(
      createRescoreExecutionPlanOperation(),
    ),
  );

/** Deletes a rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore API. Success means AWS accepted the request. */
export const makeDeleteRescoreExecutionPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraRankingService)(
      deleteRescoreExecutionPlanOperation(),
    ),
  );

/** Gets information about a rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore API. */
export const makeDescribeRescoreExecutionPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraRankingService)(
      describeRescoreExecutionPlanOperation(),
    ),
  );

/** Lists your rescore execution plans. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore API. This call returns one page. Use listRescoreExecutionPlansPages to read subsequent pages. */
export const makeListRescoreExecutionPlans = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraRankingService)(
      listRescoreExecutionPlansOperation(),
    ),
  );

/** Gets a list of tags associated with a specified resource. A rescore execution plan is an example of a resource that can have tags associated with it. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraRankingService)(listTagsForResourceOperation()),
  );

/** Rescores or re-ranks search results from a search service such as OpenSearch (self managed). You use the semantic search capabilities of Amazon Kendra Intelligent Ranking to improve the search service's results. */
export const makeRescore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraRankingService)(rescoreOperation()),
  );

/** Adds a specified tag to a specified rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore API. If the tag already exists, the existing value is replaced with the new value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraRankingService)(tagResourceOperation()),
  );

/** Removes a tag from a rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore operation. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraRankingService)(untagResourceOperation()),
  );

/** Updates a rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore API. You can update the number of capacity units you require for Amazon Kendra Intelligent Ranking to rescore or re-rank a search service's results. Success means AWS accepted the request. */
export const makeUpdateRescoreExecutionPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraRankingService)(
      updateRescoreExecutionPlanOperation(),
    ),
  );

/** The makeKendraRankingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKendraRankingClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(kendraRankingService);
    const bindOperationPages = aws.bindOperationPages(kendraRankingService);
    const listRescoreExecutionPlansOperationDefinition =
      listRescoreExecutionPlansOperation();
    return {
      /** Creates a rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore API. You set the number of capacity units that you require for Amazon Kendra Intelligent Ranking to rescore or re-rank a search service's results. */
      createRescoreExecutionPlan: bindOperation(
        createRescoreExecutionPlanOperation(),
      ),
      /** Deletes a rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore API. Success means AWS accepted the request. */
      deleteRescoreExecutionPlan: bindOperation(
        deleteRescoreExecutionPlanOperation(),
      ),
      /** Gets information about a rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore API. */
      describeRescoreExecutionPlan: bindOperation(
        describeRescoreExecutionPlanOperation(),
      ),
      /** Lists your rescore execution plans. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore API. This call returns one page. Use listRescoreExecutionPlansPages to read subsequent pages. */
      listRescoreExecutionPlans: bindOperation(
        listRescoreExecutionPlansOperationDefinition,
      ),
      /** Gets a list of tags associated with a specified resource. A rescore execution plan is an example of a resource that can have tags associated with it. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Rescores or re-ranks search results from a search service such as OpenSearch (self managed). You use the semantic search capabilities of Amazon Kendra Intelligent Ranking to improve the search service's results. */
      rescore: bindOperation(rescoreOperation()),
      /** Adds a specified tag to a specified rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore API. If the tag already exists, the existing value is replaced with the new value. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag from a rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore operation. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a rescore execution plan. A rescore execution plan is an Amazon Kendra Intelligent Ranking resource used for provisioning the Rescore API. You can update the number of capacity units you require for Amazon Kendra Intelligent Ranking to rescore or re-rank a search service's results. Success means AWS accepted the request. */
      updateRescoreExecutionPlan: bindOperation(
        updateRescoreExecutionPlanOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRescoreExecutionPlansPages: bindOperationPages(
        listRescoreExecutionPlansOperationDefinition,
      ),
    };
  },
);
