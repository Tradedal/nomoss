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
  CancelQueryRequest as Schemas_CancelQueryRequest,
  CancelQueryResponse as Schemas_CancelQueryResponse,
  ConflictException as Schemas_ConflictException,
  CreateScheduledQueryRequest as Schemas_CreateScheduledQueryRequest,
  CreateScheduledQueryResponse as Schemas_CreateScheduledQueryResponse,
  DeleteScheduledQueryRequest as Schemas_DeleteScheduledQueryRequest,
  DescribeAccountSettingsRequest as Schemas_DescribeAccountSettingsRequest,
  DescribeAccountSettingsResponse as Schemas_DescribeAccountSettingsResponse,
  DescribeEndpointsRequest as Schemas_DescribeEndpointsRequest,
  DescribeEndpointsResponse as Schemas_DescribeEndpointsResponse,
  DescribeScheduledQueryRequest as Schemas_DescribeScheduledQueryRequest,
  DescribeScheduledQueryResponse as Schemas_DescribeScheduledQueryResponse,
  ExecuteScheduledQueryRequest as Schemas_ExecuteScheduledQueryRequest,
  InternalServerException as Schemas_InternalServerException,
  InvalidEndpointException as Schemas_InvalidEndpointException,
  ListScheduledQueriesRequest as Schemas_ListScheduledQueriesRequest,
  ListScheduledQueriesResponse as Schemas_ListScheduledQueriesResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  PrepareQueryRequest as Schemas_PrepareQueryRequest,
  PrepareQueryResponse as Schemas_PrepareQueryResponse,
  QueryExecutionException as Schemas_QueryExecutionException,
  QueryRequest as Schemas_QueryRequest,
  QueryResponse as Schemas_QueryResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAccountSettingsRequest as Schemas_UpdateAccountSettingsRequest,
  UpdateAccountSettingsResponse as Schemas_UpdateAccountSettingsResponse,
  UpdateScheduledQueryRequest as Schemas_UpdateScheduledQueryRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const timestreamQueryService: AwsServiceDefinition = {
  service: "com.amazonaws.timestreamquery#Timestream_20181101",
  version: "2018-11-01",
  protocol: "awsJson1_0",
  signingName: "timestream",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://query.timestream.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://query.timestream.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://query.timestream.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://query.timestream.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://query.timestream.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://query.timestream.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://query.timestream-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://query.timestream.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://query.timestream-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://query.timestream-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://query.timestream-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://query.timestream-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://query.timestream-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://timestream-query.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://query.timestream.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://query.timestream.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://query.timestream.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://query.timestream.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://query.timestream.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://timestream-query-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://timestream-query.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://query.timestream-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://query.timestream-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://query.timestream-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://query.timestream-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://query.timestream-fips.{region}.api.amazonwebservices.eu",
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

const timestreamQueryErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const timestreamQueryErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "AccessDenied",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const timestreamQueryErrorInvalidEndpointException = {
  name: "InvalidEndpointException",
  retryable: null,
  schema: Schemas_InvalidEndpointException,
};

const timestreamQueryErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const timestreamQueryErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const timestreamQueryErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const timestreamQueryErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const timestreamQueryErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const timestreamQueryErrorQueryExecutionException = {
  name: "QueryExecutionException",
  retryable: null,
  schema: Schemas_QueryExecutionException,
};

const cancelQueryOperation = () =>
  ({
    name: "CancelQuery",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.CancelQuery",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CancelQueryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CancelQueryRequest,
    output: Schemas_CancelQueryResponse,
    errors: [
      timestreamQueryErrorValidationException,
      timestreamQueryErrorAccessDeniedException,
      timestreamQueryErrorInvalidEndpointException,
      timestreamQueryErrorThrottlingException,
      timestreamQueryErrorInternalServerException,
    ],
  }) as const;

const createScheduledQueryOperation = () =>
  ({
    name: "CreateScheduledQuery",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.CreateScheduledQuery",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateScheduledQueryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateScheduledQueryRequest,
    output: Schemas_CreateScheduledQueryResponse,
    errors: [
      timestreamQueryErrorValidationException,
      timestreamQueryErrorServiceQuotaExceededException,
      timestreamQueryErrorAccessDeniedException,
      timestreamQueryErrorConflictException,
      timestreamQueryErrorInvalidEndpointException,
      timestreamQueryErrorThrottlingException,
      timestreamQueryErrorInternalServerException,
    ],
  }) as const;

const deleteScheduledQueryOperation = () =>
  ({
    name: "DeleteScheduledQuery",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.DeleteScheduledQuery",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteScheduledQueryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteScheduledQueryRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      timestreamQueryErrorValidationException,
      timestreamQueryErrorAccessDeniedException,
      timestreamQueryErrorResourceNotFoundException,
      timestreamQueryErrorInvalidEndpointException,
      timestreamQueryErrorThrottlingException,
      timestreamQueryErrorInternalServerException,
    ],
  }) as const;

const describeAccountSettingsOperation = () =>
  ({
    name: "DescribeAccountSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.DescribeAccountSettings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeAccountSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeAccountSettingsRequest,
    output: Schemas_DescribeAccountSettingsResponse,
    errors: [
      timestreamQueryErrorAccessDeniedException,
      timestreamQueryErrorInvalidEndpointException,
      timestreamQueryErrorThrottlingException,
      timestreamQueryErrorInternalServerException,
    ],
  }) as const;

const describeEndpointsOperation = () =>
  ({
    name: "DescribeEndpoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.DescribeEndpoints",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeEndpointsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeEndpointsRequest,
    output: Schemas_DescribeEndpointsResponse,
    errors: [
      timestreamQueryErrorValidationException,
      timestreamQueryErrorThrottlingException,
      timestreamQueryErrorInternalServerException,
    ],
  }) as const;

const describeScheduledQueryOperation = () =>
  ({
    name: "DescribeScheduledQuery",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.DescribeScheduledQuery",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeScheduledQueryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeScheduledQueryRequest,
    output: Schemas_DescribeScheduledQueryResponse,
    errors: [
      timestreamQueryErrorValidationException,
      timestreamQueryErrorAccessDeniedException,
      timestreamQueryErrorResourceNotFoundException,
      timestreamQueryErrorInvalidEndpointException,
      timestreamQueryErrorThrottlingException,
      timestreamQueryErrorInternalServerException,
    ],
  }) as const;

const executeScheduledQueryOperation = () =>
  ({
    name: "ExecuteScheduledQuery",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.ExecuteScheduledQuery",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_ExecuteScheduledQueryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ExecuteScheduledQueryRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      timestreamQueryErrorValidationException,
      timestreamQueryErrorAccessDeniedException,
      timestreamQueryErrorResourceNotFoundException,
      timestreamQueryErrorInvalidEndpointException,
      timestreamQueryErrorThrottlingException,
      timestreamQueryErrorInternalServerException,
    ],
  }) as const;

const listScheduledQueriesOperation = () =>
  ({
    name: "ListScheduledQueries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.ListScheduledQueries",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListScheduledQueriesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListScheduledQueriesRequest,
    output: Schemas_ListScheduledQueriesResponse,
    errors: [
      timestreamQueryErrorValidationException,
      timestreamQueryErrorAccessDeniedException,
      timestreamQueryErrorInvalidEndpointException,
      timestreamQueryErrorThrottlingException,
      timestreamQueryErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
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
      timestreamQueryErrorValidationException,
      timestreamQueryErrorResourceNotFoundException,
      timestreamQueryErrorInvalidEndpointException,
      timestreamQueryErrorThrottlingException,
    ],
  }) as const;

const prepareQueryOperation = () =>
  ({
    name: "PrepareQuery",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.PrepareQuery",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_PrepareQueryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PrepareQueryRequest,
    output: Schemas_PrepareQueryResponse,
    errors: [
      timestreamQueryErrorValidationException,
      timestreamQueryErrorAccessDeniedException,
      timestreamQueryErrorInvalidEndpointException,
      timestreamQueryErrorThrottlingException,
      timestreamQueryErrorInternalServerException,
    ],
  }) as const;

const queryOperation = () =>
  ({
    name: "Query",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.Query",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_QueryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_QueryRequest,
    output: Schemas_QueryResponse,
    errors: [
      timestreamQueryErrorQueryExecutionException,
      timestreamQueryErrorValidationException,
      timestreamQueryErrorAccessDeniedException,
      timestreamQueryErrorConflictException,
      timestreamQueryErrorInvalidEndpointException,
      timestreamQueryErrorThrottlingException,
      timestreamQueryErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.TagResource",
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
      timestreamQueryErrorValidationException,
      timestreamQueryErrorServiceQuotaExceededException,
      timestreamQueryErrorResourceNotFoundException,
      timestreamQueryErrorInvalidEndpointException,
      timestreamQueryErrorThrottlingException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.UntagResource",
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
      timestreamQueryErrorValidationException,
      timestreamQueryErrorResourceNotFoundException,
      timestreamQueryErrorInvalidEndpointException,
      timestreamQueryErrorThrottlingException,
    ],
  }) as const;

const updateAccountSettingsOperation = () =>
  ({
    name: "UpdateAccountSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.UpdateAccountSettings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateAccountSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateAccountSettingsRequest,
    output: Schemas_UpdateAccountSettingsResponse,
    errors: [
      timestreamQueryErrorValidationException,
      timestreamQueryErrorAccessDeniedException,
      timestreamQueryErrorInvalidEndpointException,
      timestreamQueryErrorThrottlingException,
      timestreamQueryErrorInternalServerException,
    ],
  }) as const;

const updateScheduledQueryOperation = () =>
  ({
    name: "UpdateScheduledQuery",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Timestream_20181101.UpdateScheduledQuery",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateScheduledQueryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateScheduledQueryRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      timestreamQueryErrorValidationException,
      timestreamQueryErrorAccessDeniedException,
      timestreamQueryErrorResourceNotFoundException,
      timestreamQueryErrorInvalidEndpointException,
      timestreamQueryErrorThrottlingException,
      timestreamQueryErrorInternalServerException,
    ],
  }) as const;

/** Cancels a query that has been issued. Cancellation is provided only if the query has not completed running before the cancellation request was issued. Because cancellation is an idempotent operation, subsequent cancellation requests will return a CancellationMessage, indicating that the query has already been canceled. See code sample for details. */
export const makeCancelQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamQueryService)(cancelQueryOperation()),
  );

/** Create a scheduled query that will be run on your behalf at the configured schedule. Timestream assumes the execution role provided as part of the ScheduledQueryExecutionRoleArn parameter to run the query. You can use the NotificationConfiguration parameter to configure notification for your scheduled query operations. */
export const makeCreateScheduledQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamQueryService)(createScheduledQueryOperation()),
  );

/** Deletes a given scheduled query. This is an irreversible operation. Success means AWS accepted the request. */
export const makeDeleteScheduledQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamQueryService)(deleteScheduledQueryOperation()),
  );

/** Describes the settings for your account that include the query pricing model and the configured maximum TCUs the service can use for your query workload. */
export const makeDescribeAccountSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamQueryService)(
      describeAccountSettingsOperation(),
    ),
  );

/** DescribeEndpoints returns a list of available endpoints to make Timestream API calls against. This API is available through both Write and Query. */
export const makeDescribeEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamQueryService)(describeEndpointsOperation()),
  );

/** Provides detailed information about a scheduled query. */
export const makeDescribeScheduledQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamQueryService)(
      describeScheduledQueryOperation(),
    ),
  );

/** You can use this API to run a scheduled query manually. Success means AWS accepted the request. */
export const makeExecuteScheduledQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamQueryService)(executeScheduledQueryOperation()),
  );

/** Gets a list of all scheduled queries in the caller's Amazon account and Region. ListScheduledQueries is eventually consistent. This call returns one page. Use listScheduledQueriesPages to read subsequent pages. */
export const makeListScheduledQueries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamQueryService)(listScheduledQueriesOperation()),
  );

/** List all tags on a Timestream query resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamQueryService)(listTagsForResourceOperation()),
  );

/** A synchronous operation that allows you to submit a query with parameters to be stored by Timestream for later running. Timestream only supports using this operation with ValidateOnly set to true. */
export const makePrepareQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamQueryService)(prepareQueryOperation()),
  );

/** Query is a synchronous operation that enables you to run a query against your Amazon Timestream data. This call returns one page. Use queryPages to read subsequent pages. */
export const makeQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamQueryService)(queryOperation()),
  );

/** Associate a set of tags with a Timestream resource. You can then activate these user-defined tags so that they appear on the Billing and Cost Management console for cost allocation tracking. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamQueryService)(tagResourceOperation()),
  );

/** Removes the association of tags from a Timestream query resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamQueryService)(untagResourceOperation()),
  );

/** Transitions your account to use TCUs for query pricing and modifies the maximum query compute units that you've configured. If you reduce the value of MaxQueryTCU to a desired configuration, the new value can take up to 24 hours to be effective. */
export const makeUpdateAccountSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamQueryService)(updateAccountSettingsOperation()),
  );

/** Update a scheduled query. Success means AWS accepted the request. */
export const makeUpdateScheduledQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamQueryService)(updateScheduledQueryOperation()),
  );

/** The makeTimestreamQueryClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeTimestreamQueryClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(timestreamQueryService);
    const bindOperationPages = aws.bindOperationPages(timestreamQueryService);
    const listScheduledQueriesOperationDefinition =
      listScheduledQueriesOperation();
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
    const queryOperationDefinition = queryOperation();
    return {
      /** Cancels a query that has been issued. Cancellation is provided only if the query has not completed running before the cancellation request was issued. Because cancellation is an idempotent operation, subsequent cancellation requests will return a CancellationMessage, indicating that the query has already been canceled. See code sample for details. */
      cancelQuery: bindOperation(cancelQueryOperation()),
      /** Create a scheduled query that will be run on your behalf at the configured schedule. Timestream assumes the execution role provided as part of the ScheduledQueryExecutionRoleArn parameter to run the query. You can use the NotificationConfiguration parameter to configure notification for your scheduled query operations. */
      createScheduledQuery: bindOperation(createScheduledQueryOperation()),
      /** Deletes a given scheduled query. This is an irreversible operation. Success means AWS accepted the request. */
      deleteScheduledQuery: bindOperation(deleteScheduledQueryOperation()),
      /** Describes the settings for your account that include the query pricing model and the configured maximum TCUs the service can use for your query workload. */
      describeAccountSettings: bindOperation(
        describeAccountSettingsOperation(),
      ),
      /** DescribeEndpoints returns a list of available endpoints to make Timestream API calls against. This API is available through both Write and Query. */
      describeEndpoints: bindOperation(describeEndpointsOperation()),
      /** Provides detailed information about a scheduled query. */
      describeScheduledQuery: bindOperation(describeScheduledQueryOperation()),
      /** You can use this API to run a scheduled query manually. Success means AWS accepted the request. */
      executeScheduledQuery: bindOperation(executeScheduledQueryOperation()),
      /** Gets a list of all scheduled queries in the caller's Amazon account and Region. ListScheduledQueries is eventually consistent. This call returns one page. Use listScheduledQueriesPages to read subsequent pages. */
      listScheduledQueries: bindOperation(
        listScheduledQueriesOperationDefinition,
      ),
      /** List all tags on a Timestream query resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
      /** A synchronous operation that allows you to submit a query with parameters to be stored by Timestream for later running. Timestream only supports using this operation with ValidateOnly set to true. */
      prepareQuery: bindOperation(prepareQueryOperation()),
      /** Query is a synchronous operation that enables you to run a query against your Amazon Timestream data. This call returns one page. Use queryPages to read subsequent pages. */
      query: bindOperation(queryOperationDefinition),
      /** Associate a set of tags with a Timestream resource. You can then activate these user-defined tags so that they appear on the Billing and Cost Management console for cost allocation tracking. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the association of tags from a Timestream query resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Transitions your account to use TCUs for query pricing and modifies the maximum query compute units that you've configured. If you reduce the value of MaxQueryTCU to a desired configuration, the new value can take up to 24 hours to be effective. */
      updateAccountSettings: bindOperation(updateAccountSettingsOperation()),
      /** Update a scheduled query. Success means AWS accepted the request. */
      updateScheduledQuery: bindOperation(updateScheduledQueryOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listScheduledQueriesPages: bindOperationPages(
        listScheduledQueriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsForResourcePages: bindOperationPages(
        listTagsForResourceOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      queryPages: bindOperationPages(queryOperationDefinition),
    };
  },
);
