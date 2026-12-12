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
  ConfigureLogsRequest as Schemas_ConfigureLogsRequest,
  ConfigureLogsResponseContent as Schemas_ConfigureLogsResponseContent,
  CreateChannelRequest as Schemas_CreateChannelRequest,
  CreateChannelResponseContent as Schemas_CreateChannelResponseContent,
  CreateHarvestJobRequest as Schemas_CreateHarvestJobRequest,
  CreateHarvestJobResponseContent as Schemas_CreateHarvestJobResponseContent,
  CreateOriginEndpointRequest as Schemas_CreateOriginEndpointRequest,
  CreateOriginEndpointResponseContent as Schemas_CreateOriginEndpointResponseContent,
  DeleteChannelRequest as Schemas_DeleteChannelRequest,
  DeleteOriginEndpointRequest as Schemas_DeleteOriginEndpointRequest,
  DescribeChannelRequest as Schemas_DescribeChannelRequest,
  DescribeChannelResponseContent as Schemas_DescribeChannelResponseContent,
  DescribeHarvestJobRequest as Schemas_DescribeHarvestJobRequest,
  DescribeHarvestJobResponseContent as Schemas_DescribeHarvestJobResponseContent,
  DescribeOriginEndpointRequest as Schemas_DescribeOriginEndpointRequest,
  DescribeOriginEndpointResponseContent as Schemas_DescribeOriginEndpointResponseContent,
  ForbiddenException as Schemas_ForbiddenException,
  InternalServerErrorException as Schemas_InternalServerErrorException,
  ListChannelsRequest as Schemas_ListChannelsRequest,
  ListChannelsResponseContent as Schemas_ListChannelsResponseContent,
  ListHarvestJobsRequest as Schemas_ListHarvestJobsRequest,
  ListHarvestJobsResponseContent as Schemas_ListHarvestJobsResponseContent,
  ListOriginEndpointsRequest as Schemas_ListOriginEndpointsRequest,
  ListOriginEndpointsResponseContent as Schemas_ListOriginEndpointsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  NotFoundException as Schemas_NotFoundException,
  RotateChannelCredentialsRequest as Schemas_RotateChannelCredentialsRequest,
  RotateChannelCredentialsResponseContent as Schemas_RotateChannelCredentialsResponseContent,
  RotateIngestEndpointCredentialsRequest as Schemas_RotateIngestEndpointCredentialsRequest,
  RotateIngestEndpointCredentialsResponseContent as Schemas_RotateIngestEndpointCredentialsResponseContent,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  TagResourceRequest as Schemas_TagResourceRequest,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UnprocessableEntityException as Schemas_UnprocessableEntityException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateChannelRequest as Schemas_UpdateChannelRequest,
  UpdateChannelResponseContent as Schemas_UpdateChannelResponseContent,
  UpdateOriginEndpointRequest as Schemas_UpdateOriginEndpointRequest,
  UpdateOriginEndpointResponseContent as Schemas_UpdateOriginEndpointResponseContent,
} from "./schemas.js";

export const mediaPackageService: AwsServiceDefinition = {
  service: "com.amazonaws.mediapackage#MediaPackage",
  version: "2017-10-12",
  protocol: "restJson1",
  signingName: "mediapackage",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediapackage.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediapackage.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediapackage.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediapackage.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediapackage.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediapackage.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediapackage-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediapackage-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediapackage-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediapackage-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediapackage-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediapackage-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediapackage.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediapackage.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediapackage.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediapackage.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediapackage.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediapackage.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediapackage-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediapackage-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediapackage-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediapackage-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediapackage-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediapackage-fips.{region}.api.amazonwebservices.eu",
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

const mediaPackageErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const mediaPackageErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: Schemas_InternalServerErrorException,
};

const mediaPackageErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const mediaPackageErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const mediaPackageErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const mediaPackageErrorUnprocessableEntityException = {
  name: "UnprocessableEntityException",
  retryable: null,
  schema: Schemas_UnprocessableEntityException,
};

const configureLogsOperation = () =>
  ({
    name: "ConfigureLogs",
    method: "PUT",
    path: "/channels/:Id/configure_logs",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ConfigureLogsRequest.mapFields(FxStruct_pick(["Id"])),
      payload: Schemas_ConfigureLogsRequest.mapFields(
        FxStruct_pick(["ingressAccessLogs", "egressAccessLogs"]),
      ),
    },
    input: Schemas_ConfigureLogsRequest,
    output: Schemas_ConfigureLogsResponseContent,
    errors: [
      mediaPackageErrorForbiddenException,
      mediaPackageErrorInternalServerErrorException,
      mediaPackageErrorNotFoundException,
      mediaPackageErrorServiceUnavailableException,
      mediaPackageErrorTooManyRequestsException,
      mediaPackageErrorUnprocessableEntityException,
    ],
  }) as const;

const createChannelOperation = () =>
  ({
    name: "CreateChannel",
    method: "POST",
    path: "/channels",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateChannelRequest.mapFields(
        FxStruct_pick(["description", "id", "tags"]),
      ),
    },
    input: Schemas_CreateChannelRequest,
    output: Schemas_CreateChannelResponseContent,
    errors: [
      mediaPackageErrorForbiddenException,
      mediaPackageErrorInternalServerErrorException,
      mediaPackageErrorNotFoundException,
      mediaPackageErrorServiceUnavailableException,
      mediaPackageErrorTooManyRequestsException,
      mediaPackageErrorUnprocessableEntityException,
    ],
  }) as const;

const createHarvestJobOperation = () =>
  ({
    name: "CreateHarvestJob",
    method: "POST",
    path: "/harvest_jobs",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateHarvestJobRequest.mapFields(
        FxStruct_pick([
          "s3Destination",
          "endTime",
          "originEndpointId",
          "startTime",
          "id",
        ]),
      ),
    },
    input: Schemas_CreateHarvestJobRequest,
    output: Schemas_CreateHarvestJobResponseContent,
    errors: [
      mediaPackageErrorForbiddenException,
      mediaPackageErrorInternalServerErrorException,
      mediaPackageErrorNotFoundException,
      mediaPackageErrorServiceUnavailableException,
      mediaPackageErrorTooManyRequestsException,
      mediaPackageErrorUnprocessableEntityException,
    ],
  }) as const;

const createOriginEndpointOperation = () =>
  ({
    name: "CreateOriginEndpoint",
    method: "POST",
    path: "/origin_endpoints",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateOriginEndpointRequest.mapFields(
        FxStruct_pick([
          "mssPackage",
          "description",
          "channelId",
          "origination",
          "timeDelaySeconds",
          "authorization",
          "manifestName",
          "cmafPackage",
          "whitelist",
          "id",
          "hlsPackage",
          "dashPackage",
          "tags",
          "startoverWindowSeconds",
        ]),
      ),
    },
    input: Schemas_CreateOriginEndpointRequest,
    output: Schemas_CreateOriginEndpointResponseContent,
    errors: [
      mediaPackageErrorForbiddenException,
      mediaPackageErrorInternalServerErrorException,
      mediaPackageErrorNotFoundException,
      mediaPackageErrorServiceUnavailableException,
      mediaPackageErrorTooManyRequestsException,
      mediaPackageErrorUnprocessableEntityException,
    ],
  }) as const;

const deleteChannelOperation = () =>
  ({
    name: "DeleteChannel",
    method: "DELETE",
    path: "/channels/:Id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteChannelRequest.mapFields(FxStruct_pick(["Id"])),
    },
    input: Schemas_DeleteChannelRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      mediaPackageErrorForbiddenException,
      mediaPackageErrorInternalServerErrorException,
      mediaPackageErrorNotFoundException,
      mediaPackageErrorServiceUnavailableException,
      mediaPackageErrorTooManyRequestsException,
      mediaPackageErrorUnprocessableEntityException,
    ],
  }) as const;

const deleteOriginEndpointOperation = () =>
  ({
    name: "DeleteOriginEndpoint",
    method: "DELETE",
    path: "/origin_endpoints/:Id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteOriginEndpointRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DeleteOriginEndpointRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      mediaPackageErrorForbiddenException,
      mediaPackageErrorInternalServerErrorException,
      mediaPackageErrorNotFoundException,
      mediaPackageErrorServiceUnavailableException,
      mediaPackageErrorTooManyRequestsException,
      mediaPackageErrorUnprocessableEntityException,
    ],
  }) as const;

const describeChannelOperation = () =>
  ({
    name: "DescribeChannel",
    method: "GET",
    path: "/channels/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeChannelRequest.mapFields(FxStruct_pick(["Id"])),
    },
    input: Schemas_DescribeChannelRequest,
    output: Schemas_DescribeChannelResponseContent,
    errors: [
      mediaPackageErrorForbiddenException,
      mediaPackageErrorInternalServerErrorException,
      mediaPackageErrorNotFoundException,
      mediaPackageErrorServiceUnavailableException,
      mediaPackageErrorTooManyRequestsException,
      mediaPackageErrorUnprocessableEntityException,
    ],
  }) as const;

const describeHarvestJobOperation = () =>
  ({
    name: "DescribeHarvestJob",
    method: "GET",
    path: "/harvest_jobs/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeHarvestJobRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DescribeHarvestJobRequest,
    output: Schemas_DescribeHarvestJobResponseContent,
    errors: [
      mediaPackageErrorForbiddenException,
      mediaPackageErrorInternalServerErrorException,
      mediaPackageErrorNotFoundException,
      mediaPackageErrorServiceUnavailableException,
      mediaPackageErrorTooManyRequestsException,
      mediaPackageErrorUnprocessableEntityException,
    ],
  }) as const;

const describeOriginEndpointOperation = () =>
  ({
    name: "DescribeOriginEndpoint",
    method: "GET",
    path: "/origin_endpoints/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeOriginEndpointRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DescribeOriginEndpointRequest,
    output: Schemas_DescribeOriginEndpointResponseContent,
    errors: [
      mediaPackageErrorForbiddenException,
      mediaPackageErrorInternalServerErrorException,
      mediaPackageErrorNotFoundException,
      mediaPackageErrorServiceUnavailableException,
      mediaPackageErrorTooManyRequestsException,
      mediaPackageErrorUnprocessableEntityException,
    ],
  }) as const;

const listChannelsOperation = () =>
  ({
    name: "ListChannels",
    method: "GET",
    path: "/channels",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListChannelsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListChannelsRequest,
    output: Schemas_ListChannelsResponseContent,
    errors: [
      mediaPackageErrorForbiddenException,
      mediaPackageErrorInternalServerErrorException,
      mediaPackageErrorNotFoundException,
      mediaPackageErrorServiceUnavailableException,
      mediaPackageErrorTooManyRequestsException,
      mediaPackageErrorUnprocessableEntityException,
    ],
  }) as const;

const listHarvestJobsOperation = () =>
  ({
    name: "ListHarvestJobs",
    method: "GET",
    path: "/harvest_jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListHarvestJobsRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "MaxResults",
          "IncludeChannelId",
          "IncludeStatus",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          IncludeChannelId: "includeChannelId",
          IncludeStatus: "includeStatus",
        }),
      ),
    },
    input: Schemas_ListHarvestJobsRequest,
    output: Schemas_ListHarvestJobsResponseContent,
    errors: [
      mediaPackageErrorForbiddenException,
      mediaPackageErrorInternalServerErrorException,
      mediaPackageErrorNotFoundException,
      mediaPackageErrorServiceUnavailableException,
      mediaPackageErrorTooManyRequestsException,
      mediaPackageErrorUnprocessableEntityException,
    ],
  }) as const;

const listOriginEndpointsOperation = () =>
  ({
    name: "ListOriginEndpoints",
    method: "GET",
    path: "/origin_endpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListOriginEndpointsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "ChannelId"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ChannelId: "channelId",
        }),
      ),
    },
    input: Schemas_ListOriginEndpointsRequest,
    output: Schemas_ListOriginEndpointsResponseContent,
    errors: [
      mediaPackageErrorForbiddenException,
      mediaPackageErrorInternalServerErrorException,
      mediaPackageErrorNotFoundException,
      mediaPackageErrorServiceUnavailableException,
      mediaPackageErrorTooManyRequestsException,
      mediaPackageErrorUnprocessableEntityException,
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
    errors: [],
  }) as const;

const rotateChannelCredentialsOperation = () =>
  ({
    name: "RotateChannelCredentials",
    method: "PUT",
    path: "/channels/:Id/credentials",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RotateChannelCredentialsRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_RotateChannelCredentialsRequest,
    output: Schemas_RotateChannelCredentialsResponseContent,
    errors: [
      mediaPackageErrorForbiddenException,
      mediaPackageErrorInternalServerErrorException,
      mediaPackageErrorNotFoundException,
      mediaPackageErrorServiceUnavailableException,
      mediaPackageErrorTooManyRequestsException,
      mediaPackageErrorUnprocessableEntityException,
    ],
  }) as const;

const rotateIngestEndpointCredentialsOperation = () =>
  ({
    name: "RotateIngestEndpointCredentials",
    method: "PUT",
    path: "/channels/:Id/ingest_endpoints/:IngestEndpointId/credentials",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RotateIngestEndpointCredentialsRequest.mapFields(
        FxStruct_pick(["IngestEndpointId", "Id"]),
      ),
    },
    input: Schemas_RotateIngestEndpointCredentialsRequest,
    output: Schemas_RotateIngestEndpointCredentialsResponseContent,
    errors: [
      mediaPackageErrorForbiddenException,
      mediaPackageErrorInternalServerErrorException,
      mediaPackageErrorNotFoundException,
      mediaPackageErrorServiceUnavailableException,
      mediaPackageErrorTooManyRequestsException,
      mediaPackageErrorUnprocessableEntityException,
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
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [],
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
    output: HttpApiSchema_Empty(204),
    errors: [],
  }) as const;

const updateChannelOperation = () =>
  ({
    name: "UpdateChannel",
    method: "PUT",
    path: "/channels/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateChannelRequest.mapFields(FxStruct_pick(["Id"])),
      payload: Schemas_UpdateChannelRequest.mapFields(
        FxStruct_pick(["description"]),
      ),
    },
    input: Schemas_UpdateChannelRequest,
    output: Schemas_UpdateChannelResponseContent,
    errors: [
      mediaPackageErrorForbiddenException,
      mediaPackageErrorInternalServerErrorException,
      mediaPackageErrorNotFoundException,
      mediaPackageErrorServiceUnavailableException,
      mediaPackageErrorTooManyRequestsException,
      mediaPackageErrorUnprocessableEntityException,
    ],
  }) as const;

const updateOriginEndpointOperation = () =>
  ({
    name: "UpdateOriginEndpoint",
    method: "PUT",
    path: "/origin_endpoints/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateOriginEndpointRequest.mapFields(
        FxStruct_pick(["Id"]),
      ),
      payload: Schemas_UpdateOriginEndpointRequest.mapFields(
        FxStruct_pick([
          "authorization",
          "mssPackage",
          "manifestName",
          "description",
          "cmafPackage",
          "whitelist",
          "hlsPackage",
          "dashPackage",
          "origination",
          "timeDelaySeconds",
          "startoverWindowSeconds",
        ]),
      ),
    },
    input: Schemas_UpdateOriginEndpointRequest,
    output: Schemas_UpdateOriginEndpointResponseContent,
    errors: [
      mediaPackageErrorForbiddenException,
      mediaPackageErrorInternalServerErrorException,
      mediaPackageErrorNotFoundException,
      mediaPackageErrorServiceUnavailableException,
      mediaPackageErrorTooManyRequestsException,
      mediaPackageErrorUnprocessableEntityException,
    ],
  }) as const;

/** Changes the Channel's properities to configure log subscription */
export const makeConfigureLogs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(configureLogsOperation()),
  );

/** Creates a new Channel. */
export const makeCreateChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(createChannelOperation()),
  );

/** Creates a new HarvestJob record. */
export const makeCreateHarvestJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(createHarvestJobOperation()),
  );

/** Creates a new OriginEndpoint record. */
export const makeCreateOriginEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(createOriginEndpointOperation()),
  );

/** Deletes an existing Channel. Success means AWS accepted the request. */
export const makeDeleteChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(deleteChannelOperation()),
  );

/** Deletes an existing OriginEndpoint. Success means AWS accepted the request. */
export const makeDeleteOriginEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(deleteOriginEndpointOperation()),
  );

/** Gets details about a Channel. */
export const makeDescribeChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(describeChannelOperation()),
  );

/** Gets details about an existing HarvestJob. */
export const makeDescribeHarvestJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(describeHarvestJobOperation()),
  );

/** Gets details about an existing OriginEndpoint. */
export const makeDescribeOriginEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(describeOriginEndpointOperation()),
  );

/** Returns a collection of Channels. This call returns one page. Use listChannelsPages to read subsequent pages. */
export const makeListChannels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(listChannelsOperation()),
  );

/** Returns a collection of HarvestJob records. This call returns one page. Use listHarvestJobsPages to read subsequent pages. */
export const makeListHarvestJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(listHarvestJobsOperation()),
  );

/** Returns a collection of OriginEndpoint records. This call returns one page. Use listOriginEndpointsPages to read subsequent pages. */
export const makeListOriginEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(listOriginEndpointsOperation()),
  );

/** The listTagsForResource function calls AWS ListTagsForResource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(listTagsForResourceOperation()),
  );

/** Changes the Channel's first IngestEndpoint's username and password. WARNING - This API is deprecated. Please use RotateIngestEndpointCredentials instead */
export const makeRotateChannelCredentials = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(rotateChannelCredentialsOperation()),
  );

/** Rotate the IngestEndpoint's username and password, as specified by the IngestEndpoint's id. */
export const makeRotateIngestEndpointCredentials = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(
      rotateIngestEndpointCredentialsOperation(),
    ),
  );

/** The tagResource function calls AWS TagResource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(tagResourceOperation()),
  );

/** The untagResource function calls AWS UntagResource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(untagResourceOperation()),
  );

/** Updates an existing Channel. */
export const makeUpdateChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(updateChannelOperation()),
  );

/** Updates an existing OriginEndpoint. */
export const makeUpdateOriginEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageService)(updateOriginEndpointOperation()),
  );

/** The makeMediaPackageClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMediaPackageClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(mediaPackageService);
    const bindOperationPages = aws.bindOperationPages(mediaPackageService);
    const listChannelsOperationDefinition = listChannelsOperation();
    const listHarvestJobsOperationDefinition = listHarvestJobsOperation();
    const listOriginEndpointsOperationDefinition =
      listOriginEndpointsOperation();
    return {
      /** Changes the Channel's properities to configure log subscription */
      configureLogs: bindOperation(configureLogsOperation()),
      /** Creates a new Channel. */
      createChannel: bindOperation(createChannelOperation()),
      /** Creates a new HarvestJob record. */
      createHarvestJob: bindOperation(createHarvestJobOperation()),
      /** Creates a new OriginEndpoint record. */
      createOriginEndpoint: bindOperation(createOriginEndpointOperation()),
      /** Deletes an existing Channel. Success means AWS accepted the request. */
      deleteChannel: bindOperation(deleteChannelOperation()),
      /** Deletes an existing OriginEndpoint. Success means AWS accepted the request. */
      deleteOriginEndpoint: bindOperation(deleteOriginEndpointOperation()),
      /** Gets details about a Channel. */
      describeChannel: bindOperation(describeChannelOperation()),
      /** Gets details about an existing HarvestJob. */
      describeHarvestJob: bindOperation(describeHarvestJobOperation()),
      /** Gets details about an existing OriginEndpoint. */
      describeOriginEndpoint: bindOperation(describeOriginEndpointOperation()),
      /** Returns a collection of Channels. This call returns one page. Use listChannelsPages to read subsequent pages. */
      listChannels: bindOperation(listChannelsOperationDefinition),
      /** Returns a collection of HarvestJob records. This call returns one page. Use listHarvestJobsPages to read subsequent pages. */
      listHarvestJobs: bindOperation(listHarvestJobsOperationDefinition),
      /** Returns a collection of OriginEndpoint records. This call returns one page. Use listOriginEndpointsPages to read subsequent pages. */
      listOriginEndpoints: bindOperation(
        listOriginEndpointsOperationDefinition,
      ),
      /** The listTagsForResource function calls AWS ListTagsForResource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Changes the Channel's first IngestEndpoint's username and password. WARNING - This API is deprecated. Please use RotateIngestEndpointCredentials instead */
      rotateChannelCredentials: bindOperation(
        rotateChannelCredentialsOperation(),
      ),
      /** Rotate the IngestEndpoint's username and password, as specified by the IngestEndpoint's id. */
      rotateIngestEndpointCredentials: bindOperation(
        rotateIngestEndpointCredentialsOperation(),
      ),
      /** The tagResource function calls AWS TagResource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** The untagResource function calls AWS UntagResource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing Channel. */
      updateChannel: bindOperation(updateChannelOperation()),
      /** Updates an existing OriginEndpoint. */
      updateOriginEndpoint: bindOperation(updateOriginEndpointOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelsPages: bindOperationPages(listChannelsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listHarvestJobsPages: bindOperationPages(
        listHarvestJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOriginEndpointsPages: bindOperationPages(
        listOriginEndpointsOperationDefinition,
      ),
    };
  },
);
