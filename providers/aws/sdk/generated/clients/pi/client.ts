import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  CreatePerformanceAnalysisReportRequest as Schemas_CreatePerformanceAnalysisReportRequest,
  CreatePerformanceAnalysisReportResponse as Schemas_CreatePerformanceAnalysisReportResponse,
  DeletePerformanceAnalysisReportRequest as Schemas_DeletePerformanceAnalysisReportRequest,
  DescribeDimensionKeysRequest as Schemas_DescribeDimensionKeysRequest,
  DescribeDimensionKeysResponse as Schemas_DescribeDimensionKeysResponse,
  GetDimensionKeyDetailsRequest as Schemas_GetDimensionKeyDetailsRequest,
  GetDimensionKeyDetailsResponse as Schemas_GetDimensionKeyDetailsResponse,
  GetPerformanceAnalysisReportRequest as Schemas_GetPerformanceAnalysisReportRequest,
  GetPerformanceAnalysisReportResponse as Schemas_GetPerformanceAnalysisReportResponse,
  GetResourceMetadataRequest as Schemas_GetResourceMetadataRequest,
  GetResourceMetadataResponse as Schemas_GetResourceMetadataResponse,
  GetResourceMetricsRequest as Schemas_GetResourceMetricsRequest,
  GetResourceMetricsResponse as Schemas_GetResourceMetricsResponse,
  InternalServiceError as Schemas_InternalServiceError,
  InvalidArgumentException as Schemas_InvalidArgumentException,
  ListAvailableResourceDimensionsRequest as Schemas_ListAvailableResourceDimensionsRequest,
  ListAvailableResourceDimensionsResponse as Schemas_ListAvailableResourceDimensionsResponse,
  ListAvailableResourceMetricsRequest as Schemas_ListAvailableResourceMetricsRequest,
  ListAvailableResourceMetricsResponse as Schemas_ListAvailableResourceMetricsResponse,
  ListPerformanceAnalysisReportRecommendationsRequest as Schemas_ListPerformanceAnalysisReportRecommendationsRequest,
  ListPerformanceAnalysisReportRecommendationsResponse as Schemas_ListPerformanceAnalysisReportRecommendationsResponse,
  ListPerformanceAnalysisReportsRequest as Schemas_ListPerformanceAnalysisReportsRequest,
  ListPerformanceAnalysisReportsResponse as Schemas_ListPerformanceAnalysisReportsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  NotAuthorizedException as Schemas_NotAuthorizedException,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
} from "./schemas.js";

export const piService: AwsServiceDefinition = {
  service: "com.amazonaws.pi#PerformanceInsightsv20180227",
  version: "2018-02-27",
  protocol: "awsJson1_1",
  signingName: "pi",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pi.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://pi.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pi.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pi.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pi.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pi.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pi-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://pi-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pi-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pi-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pi-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pi-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pi.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://pi.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pi.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pi.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pi.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pi.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pi-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://pi-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pi-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pi-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pi-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pi-fips.{region}.api.amazonwebservices.eu",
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

const piErrorInvalidArgumentException = {
  name: "InvalidArgumentException",
  retryable: null,
  schema: Schemas_InvalidArgumentException,
};

const piErrorNotAuthorizedException = {
  name: "NotAuthorizedException",
  retryable: null,
  schema: Schemas_NotAuthorizedException,
};

const piErrorInternalServiceError = {
  name: "InternalServiceError",
  retryable: null,
  schema: Schemas_InternalServiceError,
};

const createPerformanceAnalysisReportOperation = () =>
  ({
    name: "CreatePerformanceAnalysisReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PerformanceInsightsv20180227.CreatePerformanceAnalysisReport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreatePerformanceAnalysisReportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreatePerformanceAnalysisReportRequest,
    output: Schemas_CreatePerformanceAnalysisReportResponse,
    errors: [
      piErrorInvalidArgumentException,
      piErrorNotAuthorizedException,
      piErrorInternalServiceError,
    ],
  }) as const;

const deletePerformanceAnalysisReportOperation = () =>
  ({
    name: "DeletePerformanceAnalysisReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PerformanceInsightsv20180227.DeletePerformanceAnalysisReport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeletePerformanceAnalysisReportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeletePerformanceAnalysisReportRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      piErrorInvalidArgumentException,
      piErrorNotAuthorizedException,
      piErrorInternalServiceError,
    ],
  }) as const;

const describeDimensionKeysOperation = () =>
  ({
    name: "DescribeDimensionKeys",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PerformanceInsightsv20180227.DescribeDimensionKeys",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeDimensionKeysRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDimensionKeysRequest,
    output: Schemas_DescribeDimensionKeysResponse,
    errors: [
      piErrorInvalidArgumentException,
      piErrorNotAuthorizedException,
      piErrorInternalServiceError,
    ],
  }) as const;

const getDimensionKeyDetailsOperation = () =>
  ({
    name: "GetDimensionKeyDetails",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PerformanceInsightsv20180227.GetDimensionKeyDetails",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDimensionKeyDetailsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDimensionKeyDetailsRequest,
    output: Schemas_GetDimensionKeyDetailsResponse,
    errors: [
      piErrorInvalidArgumentException,
      piErrorNotAuthorizedException,
      piErrorInternalServiceError,
    ],
  }) as const;

const getPerformanceAnalysisReportOperation = () =>
  ({
    name: "GetPerformanceAnalysisReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PerformanceInsightsv20180227.GetPerformanceAnalysisReport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetPerformanceAnalysisReportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetPerformanceAnalysisReportRequest,
    output: Schemas_GetPerformanceAnalysisReportResponse,
    errors: [
      piErrorInvalidArgumentException,
      piErrorNotAuthorizedException,
      piErrorInternalServiceError,
    ],
  }) as const;

const getResourceMetadataOperation = () =>
  ({
    name: "GetResourceMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PerformanceInsightsv20180227.GetResourceMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetResourceMetadataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetResourceMetadataRequest,
    output: Schemas_GetResourceMetadataResponse,
    errors: [
      piErrorInvalidArgumentException,
      piErrorNotAuthorizedException,
      piErrorInternalServiceError,
    ],
  }) as const;

const getResourceMetricsOperation = () =>
  ({
    name: "GetResourceMetrics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PerformanceInsightsv20180227.GetResourceMetrics",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_GetResourceMetricsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetResourceMetricsRequest,
    output: Schemas_GetResourceMetricsResponse,
    errors: [
      piErrorInvalidArgumentException,
      piErrorNotAuthorizedException,
      piErrorInternalServiceError,
    ],
  }) as const;

const listAvailableResourceDimensionsOperation = () =>
  ({
    name: "ListAvailableResourceDimensions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PerformanceInsightsv20180227.ListAvailableResourceDimensions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAvailableResourceDimensionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAvailableResourceDimensionsRequest,
    output: Schemas_ListAvailableResourceDimensionsResponse,
    errors: [
      piErrorInvalidArgumentException,
      piErrorNotAuthorizedException,
      piErrorInternalServiceError,
    ],
  }) as const;

const listAvailableResourceMetricsOperation = () =>
  ({
    name: "ListAvailableResourceMetrics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PerformanceInsightsv20180227.ListAvailableResourceMetrics",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAvailableResourceMetricsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAvailableResourceMetricsRequest,
    output: Schemas_ListAvailableResourceMetricsResponse,
    errors: [
      piErrorInvalidArgumentException,
      piErrorNotAuthorizedException,
      piErrorInternalServiceError,
    ],
  }) as const;

const listPerformanceAnalysisReportRecommendationsOperation = () =>
  ({
    name: "ListPerformanceAnalysisReportRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PerformanceInsightsv20180227.ListPerformanceAnalysisReportRecommendations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListPerformanceAnalysisReportRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPerformanceAnalysisReportRecommendationsRequest,
    output: Schemas_ListPerformanceAnalysisReportRecommendationsResponse,
    errors: [
      piErrorInvalidArgumentException,
      piErrorNotAuthorizedException,
      piErrorInternalServiceError,
    ],
  }) as const;

const listPerformanceAnalysisReportsOperation = () =>
  ({
    name: "ListPerformanceAnalysisReports",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PerformanceInsightsv20180227.ListPerformanceAnalysisReports",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListPerformanceAnalysisReportsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPerformanceAnalysisReportsRequest,
    output: Schemas_ListPerformanceAnalysisReportsResponse,
    errors: [
      piErrorInvalidArgumentException,
      piErrorNotAuthorizedException,
      piErrorInternalServiceError,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PerformanceInsightsv20180227.ListTagsForResource",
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
      piErrorInvalidArgumentException,
      piErrorNotAuthorizedException,
      piErrorInternalServiceError,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PerformanceInsightsv20180227.TagResource",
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
      piErrorInvalidArgumentException,
      piErrorNotAuthorizedException,
      piErrorInternalServiceError,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PerformanceInsightsv20180227.UntagResource",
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
      piErrorInvalidArgumentException,
      piErrorNotAuthorizedException,
      piErrorInternalServiceError,
    ],
  }) as const;

/** Creates a new performance analysis report for a specific time period for the DB instance. */
export const makeCreatePerformanceAnalysisReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(piService)(createPerformanceAnalysisReportOperation()),
  );

/** Deletes a performance analysis report. Success means AWS accepted the request. */
export const makeDeletePerformanceAnalysisReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(piService)(deletePerformanceAnalysisReportOperation()),
  );

/** For a specific time period, retrieve the top N dimension keys for a metric. This call returns one page. Use describeDimensionKeysPages to read subsequent pages. */
export const makeDescribeDimensionKeys = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(piService)(describeDimensionKeysOperation()),
  );

/** Get the attributes of the specified dimension group for a DB instance or data source. For example, if you specify a SQL ID, GetDimensionKeyDetails retrieves the full text of the dimension db.sql.statement associated with this ID. This operation is useful because GetResourceMetrics and DescribeDimensionKeys don't support retrieval of large SQL statement text, lock snapshots, and execution plans. */
export const makeGetDimensionKeyDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(piService)(getDimensionKeyDetailsOperation()),
  );

/** Retrieves the report including the report ID, status, time details, and the insights with recommendations. The report status can be RUNNING, SUCCEEDED, or FAILED. The insights include the description and recommendation fields. */
export const makeGetPerformanceAnalysisReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(piService)(getPerformanceAnalysisReportOperation()),
  );

/** Retrieve the metadata for different features. For example, the metadata might indicate that a feature is turned on or off on a specific DB instance. */
export const makeGetResourceMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(piService)(getResourceMetadataOperation()),
  );

/** Retrieve Performance Insights metrics for a set of data sources over a time period. You can provide specific dimension groups and dimensions, and provide filtering criteria for each group. You must specify an aggregate function for each metric. This call returns one page. Use getResourceMetricsPages to read subsequent pages. */
export const makeGetResourceMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(piService)(getResourceMetricsOperation()),
  );

/** Retrieve the dimensions that can be queried for each specified metric type on a specified DB instance. This call returns one page. Use listAvailableResourceDimensionsPages to read subsequent pages. */
export const makeListAvailableResourceDimensions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(piService)(listAvailableResourceDimensionsOperation()),
  );

/** Retrieve metrics of the specified types that can be queried for a specified DB instance. This call returns one page. Use listAvailableResourceMetricsPages to read subsequent pages. */
export const makeListAvailableResourceMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(piService)(listAvailableResourceMetricsOperation()),
  );

/** Retrieves recommendations for a performance analysis report. This call returns one page. Use listPerformanceAnalysisReportRecommendationsPages to read subsequent pages. */
export const makeListPerformanceAnalysisReportRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(piService)(
      listPerformanceAnalysisReportRecommendationsOperation(),
    ),
  );

/** Lists all the analysis reports created for the DB instance. The reports are sorted based on the start time of each report. This call returns one page. Use listPerformanceAnalysisReportsPages to read subsequent pages. */
export const makeListPerformanceAnalysisReports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(piService)(listPerformanceAnalysisReportsOperation()),
  );

/** Retrieves all the metadata tags associated with Amazon RDS Performance Insights resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(piService)(listTagsForResourceOperation()),
  );

/** Adds metadata tags to the Amazon RDS Performance Insights resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(piService)(tagResourceOperation()),
  );

/** Deletes the metadata tags from the Amazon RDS Performance Insights resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(piService)(untagResourceOperation()),
  );

/** The makePIClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePIClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(piService);
  const bindOperationPages = aws.bindOperationPages(piService);
  const describeDimensionKeysOperationDefinition =
    describeDimensionKeysOperation();
  const getResourceMetricsOperationDefinition = getResourceMetricsOperation();
  const listAvailableResourceDimensionsOperationDefinition =
    listAvailableResourceDimensionsOperation();
  const listAvailableResourceMetricsOperationDefinition =
    listAvailableResourceMetricsOperation();
  const listPerformanceAnalysisReportRecommendationsOperationDefinition =
    listPerformanceAnalysisReportRecommendationsOperation();
  const listPerformanceAnalysisReportsOperationDefinition =
    listPerformanceAnalysisReportsOperation();
  return {
    /** Creates a new performance analysis report for a specific time period for the DB instance. */
    createPerformanceAnalysisReport: bindOperation(
      createPerformanceAnalysisReportOperation(),
    ),
    /** Deletes a performance analysis report. Success means AWS accepted the request. */
    deletePerformanceAnalysisReport: bindOperation(
      deletePerformanceAnalysisReportOperation(),
    ),
    /** For a specific time period, retrieve the top N dimension keys for a metric. This call returns one page. Use describeDimensionKeysPages to read subsequent pages. */
    describeDimensionKeys: bindOperation(
      describeDimensionKeysOperationDefinition,
    ),
    /** Get the attributes of the specified dimension group for a DB instance or data source. For example, if you specify a SQL ID, GetDimensionKeyDetails retrieves the full text of the dimension db.sql.statement associated with this ID. This operation is useful because GetResourceMetrics and DescribeDimensionKeys don't support retrieval of large SQL statement text, lock snapshots, and execution plans. */
    getDimensionKeyDetails: bindOperation(getDimensionKeyDetailsOperation()),
    /** Retrieves the report including the report ID, status, time details, and the insights with recommendations. The report status can be RUNNING, SUCCEEDED, or FAILED. The insights include the description and recommendation fields. */
    getPerformanceAnalysisReport: bindOperation(
      getPerformanceAnalysisReportOperation(),
    ),
    /** Retrieve the metadata for different features. For example, the metadata might indicate that a feature is turned on or off on a specific DB instance. */
    getResourceMetadata: bindOperation(getResourceMetadataOperation()),
    /** Retrieve Performance Insights metrics for a set of data sources over a time period. You can provide specific dimension groups and dimensions, and provide filtering criteria for each group. You must specify an aggregate function for each metric. This call returns one page. Use getResourceMetricsPages to read subsequent pages. */
    getResourceMetrics: bindOperation(getResourceMetricsOperationDefinition),
    /** Retrieve the dimensions that can be queried for each specified metric type on a specified DB instance. This call returns one page. Use listAvailableResourceDimensionsPages to read subsequent pages. */
    listAvailableResourceDimensions: bindOperation(
      listAvailableResourceDimensionsOperationDefinition,
    ),
    /** Retrieve metrics of the specified types that can be queried for a specified DB instance. This call returns one page. Use listAvailableResourceMetricsPages to read subsequent pages. */
    listAvailableResourceMetrics: bindOperation(
      listAvailableResourceMetricsOperationDefinition,
    ),
    /** Retrieves recommendations for a performance analysis report. This call returns one page. Use listPerformanceAnalysisReportRecommendationsPages to read subsequent pages. */
    listPerformanceAnalysisReportRecommendations: bindOperation(
      listPerformanceAnalysisReportRecommendationsOperationDefinition,
    ),
    /** Lists all the analysis reports created for the DB instance. The reports are sorted based on the start time of each report. This call returns one page. Use listPerformanceAnalysisReportsPages to read subsequent pages. */
    listPerformanceAnalysisReports: bindOperation(
      listPerformanceAnalysisReportsOperationDefinition,
    ),
    /** Retrieves all the metadata tags associated with Amazon RDS Performance Insights resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Adds metadata tags to the Amazon RDS Performance Insights resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Deletes the metadata tags from the Amazon RDS Performance Insights resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeDimensionKeysPages: bindOperationPages(
      describeDimensionKeysOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getResourceMetricsPages: bindOperationPages(
      getResourceMetricsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAvailableResourceDimensionsPages: bindOperationPages(
      listAvailableResourceDimensionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAvailableResourceMetricsPages: bindOperationPages(
      listAvailableResourceMetricsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPerformanceAnalysisReportRecommendationsPages: bindOperationPages(
      listPerformanceAnalysisReportRecommendationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPerformanceAnalysisReportsPages: bindOperationPages(
      listPerformanceAnalysisReportsOperationDefinition,
    ),
  };
});
