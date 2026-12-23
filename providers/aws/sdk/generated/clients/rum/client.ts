import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  BatchCreateRumMetricDefinitionsRequest,
  BatchCreateRumMetricDefinitionsResponseContent,
  BatchDeleteRumMetricDefinitionsRequest,
  BatchDeleteRumMetricDefinitionsResponseContent,
  BatchGetRumMetricDefinitionsRequest,
  BatchGetRumMetricDefinitionsResponseContent,
  ConflictException,
  CreateAppMonitorRequest,
  CreateAppMonitorResponseContent,
  DeleteAppMonitorRequest,
  DeleteResourcePolicyRequest,
  DeleteResourcePolicyResponseContent,
  DeleteRumMetricsDestinationRequest,
  GetAppMonitorDataRequest,
  GetAppMonitorDataResponseContent,
  GetAppMonitorRequest,
  GetAppMonitorResponseContent,
  GetResourcePolicyRequest,
  GetResourcePolicyResponseContent,
  InternalServerException,
  InvalidPolicyRevisionIdException,
  ListAppMonitorsRequest,
  ListAppMonitorsResponseContent,
  ListRumMetricsDestinationsRequest,
  ListRumMetricsDestinationsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  MalformedPolicyDocumentException,
  PolicyNotFoundException,
  PolicySizeLimitExceededException,
  PutResourcePolicyRequest,
  PutResourcePolicyResponseContent,
  PutRumEventsRequest,
  PutRumMetricsDestinationRequest,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateAppMonitorRequest,
  UpdateRumMetricDefinitionRequest,
  ValidationException,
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
  schema: AccessDeniedException,
};

const rumErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const rumErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const rumErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const rumErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const rumErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const rumErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const rumErrorInvalidPolicyRevisionIdException = {
  name: "InvalidPolicyRevisionIdException",
  retryable: null,
  schema: InvalidPolicyRevisionIdException,
};

const rumErrorPolicyNotFoundException = {
  name: "PolicyNotFoundException",
  retryable: null,
  schema: PolicyNotFoundException,
};

const rumErrorMalformedPolicyDocumentException = {
  name: "MalformedPolicyDocumentException",
  retryable: null,
  schema: MalformedPolicyDocumentException,
};

const rumErrorPolicySizeLimitExceededException = {
  name: "PolicySizeLimitExceededException",
  retryable: null,
  schema: PolicySizeLimitExceededException,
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
      params: BatchCreateRumMetricDefinitionsRequest.mapFields(
        pick(["AppMonitorName"]),
      ),
      payload: BatchCreateRumMetricDefinitionsRequest.mapFields(
        pick(["Destination", "MetricDefinitions", "DestinationArn"]),
      ),
    },
    input: BatchCreateRumMetricDefinitionsRequest,
    output: BatchCreateRumMetricDefinitionsResponseContent,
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
      params: BatchDeleteRumMetricDefinitionsRequest.mapFields(
        pick(["AppMonitorName"]),
      ),
      query: BatchDeleteRumMetricDefinitionsRequest.mapFields(
        pick(["Destination", "MetricDefinitionIds", "DestinationArn"]),
      ).pipe(
        encodeKeys({
          Destination: "destination",
          MetricDefinitionIds: "metricDefinitionIds",
          DestinationArn: "destinationArn",
        }),
      ),
    },
    input: BatchDeleteRumMetricDefinitionsRequest,
    output: BatchDeleteRumMetricDefinitionsResponseContent,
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
      params: BatchGetRumMetricDefinitionsRequest.mapFields(
        pick(["AppMonitorName"]),
      ),
      query: BatchGetRumMetricDefinitionsRequest.mapFields(
        pick(["Destination", "NextToken", "MaxResults", "DestinationArn"]),
      ).pipe(
        encodeKeys({
          Destination: "destination",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          DestinationArn: "destinationArn",
        }),
      ),
    },
    input: BatchGetRumMetricDefinitionsRequest,
    output: BatchGetRumMetricDefinitionsResponseContent,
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
      payload: CreateAppMonitorRequest.mapFields(
        pick([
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
    input: CreateAppMonitorRequest,
    output: CreateAppMonitorResponseContent,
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
      params: DeleteAppMonitorRequest.mapFields(pick(["Name"])),
    },
    input: DeleteAppMonitorRequest,
    output: Empty(200),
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
      params: DeleteResourcePolicyRequest.mapFields(pick(["Name"])),
      query: DeleteResourcePolicyRequest.mapFields(
        pick(["PolicyRevisionId"]),
      ).pipe(
        encodeKeys({
          PolicyRevisionId: "policyRevisionId",
        }),
      ),
    },
    input: DeleteResourcePolicyRequest,
    output: DeleteResourcePolicyResponseContent,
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
      params: DeleteRumMetricsDestinationRequest.mapFields(
        pick(["AppMonitorName"]),
      ),
      query: DeleteRumMetricsDestinationRequest.mapFields(
        pick(["Destination", "DestinationArn"]),
      ).pipe(
        encodeKeys({
          Destination: "destination",
          DestinationArn: "destinationArn",
        }),
      ),
    },
    input: DeleteRumMetricsDestinationRequest,
    output: Empty(200),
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
      params: GetAppMonitorRequest.mapFields(pick(["Name"])),
    },
    input: GetAppMonitorRequest,
    output: GetAppMonitorResponseContent,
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
      params: GetAppMonitorDataRequest.mapFields(pick(["Name"])),
      payload: GetAppMonitorDataRequest.mapFields(
        pick(["TimeRange", "Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: GetAppMonitorDataRequest,
    output: GetAppMonitorDataResponseContent,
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
      params: GetResourcePolicyRequest.mapFields(pick(["Name"])),
    },
    input: GetResourcePolicyRequest,
    output: GetResourcePolicyResponseContent,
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
      query: ListAppMonitorsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListAppMonitorsRequest,
    output: ListAppMonitorsResponseContent,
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
      params: ListRumMetricsDestinationsRequest.mapFields(
        pick(["AppMonitorName"]),
      ),
      query: ListRumMetricsDestinationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListRumMetricsDestinationsRequest,
    output: ListRumMetricsDestinationsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: PutResourcePolicyRequest.mapFields(pick(["Name"])),
      payload: PutResourcePolicyRequest.mapFields(
        pick(["PolicyRevisionId", "PolicyDocument"]),
      ),
    },
    input: PutResourcePolicyRequest,
    output: PutResourcePolicyResponseContent,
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
      params: PutRumEventsRequest.mapFields(pick(["Id"])),
      payload: PutRumEventsRequest.mapFields(
        pick([
          "UserDetails",
          "Alias",
          "BatchId",
          "SessionMetadata",
          "AppMonitorDetails",
          "RumEvents",
        ]),
      ),
    },
    input: PutRumEventsRequest,
    output: Empty(200),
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
      params: PutRumMetricsDestinationRequest.mapFields(
        pick(["AppMonitorName"]),
      ),
      payload: PutRumMetricsDestinationRequest.mapFields(
        pick(["Destination", "IamRoleArn", "DestinationArn"]),
      ),
    },
    input: PutRumMetricsDestinationRequest,
    output: Empty(200),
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
      params: TagResourceRequest.mapFields(pick(["ResourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["Tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["ResourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateAppMonitorRequest.mapFields(pick(["Name"])),
      payload: UpdateAppMonitorRequest.mapFields(
        pick([
          "CustomEvents",
          "CwLogEnabled",
          "DomainList",
          "DeobfuscationConfiguration",
          "Domain",
          "AppMonitorConfiguration",
        ]),
      ),
    },
    input: UpdateAppMonitorRequest,
    output: Empty(200),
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
      params: UpdateRumMetricDefinitionRequest.mapFields(
        pick(["AppMonitorName"]),
      ),
      payload: UpdateRumMetricDefinitionRequest.mapFields(
        pick([
          "Destination",
          "MetricDefinition",
          "MetricDefinitionId",
          "DestinationArn",
        ]),
      ),
    },
    input: UpdateRumMetricDefinitionRequest,
    output: Empty(200),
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(batchCreateRumMetricDefinitionsOperation()),
  );

/** Removes the specified metrics from being sent to an extended metrics destination. */
export const makeBatchDeleteRumMetricDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(batchDeleteRumMetricDefinitionsOperation()),
  );

/** Retrieves the list of metrics and dimensions that a RUM app monitor is sending to a single destination. This call returns one page. Use batchGetRumMetricDefinitionsPages to read subsequent pages. */
export const makeBatchGetRumMetricDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(batchGetRumMetricDefinitionsOperation()),
  );

/** Creates a Amazon CloudWatch RUM app monitor, which collects telemetry data from your application and sends that data to RUM. The data includes performance and reliability information such as page load time, client-side errors, and user behavior. */
export const makeCreateAppMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(createAppMonitorOperation()),
  );

/** Deletes an existing app monitor. This immediately stops the collection of data. Success means AWS accepted the request. */
export const makeDeleteAppMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(deleteAppMonitorOperation()),
  );

/** Removes the association of a resource-based policy from an app monitor. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(deleteResourcePolicyOperation()),
  );

/** Deletes a destination for CloudWatch RUM extended metrics, so that the specified app monitor stops sending extended metrics to that destination. Success means AWS accepted the request. */
export const makeDeleteRumMetricsDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(deleteRumMetricsDestinationOperation()),
  );

/** Retrieves the complete configuration information for one app monitor. */
export const makeGetAppMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(getAppMonitorOperation()),
  );

/** Retrieves the raw performance events that RUM has collected from your web application, so that you can do your own processing or analysis of this data. This call returns one page. Use getAppMonitorDataPages to read subsequent pages. */
export const makeGetAppMonitorData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(getAppMonitorDataOperation()),
  );

/** Use this operation to retrieve information about a resource-based policy that is attached to an app monitor. */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(getResourcePolicyOperation()),
  );

/** Returns a list of the Amazon CloudWatch RUM app monitors in the account. This call returns one page. Use listAppMonitorsPages to read subsequent pages. */
export const makeListAppMonitors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(listAppMonitorsOperation()),
  );

/** Returns a list of destinations that you have created to receive RUM extended metrics, for the specified app monitor. This call returns one page. Use listRumMetricsDestinationsPages to read subsequent pages. */
export const makeListRumMetricsDestinations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(listRumMetricsDestinationsOperation()),
  );

/** Displays the tags associated with a CloudWatch RUM resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(listTagsForResourceOperation()),
  );

/** Use this operation to assign a resource-based policy to a CloudWatch RUM app monitor to control access to it. Each app monitor can have one resource-based policy. The maximum size of the policy is 4 KB. To learn more about using resource policies with RUM, see Using resource-based policies with CloudWatch RUM. */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(putResourcePolicyOperation()),
  );

/** Sends telemetry events about your application performance and user behavior to CloudWatch RUM. The code snippet that RUM generates for you to add to your application includes PutRumEvents operations to send this data to RUM. Success means AWS accepted the request. */
export const makePutRumEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(putRumEventsOperation()),
  );

/** Creates or updates a destination to receive extended metrics from CloudWatch RUM. You can send extended metrics to CloudWatch or to a CloudWatch Evidently experiment. Success means AWS accepted the request. */
export const makePutRumMetricsDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(putRumMetricsDestinationOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified CloudWatch RUM resource. Currently, the only resources that can be tagged app monitors. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(untagResourceOperation()),
  );

/** Updates the configuration of an existing app monitor. When you use this operation, only the parts of the app monitor configuration that you specify in this operation are changed. For any parameters that you omit, the existing values are kept. Success means AWS accepted the request. */
export const makeUpdateAppMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(updateAppMonitorOperation()),
  );

/** Modifies one existing metric definition for CloudWatch RUM extended metrics. For more information about extended metrics, see BatchCreateRumMetricsDefinitions. Success means AWS accepted the request. */
export const makeUpdateRumMetricDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rumService)(updateRumMetricDefinitionOperation()),
  );

/** The makeRUMClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRUMClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
