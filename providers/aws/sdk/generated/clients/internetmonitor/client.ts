import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  BadRequestException as Schemas_BadRequestException,
  ConflictException as Schemas_ConflictException,
  CreateMonitorInput as Schemas_CreateMonitorInput,
  CreateMonitorResponseContent as Schemas_CreateMonitorResponseContent,
  DeleteMonitorInput as Schemas_DeleteMonitorInput,
  GetHealthEventInput as Schemas_GetHealthEventInput,
  GetHealthEventResponseContent as Schemas_GetHealthEventResponseContent,
  GetInternetEventInput as Schemas_GetInternetEventInput,
  GetInternetEventResponseContent as Schemas_GetInternetEventResponseContent,
  GetMonitorInput as Schemas_GetMonitorInput,
  GetMonitorResponseContent as Schemas_GetMonitorResponseContent,
  GetQueryResultsInput as Schemas_GetQueryResultsInput,
  GetQueryResultsResponseContent as Schemas_GetQueryResultsResponseContent,
  GetQueryStatusInput as Schemas_GetQueryStatusInput,
  GetQueryStatusResponseContent as Schemas_GetQueryStatusResponseContent,
  InternalServerErrorException as Schemas_InternalServerErrorException,
  InternalServerException as Schemas_InternalServerException,
  LimitExceededException as Schemas_LimitExceededException,
  ListHealthEventsInput as Schemas_ListHealthEventsInput,
  ListHealthEventsResponseContent as Schemas_ListHealthEventsResponseContent,
  ListInternetEventsInput as Schemas_ListInternetEventsInput,
  ListInternetEventsResponseContent as Schemas_ListInternetEventsResponseContent,
  ListMonitorsInput as Schemas_ListMonitorsInput,
  ListMonitorsResponseContent as Schemas_ListMonitorsResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  NotFoundException as Schemas_NotFoundException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  StartQueryInput as Schemas_StartQueryInput,
  StartQueryResponseContent as Schemas_StartQueryResponseContent,
  StopQueryInput as Schemas_StopQueryInput,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateMonitorInput as Schemas_UpdateMonitorInput,
  UpdateMonitorResponseContent as Schemas_UpdateMonitorResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const internetMonitorService: AwsServiceDefinition = {
  service: "com.amazonaws.internetmonitor#InternetMonitor20210603",
  version: "2021-06-03",
  protocol: "restJson1",
  signingName: "internetmonitor",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://internetmonitor.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://internetmonitor.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://internetmonitor.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://internetmonitor.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://internetmonitor.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://internetmonitor.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://internetmonitor-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://internetmonitor-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://internetmonitor-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://internetmonitor-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://internetmonitor-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://internetmonitor-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://internetmonitor.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://internetmonitor.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://internetmonitor.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://internetmonitor.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://internetmonitor.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://internetmonitor.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://internetmonitor-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://internetmonitor-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://internetmonitor-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://internetmonitor-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://internetmonitor-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://internetmonitor-fips.{region}.api.amazonwebservices.eu",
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

const internetMonitorErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const internetMonitorErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const internetMonitorErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const internetMonitorErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const internetMonitorErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const internetMonitorErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const internetMonitorErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const internetMonitorErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: {},
  schema: Schemas_InternalServerErrorException,
};

const internetMonitorErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const internetMonitorErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_TooManyRequestsException,
};

const internetMonitorErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createMonitorOperation = () =>
  ({
    name: "CreateMonitor",
    method: "POST",
    path: "/v20210603/Monitors",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateMonitorInput.mapFields(
        FxStruct_pick([
          "TrafficPercentageToMonitor",
          "HealthEventsConfig",
          "InternetMeasurementsLogDelivery",
          "MonitorName",
          "Resources",
          "ClientToken",
          "MaxCityNetworksToMonitor",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateMonitorInput,
    output: Schemas_CreateMonitorResponseContent,
    errors: [
      internetMonitorErrorAccessDeniedException,
      internetMonitorErrorConflictException,
      internetMonitorErrorInternalServerException,
      internetMonitorErrorLimitExceededException,
      internetMonitorErrorThrottlingException,
      internetMonitorErrorValidationException,
    ],
  }) as const;

const deleteMonitorOperation = () =>
  ({
    name: "DeleteMonitor",
    method: "DELETE",
    path: "/v20210603/Monitors/:MonitorName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteMonitorInput.mapFields(
        FxStruct_pick(["MonitorName"]),
      ),
    },
    input: Schemas_DeleteMonitorInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      internetMonitorErrorAccessDeniedException,
      internetMonitorErrorInternalServerException,
      internetMonitorErrorThrottlingException,
      internetMonitorErrorValidationException,
    ],
  }) as const;

const getHealthEventOperation = () =>
  ({
    name: "GetHealthEvent",
    method: "GET",
    path: "/v20210603/Monitors/:MonitorName/HealthEvents/:EventId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetHealthEventInput.mapFields(
        FxStruct_pick(["MonitorName", "EventId"]),
      ),
      query: Schemas_GetHealthEventInput.mapFields(
        FxStruct_pick(["LinkedAccountId"]),
      ),
    },
    input: Schemas_GetHealthEventInput,
    output: Schemas_GetHealthEventResponseContent,
    errors: [
      internetMonitorErrorAccessDeniedException,
      internetMonitorErrorInternalServerException,
      internetMonitorErrorThrottlingException,
      internetMonitorErrorValidationException,
    ],
  }) as const;

const getInternetEventOperation = () =>
  ({
    name: "GetInternetEvent",
    method: "GET",
    path: "/v20210603/InternetEvents/:EventId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetInternetEventInput.mapFields(
        FxStruct_pick(["EventId"]),
      ),
    },
    input: Schemas_GetInternetEventInput,
    output: Schemas_GetInternetEventResponseContent,
    errors: [
      internetMonitorErrorAccessDeniedException,
      internetMonitorErrorInternalServerException,
      internetMonitorErrorThrottlingException,
      internetMonitorErrorValidationException,
    ],
  }) as const;

const getMonitorOperation = () =>
  ({
    name: "GetMonitor",
    method: "GET",
    path: "/v20210603/Monitors/:MonitorName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMonitorInput.mapFields(FxStruct_pick(["MonitorName"])),
      query: Schemas_GetMonitorInput.mapFields(
        FxStruct_pick(["LinkedAccountId"]),
      ),
    },
    input: Schemas_GetMonitorInput,
    output: Schemas_GetMonitorResponseContent,
    errors: [
      internetMonitorErrorAccessDeniedException,
      internetMonitorErrorInternalServerException,
      internetMonitorErrorThrottlingException,
      internetMonitorErrorValidationException,
    ],
  }) as const;

const getQueryResultsOperation = () =>
  ({
    name: "GetQueryResults",
    method: "GET",
    path: "/v20210603/Monitors/:MonitorName/Queries/:QueryId/Results",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetQueryResultsInput.mapFields(
        FxStruct_pick(["QueryId", "MonitorName"]),
      ),
      query: Schemas_GetQueryResultsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_GetQueryResultsInput,
    output: Schemas_GetQueryResultsResponseContent,
    errors: [
      internetMonitorErrorAccessDeniedException,
      internetMonitorErrorInternalServerException,
      internetMonitorErrorLimitExceededException,
      internetMonitorErrorThrottlingException,
      internetMonitorErrorValidationException,
    ],
  }) as const;

const getQueryStatusOperation = () =>
  ({
    name: "GetQueryStatus",
    method: "GET",
    path: "/v20210603/Monitors/:MonitorName/Queries/:QueryId/Status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetQueryStatusInput.mapFields(
        FxStruct_pick(["QueryId", "MonitorName"]),
      ),
    },
    input: Schemas_GetQueryStatusInput,
    output: Schemas_GetQueryStatusResponseContent,
    errors: [
      internetMonitorErrorAccessDeniedException,
      internetMonitorErrorInternalServerException,
      internetMonitorErrorLimitExceededException,
      internetMonitorErrorThrottlingException,
      internetMonitorErrorValidationException,
    ],
  }) as const;

const listHealthEventsOperation = () =>
  ({
    name: "ListHealthEvents",
    method: "GET",
    path: "/v20210603/Monitors/:MonitorName/HealthEvents",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListHealthEventsInput.mapFields(
        FxStruct_pick(["MonitorName"]),
      ),
      query: Schemas_ListHealthEventsInput.mapFields(
        FxStruct_pick([
          "LinkedAccountId",
          "EndTime",
          "NextToken",
          "MaxResults",
          "StartTime",
          "EventStatus",
        ]),
      ),
    },
    input: Schemas_ListHealthEventsInput,
    output: Schemas_ListHealthEventsResponseContent,
    errors: [
      internetMonitorErrorAccessDeniedException,
      internetMonitorErrorInternalServerException,
      internetMonitorErrorThrottlingException,
      internetMonitorErrorValidationException,
    ],
  }) as const;

const listInternetEventsOperation = () =>
  ({
    name: "ListInternetEvents",
    method: "GET",
    path: "/v20210603/InternetEvents",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListInternetEventsInput.mapFields(
        FxStruct_pick([
          "NextToken",
          "EndTime",
          "EventType",
          "MaxResults",
          "StartTime",
          "EventStatus",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          MaxResults: "InternetEventMaxResults",
        }),
      ),
    },
    input: Schemas_ListInternetEventsInput,
    output: Schemas_ListInternetEventsResponseContent,
    errors: [
      internetMonitorErrorAccessDeniedException,
      internetMonitorErrorInternalServerException,
      internetMonitorErrorThrottlingException,
      internetMonitorErrorValidationException,
    ],
  }) as const;

const listMonitorsOperation = () =>
  ({
    name: "ListMonitors",
    method: "GET",
    path: "/v20210603/Monitors",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMonitorsInput.mapFields(
        FxStruct_pick([
          "NextToken",
          "IncludeLinkedAccounts",
          "MaxResults",
          "MonitorStatus",
        ]),
      ),
    },
    input: Schemas_ListMonitorsInput,
    output: Schemas_ListMonitorsResponseContent,
    errors: [
      internetMonitorErrorAccessDeniedException,
      internetMonitorErrorInternalServerException,
      internetMonitorErrorThrottlingException,
      internetMonitorErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      internetMonitorErrorAccessDeniedException,
      internetMonitorErrorBadRequestException,
      internetMonitorErrorInternalServerErrorException,
      internetMonitorErrorNotFoundException,
      internetMonitorErrorTooManyRequestsException,
    ],
  }) as const;

const startQueryOperation = () =>
  ({
    name: "StartQuery",
    method: "POST",
    path: "/v20210603/Monitors/:MonitorName/Queries",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartQueryInput.mapFields(FxStruct_pick(["MonitorName"])),
      payload: Schemas_StartQueryInput.mapFields(
        FxStruct_pick([
          "LinkedAccountId",
          "EndTime",
          "StartTime",
          "FilterParameters",
          "QueryType",
        ]),
      ),
    },
    input: Schemas_StartQueryInput,
    output: Schemas_StartQueryResponseContent,
    errors: [
      internetMonitorErrorAccessDeniedException,
      internetMonitorErrorInternalServerException,
      internetMonitorErrorLimitExceededException,
      internetMonitorErrorThrottlingException,
      internetMonitorErrorValidationException,
    ],
  }) as const;

const stopQueryOperation = () =>
  ({
    name: "StopQuery",
    method: "DELETE",
    path: "/v20210603/Monitors/:MonitorName/Queries/:QueryId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopQueryInput.mapFields(
        FxStruct_pick(["QueryId", "MonitorName"]),
      ),
    },
    input: Schemas_StopQueryInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      internetMonitorErrorAccessDeniedException,
      internetMonitorErrorInternalServerException,
      internetMonitorErrorLimitExceededException,
      internetMonitorErrorThrottlingException,
      internetMonitorErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      internetMonitorErrorAccessDeniedException,
      internetMonitorErrorBadRequestException,
      internetMonitorErrorInternalServerErrorException,
      internetMonitorErrorNotFoundException,
      internetMonitorErrorTooManyRequestsException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      internetMonitorErrorAccessDeniedException,
      internetMonitorErrorBadRequestException,
      internetMonitorErrorInternalServerErrorException,
      internetMonitorErrorNotFoundException,
      internetMonitorErrorTooManyRequestsException,
    ],
  }) as const;

const updateMonitorOperation = () =>
  ({
    name: "UpdateMonitor",
    method: "PATCH",
    path: "/v20210603/Monitors/:MonitorName",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMonitorInput.mapFields(
        FxStruct_pick(["MonitorName"]),
      ),
      payload: Schemas_UpdateMonitorInput.mapFields(
        FxStruct_pick([
          "Status",
          "TrafficPercentageToMonitor",
          "HealthEventsConfig",
          "ResourcesToAdd",
          "InternetMeasurementsLogDelivery",
          "ResourcesToRemove",
          "ClientToken",
          "MaxCityNetworksToMonitor",
        ]),
      ),
    },
    input: Schemas_UpdateMonitorInput,
    output: Schemas_UpdateMonitorResponseContent,
    errors: [
      internetMonitorErrorAccessDeniedException,
      internetMonitorErrorInternalServerException,
      internetMonitorErrorLimitExceededException,
      internetMonitorErrorResourceNotFoundException,
      internetMonitorErrorThrottlingException,
      internetMonitorErrorValidationException,
    ],
  }) as const;

/** Creates a monitor in Amazon CloudWatch Internet Monitor. A monitor is built based on information from the application resources that you add: VPCs, Network Load Balancers (NLBs), Amazon CloudFront distributions, and Amazon WorkSpaces directories. Internet Monitor then publishes internet measurements from Amazon Web Services that are specific to the city-networks. That is, the locations and ASNs (typically internet service providers or ISPs), where clients access your application. For more information, see Using Amazon CloudWatch Internet Monitor in the Amazon CloudWatch User Guide. */
export const makeCreateMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(internetMonitorService)(createMonitorOperation()),
  );

/** Deletes a monitor in Amazon CloudWatch Internet Monitor. Success means AWS accepted the request. */
export const makeDeleteMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(internetMonitorService)(deleteMonitorOperation()),
  );

/** Gets information that Amazon CloudWatch Internet Monitor has created and stored about a health event for a specified monitor. This information includes the impacted locations, and all the information related to the event, by location. */
export const makeGetHealthEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(internetMonitorService)(getHealthEventOperation()),
  );

/** Gets information that Amazon CloudWatch Internet Monitor has generated about an internet event. Internet Monitor displays information about recent global health events, called internet events, on a global outages map that is available to all Amazon Web Services customers. */
export const makeGetInternetEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(internetMonitorService)(getInternetEventOperation()),
  );

/** Gets information about a monitor in Amazon CloudWatch Internet Monitor based on a monitor name. The information returned includes the Amazon Resource Name (ARN), create time, modified time, resources included in the monitor, and status information. */
export const makeGetMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(internetMonitorService)(getMonitorOperation()),
  );

/** Return the data for a query with the Amazon CloudWatch Internet Monitor query interface. Specify the query that you want to return results for by providing a QueryId and a monitor name. This call returns one page. Use getQueryResultsPages to read subsequent pages. */
export const makeGetQueryResults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(internetMonitorService)(getQueryResultsOperation()),
  );

/** Returns the current status of a query for the Amazon CloudWatch Internet Monitor query interface, for a specified query ID and monitor. When you run a query, check the status to make sure that the query has SUCCEEDED before you review the results. */
export const makeGetQueryStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(internetMonitorService)(getQueryStatusOperation()),
  );

/** Lists all health events for a monitor in Amazon CloudWatch Internet Monitor. Returns information for health events including the event start and end times, and the status. This call returns one page. Use listHealthEventsPages to read subsequent pages. */
export const makeListHealthEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(internetMonitorService)(listHealthEventsOperation()),
  );

/** Lists internet events that cause performance or availability issues for client locations. Amazon CloudWatch Internet Monitor displays information about recent global health events, called internet events, on a global outages map that is available to all Amazon Web Services customers. This call returns one page. Use listInternetEventsPages to read subsequent pages. */
export const makeListInternetEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(internetMonitorService)(listInternetEventsOperation()),
  );

/** Lists all of your monitors for Amazon CloudWatch Internet Monitor and their statuses, along with the Amazon Resource Name (ARN) and name of each monitor. This call returns one page. Use listMonitorsPages to read subsequent pages. */
export const makeListMonitors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(internetMonitorService)(listMonitorsOperation()),
  );

/** Lists the tags for a resource. Tags are supported only for monitors in Amazon CloudWatch Internet Monitor. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(internetMonitorService)(listTagsForResourceOperation()),
  );

/** Start a query to return data for a specific query type for the Amazon CloudWatch Internet Monitor query interface. Specify a time period for the data that you want returned by using StartTime and EndTime. You filter the query results to return by providing parameters that you specify with FilterParameters. */
export const makeStartQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(internetMonitorService)(startQueryOperation()),
  );

/** Stop a query that is progress for a specific monitor. Success means AWS accepted the request. */
export const makeStopQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(internetMonitorService)(stopQueryOperation()),
  );

/** Adds a tag to a resource. Tags are supported only for monitors in Amazon CloudWatch Internet Monitor. You can add a maximum of 50 tags in Internet Monitor. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(internetMonitorService)(tagResourceOperation()),
  );

/** Removes a tag from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(internetMonitorService)(untagResourceOperation()),
  );

/** Updates a monitor. You can update a monitor to change the percentage of traffic to monitor or the maximum number of city-networks (locations and ASNs), to add or remove resources, or to change the status of the monitor. Note that you can't change the name of a monitor. */
export const makeUpdateMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(internetMonitorService)(updateMonitorOperation()),
  );

/** The makeInternetMonitorClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeInternetMonitorClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(internetMonitorService);
    const bindOperationPages = aws.bindOperationPages(internetMonitorService);
    const getQueryResultsOperationDefinition = getQueryResultsOperation();
    const listHealthEventsOperationDefinition = listHealthEventsOperation();
    const listInternetEventsOperationDefinition = listInternetEventsOperation();
    const listMonitorsOperationDefinition = listMonitorsOperation();
    return {
      /** Creates a monitor in Amazon CloudWatch Internet Monitor. A monitor is built based on information from the application resources that you add: VPCs, Network Load Balancers (NLBs), Amazon CloudFront distributions, and Amazon WorkSpaces directories. Internet Monitor then publishes internet measurements from Amazon Web Services that are specific to the city-networks. That is, the locations and ASNs (typically internet service providers or ISPs), where clients access your application. For more information, see Using Amazon CloudWatch Internet Monitor in the Amazon CloudWatch User Guide. */
      createMonitor: bindOperation(createMonitorOperation()),
      /** Deletes a monitor in Amazon CloudWatch Internet Monitor. Success means AWS accepted the request. */
      deleteMonitor: bindOperation(deleteMonitorOperation()),
      /** Gets information that Amazon CloudWatch Internet Monitor has created and stored about a health event for a specified monitor. This information includes the impacted locations, and all the information related to the event, by location. */
      getHealthEvent: bindOperation(getHealthEventOperation()),
      /** Gets information that Amazon CloudWatch Internet Monitor has generated about an internet event. Internet Monitor displays information about recent global health events, called internet events, on a global outages map that is available to all Amazon Web Services customers. */
      getInternetEvent: bindOperation(getInternetEventOperation()),
      /** Gets information about a monitor in Amazon CloudWatch Internet Monitor based on a monitor name. The information returned includes the Amazon Resource Name (ARN), create time, modified time, resources included in the monitor, and status information. */
      getMonitor: bindOperation(getMonitorOperation()),
      /** Return the data for a query with the Amazon CloudWatch Internet Monitor query interface. Specify the query that you want to return results for by providing a QueryId and a monitor name. This call returns one page. Use getQueryResultsPages to read subsequent pages. */
      getQueryResults: bindOperation(getQueryResultsOperationDefinition),
      /** Returns the current status of a query for the Amazon CloudWatch Internet Monitor query interface, for a specified query ID and monitor. When you run a query, check the status to make sure that the query has SUCCEEDED before you review the results. */
      getQueryStatus: bindOperation(getQueryStatusOperation()),
      /** Lists all health events for a monitor in Amazon CloudWatch Internet Monitor. Returns information for health events including the event start and end times, and the status. This call returns one page. Use listHealthEventsPages to read subsequent pages. */
      listHealthEvents: bindOperation(listHealthEventsOperationDefinition),
      /** Lists internet events that cause performance or availability issues for client locations. Amazon CloudWatch Internet Monitor displays information about recent global health events, called internet events, on a global outages map that is available to all Amazon Web Services customers. This call returns one page. Use listInternetEventsPages to read subsequent pages. */
      listInternetEvents: bindOperation(listInternetEventsOperationDefinition),
      /** Lists all of your monitors for Amazon CloudWatch Internet Monitor and their statuses, along with the Amazon Resource Name (ARN) and name of each monitor. This call returns one page. Use listMonitorsPages to read subsequent pages. */
      listMonitors: bindOperation(listMonitorsOperationDefinition),
      /** Lists the tags for a resource. Tags are supported only for monitors in Amazon CloudWatch Internet Monitor. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Start a query to return data for a specific query type for the Amazon CloudWatch Internet Monitor query interface. Specify a time period for the data that you want returned by using StartTime and EndTime. You filter the query results to return by providing parameters that you specify with FilterParameters. */
      startQuery: bindOperation(startQueryOperation()),
      /** Stop a query that is progress for a specific monitor. Success means AWS accepted the request. */
      stopQuery: bindOperation(stopQueryOperation()),
      /** Adds a tag to a resource. Tags are supported only for monitors in Amazon CloudWatch Internet Monitor. You can add a maximum of 50 tags in Internet Monitor. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a monitor. You can update a monitor to change the percentage of traffic to monitor or the maximum number of city-networks (locations and ASNs), to add or remove resources, or to change the status of the monitor. Note that you can't change the name of a monitor. */
      updateMonitor: bindOperation(updateMonitorOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getQueryResultsPages: bindOperationPages(
        getQueryResultsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listHealthEventsPages: bindOperationPages(
        listHealthEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInternetEventsPages: bindOperationPages(
        listInternetEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMonitorsPages: bindOperationPages(listMonitorsOperationDefinition),
    };
  },
);
