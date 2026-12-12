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
  ConflictException as Schemas_ConflictException,
  CreateMonitorInput as Schemas_CreateMonitorInput,
  CreateMonitorResponseContent as Schemas_CreateMonitorResponseContent,
  CreateScopeInput as Schemas_CreateScopeInput,
  CreateScopeResponseContent as Schemas_CreateScopeResponseContent,
  DeleteMonitorInput as Schemas_DeleteMonitorInput,
  DeleteScopeInput as Schemas_DeleteScopeInput,
  GetMonitorInput as Schemas_GetMonitorInput,
  GetMonitorResponseContent as Schemas_GetMonitorResponseContent,
  GetQueryResultsMonitorTopContributorsInput as Schemas_GetQueryResultsMonitorTopContributorsInput,
  GetQueryResultsMonitorTopContributorsResponseContent as Schemas_GetQueryResultsMonitorTopContributorsResponseContent,
  GetQueryResultsWorkloadInsightsTopContributorsDataInput as Schemas_GetQueryResultsWorkloadInsightsTopContributorsDataInput,
  GetQueryResultsWorkloadInsightsTopContributorsDataResponseContent as Schemas_GetQueryResultsWorkloadInsightsTopContributorsDataResponseContent,
  GetQueryResultsWorkloadInsightsTopContributorsInput as Schemas_GetQueryResultsWorkloadInsightsTopContributorsInput,
  GetQueryResultsWorkloadInsightsTopContributorsResponseContent as Schemas_GetQueryResultsWorkloadInsightsTopContributorsResponseContent,
  GetQueryStatusMonitorTopContributorsInput as Schemas_GetQueryStatusMonitorTopContributorsInput,
  GetQueryStatusMonitorTopContributorsResponseContent as Schemas_GetQueryStatusMonitorTopContributorsResponseContent,
  GetQueryStatusWorkloadInsightsTopContributorsDataInput as Schemas_GetQueryStatusWorkloadInsightsTopContributorsDataInput,
  GetQueryStatusWorkloadInsightsTopContributorsDataResponseContent as Schemas_GetQueryStatusWorkloadInsightsTopContributorsDataResponseContent,
  GetQueryStatusWorkloadInsightsTopContributorsInput as Schemas_GetQueryStatusWorkloadInsightsTopContributorsInput,
  GetQueryStatusWorkloadInsightsTopContributorsResponseContent as Schemas_GetQueryStatusWorkloadInsightsTopContributorsResponseContent,
  GetScopeInput as Schemas_GetScopeInput,
  GetScopeResponseContent as Schemas_GetScopeResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListMonitorsInput as Schemas_ListMonitorsInput,
  ListMonitorsResponseContent as Schemas_ListMonitorsResponseContent,
  ListScopesInput as Schemas_ListScopesInput,
  ListScopesResponseContent as Schemas_ListScopesResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartQueryMonitorTopContributorsInput as Schemas_StartQueryMonitorTopContributorsInput,
  StartQueryMonitorTopContributorsResponseContent as Schemas_StartQueryMonitorTopContributorsResponseContent,
  StartQueryWorkloadInsightsTopContributorsDataInput as Schemas_StartQueryWorkloadInsightsTopContributorsDataInput,
  StartQueryWorkloadInsightsTopContributorsDataResponseContent as Schemas_StartQueryWorkloadInsightsTopContributorsDataResponseContent,
  StartQueryWorkloadInsightsTopContributorsInput as Schemas_StartQueryWorkloadInsightsTopContributorsInput,
  StartQueryWorkloadInsightsTopContributorsResponseContent as Schemas_StartQueryWorkloadInsightsTopContributorsResponseContent,
  StopQueryMonitorTopContributorsInput as Schemas_StopQueryMonitorTopContributorsInput,
  StopQueryWorkloadInsightsTopContributorsDataInput as Schemas_StopQueryWorkloadInsightsTopContributorsDataInput,
  StopQueryWorkloadInsightsTopContributorsInput as Schemas_StopQueryWorkloadInsightsTopContributorsInput,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateMonitorInput as Schemas_UpdateMonitorInput,
  UpdateMonitorResponseContent as Schemas_UpdateMonitorResponseContent,
  UpdateScopeInput as Schemas_UpdateScopeInput,
  UpdateScopeResponseContent as Schemas_UpdateScopeResponseContent,
  ValidationException as Schemas_ValidationException,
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
  schema: Schemas_AccessDeniedException,
};

const networkFlowMonitorErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const networkFlowMonitorErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const networkFlowMonitorErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const networkFlowMonitorErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const networkFlowMonitorErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const networkFlowMonitorErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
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
      payload: Schemas_CreateMonitorInput.mapFields(
        FxStruct_pick([
          "remoteResources",
          "monitorName",
          "clientToken",
          "scopeArn",
          "localResources",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateMonitorInput,
    output: Schemas_CreateMonitorResponseContent,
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
      payload: Schemas_CreateScopeInput.mapFields(
        FxStruct_pick(["clientToken", "targets", "tags"]),
      ),
    },
    input: Schemas_CreateScopeInput,
    output: Schemas_CreateScopeResponseContent,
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
      params: Schemas_DeleteMonitorInput.mapFields(
        FxStruct_pick(["monitorName"]),
      ),
    },
    input: Schemas_DeleteMonitorInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteScopeInput.mapFields(FxStruct_pick(["scopeId"])),
    },
    input: Schemas_DeleteScopeInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_GetMonitorInput.mapFields(FxStruct_pick(["monitorName"])),
    },
    input: Schemas_GetMonitorInput,
    output: Schemas_GetMonitorResponseContent,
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
      params: Schemas_GetQueryResultsMonitorTopContributorsInput.mapFields(
        FxStruct_pick(["monitorName", "queryId"]),
      ),
      query: Schemas_GetQueryResultsMonitorTopContributorsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_GetQueryResultsMonitorTopContributorsInput,
    output: Schemas_GetQueryResultsMonitorTopContributorsResponseContent,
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
      params:
        Schemas_GetQueryResultsWorkloadInsightsTopContributorsInput.mapFields(
          FxStruct_pick(["scopeId", "queryId"]),
        ),
      query:
        Schemas_GetQueryResultsWorkloadInsightsTopContributorsInput.mapFields(
          FxStruct_pick(["nextToken", "maxResults"]),
        ),
    },
    input: Schemas_GetQueryResultsWorkloadInsightsTopContributorsInput,
    output:
      Schemas_GetQueryResultsWorkloadInsightsTopContributorsResponseContent,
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
      params:
        Schemas_GetQueryResultsWorkloadInsightsTopContributorsDataInput.mapFields(
          FxStruct_pick(["scopeId", "queryId"]),
        ),
      query:
        Schemas_GetQueryResultsWorkloadInsightsTopContributorsDataInput.mapFields(
          FxStruct_pick(["nextToken", "maxResults"]),
        ),
    },
    input: Schemas_GetQueryResultsWorkloadInsightsTopContributorsDataInput,
    output:
      Schemas_GetQueryResultsWorkloadInsightsTopContributorsDataResponseContent,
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
      params: Schemas_GetQueryStatusMonitorTopContributorsInput.mapFields(
        FxStruct_pick(["monitorName", "queryId"]),
      ),
    },
    input: Schemas_GetQueryStatusMonitorTopContributorsInput,
    output: Schemas_GetQueryStatusMonitorTopContributorsResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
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
      params:
        Schemas_GetQueryStatusWorkloadInsightsTopContributorsInput.mapFields(
          FxStruct_pick(["scopeId", "queryId"]),
        ),
    },
    input: Schemas_GetQueryStatusWorkloadInsightsTopContributorsInput,
    output:
      Schemas_GetQueryStatusWorkloadInsightsTopContributorsResponseContent,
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
      params:
        Schemas_GetQueryStatusWorkloadInsightsTopContributorsDataInput.mapFields(
          FxStruct_pick(["scopeId", "queryId"]),
        ),
    },
    input: Schemas_GetQueryStatusWorkloadInsightsTopContributorsDataInput,
    output:
      Schemas_GetQueryStatusWorkloadInsightsTopContributorsDataResponseContent,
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
      params: Schemas_GetScopeInput.mapFields(FxStruct_pick(["scopeId"])),
    },
    input: Schemas_GetScopeInput,
    output: Schemas_GetScopeResponseContent,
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
      query: Schemas_ListMonitorsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "monitorStatus"]),
      ),
    },
    input: Schemas_ListMonitorsInput,
    output: Schemas_ListMonitorsResponseContent,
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
      query: Schemas_ListScopesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListScopesInput,
    output: Schemas_ListScopesResponseContent,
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
      params: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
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
      params: Schemas_StartQueryMonitorTopContributorsInput.mapFields(
        FxStruct_pick(["monitorName"]),
      ),
      payload: Schemas_StartQueryMonitorTopContributorsInput.mapFields(
        FxStruct_pick([
          "destinationCategory",
          "metricName",
          "limit",
          "startTime",
          "endTime",
        ]),
      ),
    },
    input: Schemas_StartQueryMonitorTopContributorsInput,
    output: Schemas_StartQueryMonitorTopContributorsResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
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
      params: Schemas_StartQueryWorkloadInsightsTopContributorsInput.mapFields(
        FxStruct_pick(["scopeId"]),
      ),
      payload: Schemas_StartQueryWorkloadInsightsTopContributorsInput.mapFields(
        FxStruct_pick([
          "destinationCategory",
          "metricName",
          "limit",
          "startTime",
          "endTime",
        ]),
      ),
    },
    input: Schemas_StartQueryWorkloadInsightsTopContributorsInput,
    output: Schemas_StartQueryWorkloadInsightsTopContributorsResponseContent,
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
      params:
        Schemas_StartQueryWorkloadInsightsTopContributorsDataInput.mapFields(
          FxStruct_pick(["scopeId"]),
        ),
      payload:
        Schemas_StartQueryWorkloadInsightsTopContributorsDataInput.mapFields(
          FxStruct_pick([
            "destinationCategory",
            "metricName",
            "startTime",
            "endTime",
          ]),
        ),
    },
    input: Schemas_StartQueryWorkloadInsightsTopContributorsDataInput,
    output:
      Schemas_StartQueryWorkloadInsightsTopContributorsDataResponseContent,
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
      params: Schemas_StopQueryMonitorTopContributorsInput.mapFields(
        FxStruct_pick(["monitorName", "queryId"]),
      ),
    },
    input: Schemas_StopQueryMonitorTopContributorsInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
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
      params: Schemas_StopQueryWorkloadInsightsTopContributorsInput.mapFields(
        FxStruct_pick(["scopeId", "queryId"]),
      ),
    },
    input: Schemas_StopQueryWorkloadInsightsTopContributorsInput,
    output: HttpApiSchema_Empty(200),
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
      params:
        Schemas_StopQueryWorkloadInsightsTopContributorsDataInput.mapFields(
          FxStruct_pick(["scopeId", "queryId"]),
        ),
    },
    input: Schemas_StopQueryWorkloadInsightsTopContributorsDataInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateMonitorInput.mapFields(
        FxStruct_pick(["monitorName"]),
      ),
      payload: Schemas_UpdateMonitorInput.mapFields(
        FxStruct_pick([
          "localResourcesToRemove",
          "clientToken",
          "remoteResourcesToAdd",
          "remoteResourcesToRemove",
          "localResourcesToAdd",
        ]),
      ),
    },
    input: Schemas_UpdateMonitorInput,
    output: Schemas_UpdateMonitorResponseContent,
    errors: [
      networkFlowMonitorErrorAccessDeniedException,
      networkFlowMonitorErrorInternalServerException,
      networkFlowMonitorErrorResourceNotFoundException,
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
      params: Schemas_UpdateScopeInput.mapFields(FxStruct_pick(["scopeId"])),
      payload: Schemas_UpdateScopeInput.mapFields(
        FxStruct_pick(["resourcesToAdd", "resourcesToDelete"]),
      ),
    },
    input: Schemas_UpdateScopeInput,
    output: Schemas_UpdateScopeResponseContent,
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
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(createMonitorOperation()),
  );

/** In Network Flow Monitor, you specify a scope for the service to generate metrics for. By using the scope, Network Flow Monitor can generate a topology of all the resources to measure performance metrics for. When you create a scope, you enable permissions for Network Flow Monitor. */
export const makeCreateScope = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(createScopeOperation()),
  );

/** Deletes a monitor in Network Flow Monitor. Success means AWS accepted the request. */
export const makeDeleteMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(deleteMonitorOperation()),
  );

/** Deletes a scope that has been defined. Success means AWS accepted the request. */
export const makeDeleteScope = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(deleteScopeOperation()),
  );

/** Gets information about a monitor in Network Flow Monitor based on a monitor name. The information returned includes the Amazon Resource Name (ARN), create time, modified time, resources included in the monitor, and status information. */
export const makeGetMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(getMonitorOperation()),
  );

/** Return the data for a query with the Network Flow Monitor query interface. You specify the query that you want to return results for by providing a query ID and a monitor name. This query returns the top contributors for a specific monitor. This call returns one page. Use getQueryResultsMonitorTopContributorsPages to read subsequent pages. */
export const makeGetQueryResultsMonitorTopContributors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      getQueryResultsMonitorTopContributorsOperation(),
    ),
  );

/** Return the data for a query with the Network Flow Monitor query interface. You specify the query that you want to return results for by providing a query ID and a monitor name. This call returns one page. Use getQueryResultsWorkloadInsightsTopContributorsPages to read subsequent pages. */
export const makeGetQueryResultsWorkloadInsightsTopContributors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      getQueryResultsWorkloadInsightsTopContributorsOperation(),
    ),
  );

/** Return the data for a query with the Network Flow Monitor query interface. Specify the query that you want to return results for by providing a query ID and a scope ID. This call returns one page. Use getQueryResultsWorkloadInsightsTopContributorsDataPages to read subsequent pages. */
export const makeGetQueryResultsWorkloadInsightsTopContributorsData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      getQueryResultsWorkloadInsightsTopContributorsDataOperation(),
    ),
  );

/** Returns the current status of a query for the Network Flow Monitor query interface, for a specified query ID and monitor. This call returns the query status for the top contributors for a monitor. */
export const makeGetQueryStatusMonitorTopContributors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      getQueryStatusMonitorTopContributorsOperation(),
    ),
  );

/** Return the data for a query with the Network Flow Monitor query interface. Specify the query that you want to return results for by providing a query ID and a monitor name. This query returns the top contributors for workload insights. */
export const makeGetQueryStatusWorkloadInsightsTopContributors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      getQueryStatusWorkloadInsightsTopContributorsOperation(),
    ),
  );

/** Returns the current status of a query for the Network Flow Monitor query interface, for a specified query ID and monitor. This call returns the query status for the top contributors data for workload insights. */
export const makeGetQueryStatusWorkloadInsightsTopContributorsData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      getQueryStatusWorkloadInsightsTopContributorsDataOperation(),
    ),
  );

/** Gets information about a scope, including the name, status, tags, and target details. The scope in Network Flow Monitor is an account. */
export const makeGetScope = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(getScopeOperation()),
  );

/** List all monitors in an account. Optionally, you can list only monitors that have a specific status, by using the STATUS parameter. This call returns one page. Use listMonitorsPages to read subsequent pages. */
export const makeListMonitors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(listMonitorsOperation()),
  );

/** List all the scopes for an account. This call returns one page. Use listScopesPages to read subsequent pages. */
export const makeListScopes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(listScopesOperation()),
  );

/** Returns all the tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      listTagsForResourceOperation(),
    ),
  );

/** Create a query that you can use with the Network Flow Monitor query interface to return the top contributors for a monitor. Specify the monitor that you want to create the query for. */
export const makeStartQueryMonitorTopContributors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      startQueryMonitorTopContributorsOperation(),
    ),
  );

/** Create a query with the Network Flow Monitor query interface that you can run to return workload insights top contributors. Specify the scope that you want to create a query for. */
export const makeStartQueryWorkloadInsightsTopContributors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      startQueryWorkloadInsightsTopContributorsOperation(),
    ),
  );

/** Create a query with the Network Flow Monitor query interface that you can run to return data for workload insights top contributors. Specify the scope that you want to create a query for. */
export const makeStartQueryWorkloadInsightsTopContributorsData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      startQueryWorkloadInsightsTopContributorsDataOperation(),
    ),
  );

/** Stop a top contributors query for a monitor. Specify the query that you want to stop by providing a query ID and a monitor name. Success means AWS accepted the request. */
export const makeStopQueryMonitorTopContributors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      stopQueryMonitorTopContributorsOperation(),
    ),
  );

/** Stop a top contributors query for workload insights. Specify the query that you want to stop by providing a query ID and a scope ID. Success means AWS accepted the request. */
export const makeStopQueryWorkloadInsightsTopContributors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      stopQueryWorkloadInsightsTopContributorsOperation(),
    ),
  );

/** Stop a top contributors data query for workload insights. Specify the query that you want to stop by providing a query ID and a scope ID. Success means AWS accepted the request. */
export const makeStopQueryWorkloadInsightsTopContributorsData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(
      stopQueryWorkloadInsightsTopContributorsDataOperation(),
    ),
  );

/** Adds a tag to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(tagResourceOperation()),
  );

/** Removes a tag from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(untagResourceOperation()),
  );

/** Update a monitor to add or remove local or remote resources. */
export const makeUpdateMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(updateMonitorOperation()),
  );

/** Update a scope to add or remove resources that you want to be available for Network Flow Monitor to generate metrics for, when you have active agents on those resources sending metrics reports to the Network Flow Monitor backend. */
export const makeUpdateScope = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkFlowMonitorService)(updateScopeOperation()),
  );

/** The makeNetworkFlowMonitorClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeNetworkFlowMonitorClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(networkFlowMonitorService);
    const bindOperationPages = aws.bindOperationPages(
      networkFlowMonitorService,
    );
    const getQueryResultsMonitorTopContributorsOperationDefinition =
      getQueryResultsMonitorTopContributorsOperation();
    const getQueryResultsWorkloadInsightsTopContributorsOperationDefinition =
      getQueryResultsWorkloadInsightsTopContributorsOperation();
    const getQueryResultsWorkloadInsightsTopContributorsDataOperationDefinition =
      getQueryResultsWorkloadInsightsTopContributorsDataOperation();
    const listMonitorsOperationDefinition = listMonitorsOperation();
    const listScopesOperationDefinition = listScopesOperation();
    return {
      /** Create a monitor for specific network flows between local and remote resources, so that you can monitor network performance for one or several of your workloads. For each monitor, Network Flow Monitor publishes detailed end-to-end performance metrics and a network health indicator (NHI) that informs you whether there were Amazon Web Services network issues for one or more of the network flows tracked by a monitor, during a time period that you choose. */
      createMonitor: bindOperation(createMonitorOperation()),
      /** In Network Flow Monitor, you specify a scope for the service to generate metrics for. By using the scope, Network Flow Monitor can generate a topology of all the resources to measure performance metrics for. When you create a scope, you enable permissions for Network Flow Monitor. */
      createScope: bindOperation(createScopeOperation()),
      /** Deletes a monitor in Network Flow Monitor. Success means AWS accepted the request. */
      deleteMonitor: bindOperation(deleteMonitorOperation()),
      /** Deletes a scope that has been defined. Success means AWS accepted the request. */
      deleteScope: bindOperation(deleteScopeOperation()),
      /** Gets information about a monitor in Network Flow Monitor based on a monitor name. The information returned includes the Amazon Resource Name (ARN), create time, modified time, resources included in the monitor, and status information. */
      getMonitor: bindOperation(getMonitorOperation()),
      /** Return the data for a query with the Network Flow Monitor query interface. You specify the query that you want to return results for by providing a query ID and a monitor name. This query returns the top contributors for a specific monitor. This call returns one page. Use getQueryResultsMonitorTopContributorsPages to read subsequent pages. */
      getQueryResultsMonitorTopContributors: bindOperation(
        getQueryResultsMonitorTopContributorsOperationDefinition,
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
      /** List all the scopes for an account. This call returns one page. Use listScopesPages to read subsequent pages. */
      listScopes: bindOperation(listScopesOperationDefinition),
      /** Returns all the tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Create a query that you can use with the Network Flow Monitor query interface to return the top contributors for a monitor. Specify the monitor that you want to create the query for. */
      startQueryMonitorTopContributors: bindOperation(
        startQueryMonitorTopContributorsOperation(),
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
      /** Update a scope to add or remove resources that you want to be available for Network Flow Monitor to generate metrics for, when you have active agents on those resources sending metrics reports to the Network Flow Monitor backend. */
      updateScope: bindOperation(updateScopeOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getQueryResultsMonitorTopContributorsPages: bindOperationPages(
        getQueryResultsMonitorTopContributorsOperationDefinition,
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
      listScopesPages: bindOperationPages(listScopesOperationDefinition),
    };
  },
);
