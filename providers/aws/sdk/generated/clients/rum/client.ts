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
  BatchCreateRumMetricDefinitionsRequest as Schemas_BatchCreateRumMetricDefinitionsRequest,
  BatchCreateRumMetricDefinitionsResponseContent as Schemas_BatchCreateRumMetricDefinitionsResponseContent,
  BatchDeleteRumMetricDefinitionsRequest as Schemas_BatchDeleteRumMetricDefinitionsRequest,
  BatchDeleteRumMetricDefinitionsResponseContent as Schemas_BatchDeleteRumMetricDefinitionsResponseContent,
  BatchGetRumMetricDefinitionsRequest as Schemas_BatchGetRumMetricDefinitionsRequest,
  BatchGetRumMetricDefinitionsResponseContent as Schemas_BatchGetRumMetricDefinitionsResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateAppMonitorRequest as Schemas_CreateAppMonitorRequest,
  CreateAppMonitorResponseContent as Schemas_CreateAppMonitorResponseContent,
  DeleteAppMonitorRequest as Schemas_DeleteAppMonitorRequest,
  DeleteResourcePolicyRequest as Schemas_DeleteResourcePolicyRequest,
  DeleteResourcePolicyResponseContent as Schemas_DeleteResourcePolicyResponseContent,
  DeleteRumMetricsDestinationRequest as Schemas_DeleteRumMetricsDestinationRequest,
  GetAppMonitorDataRequest as Schemas_GetAppMonitorDataRequest,
  GetAppMonitorDataResponseContent as Schemas_GetAppMonitorDataResponseContent,
  GetAppMonitorRequest as Schemas_GetAppMonitorRequest,
  GetAppMonitorResponseContent as Schemas_GetAppMonitorResponseContent,
  GetResourcePolicyRequest as Schemas_GetResourcePolicyRequest,
  GetResourcePolicyResponseContent as Schemas_GetResourcePolicyResponseContent,
  InternalServerException as Schemas_InternalServerException,
  InvalidPolicyRevisionIdException as Schemas_InvalidPolicyRevisionIdException,
  ListAppMonitorsRequest as Schemas_ListAppMonitorsRequest,
  ListAppMonitorsResponseContent as Schemas_ListAppMonitorsResponseContent,
  ListRumMetricsDestinationsRequest as Schemas_ListRumMetricsDestinationsRequest,
  ListRumMetricsDestinationsResponseContent as Schemas_ListRumMetricsDestinationsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  MalformedPolicyDocumentException as Schemas_MalformedPolicyDocumentException,
  PolicyNotFoundException as Schemas_PolicyNotFoundException,
  PolicySizeLimitExceededException as Schemas_PolicySizeLimitExceededException,
  PutResourcePolicyRequest as Schemas_PutResourcePolicyRequest,
  PutResourcePolicyResponseContent as Schemas_PutResourcePolicyResponseContent,
  PutRumEventsRequest as Schemas_PutRumEventsRequest,
  PutRumMetricsDestinationRequest as Schemas_PutRumMetricsDestinationRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAppMonitorRequest as Schemas_UpdateAppMonitorRequest,
  UpdateRumMetricDefinitionRequest as Schemas_UpdateRumMetricDefinitionRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const rumService: AwsServiceDefinition = {
  service: "com.amazonaws.rum#RUM",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "rum",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rum.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://rum.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rum.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rum.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rum.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rum.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rum-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://rum-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rum-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rum-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rum-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rum-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rum.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://rum.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rum.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rum.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rum.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rum.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rum-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://rum-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rum-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rum-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rum-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rum-fips.{region}.api.amazonwebservices.eu",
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

const rumErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const rumErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const rumErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const rumErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const rumErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const rumErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const rumErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const rumErrorInvalidPolicyRevisionIdException = {
  name: "InvalidPolicyRevisionIdException",
  retryable: null,
  schema: Schemas_InvalidPolicyRevisionIdException,
};

const rumErrorPolicyNotFoundException = {
  name: "PolicyNotFoundException",
  retryable: null,
  schema: Schemas_PolicyNotFoundException,
};

const rumErrorMalformedPolicyDocumentException = {
  name: "MalformedPolicyDocumentException",
  retryable: null,
  schema: Schemas_MalformedPolicyDocumentException,
};

const rumErrorPolicySizeLimitExceededException = {
  name: "PolicySizeLimitExceededException",
  retryable: null,
  schema: Schemas_PolicySizeLimitExceededException,
};

const batchCreateRumMetricDefinitionsOperation = () =>
  ({
    name: "BatchCreateRumMetricDefinitions",
    method: "POST",
    path: "/rummetrics/:AppMonitorName/metrics",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchCreateRumMetricDefinitionsRequest.mapFields(
        FxStruct_pick(["AppMonitorName"]),
      ),
      payload: Schemas_BatchCreateRumMetricDefinitionsRequest.mapFields(
        FxStruct_pick(["Destination", "MetricDefinitions", "DestinationArn"]),
      ),
    },
    input: Schemas_BatchCreateRumMetricDefinitionsRequest,
    output: Schemas_BatchCreateRumMetricDefinitionsResponseContent,
    errors: [
      rumErrorAccessDeniedException,
      rumErrorConflictException,
      rumErrorInternalServerException,
      rumErrorResourceNotFoundException,
      rumErrorServiceQuotaExceededException,
      rumErrorThrottlingException,
      rumErrorValidationException,
    ],
  }) as const;

const batchDeleteRumMetricDefinitionsOperation = () =>
  ({
    name: "BatchDeleteRumMetricDefinitions",
    method: "DELETE",
    path: "/rummetrics/:AppMonitorName/metrics",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchDeleteRumMetricDefinitionsRequest.mapFields(
        FxStruct_pick(["AppMonitorName"]),
      ),
      query: Schemas_BatchDeleteRumMetricDefinitionsRequest.mapFields(
        FxStruct_pick(["Destination", "MetricDefinitionIds", "DestinationArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          Destination: "destination",
          MetricDefinitionIds: "metricDefinitionIds",
          DestinationArn: "destinationArn",
        }),
      ),
    },
    input: Schemas_BatchDeleteRumMetricDefinitionsRequest,
    output: Schemas_BatchDeleteRumMetricDefinitionsResponseContent,
    errors: [
      rumErrorAccessDeniedException,
      rumErrorConflictException,
      rumErrorInternalServerException,
      rumErrorResourceNotFoundException,
      rumErrorThrottlingException,
      rumErrorValidationException,
    ],
  }) as const;

const batchGetRumMetricDefinitionsOperation = () =>
  ({
    name: "BatchGetRumMetricDefinitions",
    method: "GET",
    path: "/rummetrics/:AppMonitorName/metrics",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchGetRumMetricDefinitionsRequest.mapFields(
        FxStruct_pick(["AppMonitorName"]),
      ),
      query: Schemas_BatchGetRumMetricDefinitionsRequest.mapFields(
        FxStruct_pick([
          "Destination",
          "NextToken",
          "MaxResults",
          "DestinationArn",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          Destination: "destination",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          DestinationArn: "destinationArn",
        }),
      ),
    },
    input: Schemas_BatchGetRumMetricDefinitionsRequest,
    output: Schemas_BatchGetRumMetricDefinitionsResponseContent,
    errors: [
      rumErrorAccessDeniedException,
      rumErrorInternalServerException,
      rumErrorResourceNotFoundException,
      rumErrorValidationException,
    ],
  }) as const;

const createAppMonitorOperation = () =>
  ({
    name: "CreateAppMonitor",
    method: "POST",
    path: "/appmonitor",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAppMonitorRequest.mapFields(
        FxStruct_pick([
          "CustomEvents",
          "Platform",
          "CwLogEnabled",
          "DomainList",
          "DeobfuscationConfiguration",
          "Domain",
          "AppMonitorConfiguration",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateAppMonitorRequest,
    output: Schemas_CreateAppMonitorResponseContent,
    errors: [
      rumErrorAccessDeniedException,
      rumErrorConflictException,
      rumErrorInternalServerException,
      rumErrorResourceNotFoundException,
      rumErrorServiceQuotaExceededException,
      rumErrorThrottlingException,
      rumErrorValidationException,
    ],
  }) as const;

const deleteAppMonitorOperation = () =>
  ({
    name: "DeleteAppMonitor",
    method: "DELETE",
    path: "/appmonitor/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAppMonitorRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_DeleteAppMonitorRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      rumErrorAccessDeniedException,
      rumErrorConflictException,
      rumErrorInternalServerException,
      rumErrorResourceNotFoundException,
      rumErrorThrottlingException,
      rumErrorValidationException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "DELETE",
    path: "/appmonitor/:Name/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteResourcePolicyRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
      query: Schemas_DeleteResourcePolicyRequest.mapFields(
        FxStruct_pick(["PolicyRevisionId"]),
      ).pipe(
        FxSchema_encodeKeys({
          PolicyRevisionId: "policyRevisionId",
        }),
      ),
    },
    input: Schemas_DeleteResourcePolicyRequest,
    output: Schemas_DeleteResourcePolicyResponseContent,
    errors: [
      rumErrorAccessDeniedException,
      rumErrorConflictException,
      rumErrorInternalServerException,
      rumErrorInvalidPolicyRevisionIdException,
      rumErrorPolicyNotFoundException,
      rumErrorResourceNotFoundException,
      rumErrorThrottlingException,
      rumErrorValidationException,
    ],
  }) as const;

const deleteRumMetricsDestinationOperation = () =>
  ({
    name: "DeleteRumMetricsDestination",
    method: "DELETE",
    path: "/rummetrics/:AppMonitorName/metricsdestination",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRumMetricsDestinationRequest.mapFields(
        FxStruct_pick(["AppMonitorName"]),
      ),
      query: Schemas_DeleteRumMetricsDestinationRequest.mapFields(
        FxStruct_pick(["Destination", "DestinationArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          Destination: "destination",
          DestinationArn: "destinationArn",
        }),
      ),
    },
    input: Schemas_DeleteRumMetricsDestinationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      rumErrorAccessDeniedException,
      rumErrorConflictException,
      rumErrorInternalServerException,
      rumErrorResourceNotFoundException,
      rumErrorThrottlingException,
      rumErrorValidationException,
    ],
  }) as const;

const getAppMonitorOperation = () =>
  ({
    name: "GetAppMonitor",
    method: "GET",
    path: "/appmonitor/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAppMonitorRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_GetAppMonitorRequest,
    output: Schemas_GetAppMonitorResponseContent,
    errors: [
      rumErrorAccessDeniedException,
      rumErrorInternalServerException,
      rumErrorResourceNotFoundException,
      rumErrorThrottlingException,
      rumErrorValidationException,
    ],
  }) as const;

const getAppMonitorDataOperation = () =>
  ({
    name: "GetAppMonitorData",
    method: "POST",
    path: "/appmonitor/:Name/data",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAppMonitorDataRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
      payload: Schemas_GetAppMonitorDataRequest.mapFields(
        FxStruct_pick(["TimeRange", "Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_GetAppMonitorDataRequest,
    output: Schemas_GetAppMonitorDataResponseContent,
    errors: [
      rumErrorAccessDeniedException,
      rumErrorInternalServerException,
      rumErrorResourceNotFoundException,
      rumErrorThrottlingException,
      rumErrorValidationException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "GET",
    path: "/appmonitor/:Name/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourcePolicyRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_GetResourcePolicyRequest,
    output: Schemas_GetResourcePolicyResponseContent,
    errors: [
      rumErrorAccessDeniedException,
      rumErrorConflictException,
      rumErrorInternalServerException,
      rumErrorPolicyNotFoundException,
      rumErrorResourceNotFoundException,
      rumErrorThrottlingException,
      rumErrorValidationException,
    ],
  }) as const;

const listAppMonitorsOperation = () =>
  ({
    name: "ListAppMonitors",
    method: "POST",
    path: "/appmonitors",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAppMonitorsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListAppMonitorsRequest,
    output: Schemas_ListAppMonitorsResponseContent,
    errors: [
      rumErrorAccessDeniedException,
      rumErrorInternalServerException,
      rumErrorThrottlingException,
      rumErrorValidationException,
    ],
  }) as const;

const listRumMetricsDestinationsOperation = () =>
  ({
    name: "ListRumMetricsDestinations",
    method: "GET",
    path: "/rummetrics/:AppMonitorName/metricsdestination",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRumMetricsDestinationsRequest.mapFields(
        FxStruct_pick(["AppMonitorName"]),
      ),
      query: Schemas_ListRumMetricsDestinationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListRumMetricsDestinationsRequest,
    output: Schemas_ListRumMetricsDestinationsResponseContent,
    errors: [
      rumErrorAccessDeniedException,
      rumErrorInternalServerException,
      rumErrorResourceNotFoundException,
      rumErrorValidationException,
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
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      rumErrorInternalServerException,
      rumErrorResourceNotFoundException,
      rumErrorValidationException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "PUT",
    path: "/appmonitor/:Name/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
      payload: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick(["PolicyRevisionId", "PolicyDocument"]),
      ),
    },
    input: Schemas_PutResourcePolicyRequest,
    output: Schemas_PutResourcePolicyResponseContent,
    errors: [
      rumErrorAccessDeniedException,
      rumErrorConflictException,
      rumErrorInternalServerException,
      rumErrorInvalidPolicyRevisionIdException,
      rumErrorMalformedPolicyDocumentException,
      rumErrorPolicySizeLimitExceededException,
      rumErrorResourceNotFoundException,
      rumErrorThrottlingException,
      rumErrorValidationException,
    ],
  }) as const;

const putRumEventsOperation = () =>
  ({
    hostPrefix: "dataplane.",
    name: "PutRumEvents",
    method: "POST",
    path: "/appmonitors/:Id/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutRumEventsRequest.mapFields(FxStruct_pick(["Id"])),
      payload: Schemas_PutRumEventsRequest.mapFields(
        FxStruct_pick([
          "UserDetails",
          "Alias",
          "BatchId",
          "AppMonitorDetails",
          "RumEvents",
        ]),
      ),
    },
    input: Schemas_PutRumEventsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      rumErrorAccessDeniedException,
      rumErrorInternalServerException,
      rumErrorResourceNotFoundException,
      rumErrorThrottlingException,
      rumErrorValidationException,
    ],
  }) as const;

const putRumMetricsDestinationOperation = () =>
  ({
    name: "PutRumMetricsDestination",
    method: "POST",
    path: "/rummetrics/:AppMonitorName/metricsdestination",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutRumMetricsDestinationRequest.mapFields(
        FxStruct_pick(["AppMonitorName"]),
      ),
      payload: Schemas_PutRumMetricsDestinationRequest.mapFields(
        FxStruct_pick(["Destination", "IamRoleArn", "DestinationArn"]),
      ),
    },
    input: Schemas_PutRumMetricsDestinationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      rumErrorAccessDeniedException,
      rumErrorConflictException,
      rumErrorInternalServerException,
      rumErrorResourceNotFoundException,
      rumErrorThrottlingException,
      rumErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      rumErrorInternalServerException,
      rumErrorResourceNotFoundException,
      rumErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      rumErrorInternalServerException,
      rumErrorResourceNotFoundException,
      rumErrorValidationException,
    ],
  }) as const;

const updateAppMonitorOperation = () =>
  ({
    name: "UpdateAppMonitor",
    method: "PATCH",
    path: "/appmonitor/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAppMonitorRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
      payload: Schemas_UpdateAppMonitorRequest.mapFields(
        FxStruct_pick([
          "CustomEvents",
          "CwLogEnabled",
          "DomainList",
          "DeobfuscationConfiguration",
          "Domain",
          "AppMonitorConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateAppMonitorRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      rumErrorAccessDeniedException,
      rumErrorConflictException,
      rumErrorInternalServerException,
      rumErrorResourceNotFoundException,
      rumErrorThrottlingException,
      rumErrorValidationException,
    ],
  }) as const;

const updateRumMetricDefinitionOperation = () =>
  ({
    name: "UpdateRumMetricDefinition",
    method: "PATCH",
    path: "/rummetrics/:AppMonitorName/metrics",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRumMetricDefinitionRequest.mapFields(
        FxStruct_pick(["AppMonitorName"]),
      ),
      payload: Schemas_UpdateRumMetricDefinitionRequest.mapFields(
        FxStruct_pick([
          "Destination",
          "MetricDefinition",
          "MetricDefinitionId",
          "DestinationArn",
        ]),
      ),
    },
    input: Schemas_UpdateRumMetricDefinitionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      rumErrorAccessDeniedException,
      rumErrorConflictException,
      rumErrorInternalServerException,
      rumErrorResourceNotFoundException,
      rumErrorServiceQuotaExceededException,
      rumErrorThrottlingException,
      rumErrorValidationException,
    ],
  }) as const;

/** Specifies the extended metrics and custom metrics that you want a CloudWatch RUM app monitor to send to a destination. Valid destinations include CloudWatch and Evidently. */
export const makeBatchCreateRumMetricDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(batchCreateRumMetricDefinitionsOperation()),
  );

/** Removes the specified metrics from being sent to an extended metrics destination. */
export const makeBatchDeleteRumMetricDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(batchDeleteRumMetricDefinitionsOperation()),
  );

/** Retrieves the list of metrics and dimensions that a RUM app monitor is sending to a single destination. This call returns one page. Use batchGetRumMetricDefinitionsPages to read subsequent pages. */
export const makeBatchGetRumMetricDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(batchGetRumMetricDefinitionsOperation()),
  );

/** Creates a Amazon CloudWatch RUM app monitor, which collects telemetry data from your application and sends that data to RUM. The data includes performance and reliability information such as page load time, client-side errors, and user behavior. */
export const makeCreateAppMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(createAppMonitorOperation()),
  );

/** Deletes an existing app monitor. This immediately stops the collection of data. Success means AWS accepted the request. */
export const makeDeleteAppMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(deleteAppMonitorOperation()),
  );

/** Removes the association of a resource-based policy from an app monitor. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(deleteResourcePolicyOperation()),
  );

/** Deletes a destination for CloudWatch RUM extended metrics, so that the specified app monitor stops sending extended metrics to that destination. Success means AWS accepted the request. */
export const makeDeleteRumMetricsDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(deleteRumMetricsDestinationOperation()),
  );

/** Retrieves the complete configuration information for one app monitor. */
export const makeGetAppMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(getAppMonitorOperation()),
  );

/** Retrieves the raw performance events that RUM has collected from your web application, so that you can do your own processing or analysis of this data. This call returns one page. Use getAppMonitorDataPages to read subsequent pages. */
export const makeGetAppMonitorData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(getAppMonitorDataOperation()),
  );

/** Use this operation to retrieve information about a resource-based policy that is attached to an app monitor. */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(getResourcePolicyOperation()),
  );

/** Returns a list of the Amazon CloudWatch RUM app monitors in the account. This call returns one page. Use listAppMonitorsPages to read subsequent pages. */
export const makeListAppMonitors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(listAppMonitorsOperation()),
  );

/** Returns a list of destinations that you have created to receive RUM extended metrics, for the specified app monitor. This call returns one page. Use listRumMetricsDestinationsPages to read subsequent pages. */
export const makeListRumMetricsDestinations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(listRumMetricsDestinationsOperation()),
  );

/** Displays the tags associated with a CloudWatch RUM resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(listTagsForResourceOperation()),
  );

/** Use this operation to assign a resource-based policy to a CloudWatch RUM app monitor to control access to it. Each app monitor can have one resource-based policy. The maximum size of the policy is 4 KB. To learn more about using resource policies with RUM, see Using resource-based policies with CloudWatch RUM. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(putResourcePolicyOperation()),
  );

/** Sends telemetry events about your application performance and user behavior to CloudWatch RUM. The code snippet that RUM generates for you to add to your application includes PutRumEvents operations to send this data to RUM. Success means AWS accepted the request. */
export const makePutRumEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(putRumEventsOperation()),
  );

/** Creates or updates a destination to receive extended metrics from CloudWatch RUM. You can send extended metrics to CloudWatch or to a CloudWatch Evidently experiment. Success means AWS accepted the request. */
export const makePutRumMetricsDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(putRumMetricsDestinationOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified CloudWatch RUM resource. Currently, the only resources that can be tagged app monitors. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(untagResourceOperation()),
  );

/** Updates the configuration of an existing app monitor. When you use this operation, only the parts of the app monitor configuration that you specify in this operation are changed. For any parameters that you omit, the existing values are kept. Success means AWS accepted the request. */
export const makeUpdateAppMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(updateAppMonitorOperation()),
  );

/** Modifies one existing metric definition for CloudWatch RUM extended metrics. For more information about extended metrics, see BatchCreateRumMetricsDefinitions. Success means AWS accepted the request. */
export const makeUpdateRumMetricDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(updateRumMetricDefinitionOperation()),
  );

/** The makeRUMClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRUMClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(rumService);
  const bindOperationPages = aws.bindOperationPages(rumService);
  const batchGetRumMetricDefinitionsOperationDefinition =
    batchGetRumMetricDefinitionsOperation();
  const getAppMonitorDataOperationDefinition = getAppMonitorDataOperation();
  const listAppMonitorsOperationDefinition = listAppMonitorsOperation();
  const listRumMetricsDestinationsOperationDefinition =
    listRumMetricsDestinationsOperation();
  return {
    /** Specifies the extended metrics and custom metrics that you want a CloudWatch RUM app monitor to send to a destination. Valid destinations include CloudWatch and Evidently. */
    batchCreateRumMetricDefinitions: bindOperation(
      batchCreateRumMetricDefinitionsOperation(),
    ),
    /** Removes the specified metrics from being sent to an extended metrics destination. */
    batchDeleteRumMetricDefinitions: bindOperation(
      batchDeleteRumMetricDefinitionsOperation(),
    ),
    /** Retrieves the list of metrics and dimensions that a RUM app monitor is sending to a single destination. This call returns one page. Use batchGetRumMetricDefinitionsPages to read subsequent pages. */
    batchGetRumMetricDefinitions: bindOperation(
      batchGetRumMetricDefinitionsOperationDefinition,
    ),
    /** Creates a Amazon CloudWatch RUM app monitor, which collects telemetry data from your application and sends that data to RUM. The data includes performance and reliability information such as page load time, client-side errors, and user behavior. */
    createAppMonitor: bindOperation(createAppMonitorOperation()),
    /** Deletes an existing app monitor. This immediately stops the collection of data. Success means AWS accepted the request. */
    deleteAppMonitor: bindOperation(deleteAppMonitorOperation()),
    /** Removes the association of a resource-based policy from an app monitor. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
    /** Deletes a destination for CloudWatch RUM extended metrics, so that the specified app monitor stops sending extended metrics to that destination. Success means AWS accepted the request. */
    deleteRumMetricsDestination: bindOperation(
      deleteRumMetricsDestinationOperation(),
    ),
    /** Retrieves the complete configuration information for one app monitor. */
    getAppMonitor: bindOperation(getAppMonitorOperation()),
    /** Retrieves the raw performance events that RUM has collected from your web application, so that you can do your own processing or analysis of this data. This call returns one page. Use getAppMonitorDataPages to read subsequent pages. */
    getAppMonitorData: bindOperation(getAppMonitorDataOperationDefinition),
    /** Use this operation to retrieve information about a resource-based policy that is attached to an app monitor. */
    getResourcePolicy: bindOperation(getResourcePolicyOperation()),
    /** Returns a list of the Amazon CloudWatch RUM app monitors in the account. This call returns one page. Use listAppMonitorsPages to read subsequent pages. */
    listAppMonitors: bindOperation(listAppMonitorsOperationDefinition),
    /** Returns a list of destinations that you have created to receive RUM extended metrics, for the specified app monitor. This call returns one page. Use listRumMetricsDestinationsPages to read subsequent pages. */
    listRumMetricsDestinations: bindOperation(
      listRumMetricsDestinationsOperationDefinition,
    ),
    /** Displays the tags associated with a CloudWatch RUM resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Use this operation to assign a resource-based policy to a CloudWatch RUM app monitor to control access to it. Each app monitor can have one resource-based policy. The maximum size of the policy is 4 KB. To learn more about using resource policies with RUM, see Using resource-based policies with CloudWatch RUM. */
    putResourcePolicy: bindOperation(putResourcePolicyOperation()),
    /** Sends telemetry events about your application performance and user behavior to CloudWatch RUM. The code snippet that RUM generates for you to add to your application includes PutRumEvents operations to send this data to RUM. Success means AWS accepted the request. */
    putRumEvents: bindOperation(putRumEventsOperation()),
    /** Creates or updates a destination to receive extended metrics from CloudWatch RUM. You can send extended metrics to CloudWatch or to a CloudWatch Evidently experiment. Success means AWS accepted the request. */
    putRumMetricsDestination: bindOperation(
      putRumMetricsDestinationOperation(),
    ),
    /** Assigns one or more tags (key-value pairs) to the specified CloudWatch RUM resource. Currently, the only resources that can be tagged app monitors. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the configuration of an existing app monitor. When you use this operation, only the parts of the app monitor configuration that you specify in this operation are changed. For any parameters that you omit, the existing values are kept. Success means AWS accepted the request. */
    updateAppMonitor: bindOperation(updateAppMonitorOperation()),
    /** Modifies one existing metric definition for CloudWatch RUM extended metrics. For more information about extended metrics, see BatchCreateRumMetricsDefinitions. Success means AWS accepted the request. */
    updateRumMetricDefinition: bindOperation(
      updateRumMetricDefinitionOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    batchGetRumMetricDefinitionsPages: bindOperationPages(
      batchGetRumMetricDefinitionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getAppMonitorDataPages: bindOperationPages(
      getAppMonitorDataOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAppMonitorsPages: bindOperationPages(
      listAppMonitorsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRumMetricsDestinationsPages: bindOperationPages(
      listRumMetricsDestinationsOperationDefinition,
    ),
  };
});
