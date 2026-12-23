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
  CancelHarvestJobRequest,
  ConflictException,
  CreateChannelGroupRequest,
  CreateChannelGroupResponseContent,
  CreateChannelRequest,
  CreateChannelResponseContent,
  CreateHarvestJobRequest,
  CreateHarvestJobResponseContent,
  CreateOriginEndpointRequest,
  CreateOriginEndpointResponseContent,
  DeleteChannelGroupRequest,
  DeleteChannelPolicyRequest,
  DeleteChannelRequest,
  DeleteOriginEndpointPolicyRequest,
  DeleteOriginEndpointRequest,
  GetChannelGroupRequest,
  GetChannelGroupResponseContent,
  GetChannelPolicyRequest,
  GetChannelPolicyResponseContent,
  GetChannelRequest,
  GetChannelResponseContent,
  GetHarvestJobRequest,
  GetHarvestJobResponseContent,
  GetOriginEndpointPolicyRequest,
  GetOriginEndpointPolicyResponseContent,
  GetOriginEndpointRequest,
  GetOriginEndpointResponseContent,
  InternalServerException,
  ListChannelGroupsRequest,
  ListChannelGroupsResponseContent,
  ListChannelsRequest,
  ListChannelsResponseContent,
  ListHarvestJobsRequest,
  ListHarvestJobsResponseContent,
  ListOriginEndpointsRequest,
  ListOriginEndpointsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  PutChannelPolicyRequest,
  PutOriginEndpointPolicyRequest,
  ResetChannelStateRequest,
  ResetChannelStateResponseContent,
  ResetOriginEndpointStateRequest,
  ResetOriginEndpointStateResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateChannelGroupRequest,
  UpdateChannelGroupResponseContent,
  UpdateChannelRequest,
  UpdateChannelResponseContent,
  UpdateOriginEndpointRequest,
  UpdateOriginEndpointResponseContent,
  ValidationException,
} from "./schemas.js";

export const mediaPackageV2Service: AwsServiceDefinition = {
  service: "com.amazonaws.mediapackagev2#mediapackagev2",
  version: "2022-12-25",
  protocol: "restJson1",
  signingName: "mediapackagev2",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediapackagev2.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediapackagev2.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediapackagev2.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediapackagev2.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediapackagev2.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediapackagev2.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediapackagev2-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediapackagev2-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediapackagev2-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediapackagev2-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediapackagev2-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediapackagev2-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediapackagev2.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediapackagev2.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediapackagev2.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediapackagev2.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediapackagev2.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediapackagev2.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediapackagev2-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediapackagev2-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediapackagev2-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediapackagev2-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediapackagev2-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediapackagev2-fips.{region}.api.amazonwebservices.eu",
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

const mediaPackageV2ErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const mediaPackageV2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const mediaPackageV2ErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const mediaPackageV2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const mediaPackageV2ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const mediaPackageV2ErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const mediaPackageV2ErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const cancelHarvestJobOperation = () =>
  ({
    name: "CancelHarvestJob",
    method: "PUT",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/originEndpoint/:OriginEndpointName/harvestJob/:HarvestJobName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CancelHarvestJobRequest.mapFields(
        pick([
          "HarvestJobName",
          "ChannelName",
          "OriginEndpointName",
          "ChannelGroupName",
        ]),
      ),
      headers: CancelHarvestJobRequest.mapFields(pick(["ETag"])).pipe(
        encodeKeys({
          ETag: "x-amzn-update-if-match",
        }),
      ),
    },
    input: CancelHarvestJobRequest,
    output: Empty(200),
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorConflictException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const createChannelOperation = () =>
  ({
    name: "CreateChannel",
    method: "POST",
    path: "/channelGroup/:ChannelGroupName/channel",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateChannelRequest.mapFields(pick(["ChannelGroupName"])),
      headers: CreateChannelRequest.mapFields(pick(["ClientToken"])).pipe(
        encodeKeys({
          ClientToken: "x-amzn-client-token",
        }),
      ),
      payload: CreateChannelRequest.mapFields(
        pick([
          "InputSwitchConfiguration",
          "ChannelName",
          "Description",
          "InputType",
          "MultiviewConfiguration",
          "OutputHeaderConfiguration",
          "OutputLockingMode",
          "tags",
        ]),
      ),
    },
    input: CreateChannelRequest,
    output: CreateChannelResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorConflictException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorServiceQuotaExceededException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const createChannelGroupOperation = () =>
  ({
    name: "CreateChannelGroup",
    method: "POST",
    path: "/channelGroup",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: CreateChannelGroupRequest.mapFields(pick(["ClientToken"])).pipe(
        encodeKeys({
          ClientToken: "x-amzn-client-token",
        }),
      ),
      payload: CreateChannelGroupRequest.mapFields(
        pick(["Description", "ChannelGroupName", "tags"]),
      ),
    },
    input: CreateChannelGroupRequest,
    output: CreateChannelGroupResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorConflictException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorServiceQuotaExceededException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const createHarvestJobOperation = () =>
  ({
    name: "CreateHarvestJob",
    method: "POST",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/originEndpoint/:OriginEndpointName/harvestJob",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateHarvestJobRequest.mapFields(
        pick(["ChannelName", "OriginEndpointName", "ChannelGroupName"]),
      ),
      headers: CreateHarvestJobRequest.mapFields(pick(["ClientToken"])).pipe(
        encodeKeys({
          ClientToken: "x-amzn-client-token",
        }),
      ),
      payload: CreateHarvestJobRequest.mapFields(
        pick([
          "Destination",
          "HarvestJobName",
          "Description",
          "ScheduleConfiguration",
          "HarvestedManifests",
          "Tags",
        ]),
      ),
    },
    input: CreateHarvestJobRequest,
    output: CreateHarvestJobResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorConflictException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorServiceQuotaExceededException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const createOriginEndpointOperation = () =>
  ({
    name: "CreateOriginEndpoint",
    method: "POST",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/originEndpoint",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateOriginEndpointRequest.mapFields(
        pick(["ChannelName", "ChannelGroupName"]),
      ),
      headers: CreateOriginEndpointRequest.mapFields(
        pick(["ClientToken"]),
      ).pipe(
        encodeKeys({
          ClientToken: "x-amzn-client-token",
        }),
      ),
      payload: CreateOriginEndpointRequest.mapFields(
        pick([
          "MssManifests",
          "Description",
          "LowLatencyHlsManifests",
          "ContainerType",
          "ForceEndpointErrorConfiguration",
          "HlsManifests",
          "DashManifests",
          "Segment",
          "UriSeparator",
          "OriginEndpointName",
          "StreamNameOutputMode",
          "Tags",
          "StartoverWindowSeconds",
        ]),
      ),
    },
    input: CreateOriginEndpointRequest,
    output: CreateOriginEndpointResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorConflictException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorServiceQuotaExceededException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const deleteChannelOperation = () =>
  ({
    name: "DeleteChannel",
    method: "DELETE",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteChannelRequest.mapFields(
        pick(["ChannelName", "ChannelGroupName"]),
      ),
    },
    input: DeleteChannelRequest,
    output: Empty(200),
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorConflictException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const deleteChannelGroupOperation = () =>
  ({
    name: "DeleteChannelGroup",
    method: "DELETE",
    path: "/channelGroup/:ChannelGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteChannelGroupRequest.mapFields(pick(["ChannelGroupName"])),
    },
    input: DeleteChannelGroupRequest,
    output: Empty(200),
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorConflictException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const deleteChannelPolicyOperation = () =>
  ({
    name: "DeleteChannelPolicy",
    method: "DELETE",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteChannelPolicyRequest.mapFields(
        pick(["ChannelName", "ChannelGroupName"]),
      ),
    },
    input: DeleteChannelPolicyRequest,
    output: Empty(200),
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorConflictException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const deleteOriginEndpointOperation = () =>
  ({
    name: "DeleteOriginEndpoint",
    method: "DELETE",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/originEndpoint/:OriginEndpointName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteOriginEndpointRequest.mapFields(
        pick(["ChannelName", "OriginEndpointName", "ChannelGroupName"]),
      ),
    },
    input: DeleteOriginEndpointRequest,
    output: Empty(200),
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const deleteOriginEndpointPolicyOperation = () =>
  ({
    name: "DeleteOriginEndpointPolicy",
    method: "DELETE",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/originEndpoint/:OriginEndpointName/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteOriginEndpointPolicyRequest.mapFields(
        pick(["ChannelName", "OriginEndpointName", "ChannelGroupName"]),
      ),
    },
    input: DeleteOriginEndpointPolicyRequest,
    output: Empty(200),
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorConflictException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const getChannelOperation = () =>
  ({
    name: "GetChannel",
    method: "GET",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetChannelRequest.mapFields(
        pick(["ChannelName", "ChannelGroupName"]),
      ),
    },
    input: GetChannelRequest,
    output: GetChannelResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const getChannelGroupOperation = () =>
  ({
    name: "GetChannelGroup",
    method: "GET",
    path: "/channelGroup/:ChannelGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetChannelGroupRequest.mapFields(pick(["ChannelGroupName"])),
    },
    input: GetChannelGroupRequest,
    output: GetChannelGroupResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const getChannelPolicyOperation = () =>
  ({
    name: "GetChannelPolicy",
    method: "GET",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetChannelPolicyRequest.mapFields(
        pick(["ChannelName", "ChannelGroupName"]),
      ),
    },
    input: GetChannelPolicyRequest,
    output: GetChannelPolicyResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const getHarvestJobOperation = () =>
  ({
    name: "GetHarvestJob",
    method: "GET",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/originEndpoint/:OriginEndpointName/harvestJob/:HarvestJobName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetHarvestJobRequest.mapFields(
        pick([
          "HarvestJobName",
          "ChannelName",
          "OriginEndpointName",
          "ChannelGroupName",
        ]),
      ),
    },
    input: GetHarvestJobRequest,
    output: GetHarvestJobResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const getOriginEndpointOperation = () =>
  ({
    name: "GetOriginEndpoint",
    method: "GET",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/originEndpoint/:OriginEndpointName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetOriginEndpointRequest.mapFields(
        pick(["ChannelName", "OriginEndpointName", "ChannelGroupName"]),
      ),
    },
    input: GetOriginEndpointRequest,
    output: GetOriginEndpointResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const getOriginEndpointPolicyOperation = () =>
  ({
    name: "GetOriginEndpointPolicy",
    method: "GET",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/originEndpoint/:OriginEndpointName/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetOriginEndpointPolicyRequest.mapFields(
        pick(["ChannelName", "OriginEndpointName", "ChannelGroupName"]),
      ),
    },
    input: GetOriginEndpointPolicyRequest,
    output: GetOriginEndpointPolicyResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const listChannelGroupsOperation = () =>
  ({
    name: "ListChannelGroups",
    method: "GET",
    path: "/channelGroup",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListChannelGroupsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListChannelGroupsRequest,
    output: ListChannelGroupsResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const listChannelsOperation = () =>
  ({
    name: "ListChannels",
    method: "GET",
    path: "/channelGroup/:ChannelGroupName/channel",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListChannelsRequest.mapFields(pick(["ChannelGroupName"])),
      query: ListChannelsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListChannelsRequest,
    output: ListChannelsResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const listHarvestJobsOperation = () =>
  ({
    name: "ListHarvestJobs",
    method: "GET",
    path: "/channelGroup/:ChannelGroupName/harvestJob",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListHarvestJobsRequest.mapFields(pick(["ChannelGroupName"])),
      query: ListHarvestJobsRequest.mapFields(
        pick([
          "Status",
          "ChannelName",
          "NextToken",
          "MaxResults",
          "OriginEndpointName",
        ]),
      ).pipe(
        encodeKeys({
          Status: "includeStatus",
          ChannelName: "channelName",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          OriginEndpointName: "originEndpointName",
        }),
      ),
    },
    input: ListHarvestJobsRequest,
    output: ListHarvestJobsResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const listOriginEndpointsOperation = () =>
  ({
    name: "ListOriginEndpoints",
    method: "GET",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/originEndpoint",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListOriginEndpointsRequest.mapFields(
        pick(["ChannelName", "ChannelGroupName"]),
      ),
      query: ListOriginEndpointsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListOriginEndpointsRequest,
    output: ListOriginEndpointsResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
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
    errors: [mediaPackageV2ErrorValidationException],
  }) as const;

const putChannelPolicyOperation = () =>
  ({
    name: "PutChannelPolicy",
    method: "PUT",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutChannelPolicyRequest.mapFields(
        pick(["ChannelName", "ChannelGroupName"]),
      ),
      payload: PutChannelPolicyRequest.mapFields(pick(["Policy"])),
    },
    input: PutChannelPolicyRequest,
    output: Empty(200),
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorConflictException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const putOriginEndpointPolicyOperation = () =>
  ({
    name: "PutOriginEndpointPolicy",
    method: "POST",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/originEndpoint/:OriginEndpointName/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutOriginEndpointPolicyRequest.mapFields(
        pick(["ChannelName", "OriginEndpointName", "ChannelGroupName"]),
      ),
      payload: PutOriginEndpointPolicyRequest.mapFields(
        pick(["Policy", "CdnAuthConfiguration"]),
      ),
    },
    input: PutOriginEndpointPolicyRequest,
    output: Empty(200),
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorConflictException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const resetChannelStateOperation = () =>
  ({
    name: "ResetChannelState",
    method: "POST",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/reset",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ResetChannelStateRequest.mapFields(
        pick(["ChannelName", "ChannelGroupName"]),
      ),
    },
    input: ResetChannelStateRequest,
    output: ResetChannelStateResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorConflictException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const resetOriginEndpointStateOperation = () =>
  ({
    name: "ResetOriginEndpointState",
    method: "POST",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/originEndpoint/:OriginEndpointName/reset",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ResetOriginEndpointStateRequest.mapFields(
        pick(["ChannelName", "OriginEndpointName", "ChannelGroupName"]),
      ),
    },
    input: ResetOriginEndpointStateRequest,
    output: ResetOriginEndpointStateResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorConflictException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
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
      params: TagResourceRequest.mapFields(pick(["ResourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
    errors: [mediaPackageV2ErrorValidationException],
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
      params: UntagResourceRequest.mapFields(pick(["ResourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: Empty(204),
    errors: [mediaPackageV2ErrorValidationException],
  }) as const;

const updateChannelOperation = () =>
  ({
    name: "UpdateChannel",
    method: "PUT",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateChannelRequest.mapFields(
        pick(["ChannelName", "ChannelGroupName"]),
      ),
      headers: UpdateChannelRequest.mapFields(pick(["ETag"])).pipe(
        encodeKeys({
          ETag: "x-amzn-update-if-match",
        }),
      ),
      payload: UpdateChannelRequest.mapFields(
        pick([
          "InputSwitchConfiguration",
          "Description",
          "MultiviewConfiguration",
          "OutputHeaderConfiguration",
        ]),
      ),
    },
    input: UpdateChannelRequest,
    output: UpdateChannelResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorConflictException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const updateChannelGroupOperation = () =>
  ({
    name: "UpdateChannelGroup",
    method: "PUT",
    path: "/channelGroup/:ChannelGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateChannelGroupRequest.mapFields(pick(["ChannelGroupName"])),
      headers: UpdateChannelGroupRequest.mapFields(pick(["ETag"])).pipe(
        encodeKeys({
          ETag: "x-amzn-update-if-match",
        }),
      ),
      payload: UpdateChannelGroupRequest.mapFields(pick(["Description"])),
    },
    input: UpdateChannelGroupRequest,
    output: UpdateChannelGroupResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorConflictException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

const updateOriginEndpointOperation = () =>
  ({
    name: "UpdateOriginEndpoint",
    method: "PUT",
    path: "/channelGroup/:ChannelGroupName/channel/:ChannelName/originEndpoint/:OriginEndpointName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateOriginEndpointRequest.mapFields(
        pick(["ChannelName", "OriginEndpointName", "ChannelGroupName"]),
      ),
      headers: UpdateOriginEndpointRequest.mapFields(pick(["ETag"])).pipe(
        encodeKeys({
          ETag: "x-amzn-update-if-match",
        }),
      ),
      payload: UpdateOriginEndpointRequest.mapFields(
        pick([
          "MssManifests",
          "Description",
          "LowLatencyHlsManifests",
          "ContainerType",
          "ForceEndpointErrorConfiguration",
          "HlsManifests",
          "DashManifests",
          "Segment",
          "UriSeparator",
          "StreamNameOutputMode",
          "StartoverWindowSeconds",
        ]),
      ),
    },
    input: UpdateOriginEndpointRequest,
    output: UpdateOriginEndpointResponseContent,
    errors: [
      mediaPackageV2ErrorAccessDeniedException,
      mediaPackageV2ErrorConflictException,
      mediaPackageV2ErrorInternalServerException,
      mediaPackageV2ErrorResourceNotFoundException,
      mediaPackageV2ErrorServiceQuotaExceededException,
      mediaPackageV2ErrorThrottlingException,
      mediaPackageV2ErrorValidationException,
    ],
  }) as const;

/** Cancels an in-progress harvest job. Success means AWS accepted the request. */
export const makeCancelHarvestJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(cancelHarvestJobOperation()),
  );

/** Create a channel to start receiving content streams. The channel represents the input to MediaPackage for incoming live content from an encoder such as AWS Elemental MediaLive. The channel receives content, and after packaging it, outputs it through an origin endpoint to downstream devices (such as video players or CDNs) that request the content. You can create only one channel with each request. We recommend that you spread out channels between channel groups, such as putting redundant channels in the same AWS Region in different channel groups. */
export const makeCreateChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(createChannelOperation()),
  );

/** Create a channel group to group your channels and origin endpoints. A channel group is the top-level resource that consists of channels and origin endpoints that are associated with it and that provides predictable URLs for stream delivery. All channels and origin endpoints within the channel group are guaranteed to share the DNS. You can create only one channel group with each request. */
export const makeCreateChannelGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(createChannelGroupOperation()),
  );

/** Creates a new harvest job to export content from a MediaPackage v2 channel to an S3 bucket. */
export const makeCreateHarvestJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(createHarvestJobOperation()),
  );

/** The endpoint is attached to a channel, and represents the output of the live content. You can associate multiple endpoints to a single channel. Each endpoint gives players and downstream CDNs (such as Amazon CloudFront) access to the content for playback. Content can't be served from a channel until it has an endpoint. You can create only one endpoint with each request. */
export const makeCreateOriginEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(createOriginEndpointOperation()),
  );

/** Delete a channel to stop AWS Elemental MediaPackage from receiving further content. You must delete the channel's origin endpoints before you can delete the channel. Success means AWS accepted the request. */
export const makeDeleteChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(deleteChannelOperation()),
  );

/** Delete a channel group. You must delete the channel group's channels and origin endpoints before you can delete the channel group. If you delete a channel group, you'll lose access to the egress domain and will have to create a new channel group to replace it. Success means AWS accepted the request. */
export const makeDeleteChannelGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(deleteChannelGroupOperation()),
  );

/** Delete a channel policy. Success means AWS accepted the request. */
export const makeDeleteChannelPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(deleteChannelPolicyOperation()),
  );

/** Origin endpoints can serve content until they're deleted. Delete the endpoint if it should no longer respond to playback requests. You must delete all endpoints from a channel before you can delete the channel. Success means AWS accepted the request. */
export const makeDeleteOriginEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(deleteOriginEndpointOperation()),
  );

/** Delete an origin endpoint policy. Success means AWS accepted the request. */
export const makeDeleteOriginEndpointPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(
      deleteOriginEndpointPolicyOperation(),
    ),
  );

/** Retrieves the specified channel that's configured in AWS Elemental MediaPackage. */
export const makeGetChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(getChannelOperation()),
  );

/** Retrieves the specified channel group that's configured in AWS Elemental MediaPackage. */
export const makeGetChannelGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(getChannelGroupOperation()),
  );

/** Retrieves the specified channel policy that's configured in AWS Elemental MediaPackage. With policies, you can specify who has access to AWS resources and what actions they can perform on those resources. */
export const makeGetChannelPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(getChannelPolicyOperation()),
  );

/** Retrieves the details of a specific harvest job. */
export const makeGetHarvestJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(getHarvestJobOperation()),
  );

/** Retrieves the specified origin endpoint that's configured in AWS Elemental MediaPackage to obtain its playback URL and to view the packaging settings that it's currently using. */
export const makeGetOriginEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(getOriginEndpointOperation()),
  );

/** Retrieves the specified origin endpoint policy that's configured in AWS Elemental MediaPackage. */
export const makeGetOriginEndpointPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(
      getOriginEndpointPolicyOperation(),
    ),
  );

/** Retrieves all channel groups that are configured in Elemental MediaPackage. This call returns one page. Use listChannelGroupsPages to read subsequent pages. */
export const makeListChannelGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(listChannelGroupsOperation()),
  );

/** Retrieves all channels in a specific channel group that are configured in AWS Elemental MediaPackage. This call returns one page. Use listChannelsPages to read subsequent pages. */
export const makeListChannels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(listChannelsOperation()),
  );

/** Retrieves a list of harvest jobs that match the specified criteria. This call returns one page. Use listHarvestJobsPages to read subsequent pages. */
export const makeListHarvestJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(listHarvestJobsOperation()),
  );

/** Retrieves all origin endpoints in a specific channel that are configured in AWS Elemental MediaPackage. This call returns one page. Use listOriginEndpointsPages to read subsequent pages. */
export const makeListOriginEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(listOriginEndpointsOperation()),
  );

/** Lists the tags assigned to a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(listTagsForResourceOperation()),
  );

/** Attaches an IAM policy to the specified channel. With policies, you can specify who has access to AWS resources and what actions they can perform on those resources. You can attach only one policy with each request. Success means AWS accepted the request. */
export const makePutChannelPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(putChannelPolicyOperation()),
  );

/** Attaches an IAM policy to the specified origin endpoint. You can attach only one policy with each request. Success means AWS accepted the request. */
export const makePutOriginEndpointPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(
      putOriginEndpointPolicyOperation(),
    ),
  );

/** Resetting the channel can help to clear errors from misconfigurations in the encoder. A reset refreshes the ingest stream and removes previous content. */
export const makeResetChannelState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(resetChannelStateOperation()),
  );

/** Resetting the origin endpoint can help to resolve unexpected behavior and other content packaging issues. It also helps to preserve special events when you don't want the previous content to be available for viewing. A reset clears out all previous content from the origin endpoint. */
export const makeResetOriginEndpointState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(
      resetOriginEndpointStateOperation(),
    ),
  );

/** Assigns one of more tags (key-value pairs) to the specified MediaPackage resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(untagResourceOperation()),
  );

/** Update the specified channel. You can edit if MediaPackage sends ingest or egress access logs to the CloudWatch log group, if content will be encrypted, the description on a channel, and your channel's policy settings. You can't edit the name of the channel or CloudFront distribution details. */
export const makeUpdateChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(updateChannelOperation()),
  );

/** Update the specified channel group. You can edit the description on a channel group for easier identification later from the AWS Elemental MediaPackage console. You can't edit the name of the channel group. */
export const makeUpdateChannelGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(updateChannelGroupOperation()),
  );

/** Update the specified origin endpoint. Edit the packaging preferences on an endpoint to optimize the viewing experience. You can't edit the name of the endpoint. */
export const makeUpdateOriginEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(updateOriginEndpointOperation()),
  );

/** The makeMediaPackageV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMediaPackageV2Client = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(mediaPackageV2Service);
    const bindOperationPages = aws.bindOperationPages(mediaPackageV2Service);
    const listChannelGroupsOperationDefinition = listChannelGroupsOperation();
    const listChannelsOperationDefinition = listChannelsOperation();
    const listHarvestJobsOperationDefinition = listHarvestJobsOperation();
    const listOriginEndpointsOperationDefinition =
      listOriginEndpointsOperation();
    return {
      /** Cancels an in-progress harvest job. Success means AWS accepted the request. */
      cancelHarvestJob: bindOperation(cancelHarvestJobOperation()),
      /** Create a channel to start receiving content streams. The channel represents the input to MediaPackage for incoming live content from an encoder such as AWS Elemental MediaLive. The channel receives content, and after packaging it, outputs it through an origin endpoint to downstream devices (such as video players or CDNs) that request the content. You can create only one channel with each request. We recommend that you spread out channels between channel groups, such as putting redundant channels in the same AWS Region in different channel groups. */
      createChannel: bindOperation(createChannelOperation()),
      /** Create a channel group to group your channels and origin endpoints. A channel group is the top-level resource that consists of channels and origin endpoints that are associated with it and that provides predictable URLs for stream delivery. All channels and origin endpoints within the channel group are guaranteed to share the DNS. You can create only one channel group with each request. */
      createChannelGroup: bindOperation(createChannelGroupOperation()),
      /** Creates a new harvest job to export content from a MediaPackage v2 channel to an S3 bucket. */
      createHarvestJob: bindOperation(createHarvestJobOperation()),
      /** The endpoint is attached to a channel, and represents the output of the live content. You can associate multiple endpoints to a single channel. Each endpoint gives players and downstream CDNs (such as Amazon CloudFront) access to the content for playback. Content can't be served from a channel until it has an endpoint. You can create only one endpoint with each request. */
      createOriginEndpoint: bindOperation(createOriginEndpointOperation()),
      /** Delete a channel to stop AWS Elemental MediaPackage from receiving further content. You must delete the channel's origin endpoints before you can delete the channel. Success means AWS accepted the request. */
      deleteChannel: bindOperation(deleteChannelOperation()),
      /** Delete a channel group. You must delete the channel group's channels and origin endpoints before you can delete the channel group. If you delete a channel group, you'll lose access to the egress domain and will have to create a new channel group to replace it. Success means AWS accepted the request. */
      deleteChannelGroup: bindOperation(deleteChannelGroupOperation()),
      /** Delete a channel policy. Success means AWS accepted the request. */
      deleteChannelPolicy: bindOperation(deleteChannelPolicyOperation()),
      /** Origin endpoints can serve content until they're deleted. Delete the endpoint if it should no longer respond to playback requests. You must delete all endpoints from a channel before you can delete the channel. Success means AWS accepted the request. */
      deleteOriginEndpoint: bindOperation(deleteOriginEndpointOperation()),
      /** Delete an origin endpoint policy. Success means AWS accepted the request. */
      deleteOriginEndpointPolicy: bindOperation(
        deleteOriginEndpointPolicyOperation(),
      ),
      /** Retrieves the specified channel that's configured in AWS Elemental MediaPackage. */
      getChannel: bindOperation(getChannelOperation()),
      /** Retrieves the specified channel group that's configured in AWS Elemental MediaPackage. */
      getChannelGroup: bindOperation(getChannelGroupOperation()),
      /** Retrieves the specified channel policy that's configured in AWS Elemental MediaPackage. With policies, you can specify who has access to AWS resources and what actions they can perform on those resources. */
      getChannelPolicy: bindOperation(getChannelPolicyOperation()),
      /** Retrieves the details of a specific harvest job. */
      getHarvestJob: bindOperation(getHarvestJobOperation()),
      /** Retrieves the specified origin endpoint that's configured in AWS Elemental MediaPackage to obtain its playback URL and to view the packaging settings that it's currently using. */
      getOriginEndpoint: bindOperation(getOriginEndpointOperation()),
      /** Retrieves the specified origin endpoint policy that's configured in AWS Elemental MediaPackage. */
      getOriginEndpointPolicy: bindOperation(
        getOriginEndpointPolicyOperation(),
      ),
      /** Retrieves all channel groups that are configured in Elemental MediaPackage. This call returns one page. Use listChannelGroupsPages to read subsequent pages. */
      listChannelGroups: bindOperation(listChannelGroupsOperationDefinition),
      /** Retrieves all channels in a specific channel group that are configured in AWS Elemental MediaPackage. This call returns one page. Use listChannelsPages to read subsequent pages. */
      listChannels: bindOperation(listChannelsOperationDefinition),
      /** Retrieves a list of harvest jobs that match the specified criteria. This call returns one page. Use listHarvestJobsPages to read subsequent pages. */
      listHarvestJobs: bindOperation(listHarvestJobsOperationDefinition),
      /** Retrieves all origin endpoints in a specific channel that are configured in AWS Elemental MediaPackage. This call returns one page. Use listOriginEndpointsPages to read subsequent pages. */
      listOriginEndpoints: bindOperation(
        listOriginEndpointsOperationDefinition,
      ),
      /** Lists the tags assigned to a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Attaches an IAM policy to the specified channel. With policies, you can specify who has access to AWS resources and what actions they can perform on those resources. You can attach only one policy with each request. Success means AWS accepted the request. */
      putChannelPolicy: bindOperation(putChannelPolicyOperation()),
      /** Attaches an IAM policy to the specified origin endpoint. You can attach only one policy with each request. Success means AWS accepted the request. */
      putOriginEndpointPolicy: bindOperation(
        putOriginEndpointPolicyOperation(),
      ),
      /** Resetting the channel can help to clear errors from misconfigurations in the encoder. A reset refreshes the ingest stream and removes previous content. */
      resetChannelState: bindOperation(resetChannelStateOperation()),
      /** Resetting the origin endpoint can help to resolve unexpected behavior and other content packaging issues. It also helps to preserve special events when you don't want the previous content to be available for viewing. A reset clears out all previous content from the origin endpoint. */
      resetOriginEndpointState: bindOperation(
        resetOriginEndpointStateOperation(),
      ),
      /** Assigns one of more tags (key-value pairs) to the specified MediaPackage resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Update the specified channel. You can edit if MediaPackage sends ingest or egress access logs to the CloudWatch log group, if content will be encrypted, the description on a channel, and your channel's policy settings. You can't edit the name of the channel or CloudFront distribution details. */
      updateChannel: bindOperation(updateChannelOperation()),
      /** Update the specified channel group. You can edit the description on a channel group for easier identification later from the AWS Elemental MediaPackage console. You can't edit the name of the channel group. */
      updateChannelGroup: bindOperation(updateChannelGroupOperation()),
      /** Update the specified origin endpoint. Edit the packaging preferences on an endpoint to optimize the viewing experience. You can't edit the name of the endpoint. */
      updateOriginEndpoint: bindOperation(updateOriginEndpointOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelGroupsPages: bindOperationPages(
        listChannelGroupsOperationDefinition,
      ),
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
