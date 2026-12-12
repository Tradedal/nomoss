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
  CreateProbeInput as Schemas_CreateProbeInput,
  CreateProbeResponseContent as Schemas_CreateProbeResponseContent,
  DeleteMonitorInput as Schemas_DeleteMonitorInput,
  DeleteProbeInput as Schemas_DeleteProbeInput,
  GetMonitorInput as Schemas_GetMonitorInput,
  GetMonitorResponseContent as Schemas_GetMonitorResponseContent,
  GetProbeInput as Schemas_GetProbeInput,
  GetProbeResponseContent as Schemas_GetProbeResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListMonitorsInput as Schemas_ListMonitorsInput,
  ListMonitorsResponseContent as Schemas_ListMonitorsResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateMonitorInput as Schemas_UpdateMonitorInput,
  UpdateMonitorResponseContent as Schemas_UpdateMonitorResponseContent,
  UpdateProbeInput as Schemas_UpdateProbeInput,
  UpdateProbeResponseContent as Schemas_UpdateProbeResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const networkMonitorService: AwsServiceDefinition = {
  service: "com.amazonaws.networkmonitor#NetworkMonitor",
  version: "2023-08-01",
  protocol: "restJson1",
  signingName: "networkmonitor",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://networkmonitor.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://networkmonitor.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://networkmonitor.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://networkmonitor.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://networkmonitor.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://networkmonitor.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://networkmonitor-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://networkmonitor-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://networkmonitor-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://networkmonitor-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://networkmonitor-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://networkmonitor-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://networkmonitor.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://networkmonitor.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://networkmonitor.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://networkmonitor.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://networkmonitor.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://networkmonitor.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://networkmonitor-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://networkmonitor-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://networkmonitor-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://networkmonitor-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://networkmonitor-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://networkmonitor-fips.{region}.api.amazonwebservices.eu",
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

const networkMonitorErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const networkMonitorErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const networkMonitorErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const networkMonitorErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const networkMonitorErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const networkMonitorErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const networkMonitorErrorResourceNotFoundException = {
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
          "monitorName",
          "clientToken",
          "probes",
          "aggregationPeriod",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateMonitorInput,
    output: Schemas_CreateMonitorResponseContent,
    errors: [
      networkMonitorErrorAccessDeniedException,
      networkMonitorErrorConflictException,
      networkMonitorErrorInternalServerException,
      networkMonitorErrorServiceQuotaExceededException,
      networkMonitorErrorThrottlingException,
      networkMonitorErrorValidationException,
    ],
  }) as const;

const createProbeOperation = () =>
  ({
    name: "CreateProbe",
    method: "POST",
    path: "/monitors/:monitorName/probes",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateProbeInput.mapFields(
        FxStruct_pick(["monitorName"]),
      ),
      payload: Schemas_CreateProbeInput.mapFields(
        FxStruct_pick(["clientToken", "probe", "tags"]),
      ),
    },
    input: Schemas_CreateProbeInput,
    output: Schemas_CreateProbeResponseContent,
    errors: [
      networkMonitorErrorAccessDeniedException,
      networkMonitorErrorInternalServerException,
      networkMonitorErrorResourceNotFoundException,
      networkMonitorErrorServiceQuotaExceededException,
      networkMonitorErrorThrottlingException,
      networkMonitorErrorValidationException,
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
      networkMonitorErrorAccessDeniedException,
      networkMonitorErrorInternalServerException,
      networkMonitorErrorResourceNotFoundException,
      networkMonitorErrorThrottlingException,
      networkMonitorErrorValidationException,
    ],
  }) as const;

const deleteProbeOperation = () =>
  ({
    name: "DeleteProbe",
    method: "DELETE",
    path: "/monitors/:monitorName/probes/:probeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteProbeInput.mapFields(
        FxStruct_pick(["monitorName", "probeId"]),
      ),
    },
    input: Schemas_DeleteProbeInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      networkMonitorErrorAccessDeniedException,
      networkMonitorErrorInternalServerException,
      networkMonitorErrorResourceNotFoundException,
      networkMonitorErrorServiceQuotaExceededException,
      networkMonitorErrorThrottlingException,
      networkMonitorErrorValidationException,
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
      networkMonitorErrorAccessDeniedException,
      networkMonitorErrorInternalServerException,
      networkMonitorErrorResourceNotFoundException,
      networkMonitorErrorThrottlingException,
      networkMonitorErrorValidationException,
    ],
  }) as const;

const getProbeOperation = () =>
  ({
    name: "GetProbe",
    method: "GET",
    path: "/monitors/:monitorName/probes/:probeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetProbeInput.mapFields(
        FxStruct_pick(["monitorName", "probeId"]),
      ),
    },
    input: Schemas_GetProbeInput,
    output: Schemas_GetProbeResponseContent,
    errors: [
      networkMonitorErrorAccessDeniedException,
      networkMonitorErrorInternalServerException,
      networkMonitorErrorResourceNotFoundException,
      networkMonitorErrorThrottlingException,
      networkMonitorErrorValidationException,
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
        FxStruct_pick(["nextToken", "maxResults", "state"]),
      ),
    },
    input: Schemas_ListMonitorsInput,
    output: Schemas_ListMonitorsResponseContent,
    errors: [
      networkMonitorErrorAccessDeniedException,
      networkMonitorErrorInternalServerException,
      networkMonitorErrorThrottlingException,
      networkMonitorErrorValidationException,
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
      networkMonitorErrorAccessDeniedException,
      networkMonitorErrorConflictException,
      networkMonitorErrorInternalServerException,
      networkMonitorErrorResourceNotFoundException,
      networkMonitorErrorThrottlingException,
      networkMonitorErrorValidationException,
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
      networkMonitorErrorAccessDeniedException,
      networkMonitorErrorConflictException,
      networkMonitorErrorInternalServerException,
      networkMonitorErrorResourceNotFoundException,
      networkMonitorErrorThrottlingException,
      networkMonitorErrorValidationException,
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
      networkMonitorErrorAccessDeniedException,
      networkMonitorErrorConflictException,
      networkMonitorErrorInternalServerException,
      networkMonitorErrorResourceNotFoundException,
      networkMonitorErrorThrottlingException,
      networkMonitorErrorValidationException,
    ],
  }) as const;

const updateMonitorOperation = () =>
  ({
    name: "UpdateMonitor",
    method: "PATCH",
    path: "/monitors/:monitorName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMonitorInput.mapFields(
        FxStruct_pick(["monitorName"]),
      ),
      payload: Schemas_UpdateMonitorInput.mapFields(
        FxStruct_pick(["aggregationPeriod"]),
      ),
    },
    input: Schemas_UpdateMonitorInput,
    output: Schemas_UpdateMonitorResponseContent,
    errors: [
      networkMonitorErrorAccessDeniedException,
      networkMonitorErrorInternalServerException,
      networkMonitorErrorResourceNotFoundException,
      networkMonitorErrorServiceQuotaExceededException,
      networkMonitorErrorThrottlingException,
      networkMonitorErrorValidationException,
    ],
  }) as const;

const updateProbeOperation = () =>
  ({
    name: "UpdateProbe",
    method: "PATCH",
    path: "/monitors/:monitorName/probes/:probeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateProbeInput.mapFields(
        FxStruct_pick(["monitorName", "probeId"]),
      ),
      payload: Schemas_UpdateProbeInput.mapFields(
        FxStruct_pick([
          "destinationPort",
          "protocol",
          "destination",
          "state",
          "packetSize",
        ]),
      ),
    },
    input: Schemas_UpdateProbeInput,
    output: Schemas_UpdateProbeResponseContent,
    errors: [
      networkMonitorErrorAccessDeniedException,
      networkMonitorErrorInternalServerException,
      networkMonitorErrorResourceNotFoundException,
      networkMonitorErrorServiceQuotaExceededException,
      networkMonitorErrorThrottlingException,
      networkMonitorErrorValidationException,
    ],
  }) as const;

/** Creates a monitor between a source subnet and destination IP address. Within a monitor you'll create one or more probes that monitor network traffic between your source Amazon Web Services VPC subnets and your destination IP addresses. Each probe then aggregates and sends metrics to Amazon CloudWatch. */
export const makeCreateMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkMonitorService)(createMonitorOperation()),
  );

/** Create a probe within a monitor. Once you create a probe, and it begins monitoring your network traffic, you'll incur billing charges for that probe. This action requires the monitorName parameter. Run ListMonitors to get a list of monitor names. Note the name of the monitorName you want to create the probe for. */
export const makeCreateProbe = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkMonitorService)(createProbeOperation()),
  );

/** Deletes a specified monitor. Success means AWS accepted the request. */
export const makeDeleteMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkMonitorService)(deleteMonitorOperation()),
  );

/** Deletes the specified probe. Once a probe is deleted you'll no longer incur any billing fees for that probe. Success means AWS accepted the request. */
export const makeDeleteProbe = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkMonitorService)(deleteProbeOperation()),
  );

/** Returns details about a specific monitor. */
export const makeGetMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkMonitorService)(getMonitorOperation()),
  );

/** Returns the details about a probe. This action requires both the monitorName and probeId parameters. Run ListMonitors to get a list of monitor names. Run GetMonitor to get a list of probes and probe IDs. */
export const makeGetProbe = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkMonitorService)(getProbeOperation()),
  );

/** Returns a list of all of your monitors. This call returns one page. Use listMonitorsPages to read subsequent pages. */
export const makeListMonitors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkMonitorService)(listMonitorsOperation()),
  );

/** Lists the tags assigned to this resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkMonitorService)(listTagsForResourceOperation()),
  );

/** Adds key-value pairs to a monitor or probe. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkMonitorService)(tagResourceOperation()),
  );

/** Removes a key-value pair from a monitor or probe. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkMonitorService)(untagResourceOperation()),
  );

/** Updates the aggregationPeriod for a monitor. Monitors support an aggregationPeriod of either 30 or 60 seconds. This action requires the monitorName and probeId parameter. Run ListMonitors to get a list of monitor names. */
export const makeUpdateMonitor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkMonitorService)(updateMonitorOperation()),
  );

/** Updates a monitor probe. This action requires both the monitorName and probeId parameters. Run ListMonitors to get a list of monitor names. Run GetMonitor to get a list of probes and probe IDs. */
export const makeUpdateProbe = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkMonitorService)(updateProbeOperation()),
  );

/** The makeNetworkMonitorClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeNetworkMonitorClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(networkMonitorService);
    const bindOperationPages = aws.bindOperationPages(networkMonitorService);
    const listMonitorsOperationDefinition = listMonitorsOperation();
    return {
      /** Creates a monitor between a source subnet and destination IP address. Within a monitor you'll create one or more probes that monitor network traffic between your source Amazon Web Services VPC subnets and your destination IP addresses. Each probe then aggregates and sends metrics to Amazon CloudWatch. */
      createMonitor: bindOperation(createMonitorOperation()),
      /** Create a probe within a monitor. Once you create a probe, and it begins monitoring your network traffic, you'll incur billing charges for that probe. This action requires the monitorName parameter. Run ListMonitors to get a list of monitor names. Note the name of the monitorName you want to create the probe for. */
      createProbe: bindOperation(createProbeOperation()),
      /** Deletes a specified monitor. Success means AWS accepted the request. */
      deleteMonitor: bindOperation(deleteMonitorOperation()),
      /** Deletes the specified probe. Once a probe is deleted you'll no longer incur any billing fees for that probe. Success means AWS accepted the request. */
      deleteProbe: bindOperation(deleteProbeOperation()),
      /** Returns details about a specific monitor. */
      getMonitor: bindOperation(getMonitorOperation()),
      /** Returns the details about a probe. This action requires both the monitorName and probeId parameters. Run ListMonitors to get a list of monitor names. Run GetMonitor to get a list of probes and probe IDs. */
      getProbe: bindOperation(getProbeOperation()),
      /** Returns a list of all of your monitors. This call returns one page. Use listMonitorsPages to read subsequent pages. */
      listMonitors: bindOperation(listMonitorsOperationDefinition),
      /** Lists the tags assigned to this resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds key-value pairs to a monitor or probe. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a key-value pair from a monitor or probe. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the aggregationPeriod for a monitor. Monitors support an aggregationPeriod of either 30 or 60 seconds. This action requires the monitorName and probeId parameter. Run ListMonitors to get a list of monitor names. */
      updateMonitor: bindOperation(updateMonitorOperation()),
      /** Updates a monitor probe. This action requires both the monitorName and probeId parameters. Run ListMonitors to get a list of monitor names. Run GetMonitor to get a list of probes and probe IDs. */
      updateProbe: bindOperation(updateProbeOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMonitorsPages: bindOperationPages(listMonitorsOperationDefinition),
    };
  },
);
