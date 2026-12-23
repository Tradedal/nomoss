import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  ConflictException,
  CreateMonitorInput,
  CreateMonitorResponseContent,
  CreatePerformanceMonitorInput,
  CreatePerformanceMonitorResponseContent,
  CreateScopeInput,
  CreateScopeResponseContent,
  DeleteMonitorInput,
  DeletePerformanceMonitorInput,
  DeleteScopeInput,
  GetMonitorInput,
  GetMonitorResponseContent,
  GetMonitorScopeSuggestionsInput,
  GetMonitorScopeSuggestionsResponseContent,
  GetPerformanceMonitorInput,
  GetPerformanceMonitorResponseContent,
  GetQueryResultsMonitorTopContributorsInput,
  GetQueryResultsMonitorTopContributorsResponseContent,
  GetQueryResultsPerformanceMonitorInput,
  GetQueryResultsPerformanceMonitorResponseContent,
  GetQueryResultsWorkloadInsightsTopContributorsDataInput,
  GetQueryResultsWorkloadInsightsTopContributorsDataResponseContent,
  GetQueryResultsWorkloadInsightsTopContributorsInput,
  GetQueryResultsWorkloadInsightsTopContributorsResponseContent,
  GetQueryStatusMonitorTopContributorsInput,
  GetQueryStatusMonitorTopContributorsResponseContent,
  GetQueryStatusPerformanceMonitorInput,
  GetQueryStatusPerformanceMonitorResponseContent,
  GetQueryStatusWorkloadInsightsTopContributorsDataInput,
  GetQueryStatusWorkloadInsightsTopContributorsDataResponseContent,
  GetQueryStatusWorkloadInsightsTopContributorsInput,
  GetQueryStatusWorkloadInsightsTopContributorsResponseContent,
  GetScopeInput,
  GetScopeResponseContent,
  InternalServerException,
  ListMonitorsInput,
  ListMonitorsResponseContent,
  ListPerformanceMonitorsInput,
  ListPerformanceMonitorsResponseContent,
  ListScopesInput,
  ListScopesResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartQueryMonitorTopContributorsInput,
  StartQueryMonitorTopContributorsResponseContent,
  StartQueryPerformanceMonitorInput,
  StartQueryPerformanceMonitorResponseContent,
  StartQueryWorkloadInsightsTopContributorsDataInput,
  StartQueryWorkloadInsightsTopContributorsDataResponseContent,
  StartQueryWorkloadInsightsTopContributorsInput,
  StartQueryWorkloadInsightsTopContributorsResponseContent,
  StopQueryMonitorTopContributorsInput,
  StopQueryPerformanceMonitorInput,
  StopQueryWorkloadInsightsTopContributorsDataInput,
  StopQueryWorkloadInsightsTopContributorsInput,
  TagResourceInput,
  ThrottlingException,
  UntagResourceInput,
  UpdateMonitorInput,
  UpdateMonitorResponseContent,
  UpdatePerformanceMonitorInput,
  UpdatePerformanceMonitorResponseContent,
  UpdateScopeInput,
  UpdateScopeResponseContent,
  ValidationException,
} from "./schemas.js";

export const networkFlowMonitorService: AwsServiceDefinition = {
  service: "com.amazonaws.networkflowmonitor#NetworkFlowMonitor",
  version: "2023-04-19",
  protocol: "restJson1",
  signingName: "networkflowmonitor",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://networkflowmonitor.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://networkflowmonitor.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://networkflowmonitor.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://networkflowmonitor.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://networkflowmonitor.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://networkflowmonitor.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://networkflowmonitor-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://networkflowmonitor-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://networkflowmonitor-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://networkflowmonitor-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://networkflowmonitor-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://networkflowmonitor-fips.{region}.api.amazonwebservices.eu",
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

const networkFlowMonitorErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const networkFlowMonitorErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const networkFlowMonitorErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const networkFlowMonitorErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const networkFlowMonitorErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const networkFlowMonitorErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const networkFlowMonitorErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const createMonitorOperation = () =>
  ({
    name: "CreateMonitor",
    method: "POST",
    path: "/monitors",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateMonitorInput.mapFields(
        pick([
          "remoteResources",
          "monitorName",
          "clientToken",
          "scopeArn",
          "localResources",
          "tags",
        ]),
      ),
    },
    input: CreateMonitorInput,
    output: CreateMonitorResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorConflictException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const createPerformanceMonitorOperation = () =>
  ({
    name: "CreatePerformanceMonitor",
    method: "POST",
    path: "/performance-monitors",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreatePerformanceMonitorInput.mapFields(
        pick(["monitorName", "clientToken", "scopeArn", "targets", "tags"]),
      ),
    },
    input: CreatePerformanceMonitorInput,
    output: CreatePerformanceMonitorResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorConflictException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const createScopeOperation = () =>
  ({
    name: "CreateScope",
    method: "POST",
    path: "/scopes",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateScopeInput.mapFields(
        pick(["clientToken", "targets", "tags"]),
      ),
    },
    input: CreateScopeInput,
    output: CreateScopeResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorConflictException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const deleteMonitorOperation = () =>
  ({
    name: "DeleteMonitor",
    method: "DELETE",
    path: "/monitors/:monitorName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteMonitorInput.mapFields(pick(["monitorName"])),
    },
    input: DeleteMonitorInput,
    output: Empty(200),
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorConflictException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const deletePerformanceMonitorOperation = () =>
  ({
    name: "DeletePerformanceMonitor",
    method: "DELETE",
    path: "/performance-monitors/:monitorName",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeletePerformanceMonitorInput.mapFields(pick(["monitorName"])),
    },
    input: DeletePerformanceMonitorInput,
    output: Empty(204),
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorConflictException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const deleteScopeOperation = () =>
  ({
    name: "DeleteScope",
    method: "DELETE",
    path: "/scopes/:scopeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteScopeInput.mapFields(pick(["scopeId"])),
    },
    input: DeleteScopeInput,
    output: Empty(200),
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorConflictException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const getMonitorOperation = () =>
  ({
    name: "GetMonitor",
    method: "GET",
    path: "/monitors/:monitorName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetMonitorInput.mapFields(pick(["monitorName"])),
    },
    input: GetMonitorInput,
    output: GetMonitorResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const getMonitorScopeSuggestionsOperation = () =>
  ({
    name: "GetMonitorScopeSuggestions",
    method: "GET",
    path: "/monitor-scope-suggestions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetMonitorScopeSuggestionsInput.mapFields(
        pick(["maxResults", "nextToken", "monitorArn"]),
      ),
    },
    input: GetMonitorScopeSuggestionsInput,
    output: GetMonitorScopeSuggestionsResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const getPerformanceMonitorOperation = () =>
  ({
    name: "GetPerformanceMonitor",
    method: "GET",
    path: "/performance-monitors/:monitorName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPerformanceMonitorInput.mapFields(pick(["monitorName"])),
    },
    input: GetPerformanceMonitorInput,
    output: GetPerformanceMonitorResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const getQueryResultsMonitorTopContributorsOperation = () =>
  ({
    name: "GetQueryResultsMonitorTopContributors",
    method: "GET",
    path: "/monitors/:monitorName/topContributorsQueries/:queryId/results",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQueryResultsMonitorTopContributorsInput.mapFields(
        pick(["monitorName", "queryId"]),
      ),
      query: GetQueryResultsMonitorTopContributorsInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: GetQueryResultsMonitorTopContributorsInput,
    output: GetQueryResultsMonitorTopContributorsResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const getQueryResultsPerformanceMonitorOperation = () =>
  ({
    name: "GetQueryResultsPerformanceMonitor",
    method: "GET",
    path: "/performance-monitors/:monitorName/queries/:queryId/results",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQueryResultsPerformanceMonitorInput.mapFields(
        pick(["monitorName", "queryId"]),
      ),
      query: GetQueryResultsPerformanceMonitorInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: GetQueryResultsPerformanceMonitorInput,
    output: GetQueryResultsPerformanceMonitorResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const getQueryResultsWorkloadInsightsTopContributorsOperation = () =>
  ({
    name: "GetQueryResultsWorkloadInsightsTopContributors",
    method: "GET",
    path: "/workloadInsights/:scopeId/topContributorsQueries/:queryId/results",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQueryResultsWorkloadInsightsTopContributorsInput.mapFields(
        pick(["scopeId", "queryId"]),
      ),
      query: GetQueryResultsWorkloadInsightsTopContributorsInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: GetQueryResultsWorkloadInsightsTopContributorsInput,
    output: GetQueryResultsWorkloadInsightsTopContributorsResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const getQueryResultsWorkloadInsightsTopContributorsDataOperation = () =>
  ({
    name: "GetQueryResultsWorkloadInsightsTopContributorsData",
    method: "GET",
    path: "/workloadInsights/:scopeId/topContributorsDataQueries/:queryId/results",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQueryResultsWorkloadInsightsTopContributorsDataInput.mapFields(
        pick(["scopeId", "queryId"]),
      ),
      query: GetQueryResultsWorkloadInsightsTopContributorsDataInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: GetQueryResultsWorkloadInsightsTopContributorsDataInput,
    output: GetQueryResultsWorkloadInsightsTopContributorsDataResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const getQueryStatusMonitorTopContributorsOperation = () =>
  ({
    name: "GetQueryStatusMonitorTopContributors",
    method: "GET",
    path: "/monitors/:monitorName/topContributorsQueries/:queryId/status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQueryStatusMonitorTopContributorsInput.mapFields(
        pick(["monitorName", "queryId"]),
      ),
    },
    input: GetQueryStatusMonitorTopContributorsInput,
    output: GetQueryStatusMonitorTopContributorsResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const getQueryStatusPerformanceMonitorOperation = () =>
  ({
    name: "GetQueryStatusPerformanceMonitor",
    method: "GET",
    path: "/performance-monitors/:monitorName/queries/:queryId/status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQueryStatusPerformanceMonitorInput.mapFields(
        pick(["monitorName", "queryId"]),
      ),
    },
    input: GetQueryStatusPerformanceMonitorInput,
    output: GetQueryStatusPerformanceMonitorResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const getQueryStatusWorkloadInsightsTopContributorsOperation = () =>
  ({
    name: "GetQueryStatusWorkloadInsightsTopContributors",
    method: "GET",
    path: "/workloadInsights/:scopeId/topContributorsQueries/:queryId/status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQueryStatusWorkloadInsightsTopContributorsInput.mapFields(
        pick(["scopeId", "queryId"]),
      ),
    },
    input: GetQueryStatusWorkloadInsightsTopContributorsInput,
    output: GetQueryStatusWorkloadInsightsTopContributorsResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const getQueryStatusWorkloadInsightsTopContributorsDataOperation = () =>
  ({
    name: "GetQueryStatusWorkloadInsightsTopContributorsData",
    method: "GET",
    path: "/workloadInsights/:scopeId/topContributorsDataQueries/:queryId/status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQueryStatusWorkloadInsightsTopContributorsDataInput.mapFields(
        pick(["scopeId", "queryId"]),
      ),
    },
    input: GetQueryStatusWorkloadInsightsTopContributorsDataInput,
    output: GetQueryStatusWorkloadInsightsTopContributorsDataResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const getScopeOperation = () =>
  ({
    name: "GetScope",
    method: "GET",
    path: "/scopes/:scopeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetScopeInput.mapFields(pick(["scopeId"])),
    },
    input: GetScopeInput,
    output: GetScopeResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const listMonitorsOperation = () =>
  ({
    name: "ListMonitors",
    method: "GET",
    path: "/monitors",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListMonitorsInput.mapFields(
        pick(["nextToken", "maxResults", "monitorStatus"]),
      ),
    },
    input: ListMonitorsInput,
    output: ListMonitorsResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const listPerformanceMonitorsOperation = () =>
  ({
    name: "ListPerformanceMonitors",
    method: "GET",
    path: "/performance-monitors",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListPerformanceMonitorsInput.mapFields(
        pick(["monitorType", "nextToken", "maxResults", "monitorStatus"]),
      ),
    },
    input: ListPerformanceMonitorsInput,
    output: ListPerformanceMonitorsResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const listScopesOperation = () =>
  ({
    name: "ListScopes",
    method: "GET",
    path: "/scopes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListScopesInput.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListScopesInput,
    output: ListScopesResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceInput.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorConflictException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const startQueryMonitorTopContributorsOperation = () =>
  ({
    name: "StartQueryMonitorTopContributors",
    method: "POST",
    path: "/monitors/:monitorName/topContributorsQueries",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartQueryMonitorTopContributorsInput.mapFields(
        pick(["monitorName"]),
      ),
      payload: StartQueryMonitorTopContributorsInput.mapFields(
        pick([
          "destinationCategory",
          "metricName",
          "limit",
          "startTime",
          "endTime",
        ]),
      ),
    },
    input: StartQueryMonitorTopContributorsInput,
    output: StartQueryMonitorTopContributorsResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const startQueryPerformanceMonitorOperation = () =>
  ({
    name: "StartQueryPerformanceMonitor",
    method: "POST",
    path: "/performance-monitors/:monitorName/queries",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartQueryPerformanceMonitorInput.mapFields(
        pick(["monitorName"]),
      ),
      payload: StartQueryPerformanceMonitorInput.mapFields(
        pick([
          "filterParameters",
          "limit",
          "startTime",
          "endTime",
          "queryType",
        ]),
      ),
    },
    input: StartQueryPerformanceMonitorInput,
    output: StartQueryPerformanceMonitorResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const startQueryWorkloadInsightsTopContributorsOperation = () =>
  ({
    name: "StartQueryWorkloadInsightsTopContributors",
    method: "POST",
    path: "/workloadInsights/:scopeId/topContributorsQueries",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartQueryWorkloadInsightsTopContributorsInput.mapFields(
        pick(["scopeId"]),
      ),
      payload: StartQueryWorkloadInsightsTopContributorsInput.mapFields(
        pick([
          "destinationCategory",
          "metricName",
          "limit",
          "startTime",
          "endTime",
        ]),
      ),
    },
    input: StartQueryWorkloadInsightsTopContributorsInput,
    output: StartQueryWorkloadInsightsTopContributorsResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const startQueryWorkloadInsightsTopContributorsDataOperation = () =>
  ({
    name: "StartQueryWorkloadInsightsTopContributorsData",
    method: "POST",
    path: "/workloadInsights/:scopeId/topContributorsDataQueries",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartQueryWorkloadInsightsTopContributorsDataInput.mapFields(
        pick(["scopeId"]),
      ),
      payload: StartQueryWorkloadInsightsTopContributorsDataInput.mapFields(
        pick(["destinationCategory", "metricName", "startTime", "endTime"]),
      ),
    },
    input: StartQueryWorkloadInsightsTopContributorsDataInput,
    output: StartQueryWorkloadInsightsTopContributorsDataResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const stopQueryMonitorTopContributorsOperation = () =>
  ({
    name: "StopQueryMonitorTopContributors",
    method: "DELETE",
    path: "/monitors/:monitorName/topContributorsQueries/:queryId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StopQueryMonitorTopContributorsInput.mapFields(
        pick(["monitorName", "queryId"]),
      ),
    },
    input: StopQueryMonitorTopContributorsInput,
    output: Empty(200),
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const stopQueryPerformanceMonitorOperation = () =>
  ({
    name: "StopQueryPerformanceMonitor",
    method: "DELETE",
    path: "/performance-monitors/:monitorName/queries/:queryId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StopQueryPerformanceMonitorInput.mapFields(
        pick(["monitorName", "queryId"]),
      ),
    },
    input: StopQueryPerformanceMonitorInput,
    output: Empty(200),
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const stopQueryWorkloadInsightsTopContributorsOperation = () =>
  ({
    name: "StopQueryWorkloadInsightsTopContributors",
    method: "DELETE",
    path: "/workloadInsights/:scopeId/topContributorsQueries/:queryId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StopQueryWorkloadInsightsTopContributorsInput.mapFields(
        pick(["scopeId", "queryId"]),
      ),
    },
    input: StopQueryWorkloadInsightsTopContributorsInput,
    output: Empty(200),
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const stopQueryWorkloadInsightsTopContributorsDataOperation = () =>
  ({
    name: "StopQueryWorkloadInsightsTopContributorsData",
    method: "DELETE",
    path: "/workloadInsights/:scopeId/topContributorsDataQueries/:queryId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StopQueryWorkloadInsightsTopContributorsDataInput.mapFields(
        pick(["scopeId", "queryId"]),
      ),
    },
    input: StopQueryWorkloadInsightsTopContributorsDataInput,
    output: Empty(200),
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TagResourceInput.mapFields(pick(["resourceArn"])),
      payload: TagResourceInput.mapFields(pick(["tags"])),
    },
    input: TagResourceInput,
    output: Empty(200),
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorConflictException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UntagResourceInput.mapFields(pick(["resourceArn"])),
      query: UntagResourceInput.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceInput,
    output: Empty(200),
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorConflictException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const updateMonitorOperation = () =>
  ({
    name: "UpdateMonitor",
    method: "PATCH",
    path: "/monitors/:monitorName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateMonitorInput.mapFields(pick(["monitorName"])),
      payload: UpdateMonitorInput.mapFields(
        pick([
          "localResourcesToRemove",
          "clientToken",
          "remoteResourcesToAdd",
          "remoteResourcesToRemove",
          "localResourcesToAdd",
        ]),
      ),
    },
    input: UpdateMonitorInput,
    output: UpdateMonitorResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const updatePerformanceMonitorOperation = () =>
  ({
    name: "UpdatePerformanceMonitor",
    method: "PATCH",
    path: "/performance-monitors/:monitorName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdatePerformanceMonitorInput.mapFields(pick(["monitorName"])),
      payload: UpdatePerformanceMonitorInput.mapFields(
        pick(["clientToken", "targetsToAdd", "targetsToRemove"]),
      ),
    },
    input: UpdatePerformanceMonitorInput,
    output: UpdatePerformanceMonitorResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorConflictException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

const updateScopeOperation = () =>
  ({
    name: "UpdateScope",
    method: "PATCH",
    path: "/scopes/:scopeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateScopeInput.mapFields(pick(["scopeId"])),
      payload: UpdateScopeInput.mapFields(
        pick(["resourcesToAdd", "resourcesToDelete"]),
      ),
    },
    input: UpdateScopeInput,
    output: UpdateScopeResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorConflictException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
      networkFlowMonitorErrorServiceQuotaExceededException,
      networkFlowMonitorErrorThrottlingException,
      networkFlowMonitorErrorValidationException,
    ],
  }) as const;

/** Create a monitor for specific network flows between local and remote resources, so that you can monitor network performance for one or several of your workloads. For each monitor, Network Flow Monitor publishes detailed end-to-end performance metrics and a network health indicator (NHI) that informs you whether there were Amazon Web Services network issues for one or more of the network flows tracked by a monitor, during a time period that you choose. */
export const makeCreateMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(createMonitorOperation()),
  );

/** Create a performance monitor to monitor the traffic of the Amazon Virtual Private Clouds (VPCs) that you specify as targets, to determine whether the Amazon Web Services network is causing issues for your workloads. With a performance monitor, you can identify network degradation across paths between Availability Zones and across Amazon Web Services Regions. */
export const makeCreatePerformanceMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      createPerformanceMonitorOperation(),
    ),
  );

/** In Network Flow Monitor, you specify a scope for the service to generate metrics for. By using the scope, Network Flow Monitor can generate a topology of all the resources to measure performance metrics for. When you create a scope, you enable permissions for Network Flow Monitor. */
export const makeCreateScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(createScopeOperation()),
  );

/** Deletes a monitor in Network Flow Monitor. Success means AWS accepted the request. */
export const makeDeleteMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(deleteMonitorOperation()),
  );

/** Delete a performance monitor. Network Flow Monitor stops tracking network performance for the resources that the monitor included. Success means AWS accepted the request. */
export const makeDeletePerformanceMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      deletePerformanceMonitorOperation(),
    ),
  );

/** Deletes a scope that has been defined. Success means AWS accepted the request. */
export const makeDeleteScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(deleteScopeOperation()),
  );

/** Gets information about a monitor in Network Flow Monitor based on a monitor name. The information returned includes the Amazon Resource Name (ARN), create time, modified time, resources included in the monitor, and status information. */
export const makeGetMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(getMonitorOperation()),
  );

/** Returns the accounts that are sending traffic to, or receiving traffic from, resources in a monitor, but that aren't included in the monitoring scope for the monitor. By adding the suggested accounts to your scope, you enable Network Flow Monitor to resolve the network paths for that traffic. This call returns one page. Use getMonitorScopeSuggestionsPages to read subsequent pages. */
export const makeGetMonitorScopeSuggestions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      getMonitorScopeSuggestionsOperation(),
    ),
  );

/** Returns information about a performance monitor, including the resources that it monitors, its status, and the tags for the monitor. */
export const makeGetPerformanceMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      getPerformanceMonitorOperation(),
    ),
  );

/** Return the data for a query with the Network Flow Monitor query interface. You specify the query that you want to return results for by providing a query ID and a monitor name. This query returns the top contributors for a specific monitor. This call returns one page. Use getQueryResultsMonitorTopContributorsPages to read subsequent pages. */
export const makeGetQueryResultsMonitorTopContributors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      getQueryResultsMonitorTopContributorsOperation(),
    ),
  );

/** Returns the results of a query for the Network Flow Monitor query interface, for a specified query ID and performance monitor. This call returns the top paths for a performance monitor. This call returns one page. Use getQueryResultsPerformanceMonitorPages to read subsequent pages. */
export const makeGetQueryResultsPerformanceMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      getQueryResultsPerformanceMonitorOperation(),
    ),
  );

/** Return the data for a query with the Network Flow Monitor query interface. You specify the query that you want to return results for by providing a query ID and a monitor name. This call returns one page. Use getQueryResultsWorkloadInsightsTopContributorsPages to read subsequent pages. */
export const makeGetQueryResultsWorkloadInsightsTopContributors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      getQueryResultsWorkloadInsightsTopContributorsOperation(),
    ),
  );

/** Return the data for a query with the Network Flow Monitor query interface. Specify the query that you want to return results for by providing a query ID and a scope ID. This call returns one page. Use getQueryResultsWorkloadInsightsTopContributorsDataPages to read subsequent pages. */
export const makeGetQueryResultsWorkloadInsightsTopContributorsData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      getQueryResultsWorkloadInsightsTopContributorsDataOperation(),
    ),
  );

/** Returns the current status of a query for the Network Flow Monitor query interface, for a specified query ID and monitor. This call returns the query status for the top contributors for a monitor. */
export const makeGetQueryStatusMonitorTopContributors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      getQueryStatusMonitorTopContributorsOperation(),
    ),
  );

/** Returns the current status of a query for the Network Flow Monitor query interface, for a specified query ID and performance monitor. This call returns the query status for the top paths for a performance monitor. */
export const makeGetQueryStatusPerformanceMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      getQueryStatusPerformanceMonitorOperation(),
    ),
  );

/** Return the data for a query with the Network Flow Monitor query interface. Specify the query that you want to return results for by providing a query ID and a monitor name. This query returns the top contributors for workload insights. */
export const makeGetQueryStatusWorkloadInsightsTopContributors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      getQueryStatusWorkloadInsightsTopContributorsOperation(),
    ),
  );

/** Returns the current status of a query for the Network Flow Monitor query interface, for a specified query ID and monitor. This call returns the query status for the top contributors data for workload insights. */
export const makeGetQueryStatusWorkloadInsightsTopContributorsData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      getQueryStatusWorkloadInsightsTopContributorsDataOperation(),
    ),
  );

/** Gets information about a scope, including the name, status, tags, and target details. The scope in Network Flow Monitor is an account. */
export const makeGetScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(getScopeOperation()),
  );

/** List all monitors in an account. Optionally, you can list only monitors that have a specific status, by using the STATUS parameter. This call returns one page. Use listMonitorsPages to read subsequent pages. */
export const makeListMonitors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(listMonitorsOperation()),
  );

/** Returns a list of the performance monitors in an account. You can optionally return only the monitors that have a specific status or type. This call returns one page. Use listPerformanceMonitorsPages to read subsequent pages. */
export const makeListPerformanceMonitors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      listPerformanceMonitorsOperation(),
    ),
  );

/** List all the scopes for an account. This call returns one page. Use listScopesPages to read subsequent pages. */
export const makeListScopes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(listScopesOperation()),
  );

/** Returns all the tags for a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      listTagsForResourceOperation(),
    ),
  );

/** Create a query that you can use with the Network Flow Monitor query interface to return the top contributors for a monitor. Specify the monitor that you want to create the query for. */
export const makeStartQueryMonitorTopContributors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      startQueryMonitorTopContributorsOperation(),
    ),
  );

/** Create a query that you can use with the Network Flow Monitor query interface to return the top paths for a performance monitor. Specify the performance monitor that you want to create the query for. */
export const makeStartQueryPerformanceMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      startQueryPerformanceMonitorOperation(),
    ),
  );

/** Create a query with the Network Flow Monitor query interface that you can run to return workload insights top contributors. Specify the scope that you want to create a query for. */
export const makeStartQueryWorkloadInsightsTopContributors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      startQueryWorkloadInsightsTopContributorsOperation(),
    ),
  );

/** Create a query with the Network Flow Monitor query interface that you can run to return data for workload insights top contributors. Specify the scope that you want to create a query for. */
export const makeStartQueryWorkloadInsightsTopContributorsData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      startQueryWorkloadInsightsTopContributorsDataOperation(),
    ),
  );

/** Stop a top contributors query for a monitor. Specify the query that you want to stop by providing a query ID and a monitor name. Success means AWS accepted the request. */
export const makeStopQueryMonitorTopContributors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      stopQueryMonitorTopContributorsOperation(),
    ),
  );

/** Stop a query for the Network Flow Monitor query interface, for a specified query ID and performance monitor. Use the same query ID that you used for the corresponding API call to start the query, StartQueryPerformanceMonitor. Success means AWS accepted the request. */
export const makeStopQueryPerformanceMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      stopQueryPerformanceMonitorOperation(),
    ),
  );

/** Stop a top contributors query for workload insights. Specify the query that you want to stop by providing a query ID and a scope ID. Success means AWS accepted the request. */
export const makeStopQueryWorkloadInsightsTopContributors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      stopQueryWorkloadInsightsTopContributorsOperation(),
    ),
  );

/** Stop a top contributors data query for workload insights. Specify the query that you want to stop by providing a query ID and a scope ID. Success means AWS accepted the request. */
export const makeStopQueryWorkloadInsightsTopContributorsData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      stopQueryWorkloadInsightsTopContributorsDataOperation(),
    ),
  );

/** Adds a tag to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(tagResourceOperation()),
  );

/** Removes a tag from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(untagResourceOperation()),
  );

/** Update a monitor to add or remove local or remote resources. */
export const makeUpdateMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(updateMonitorOperation()),
  );

/** Update a performance monitor, to add or remove the resources that the monitor tracks network performance for. */
export const makeUpdatePerformanceMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      updatePerformanceMonitorOperation(),
    ),
  );

/** Update a scope to add or remove resources that you want to be available for Network Flow Monitor to generate metrics for, when you have active agents on those resources sending metrics reports to the Network Flow Monitor backend. */
export const makeUpdateScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(updateScopeOperation()),
  );

/** The makeNetworkFlowMonitorClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeNetworkFlowMonitorClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(networkFlowMonitorService);
    const bindOperationPages = aws.bindOperationPages(
      networkFlowMonitorService,
    );
    const getMonitorScopeSuggestionsOperationDefinition =
      getMonitorScopeSuggestionsOperation();
    const getQueryResultsMonitorTopContributorsOperationDefinition =
      getQueryResultsMonitorTopContributorsOperation();
    const getQueryResultsPerformanceMonitorOperationDefinition =
      getQueryResultsPerformanceMonitorOperation();
    const getQueryResultsWorkloadInsightsTopContributorsOperationDefinition =
      getQueryResultsWorkloadInsightsTopContributorsOperation();
    const getQueryResultsWorkloadInsightsTopContributorsDataOperationDefinition =
      getQueryResultsWorkloadInsightsTopContributorsDataOperation();
    const listMonitorsOperationDefinition = listMonitorsOperation();
    const listPerformanceMonitorsOperationDefinition =
      listPerformanceMonitorsOperation();
    const listScopesOperationDefinition = listScopesOperation();
    return {
      /** Create a monitor for specific network flows between local and remote resources, so that you can monitor network performance for one or several of your workloads. For each monitor, Network Flow Monitor publishes detailed end-to-end performance metrics and a network health indicator (NHI) that informs you whether there were Amazon Web Services network issues for one or more of the network flows tracked by a monitor, during a time period that you choose. */
      createMonitor: bindOperation(createMonitorOperation()),
      /** Create a performance monitor to monitor the traffic of the Amazon Virtual Private Clouds (VPCs) that you specify as targets, to determine whether the Amazon Web Services network is causing issues for your workloads. With a performance monitor, you can identify network degradation across paths between Availability Zones and across Amazon Web Services Regions. */
      createPerformanceMonitor: bindOperation(
        createPerformanceMonitorOperation(),
      ),
      /** In Network Flow Monitor, you specify a scope for the service to generate metrics for. By using the scope, Network Flow Monitor can generate a topology of all the resources to measure performance metrics for. When you create a scope, you enable permissions for Network Flow Monitor. */
      createScope: bindOperation(createScopeOperation()),
      /** Deletes a monitor in Network Flow Monitor. Success means AWS accepted the request. */
      deleteMonitor: bindOperation(deleteMonitorOperation()),
      /** Delete a performance monitor. Network Flow Monitor stops tracking network performance for the resources that the monitor included. Success means AWS accepted the request. */
      deletePerformanceMonitor: bindOperation(
        deletePerformanceMonitorOperation(),
      ),
      /** Deletes a scope that has been defined. Success means AWS accepted the request. */
      deleteScope: bindOperation(deleteScopeOperation()),
      /** Gets information about a monitor in Network Flow Monitor based on a monitor name. The information returned includes the Amazon Resource Name (ARN), create time, modified time, resources included in the monitor, and status information. */
      getMonitor: bindOperation(getMonitorOperation()),
      /** Returns the accounts that are sending traffic to, or receiving traffic from, resources in a monitor, but that aren't included in the monitoring scope for the monitor. By adding the suggested accounts to your scope, you enable Network Flow Monitor to resolve the network paths for that traffic. This call returns one page. Use getMonitorScopeSuggestionsPages to read subsequent pages. */
      getMonitorScopeSuggestions: bindOperation(
        getMonitorScopeSuggestionsOperationDefinition,
      ),
      /** Returns information about a performance monitor, including the resources that it monitors, its status, and the tags for the monitor. */
      getPerformanceMonitor: bindOperation(getPerformanceMonitorOperation()),
      /** Return the data for a query with the Network Flow Monitor query interface. You specify the query that you want to return results for by providing a query ID and a monitor name. This query returns the top contributors for a specific monitor. This call returns one page. Use getQueryResultsMonitorTopContributorsPages to read subsequent pages. */
      getQueryResultsMonitorTopContributors: bindOperation(
        getQueryResultsMonitorTopContributorsOperationDefinition,
      ),
      /** Returns the results of a query for the Network Flow Monitor query interface, for a specified query ID and performance monitor. This call returns the top paths for a performance monitor. This call returns one page. Use getQueryResultsPerformanceMonitorPages to read subsequent pages. */
      getQueryResultsPerformanceMonitor: bindOperation(
        getQueryResultsPerformanceMonitorOperationDefinition,
      ),
      /** Return the data for a query with the Network Flow Monitor query interface. You specify the query that you want to return results for by providing a query ID and a monitor name. This call returns one page. Use getQueryResultsWorkloadInsightsTopContributorsPages to read subsequent pages. */
      getQueryResultsWorkloadInsightsTopContributors: bindOperation(
        getQueryResultsWorkloadInsightsTopContributorsOperationDefinition,
      ),
      /** Return the data for a query with the Network Flow Monitor query interface. Specify the query that you want to return results for by providing a query ID and a scope ID. This call returns one page. Use getQueryResultsWorkloadInsightsTopContributorsDataPages to read subsequent pages. */
      getQueryResultsWorkloadInsightsTopContributorsData: bindOperation(
        getQueryResultsWorkloadInsightsTopContributorsDataOperationDefinition,
      ),
      /** Returns the current status of a query for the Network Flow Monitor query interface, for a specified query ID and monitor. This call returns the query status for the top contributors for a monitor. */
      getQueryStatusMonitorTopContributors: bindOperation(
        getQueryStatusMonitorTopContributorsOperation(),
      ),
      /** Returns the current status of a query for the Network Flow Monitor query interface, for a specified query ID and performance monitor. This call returns the query status for the top paths for a performance monitor. */
      getQueryStatusPerformanceMonitor: bindOperation(
        getQueryStatusPerformanceMonitorOperation(),
      ),
      /** Return the data for a query with the Network Flow Monitor query interface. Specify the query that you want to return results for by providing a query ID and a monitor name. This query returns the top contributors for workload insights. */
      getQueryStatusWorkloadInsightsTopContributors: bindOperation(
        getQueryStatusWorkloadInsightsTopContributorsOperation(),
      ),
      /** Returns the current status of a query for the Network Flow Monitor query interface, for a specified query ID and monitor. This call returns the query status for the top contributors data for workload insights. */
      getQueryStatusWorkloadInsightsTopContributorsData: bindOperation(
        getQueryStatusWorkloadInsightsTopContributorsDataOperation(),
      ),
      /** Gets information about a scope, including the name, status, tags, and target details. The scope in Network Flow Monitor is an account. */
      getScope: bindOperation(getScopeOperation()),
      /** List all monitors in an account. Optionally, you can list only monitors that have a specific status, by using the STATUS parameter. This call returns one page. Use listMonitorsPages to read subsequent pages. */
      listMonitors: bindOperation(listMonitorsOperationDefinition),
      /** Returns a list of the performance monitors in an account. You can optionally return only the monitors that have a specific status or type. This call returns one page. Use listPerformanceMonitorsPages to read subsequent pages. */
      listPerformanceMonitors: bindOperation(
        listPerformanceMonitorsOperationDefinition,
      ),
      /** List all the scopes for an account. This call returns one page. Use listScopesPages to read subsequent pages. */
      listScopes: bindOperation(listScopesOperationDefinition),
      /** Returns all the tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Create a query that you can use with the Network Flow Monitor query interface to return the top contributors for a monitor. Specify the monitor that you want to create the query for. */
      startQueryMonitorTopContributors: bindOperation(
        startQueryMonitorTopContributorsOperation(),
      ),
      /** Create a query that you can use with the Network Flow Monitor query interface to return the top paths for a performance monitor. Specify the performance monitor that you want to create the query for. */
      startQueryPerformanceMonitor: bindOperation(
        startQueryPerformanceMonitorOperation(),
      ),
      /** Create a query with the Network Flow Monitor query interface that you can run to return workload insights top contributors. Specify the scope that you want to create a query for. */
      startQueryWorkloadInsightsTopContributors: bindOperation(
        startQueryWorkloadInsightsTopContributorsOperation(),
      ),
      /** Create a query with the Network Flow Monitor query interface that you can run to return data for workload insights top contributors. Specify the scope that you want to create a query for. */
      startQueryWorkloadInsightsTopContributorsData: bindOperation(
        startQueryWorkloadInsightsTopContributorsDataOperation(),
      ),
      /** Stop a top contributors query for a monitor. Specify the query that you want to stop by providing a query ID and a monitor name. Success means AWS accepted the request. */
      stopQueryMonitorTopContributors: bindOperation(
        stopQueryMonitorTopContributorsOperation(),
      ),
      /** Stop a query for the Network Flow Monitor query interface, for a specified query ID and performance monitor. Use the same query ID that you used for the corresponding API call to start the query, StartQueryPerformanceMonitor. Success means AWS accepted the request. */
      stopQueryPerformanceMonitor: bindOperation(
        stopQueryPerformanceMonitorOperation(),
      ),
      /** Stop a top contributors query for workload insights. Specify the query that you want to stop by providing a query ID and a scope ID. Success means AWS accepted the request. */
      stopQueryWorkloadInsightsTopContributors: bindOperation(
        stopQueryWorkloadInsightsTopContributorsOperation(),
      ),
      /** Stop a top contributors data query for workload insights. Specify the query that you want to stop by providing a query ID and a scope ID. Success means AWS accepted the request. */
      stopQueryWorkloadInsightsTopContributorsData: bindOperation(
        stopQueryWorkloadInsightsTopContributorsDataOperation(),
      ),
      /** Adds a tag to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Update a monitor to add or remove local or remote resources. */
      updateMonitor: bindOperation(updateMonitorOperation()),
      /** Update a performance monitor, to add or remove the resources that the monitor tracks network performance for. */
      updatePerformanceMonitor: bindOperation(
        updatePerformanceMonitorOperation(),
      ),
      /** Update a scope to add or remove resources that you want to be available for Network Flow Monitor to generate metrics for, when you have active agents on those resources sending metrics reports to the Network Flow Monitor backend. */
      updateScope: bindOperation(updateScopeOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getMonitorScopeSuggestionsPages: bindOperationPages(
        getMonitorScopeSuggestionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getQueryResultsMonitorTopContributorsPages: bindOperationPages(
        getQueryResultsMonitorTopContributorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getQueryResultsPerformanceMonitorPages: bindOperationPages(
        getQueryResultsPerformanceMonitorOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getQueryResultsWorkloadInsightsTopContributorsPages: bindOperationPages(
        getQueryResultsWorkloadInsightsTopContributorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getQueryResultsWorkloadInsightsTopContributorsDataPages:
        bindOperationPages(
          getQueryResultsWorkloadInsightsTopContributorsDataOperationDefinition,
        ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMonitorsPages: bindOperationPages(listMonitorsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPerformanceMonitorsPages: bindOperationPages(
        listPerformanceMonitorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listScopesPages: bindOperationPages(listScopesOperationDefinition),
    };
  },
);
