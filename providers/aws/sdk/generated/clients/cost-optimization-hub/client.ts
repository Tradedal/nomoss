import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  GetPreferencesRequest as Schemas_GetPreferencesRequest,
  GetPreferencesResponse as Schemas_GetPreferencesResponse,
  GetRecommendationRequest as Schemas_GetRecommendationRequest,
  GetRecommendationResponse as Schemas_GetRecommendationResponse,
  InternalServerException as Schemas_InternalServerException,
  ListEfficiencyMetricsRequest as Schemas_ListEfficiencyMetricsRequest,
  ListEfficiencyMetricsResponse as Schemas_ListEfficiencyMetricsResponse,
  ListEnrollmentStatusesRequest as Schemas_ListEnrollmentStatusesRequest,
  ListEnrollmentStatusesResponse as Schemas_ListEnrollmentStatusesResponse,
  ListRecommendationSummariesRequest as Schemas_ListRecommendationSummariesRequest,
  ListRecommendationSummariesResponse as Schemas_ListRecommendationSummariesResponse,
  ListRecommendationsRequest as Schemas_ListRecommendationsRequest,
  ListRecommendationsResponse as Schemas_ListRecommendationsResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ThrottlingException as Schemas_ThrottlingException,
  UpdateEnrollmentStatusRequest as Schemas_UpdateEnrollmentStatusRequest,
  UpdateEnrollmentStatusResponse as Schemas_UpdateEnrollmentStatusResponse,
  UpdatePreferencesRequest as Schemas_UpdatePreferencesRequest,
  UpdatePreferencesResponse as Schemas_UpdatePreferencesResponse,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const costOptimizationHubService: AwsServiceDefinition = {
  service: "com.amazonaws.costoptimizationhub#CostOptimizationHubService",
  version: "2022-07-26",
  protocol: "awsJson1_0",
  signingName: "cost-optimization-hub",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cost-optimization-hub.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cost-optimization-hub.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cost-optimization-hub.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cost-optimization-hub.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cost-optimization-hub.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cost-optimization-hub.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cost-optimization-hub-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cost-optimization-hub-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cost-optimization-hub-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cost-optimization-hub-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cost-optimization-hub-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cost-optimization-hub-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cost-optimization-hub.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cost-optimization-hub.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cost-optimization-hub.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cost-optimization-hub.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cost-optimization-hub.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cost-optimization-hub.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cost-optimization-hub-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cost-optimization-hub-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cost-optimization-hub-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cost-optimization-hub-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cost-optimization-hub-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cost-optimization-hub-fips.{region}.api.amazonwebservices.eu",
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

const costOptimizationHubErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const costOptimizationHubErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const costOptimizationHubErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const costOptimizationHubErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const costOptimizationHubErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const getPreferencesOperation = () =>
  ({
    name: "GetPreferences",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CostOptimizationHubService.GetPreferences",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetPreferencesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetPreferencesRequest,
    output: Schemas_GetPreferencesResponse,
    errors: [
      costOptimizationHubErrorValidationException,
      costOptimizationHubErrorAccessDeniedException,
      costOptimizationHubErrorThrottlingException,
      costOptimizationHubErrorInternalServerException,
    ],
  }) as const;

const getRecommendationOperation = () =>
  ({
    name: "GetRecommendation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CostOptimizationHubService.GetRecommendation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetRecommendationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetRecommendationRequest,
    output: Schemas_GetRecommendationResponse,
    errors: [
      costOptimizationHubErrorValidationException,
      costOptimizationHubErrorAccessDeniedException,
      costOptimizationHubErrorResourceNotFoundException,
      costOptimizationHubErrorThrottlingException,
      costOptimizationHubErrorInternalServerException,
    ],
  }) as const;

const listEfficiencyMetricsOperation = () =>
  ({
    name: "ListEfficiencyMetrics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CostOptimizationHubService.ListEfficiencyMetrics",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListEfficiencyMetricsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEfficiencyMetricsRequest,
    output: Schemas_ListEfficiencyMetricsResponse,
    errors: [
      costOptimizationHubErrorValidationException,
      costOptimizationHubErrorAccessDeniedException,
      costOptimizationHubErrorThrottlingException,
      costOptimizationHubErrorInternalServerException,
    ],
  }) as const;

const listEnrollmentStatusesOperation = () =>
  ({
    name: "ListEnrollmentStatuses",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CostOptimizationHubService.ListEnrollmentStatuses",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListEnrollmentStatusesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEnrollmentStatusesRequest,
    output: Schemas_ListEnrollmentStatusesResponse,
    errors: [
      costOptimizationHubErrorValidationException,
      costOptimizationHubErrorAccessDeniedException,
      costOptimizationHubErrorThrottlingException,
      costOptimizationHubErrorInternalServerException,
    ],
  }) as const;

const listRecommendationSummariesOperation = () =>
  ({
    name: "ListRecommendationSummaries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CostOptimizationHubService.ListRecommendationSummaries",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListRecommendationSummariesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListRecommendationSummariesRequest,
    output: Schemas_ListRecommendationSummariesResponse,
    errors: [
      costOptimizationHubErrorValidationException,
      costOptimizationHubErrorAccessDeniedException,
      costOptimizationHubErrorThrottlingException,
      costOptimizationHubErrorInternalServerException,
    ],
  }) as const;

const listRecommendationsOperation = () =>
  ({
    name: "ListRecommendations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CostOptimizationHubService.ListRecommendations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListRecommendationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListRecommendationsRequest,
    output: Schemas_ListRecommendationsResponse,
    errors: [
      costOptimizationHubErrorValidationException,
      costOptimizationHubErrorAccessDeniedException,
      costOptimizationHubErrorThrottlingException,
      costOptimizationHubErrorInternalServerException,
    ],
  }) as const;

const updateEnrollmentStatusOperation = () =>
  ({
    name: "UpdateEnrollmentStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CostOptimizationHubService.UpdateEnrollmentStatus",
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
      costOptimizationHubErrorValidationException,
      costOptimizationHubErrorAccessDeniedException,
      costOptimizationHubErrorThrottlingException,
      costOptimizationHubErrorInternalServerException,
    ],
  }) as const;

const updatePreferencesOperation = () =>
  ({
    name: "UpdatePreferences",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CostOptimizationHubService.UpdatePreferences",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdatePreferencesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdatePreferencesRequest,
    output: Schemas_UpdatePreferencesResponse,
    errors: [
      costOptimizationHubErrorValidationException,
      costOptimizationHubErrorAccessDeniedException,
      costOptimizationHubErrorThrottlingException,
      costOptimizationHubErrorInternalServerException,
    ],
  }) as const;

/** Returns a set of preferences for an account in order to add account-specific preferences into the service. These preferences impact how the savings associated with recommendations are presented—estimated savings after discounts or estimated savings before discounts, for example. */
export const makeGetPreferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(costOptimizationHubService)(getPreferencesOperation()),
  );

/** Returns both the current and recommended resource configuration and the estimated cost impact for a recommendation. */
export const makeGetRecommendation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(costOptimizationHubService)(getRecommendationOperation()),
  );

/** Returns cost efficiency metrics aggregated over time and optionally grouped by a specified dimension. The metrics provide insights into your cost optimization progress by tracking estimated savings, spending, and measures how effectively you're optimizing your Cloud resources. This call returns one page. Use listEfficiencyMetricsPages to read subsequent pages. */
export const makeListEfficiencyMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(costOptimizationHubService)(
      listEfficiencyMetricsOperation(),
    ),
  );

/** Retrieves the enrollment status for an account. It can also return the list of accounts that are enrolled under the organization. This call returns one page. Use listEnrollmentStatusesPages to read subsequent pages. */
export const makeListEnrollmentStatuses = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(costOptimizationHubService)(
      listEnrollmentStatusesOperation(),
    ),
  );

/** Returns a concise representation of savings estimates for resources. Also returns de-duped savings across different types of recommendations. This call returns one page. Use listRecommendationSummariesPages to read subsequent pages. */
export const makeListRecommendationSummaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(costOptimizationHubService)(
      listRecommendationSummariesOperation(),
    ),
  );

/** Returns a list of recommendations. This call returns one page. Use listRecommendationsPages to read subsequent pages. */
export const makeListRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(costOptimizationHubService)(
      listRecommendationsOperation(),
    ),
  );

/** Updates the enrollment (opt in and opt out) status of an account to the Cost Optimization Hub service. */
export const makeUpdateEnrollmentStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(costOptimizationHubService)(
      updateEnrollmentStatusOperation(),
    ),
  );

/** Updates a set of preferences for an account in order to add account-specific preferences into the service. These preferences impact how the savings associated with recommendations are presented. */
export const makeUpdatePreferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(costOptimizationHubService)(updatePreferencesOperation()),
  );

/** The makeCostOptimizationHubClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCostOptimizationHubClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(costOptimizationHubService);
    const bindOperationPages = aws.bindOperationPages(
      costOptimizationHubService,
    );
    const listEfficiencyMetricsOperationDefinition =
      listEfficiencyMetricsOperation();
    const listEnrollmentStatusesOperationDefinition =
      listEnrollmentStatusesOperation();
    const listRecommendationSummariesOperationDefinition =
      listRecommendationSummariesOperation();
    const listRecommendationsOperationDefinition =
      listRecommendationsOperation();
    return {
      /** Returns a set of preferences for an account in order to add account-specific preferences into the service. These preferences impact how the savings associated with recommendations are presented—estimated savings after discounts or estimated savings before discounts, for example. */
      getPreferences: bindOperation(getPreferencesOperation()),
      /** Returns both the current and recommended resource configuration and the estimated cost impact for a recommendation. */
      getRecommendation: bindOperation(getRecommendationOperation()),
      /** Returns cost efficiency metrics aggregated over time and optionally grouped by a specified dimension. The metrics provide insights into your cost optimization progress by tracking estimated savings, spending, and measures how effectively you're optimizing your Cloud resources. This call returns one page. Use listEfficiencyMetricsPages to read subsequent pages. */
      listEfficiencyMetrics: bindOperation(
        listEfficiencyMetricsOperationDefinition,
      ),
      /** Retrieves the enrollment status for an account. It can also return the list of accounts that are enrolled under the organization. This call returns one page. Use listEnrollmentStatusesPages to read subsequent pages. */
      listEnrollmentStatuses: bindOperation(
        listEnrollmentStatusesOperationDefinition,
      ),
      /** Returns a concise representation of savings estimates for resources. Also returns de-duped savings across different types of recommendations. This call returns one page. Use listRecommendationSummariesPages to read subsequent pages. */
      listRecommendationSummaries: bindOperation(
        listRecommendationSummariesOperationDefinition,
      ),
      /** Returns a list of recommendations. This call returns one page. Use listRecommendationsPages to read subsequent pages. */
      listRecommendations: bindOperation(
        listRecommendationsOperationDefinition,
      ),
      /** Updates the enrollment (opt in and opt out) status of an account to the Cost Optimization Hub service. */
      updateEnrollmentStatus: bindOperation(updateEnrollmentStatusOperation()),
      /** Updates a set of preferences for an account in order to add account-specific preferences into the service. These preferences impact how the savings associated with recommendations are presented. */
      updatePreferences: bindOperation(updatePreferencesOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEfficiencyMetricsPages: bindOperationPages(
        listEfficiencyMetricsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnrollmentStatusesPages: bindOperationPages(
        listEnrollmentStatusesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommendationSummariesPages: bindOperationPages(
        listRecommendationSummariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommendationsPages: bindOperationPages(
        listRecommendationsOperationDefinition,
      ),
    };
  },
);
