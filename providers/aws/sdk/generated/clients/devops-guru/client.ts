import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AddNotificationChannelRequest as Schemas_AddNotificationChannelRequest,
  AddNotificationChannelResponseContent as Schemas_AddNotificationChannelResponseContent,
  ConflictException as Schemas_ConflictException,
  DeleteInsightRequest as Schemas_DeleteInsightRequest,
  DescribeAccountHealthRequest as Schemas_DescribeAccountHealthRequest,
  DescribeAccountHealthResponseContent as Schemas_DescribeAccountHealthResponseContent,
  DescribeAccountOverviewRequest as Schemas_DescribeAccountOverviewRequest,
  DescribeAccountOverviewResponseContent as Schemas_DescribeAccountOverviewResponseContent,
  DescribeAnomalyRequest as Schemas_DescribeAnomalyRequest,
  DescribeAnomalyResponseContent as Schemas_DescribeAnomalyResponseContent,
  DescribeEventSourcesConfigRequest as Schemas_DescribeEventSourcesConfigRequest,
  DescribeEventSourcesConfigResponseContent as Schemas_DescribeEventSourcesConfigResponseContent,
  DescribeFeedbackRequest as Schemas_DescribeFeedbackRequest,
  DescribeFeedbackResponseContent as Schemas_DescribeFeedbackResponseContent,
  DescribeInsightRequest as Schemas_DescribeInsightRequest,
  DescribeInsightResponseContent as Schemas_DescribeInsightResponseContent,
  DescribeOrganizationHealthRequest as Schemas_DescribeOrganizationHealthRequest,
  DescribeOrganizationHealthResponseContent as Schemas_DescribeOrganizationHealthResponseContent,
  DescribeOrganizationOverviewRequest as Schemas_DescribeOrganizationOverviewRequest,
  DescribeOrganizationOverviewResponseContent as Schemas_DescribeOrganizationOverviewResponseContent,
  DescribeOrganizationResourceCollectionHealthRequest as Schemas_DescribeOrganizationResourceCollectionHealthRequest,
  DescribeOrganizationResourceCollectionHealthResponseContent as Schemas_DescribeOrganizationResourceCollectionHealthResponseContent,
  DescribeResourceCollectionHealthRequest as Schemas_DescribeResourceCollectionHealthRequest,
  DescribeResourceCollectionHealthResponseContent as Schemas_DescribeResourceCollectionHealthResponseContent,
  DescribeServiceIntegrationRequest as Schemas_DescribeServiceIntegrationRequest,
  DescribeServiceIntegrationResponseContent as Schemas_DescribeServiceIntegrationResponseContent,
  GetCostEstimationRequest as Schemas_GetCostEstimationRequest,
  GetCostEstimationResponseContent as Schemas_GetCostEstimationResponseContent,
  GetResourceCollectionRequest as Schemas_GetResourceCollectionRequest,
  GetResourceCollectionResponseContent as Schemas_GetResourceCollectionResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAnomaliesForInsightRequest as Schemas_ListAnomaliesForInsightRequest,
  ListAnomaliesForInsightResponseContent as Schemas_ListAnomaliesForInsightResponseContent,
  ListAnomalousLogGroupsRequest as Schemas_ListAnomalousLogGroupsRequest,
  ListAnomalousLogGroupsResponseContent as Schemas_ListAnomalousLogGroupsResponseContent,
  ListEventsRequest as Schemas_ListEventsRequest,
  ListEventsResponseContent as Schemas_ListEventsResponseContent,
  ListInsightsRequest as Schemas_ListInsightsRequest,
  ListInsightsResponseContent as Schemas_ListInsightsResponseContent,
  ListMonitoredResourcesRequest as Schemas_ListMonitoredResourcesRequest,
  ListMonitoredResourcesResponseContent as Schemas_ListMonitoredResourcesResponseContent,
  ListNotificationChannelsRequest as Schemas_ListNotificationChannelsRequest,
  ListNotificationChannelsResponseContent as Schemas_ListNotificationChannelsResponseContent,
  ListOrganizationInsightsRequest as Schemas_ListOrganizationInsightsRequest,
  ListOrganizationInsightsResponseContent as Schemas_ListOrganizationInsightsResponseContent,
  ListRecommendationsRequest as Schemas_ListRecommendationsRequest,
  ListRecommendationsResponseContent as Schemas_ListRecommendationsResponseContent,
  PutFeedbackRequest as Schemas_PutFeedbackRequest,
  RemoveNotificationChannelRequest as Schemas_RemoveNotificationChannelRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchInsightsRequest as Schemas_SearchInsightsRequest,
  SearchInsightsResponseContent as Schemas_SearchInsightsResponseContent,
  SearchOrganizationInsightsRequest as Schemas_SearchOrganizationInsightsRequest,
  SearchOrganizationInsightsResponseContent as Schemas_SearchOrganizationInsightsResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartCostEstimationRequest as Schemas_StartCostEstimationRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UpdateEventSourcesConfigRequest as Schemas_UpdateEventSourcesConfigRequest,
  UpdateResourceCollectionRequest as Schemas_UpdateResourceCollectionRequest,
  UpdateServiceIntegrationRequest as Schemas_UpdateServiceIntegrationRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const devOpsGuruService: AwsServiceDefinition = {
  service: "com.amazonaws.devopsguru#CapstoneControlPlaneService",
  version: "2020-12-01",
  protocol: "restJson1",
  signingName: "devops-guru",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://devops-guru.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://devops-guru.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://devops-guru.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://devops-guru.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://devops-guru.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://devops-guru.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://devops-guru-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://devops-guru-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://devops-guru-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://devops-guru-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://devops-guru-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://devops-guru-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://devops-guru.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://devops-guru.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://devops-guru.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://devops-guru.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://devops-guru.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://devops-guru.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://devops-guru-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://devops-guru-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://devops-guru-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://devops-guru-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://devops-guru-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://devops-guru-fips.{region}.api.amazonwebservices.eu",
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

const devOpsGuruErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const devOpsGuruErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const devOpsGuruErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const devOpsGuruErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const devOpsGuruErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const devOpsGuruErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const devOpsGuruErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const addNotificationChannelOperation = () =>
  ({
    name: "AddNotificationChannel",
    method: "PUT",
    path: "/channels",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AddNotificationChannelRequest.mapFields(
        FxStruct_pick(["Config"]),
      ),
    },
    input: Schemas_AddNotificationChannelRequest,
    output: Schemas_AddNotificationChannelResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorConflictException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorResourceNotFoundException,
      devOpsGuruErrorServiceQuotaExceededException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const deleteInsightOperation = () =>
  ({
    name: "DeleteInsight",
    method: "DELETE",
    path: "/insights/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteInsightRequest.mapFields(FxStruct_pick(["Id"])),
    },
    input: Schemas_DeleteInsightRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorConflictException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorResourceNotFoundException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const describeAccountHealthOperation = () =>
  ({
    name: "DescribeAccountHealth",
    method: "GET",
    path: "/accounts/health",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DescribeAccountHealthRequest,
    output: Schemas_DescribeAccountHealthResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const describeAccountOverviewOperation = () =>
  ({
    name: "DescribeAccountOverview",
    method: "POST",
    path: "/accounts/overview",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeAccountOverviewRequest.mapFields(
        FxStruct_pick(["ToTime", "FromTime"]),
      ),
    },
    input: Schemas_DescribeAccountOverviewRequest,
    output: Schemas_DescribeAccountOverviewResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const describeAnomalyOperation = () =>
  ({
    name: "DescribeAnomaly",
    method: "GET",
    path: "/anomalies/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAnomalyRequest.mapFields(FxStruct_pick(["Id"])),
      query: Schemas_DescribeAnomalyRequest.mapFields(
        FxStruct_pick(["AccountId"]),
      ),
    },
    input: Schemas_DescribeAnomalyRequest,
    output: Schemas_DescribeAnomalyResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorResourceNotFoundException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const describeEventSourcesConfigOperation = () =>
  ({
    name: "DescribeEventSourcesConfig",
    method: "POST",
    path: "/event-sources",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DescribeEventSourcesConfigRequest,
    output: Schemas_DescribeEventSourcesConfigResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const describeFeedbackOperation = () =>
  ({
    name: "DescribeFeedback",
    method: "POST",
    path: "/feedback",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeFeedbackRequest.mapFields(
        FxStruct_pick(["InsightId"]),
      ),
    },
    input: Schemas_DescribeFeedbackRequest,
    output: Schemas_DescribeFeedbackResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorResourceNotFoundException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const describeInsightOperation = () =>
  ({
    name: "DescribeInsight",
    method: "GET",
    path: "/insights/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeInsightRequest.mapFields(FxStruct_pick(["Id"])),
      query: Schemas_DescribeInsightRequest.mapFields(
        FxStruct_pick(["AccountId"]),
      ),
    },
    input: Schemas_DescribeInsightRequest,
    output: Schemas_DescribeInsightResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorResourceNotFoundException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const describeOrganizationHealthOperation = () =>
  ({
    name: "DescribeOrganizationHealth",
    method: "POST",
    path: "/organization/health",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeOrganizationHealthRequest.mapFields(
        FxStruct_pick(["AccountIds", "OrganizationalUnitIds"]),
      ),
    },
    input: Schemas_DescribeOrganizationHealthRequest,
    output: Schemas_DescribeOrganizationHealthResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const describeOrganizationOverviewOperation = () =>
  ({
    name: "DescribeOrganizationOverview",
    method: "POST",
    path: "/organization/overview",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeOrganizationOverviewRequest.mapFields(
        FxStruct_pick([
          "ToTime",
          "AccountIds",
          "FromTime",
          "OrganizationalUnitIds",
        ]),
      ),
    },
    input: Schemas_DescribeOrganizationOverviewRequest,
    output: Schemas_DescribeOrganizationOverviewResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const describeOrganizationResourceCollectionHealthOperation = () =>
  ({
    name: "DescribeOrganizationResourceCollectionHealth",
    method: "POST",
    path: "/organization/health/resource-collection",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_DescribeOrganizationResourceCollectionHealthRequest.mapFields(
          FxStruct_pick([
            "OrganizationResourceCollectionType",
            "AccountIds",
            "NextToken",
            "MaxResults",
            "OrganizationalUnitIds",
          ]),
        ),
    },
    input: Schemas_DescribeOrganizationResourceCollectionHealthRequest,
    output: Schemas_DescribeOrganizationResourceCollectionHealthResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const describeResourceCollectionHealthOperation = () =>
  ({
    name: "DescribeResourceCollectionHealth",
    method: "GET",
    path: "/accounts/health/resource-collection/:ResourceCollectionType",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeResourceCollectionHealthRequest.mapFields(
        FxStruct_pick(["ResourceCollectionType"]),
      ),
      query: Schemas_DescribeResourceCollectionHealthRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ),
    },
    input: Schemas_DescribeResourceCollectionHealthRequest,
    output: Schemas_DescribeResourceCollectionHealthResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const describeServiceIntegrationOperation = () =>
  ({
    name: "DescribeServiceIntegration",
    method: "GET",
    path: "/service-integrations",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DescribeServiceIntegrationRequest,
    output: Schemas_DescribeServiceIntegrationResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorResourceNotFoundException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const getCostEstimationOperation = () =>
  ({
    name: "GetCostEstimation",
    method: "GET",
    path: "/cost-estimation",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetCostEstimationRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ),
    },
    input: Schemas_GetCostEstimationRequest,
    output: Schemas_GetCostEstimationResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorResourceNotFoundException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const getResourceCollectionOperation = () =>
  ({
    name: "GetResourceCollection",
    method: "GET",
    path: "/resource-collections/:ResourceCollectionType",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourceCollectionRequest.mapFields(
        FxStruct_pick(["ResourceCollectionType"]),
      ),
      query: Schemas_GetResourceCollectionRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ),
    },
    input: Schemas_GetResourceCollectionRequest,
    output: Schemas_GetResourceCollectionResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorResourceNotFoundException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const listAnomaliesForInsightOperation = () =>
  ({
    name: "ListAnomaliesForInsight",
    method: "POST",
    path: "/anomalies/insight/:InsightId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAnomaliesForInsightRequest.mapFields(
        FxStruct_pick(["InsightId"]),
      ),
      payload: Schemas_ListAnomaliesForInsightRequest.mapFields(
        FxStruct_pick([
          "Filters",
          "AccountId",
          "NextToken",
          "MaxResults",
          "StartTimeRange",
        ]),
      ),
    },
    input: Schemas_ListAnomaliesForInsightRequest,
    output: Schemas_ListAnomaliesForInsightResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorResourceNotFoundException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const listAnomalousLogGroupsOperation = () =>
  ({
    name: "ListAnomalousLogGroups",
    method: "POST",
    path: "/list-log-anomalies",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAnomalousLogGroupsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "InsightId"]),
      ),
    },
    input: Schemas_ListAnomalousLogGroupsRequest,
    output: Schemas_ListAnomalousLogGroupsResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorResourceNotFoundException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const listEventsOperation = () =>
  ({
    name: "ListEvents",
    method: "POST",
    path: "/events",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListEventsRequest.mapFields(
        FxStruct_pick(["Filters", "AccountId", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListEventsRequest,
    output: Schemas_ListEventsResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorResourceNotFoundException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const listInsightsOperation = () =>
  ({
    name: "ListInsights",
    method: "POST",
    path: "/insights",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListInsightsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "StatusFilter"]),
      ),
    },
    input: Schemas_ListInsightsRequest,
    output: Schemas_ListInsightsResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const listMonitoredResourcesOperation = () =>
  ({
    name: "ListMonitoredResources",
    method: "POST",
    path: "/monitoredResources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListMonitoredResourcesRequest.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListMonitoredResourcesRequest,
    output: Schemas_ListMonitoredResourcesResponseContent,
    errors: [
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorResourceNotFoundException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const listNotificationChannelsOperation = () =>
  ({
    name: "ListNotificationChannels",
    method: "POST",
    path: "/channels",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListNotificationChannelsRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ),
    },
    input: Schemas_ListNotificationChannelsRequest,
    output: Schemas_ListNotificationChannelsResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const listOrganizationInsightsOperation = () =>
  ({
    name: "ListOrganizationInsights",
    method: "POST",
    path: "/organization/insights",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListOrganizationInsightsRequest.mapFields(
        FxStruct_pick([
          "AccountIds",
          "NextToken",
          "MaxResults",
          "StatusFilter",
          "OrganizationalUnitIds",
        ]),
      ),
    },
    input: Schemas_ListOrganizationInsightsRequest,
    output: Schemas_ListOrganizationInsightsResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const listRecommendationsOperation = () =>
  ({
    name: "ListRecommendations",
    method: "POST",
    path: "/recommendations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListRecommendationsRequest.mapFields(
        FxStruct_pick(["Locale", "AccountId", "NextToken", "InsightId"]),
      ),
    },
    input: Schemas_ListRecommendationsRequest,
    output: Schemas_ListRecommendationsResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorResourceNotFoundException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const putFeedbackOperation = () =>
  ({
    name: "PutFeedback",
    method: "PUT",
    path: "/feedback",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutFeedbackRequest.mapFields(
        FxStruct_pick(["InsightFeedback"]),
      ),
    },
    input: Schemas_PutFeedbackRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorConflictException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorResourceNotFoundException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const removeNotificationChannelOperation = () =>
  ({
    name: "RemoveNotificationChannel",
    method: "DELETE",
    path: "/channels/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RemoveNotificationChannelRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_RemoveNotificationChannelRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorConflictException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorResourceNotFoundException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const searchInsightsOperation = () =>
  ({
    name: "SearchInsights",
    method: "POST",
    path: "/insights/search",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SearchInsightsRequest.mapFields(
        FxStruct_pick([
          "Filters",
          "Type",
          "NextToken",
          "MaxResults",
          "StartTimeRange",
        ]),
      ),
    },
    input: Schemas_SearchInsightsRequest,
    output: Schemas_SearchInsightsResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const searchOrganizationInsightsOperation = () =>
  ({
    name: "SearchOrganizationInsights",
    method: "POST",
    path: "/organization/insights/search",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SearchOrganizationInsightsRequest.mapFields(
        FxStruct_pick([
          "Filters",
          "Type",
          "AccountIds",
          "NextToken",
          "MaxResults",
          "StartTimeRange",
        ]),
      ),
    },
    input: Schemas_SearchOrganizationInsightsRequest,
    output: Schemas_SearchOrganizationInsightsResponseContent,
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const startCostEstimationOperation = () =>
  ({
    name: "StartCostEstimation",
    method: "PUT",
    path: "/cost-estimation",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartCostEstimationRequest.mapFields(
        FxStruct_pick(["ClientToken", "ResourceCollection"]),
      ),
    },
    input: Schemas_StartCostEstimationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorConflictException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorResourceNotFoundException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const updateEventSourcesConfigOperation = () =>
  ({
    name: "UpdateEventSourcesConfig",
    method: "PUT",
    path: "/event-sources",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateEventSourcesConfigRequest.mapFields(
        FxStruct_pick(["EventSources"]),
      ),
    },
    input: Schemas_UpdateEventSourcesConfigRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const updateResourceCollectionOperation = () =>
  ({
    name: "UpdateResourceCollection",
    method: "PUT",
    path: "/resource-collections",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateResourceCollectionRequest.mapFields(
        FxStruct_pick(["Action", "ResourceCollection"]),
      ),
    },
    input: Schemas_UpdateResourceCollectionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorConflictException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

const updateServiceIntegrationOperation = () =>
  ({
    name: "UpdateServiceIntegration",
    method: "PUT",
    path: "/service-integrations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateServiceIntegrationRequest.mapFields(
        FxStruct_pick(["ServiceIntegration"]),
      ),
    },
    input: Schemas_UpdateServiceIntegrationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      devOpsGuruErrorAccessDeniedException,
      devOpsGuruErrorConflictException,
      devOpsGuruErrorInternalServerException,
      devOpsGuruErrorThrottlingException,
      devOpsGuruErrorValidationException,
    ],
  }) as const;

/** Adds a notification channel to DevOps Guru. A notification channel is used to notify you about important DevOps Guru events, such as when an insight is generated. */
export const makeAddNotificationChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(addNotificationChannelOperation()),
  );

/** Deletes the insight along with the associated anomalies, events and recommendations. Success means AWS accepted the request. */
export const makeDeleteInsight = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(deleteInsightOperation()),
  );

/** Returns the number of open reactive insights, the number of open proactive insights, and the number of metrics analyzed in your Amazon Web Services account. Use these numbers to gauge the health of operations in your Amazon Web Services account. */
export const makeDescribeAccountHealth = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(describeAccountHealthOperation()),
  );

/** For the time range passed in, returns the number of open reactive insight that were created, the number of open proactive insights that were created, and the Mean Time to Recover (MTTR) for all closed reactive insights. */
export const makeDescribeAccountOverview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(describeAccountOverviewOperation()),
  );

/** Returns details about an anomaly that you specify using its ID. */
export const makeDescribeAnomaly = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(describeAnomalyOperation()),
  );

/** Returns the integration status of services that are integrated with DevOps Guru as Consumer via EventBridge. The one service that can be integrated with DevOps Guru is Amazon CodeGuru Profiler, which can produce proactive recommendations which can be stored and viewed in DevOps Guru. */
export const makeDescribeEventSourcesConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(describeEventSourcesConfigOperation()),
  );

/** Returns the most recent feedback submitted in the current Amazon Web Services account and Region. */
export const makeDescribeFeedback = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(describeFeedbackOperation()),
  );

/** Returns details about an insight that you specify using its ID. */
export const makeDescribeInsight = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(describeInsightOperation()),
  );

/** Returns active insights, predictive insights, and resource hours analyzed in last hour. */
export const makeDescribeOrganizationHealth = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(describeOrganizationHealthOperation()),
  );

/** Returns an overview of your organization's history based on the specified time range. The overview includes the total reactive and proactive insights. */
export const makeDescribeOrganizationOverview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(
      describeOrganizationOverviewOperation(),
    ),
  );

/** Provides an overview of your system's health. If additional member accounts are part of your organization, you can filter those accounts using the AccountIds field. This call returns one page. Use describeOrganizationResourceCollectionHealthPages to read subsequent pages. */
export const makeDescribeOrganizationResourceCollectionHealth = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(
      describeOrganizationResourceCollectionHealthOperation(),
    ),
  );

/** Returns the number of open proactive insights, open reactive insights, and the Mean Time to Recover (MTTR) for all closed insights in resource collections in your account. You specify the type of Amazon Web Services resources collection. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag key. You can specify up to 500 Amazon Web Services CloudFormation stacks. This call returns one page. Use describeResourceCollectionHealthPages to read subsequent pages. */
export const makeDescribeResourceCollectionHealth = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(
      describeResourceCollectionHealthOperation(),
    ),
  );

/** Returns the integration status of services that are integrated with DevOps Guru. The one service that can be integrated with DevOps Guru is Amazon Web Services Systems Manager, which can be used to create an OpsItem for each generated insight. */
export const makeDescribeServiceIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(describeServiceIntegrationOperation()),
  );

/** Returns an estimate of the monthly cost for DevOps Guru to analyze your Amazon Web Services resources. For more information, see Estimate your Amazon DevOps Guru costs and Amazon DevOps Guru pricing. This call returns one page. Use getCostEstimationPages to read subsequent pages. */
export const makeGetCostEstimation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(getCostEstimationOperation()),
  );

/** Returns lists Amazon Web Services resources that are of the specified resource collection type. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag key. You can specify up to 500 Amazon Web Services CloudFormation stacks. This call returns one page. Use getResourceCollectionPages to read subsequent pages. */
export const makeGetResourceCollection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(getResourceCollectionOperation()),
  );

/** Returns a list of the anomalies that belong to an insight that you specify using its ID. This call returns one page. Use listAnomaliesForInsightPages to read subsequent pages. */
export const makeListAnomaliesForInsight = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(listAnomaliesForInsightOperation()),
  );

/** Returns the list of log groups that contain log anomalies. This call returns one page. Use listAnomalousLogGroupsPages to read subsequent pages. */
export const makeListAnomalousLogGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(listAnomalousLogGroupsOperation()),
  );

/** Returns a list of the events emitted by the resources that are evaluated by DevOps Guru. You can use filters to specify which events are returned. This call returns one page. Use listEventsPages to read subsequent pages. */
export const makeListEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(listEventsOperation()),
  );

/** Returns a list of insights in your Amazon Web Services account. You can specify which insights are returned by their start time and status (ONGOING, CLOSED, or ANY). This call returns one page. Use listInsightsPages to read subsequent pages. */
export const makeListInsights = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(listInsightsOperation()),
  );

/** Returns the list of all log groups that are being monitored and tagged by DevOps Guru. This call returns one page. Use listMonitoredResourcesPages to read subsequent pages. */
export const makeListMonitoredResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(listMonitoredResourcesOperation()),
  );

/** Returns a list of notification channels configured for DevOps Guru. Each notification channel is used to notify you when DevOps Guru generates an insight that contains information about how to improve your operations. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS). This call returns one page. Use listNotificationChannelsPages to read subsequent pages. */
export const makeListNotificationChannels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(listNotificationChannelsOperation()),
  );

/** Returns a list of insights associated with the account or OU Id. This call returns one page. Use listOrganizationInsightsPages to read subsequent pages. */
export const makeListOrganizationInsights = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(listOrganizationInsightsOperation()),
  );

/** Returns a list of a specified insight's recommendations. Each recommendation includes a list of related metrics and a list of related events. This call returns one page. Use listRecommendationsPages to read subsequent pages. */
export const makeListRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(listRecommendationsOperation()),
  );

/** Collects customer feedback about the specified insight. Success means AWS accepted the request. */
export const makePutFeedback = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(putFeedbackOperation()),
  );

/** Removes a notification channel from DevOps Guru. A notification channel is used to notify you when DevOps Guru generates an insight that contains information about how to improve your operations. Success means AWS accepted the request. */
export const makeRemoveNotificationChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(removeNotificationChannelOperation()),
  );

/** Returns a list of insights in your Amazon Web Services account. You can specify which insights are returned by their start time, one or more statuses (ONGOING or CLOSED), one or more severities (LOW, MEDIUM, and HIGH), and type (REACTIVE or PROACTIVE). This call returns one page. Use searchInsightsPages to read subsequent pages. */
export const makeSearchInsights = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(searchInsightsOperation()),
  );

/** Returns a list of insights in your organization. You can specify which insights are returned by their start time, one or more statuses (ONGOING, CLOSED, and CLOSED), one or more severities (LOW, MEDIUM, and HIGH), and type (REACTIVE or PROACTIVE). This call returns one page. Use searchOrganizationInsightsPages to read subsequent pages. */
export const makeSearchOrganizationInsights = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(searchOrganizationInsightsOperation()),
  );

/** Starts the creation of an estimate of the monthly cost to analyze your Amazon Web Services resources. Success means AWS accepted the request. */
export const makeStartCostEstimation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(startCostEstimationOperation()),
  );

/** Enables or disables integration with a service that can be integrated with DevOps Guru. The one service that can be integrated with DevOps Guru is Amazon CodeGuru Profiler, which can produce proactive recommendations which can be stored and viewed in DevOps Guru. Success means AWS accepted the request. */
export const makeUpdateEventSourcesConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(updateEventSourcesConfigOperation()),
  );

/** Updates the collection of resources that DevOps Guru analyzes. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag key. You can specify up to 500 Amazon Web Services CloudFormation stacks. This method also creates the IAM role required for you to use DevOps Guru. Success means AWS accepted the request. */
export const makeUpdateResourceCollection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(updateResourceCollectionOperation()),
  );

/** Enables or disables integration with a service that can be integrated with DevOps Guru. The one service that can be integrated with DevOps Guru is Amazon Web Services Systems Manager, which can be used to create an OpsItem for each generated insight. Success means AWS accepted the request. */
export const makeUpdateServiceIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(devOpsGuruService)(updateServiceIntegrationOperation()),
  );

/** The makeDevOpsGuruClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDevOpsGuruClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(devOpsGuruService);
    const bindOperationPages = aws.bindOperationPages(devOpsGuruService);
    const describeOrganizationResourceCollectionHealthOperationDefinition =
      describeOrganizationResourceCollectionHealthOperation();
    const describeResourceCollectionHealthOperationDefinition =
      describeResourceCollectionHealthOperation();
    const getCostEstimationOperationDefinition = getCostEstimationOperation();
    const getResourceCollectionOperationDefinition =
      getResourceCollectionOperation();
    const listAnomaliesForInsightOperationDefinition =
      listAnomaliesForInsightOperation();
    const listAnomalousLogGroupsOperationDefinition =
      listAnomalousLogGroupsOperation();
    const listEventsOperationDefinition = listEventsOperation();
    const listInsightsOperationDefinition = listInsightsOperation();
    const listMonitoredResourcesOperationDefinition =
      listMonitoredResourcesOperation();
    const listNotificationChannelsOperationDefinition =
      listNotificationChannelsOperation();
    const listOrganizationInsightsOperationDefinition =
      listOrganizationInsightsOperation();
    const listRecommendationsOperationDefinition =
      listRecommendationsOperation();
    const searchInsightsOperationDefinition = searchInsightsOperation();
    const searchOrganizationInsightsOperationDefinition =
      searchOrganizationInsightsOperation();
    return {
      /** Adds a notification channel to DevOps Guru. A notification channel is used to notify you about important DevOps Guru events, such as when an insight is generated. */
      addNotificationChannel: bindOperation(addNotificationChannelOperation()),
      /** Deletes the insight along with the associated anomalies, events and recommendations. Success means AWS accepted the request. */
      deleteInsight: bindOperation(deleteInsightOperation()),
      /** Returns the number of open reactive insights, the number of open proactive insights, and the number of metrics analyzed in your Amazon Web Services account. Use these numbers to gauge the health of operations in your Amazon Web Services account. */
      describeAccountHealth: bindOperation(describeAccountHealthOperation()),
      /** For the time range passed in, returns the number of open reactive insight that were created, the number of open proactive insights that were created, and the Mean Time to Recover (MTTR) for all closed reactive insights. */
      describeAccountOverview: bindOperation(
        describeAccountOverviewOperation(),
      ),
      /** Returns details about an anomaly that you specify using its ID. */
      describeAnomaly: bindOperation(describeAnomalyOperation()),
      /** Returns the integration status of services that are integrated with DevOps Guru as Consumer via EventBridge. The one service that can be integrated with DevOps Guru is Amazon CodeGuru Profiler, which can produce proactive recommendations which can be stored and viewed in DevOps Guru. */
      describeEventSourcesConfig: bindOperation(
        describeEventSourcesConfigOperation(),
      ),
      /** Returns the most recent feedback submitted in the current Amazon Web Services account and Region. */
      describeFeedback: bindOperation(describeFeedbackOperation()),
      /** Returns details about an insight that you specify using its ID. */
      describeInsight: bindOperation(describeInsightOperation()),
      /** Returns active insights, predictive insights, and resource hours analyzed in last hour. */
      describeOrganizationHealth: bindOperation(
        describeOrganizationHealthOperation(),
      ),
      /** Returns an overview of your organization's history based on the specified time range. The overview includes the total reactive and proactive insights. */
      describeOrganizationOverview: bindOperation(
        describeOrganizationOverviewOperation(),
      ),
      /** Provides an overview of your system's health. If additional member accounts are part of your organization, you can filter those accounts using the AccountIds field. This call returns one page. Use describeOrganizationResourceCollectionHealthPages to read subsequent pages. */
      describeOrganizationResourceCollectionHealth: bindOperation(
        describeOrganizationResourceCollectionHealthOperationDefinition,
      ),
      /** Returns the number of open proactive insights, open reactive insights, and the Mean Time to Recover (MTTR) for all closed insights in resource collections in your account. You specify the type of Amazon Web Services resources collection. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag key. You can specify up to 500 Amazon Web Services CloudFormation stacks. This call returns one page. Use describeResourceCollectionHealthPages to read subsequent pages. */
      describeResourceCollectionHealth: bindOperation(
        describeResourceCollectionHealthOperationDefinition,
      ),
      /** Returns the integration status of services that are integrated with DevOps Guru. The one service that can be integrated with DevOps Guru is Amazon Web Services Systems Manager, which can be used to create an OpsItem for each generated insight. */
      describeServiceIntegration: bindOperation(
        describeServiceIntegrationOperation(),
      ),
      /** Returns an estimate of the monthly cost for DevOps Guru to analyze your Amazon Web Services resources. For more information, see Estimate your Amazon DevOps Guru costs and Amazon DevOps Guru pricing. This call returns one page. Use getCostEstimationPages to read subsequent pages. */
      getCostEstimation: bindOperation(getCostEstimationOperationDefinition),
      /** Returns lists Amazon Web Services resources that are of the specified resource collection type. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag key. You can specify up to 500 Amazon Web Services CloudFormation stacks. This call returns one page. Use getResourceCollectionPages to read subsequent pages. */
      getResourceCollection: bindOperation(
        getResourceCollectionOperationDefinition,
      ),
      /** Returns a list of the anomalies that belong to an insight that you specify using its ID. This call returns one page. Use listAnomaliesForInsightPages to read subsequent pages. */
      listAnomaliesForInsight: bindOperation(
        listAnomaliesForInsightOperationDefinition,
      ),
      /** Returns the list of log groups that contain log anomalies. This call returns one page. Use listAnomalousLogGroupsPages to read subsequent pages. */
      listAnomalousLogGroups: bindOperation(
        listAnomalousLogGroupsOperationDefinition,
      ),
      /** Returns a list of the events emitted by the resources that are evaluated by DevOps Guru. You can use filters to specify which events are returned. This call returns one page. Use listEventsPages to read subsequent pages. */
      listEvents: bindOperation(listEventsOperationDefinition),
      /** Returns a list of insights in your Amazon Web Services account. You can specify which insights are returned by their start time and status (ONGOING, CLOSED, or ANY). This call returns one page. Use listInsightsPages to read subsequent pages. */
      listInsights: bindOperation(listInsightsOperationDefinition),
      /** Returns the list of all log groups that are being monitored and tagged by DevOps Guru. This call returns one page. Use listMonitoredResourcesPages to read subsequent pages. */
      listMonitoredResources: bindOperation(
        listMonitoredResourcesOperationDefinition,
      ),
      /** Returns a list of notification channels configured for DevOps Guru. Each notification channel is used to notify you when DevOps Guru generates an insight that contains information about how to improve your operations. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS). This call returns one page. Use listNotificationChannelsPages to read subsequent pages. */
      listNotificationChannels: bindOperation(
        listNotificationChannelsOperationDefinition,
      ),
      /** Returns a list of insights associated with the account or OU Id. This call returns one page. Use listOrganizationInsightsPages to read subsequent pages. */
      listOrganizationInsights: bindOperation(
        listOrganizationInsightsOperationDefinition,
      ),
      /** Returns a list of a specified insight's recommendations. Each recommendation includes a list of related metrics and a list of related events. This call returns one page. Use listRecommendationsPages to read subsequent pages. */
      listRecommendations: bindOperation(
        listRecommendationsOperationDefinition,
      ),
      /** Collects customer feedback about the specified insight. Success means AWS accepted the request. */
      putFeedback: bindOperation(putFeedbackOperation()),
      /** Removes a notification channel from DevOps Guru. A notification channel is used to notify you when DevOps Guru generates an insight that contains information about how to improve your operations. Success means AWS accepted the request. */
      removeNotificationChannel: bindOperation(
        removeNotificationChannelOperation(),
      ),
      /** Returns a list of insights in your Amazon Web Services account. You can specify which insights are returned by their start time, one or more statuses (ONGOING or CLOSED), one or more severities (LOW, MEDIUM, and HIGH), and type (REACTIVE or PROACTIVE). This call returns one page. Use searchInsightsPages to read subsequent pages. */
      searchInsights: bindOperation(searchInsightsOperationDefinition),
      /** Returns a list of insights in your organization. You can specify which insights are returned by their start time, one or more statuses (ONGOING, CLOSED, and CLOSED), one or more severities (LOW, MEDIUM, and HIGH), and type (REACTIVE or PROACTIVE). This call returns one page. Use searchOrganizationInsightsPages to read subsequent pages. */
      searchOrganizationInsights: bindOperation(
        searchOrganizationInsightsOperationDefinition,
      ),
      /** Starts the creation of an estimate of the monthly cost to analyze your Amazon Web Services resources. Success means AWS accepted the request. */
      startCostEstimation: bindOperation(startCostEstimationOperation()),
      /** Enables or disables integration with a service that can be integrated with DevOps Guru. The one service that can be integrated with DevOps Guru is Amazon CodeGuru Profiler, which can produce proactive recommendations which can be stored and viewed in DevOps Guru. Success means AWS accepted the request. */
      updateEventSourcesConfig: bindOperation(
        updateEventSourcesConfigOperation(),
      ),
      /** Updates the collection of resources that DevOps Guru analyzes. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag key. You can specify up to 500 Amazon Web Services CloudFormation stacks. This method also creates the IAM role required for you to use DevOps Guru. Success means AWS accepted the request. */
      updateResourceCollection: bindOperation(
        updateResourceCollectionOperation(),
      ),
      /** Enables or disables integration with a service that can be integrated with DevOps Guru. The one service that can be integrated with DevOps Guru is Amazon Web Services Systems Manager, which can be used to create an OpsItem for each generated insight. Success means AWS accepted the request. */
      updateServiceIntegration: bindOperation(
        updateServiceIntegrationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeOrganizationResourceCollectionHealthPages: bindOperationPages(
        describeOrganizationResourceCollectionHealthOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeResourceCollectionHealthPages: bindOperationPages(
        describeResourceCollectionHealthOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getCostEstimationPages: bindOperationPages(
        getCostEstimationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getResourceCollectionPages: bindOperationPages(
        getResourceCollectionOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAnomaliesForInsightPages: bindOperationPages(
        listAnomaliesForInsightOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAnomalousLogGroupsPages: bindOperationPages(
        listAnomalousLogGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventsPages: bindOperationPages(listEventsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInsightsPages: bindOperationPages(listInsightsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMonitoredResourcesPages: bindOperationPages(
        listMonitoredResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNotificationChannelsPages: bindOperationPages(
        listNotificationChannelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOrganizationInsightsPages: bindOperationPages(
        listOrganizationInsightsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommendationsPages: bindOperationPages(
        listRecommendationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchInsightsPages: bindOperationPages(
        searchInsightsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchOrganizationInsightsPages: bindOperationPages(
        searchOrganizationInsightsOperationDefinition,
      ),
    };
  },
);
