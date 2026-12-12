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
  CancelHarvestJobRequest as Schemas_CancelHarvestJobRequest,
  ConflictException as Schemas_ConflictException,
  CreateChannelGroupRequest as Schemas_CreateChannelGroupRequest,
  CreateChannelGroupResponseContent as Schemas_CreateChannelGroupResponseContent,
  CreateChannelRequest as Schemas_CreateChannelRequest,
  CreateChannelResponseContent as Schemas_CreateChannelResponseContent,
  CreateHarvestJobRequest as Schemas_CreateHarvestJobRequest,
  CreateHarvestJobResponseContent as Schemas_CreateHarvestJobResponseContent,
  CreateOriginEndpointRequest as Schemas_CreateOriginEndpointRequest,
  CreateOriginEndpointResponseContent as Schemas_CreateOriginEndpointResponseContent,
  DeleteChannelGroupRequest as Schemas_DeleteChannelGroupRequest,
  DeleteChannelPolicyRequest as Schemas_DeleteChannelPolicyRequest,
  DeleteChannelRequest as Schemas_DeleteChannelRequest,
  DeleteOriginEndpointPolicyRequest as Schemas_DeleteOriginEndpointPolicyRequest,
  DeleteOriginEndpointRequest as Schemas_DeleteOriginEndpointRequest,
  GetChannelGroupRequest as Schemas_GetChannelGroupRequest,
  GetChannelGroupResponseContent as Schemas_GetChannelGroupResponseContent,
  GetChannelPolicyRequest as Schemas_GetChannelPolicyRequest,
  GetChannelPolicyResponseContent as Schemas_GetChannelPolicyResponseContent,
  GetChannelRequest as Schemas_GetChannelRequest,
  GetChannelResponseContent as Schemas_GetChannelResponseContent,
  GetHarvestJobRequest as Schemas_GetHarvestJobRequest,
  GetHarvestJobResponseContent as Schemas_GetHarvestJobResponseContent,
  GetOriginEndpointPolicyRequest as Schemas_GetOriginEndpointPolicyRequest,
  GetOriginEndpointPolicyResponseContent as Schemas_GetOriginEndpointPolicyResponseContent,
  GetOriginEndpointRequest as Schemas_GetOriginEndpointRequest,
  GetOriginEndpointResponseContent as Schemas_GetOriginEndpointResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListChannelGroupsRequest as Schemas_ListChannelGroupsRequest,
  ListChannelGroupsResponseContent as Schemas_ListChannelGroupsResponseContent,
  ListChannelsRequest as Schemas_ListChannelsRequest,
  ListChannelsResponseContent as Schemas_ListChannelsResponseContent,
  ListHarvestJobsRequest as Schemas_ListHarvestJobsRequest,
  ListHarvestJobsResponseContent as Schemas_ListHarvestJobsResponseContent,
  ListOriginEndpointsRequest as Schemas_ListOriginEndpointsRequest,
  ListOriginEndpointsResponseContent as Schemas_ListOriginEndpointsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PutChannelPolicyRequest as Schemas_PutChannelPolicyRequest,
  PutOriginEndpointPolicyRequest as Schemas_PutOriginEndpointPolicyRequest,
  ResetChannelStateRequest as Schemas_ResetChannelStateRequest,
  ResetChannelStateResponseContent as Schemas_ResetChannelStateResponseContent,
  ResetOriginEndpointStateRequest as Schemas_ResetOriginEndpointStateRequest,
  ResetOriginEndpointStateResponseContent as Schemas_ResetOriginEndpointStateResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateChannelGroupRequest as Schemas_UpdateChannelGroupRequest,
  UpdateChannelGroupResponseContent as Schemas_UpdateChannelGroupResponseContent,
  UpdateChannelRequest as Schemas_UpdateChannelRequest,
  UpdateChannelResponseContent as Schemas_UpdateChannelResponseContent,
  UpdateOriginEndpointRequest as Schemas_UpdateOriginEndpointRequest,
  UpdateOriginEndpointResponseContent as Schemas_UpdateOriginEndpointResponseContent,
  ValidationException as Schemas_ValidationException,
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
  schema: Schemas_AccessDeniedException,
};

const mediaPackageV2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const mediaPackageV2ErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const mediaPackageV2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const mediaPackageV2ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const mediaPackageV2ErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const mediaPackageV2ErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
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
      params: Schemas_CancelHarvestJobRequest.mapFields(
        FxStruct_pick([
          "HarvestJobName",
          "ChannelName",
          "OriginEndpointName",
          "ChannelGroupName",
        ]),
      ),
      headers: Schemas_CancelHarvestJobRequest.mapFields(
        FxStruct_pick(["ETag"]),
      ).pipe(
        FxSchema_encodeKeys({
          ETag: "x-amzn-update-if-match",
        }),
      ),
    },
    input: Schemas_CancelHarvestJobRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_CreateChannelRequest.mapFields(
        FxStruct_pick(["ChannelGroupName"]),
      ),
      headers: Schemas_CreateChannelRequest.mapFields(
        FxStruct_pick(["ClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ClientToken: "x-amzn-client-token",
        }),
      ),
      payload: Schemas_CreateChannelRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateChannelRequest,
    output: Schemas_CreateChannelResponseContent,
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
      headers: Schemas_CreateChannelGroupRequest.mapFields(
        FxStruct_pick(["ClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ClientToken: "x-amzn-client-token",
        }),
      ),
      payload: Schemas_CreateChannelGroupRequest.mapFields(
        FxStruct_pick(["Description", "ChannelGroupName", "tags"]),
      ),
    },
    input: Schemas_CreateChannelGroupRequest,
    output: Schemas_CreateChannelGroupResponseContent,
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
      params: Schemas_CreateHarvestJobRequest.mapFields(
        FxStruct_pick([
          "ChannelName",
          "OriginEndpointName",
          "ChannelGroupName",
        ]),
      ),
      headers: Schemas_CreateHarvestJobRequest.mapFields(
        FxStruct_pick(["ClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ClientToken: "x-amzn-client-token",
        }),
      ),
      payload: Schemas_CreateHarvestJobRequest.mapFields(
        FxStruct_pick([
          "Destination",
          "HarvestJobName",
          "Description",
          "ScheduleConfiguration",
          "HarvestedManifests",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateHarvestJobRequest,
    output: Schemas_CreateHarvestJobResponseContent,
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
      params: Schemas_CreateOriginEndpointRequest.mapFields(
        FxStruct_pick(["ChannelName", "ChannelGroupName"]),
      ),
      headers: Schemas_CreateOriginEndpointRequest.mapFields(
        FxStruct_pick(["ClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ClientToken: "x-amzn-client-token",
        }),
      ),
      payload: Schemas_CreateOriginEndpointRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateOriginEndpointRequest,
    output: Schemas_CreateOriginEndpointResponseContent,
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
      params: Schemas_DeleteChannelRequest.mapFields(
        FxStruct_pick(["ChannelName", "ChannelGroupName"]),
      ),
    },
    input: Schemas_DeleteChannelRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteChannelGroupRequest.mapFields(
        FxStruct_pick(["ChannelGroupName"]),
      ),
    },
    input: Schemas_DeleteChannelGroupRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteChannelPolicyRequest.mapFields(
        FxStruct_pick(["ChannelName", "ChannelGroupName"]),
      ),
    },
    input: Schemas_DeleteChannelPolicyRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteOriginEndpointRequest.mapFields(
        FxStruct_pick([
          "ChannelName",
          "OriginEndpointName",
          "ChannelGroupName",
        ]),
      ),
    },
    input: Schemas_DeleteOriginEndpointRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteOriginEndpointPolicyRequest.mapFields(
        FxStruct_pick([
          "ChannelName",
          "OriginEndpointName",
          "ChannelGroupName",
        ]),
      ),
    },
    input: Schemas_DeleteOriginEndpointPolicyRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_GetChannelRequest.mapFields(
        FxStruct_pick(["ChannelName", "ChannelGroupName"]),
      ),
    },
    input: Schemas_GetChannelRequest,
    output: Schemas_GetChannelResponseContent,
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
      params: Schemas_GetChannelGroupRequest.mapFields(
        FxStruct_pick(["ChannelGroupName"]),
      ),
    },
    input: Schemas_GetChannelGroupRequest,
    output: Schemas_GetChannelGroupResponseContent,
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
      params: Schemas_GetChannelPolicyRequest.mapFields(
        FxStruct_pick(["ChannelName", "ChannelGroupName"]),
      ),
    },
    input: Schemas_GetChannelPolicyRequest,
    output: Schemas_GetChannelPolicyResponseContent,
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
      params: Schemas_GetHarvestJobRequest.mapFields(
        FxStruct_pick([
          "HarvestJobName",
          "ChannelName",
          "OriginEndpointName",
          "ChannelGroupName",
        ]),
      ),
    },
    input: Schemas_GetHarvestJobRequest,
    output: Schemas_GetHarvestJobResponseContent,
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
      params: Schemas_GetOriginEndpointRequest.mapFields(
        FxStruct_pick([
          "ChannelName",
          "OriginEndpointName",
          "ChannelGroupName",
        ]),
      ),
    },
    input: Schemas_GetOriginEndpointRequest,
    output: Schemas_GetOriginEndpointResponseContent,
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
      params: Schemas_GetOriginEndpointPolicyRequest.mapFields(
        FxStruct_pick([
          "ChannelName",
          "OriginEndpointName",
          "ChannelGroupName",
        ]),
      ),
    },
    input: Schemas_GetOriginEndpointPolicyRequest,
    output: Schemas_GetOriginEndpointPolicyResponseContent,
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
      query: Schemas_ListChannelGroupsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListChannelGroupsRequest,
    output: Schemas_ListChannelGroupsResponseContent,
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
      params: Schemas_ListChannelsRequest.mapFields(
        FxStruct_pick(["ChannelGroupName"]),
      ),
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
      params: Schemas_ListHarvestJobsRequest.mapFields(
        FxStruct_pick(["ChannelGroupName"]),
      ),
      query: Schemas_ListHarvestJobsRequest.mapFields(
        FxStruct_pick([
          "Status",
          "ChannelName",
          "NextToken",
          "MaxResults",
          "OriginEndpointName",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          Status: "includeStatus",
          ChannelName: "channelName",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          OriginEndpointName: "originEndpointName",
        }),
      ),
    },
    input: Schemas_ListHarvestJobsRequest,
    output: Schemas_ListHarvestJobsResponseContent,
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
      params: Schemas_ListOriginEndpointsRequest.mapFields(
        FxStruct_pick(["ChannelName", "ChannelGroupName"]),
      ),
      query: Schemas_ListOriginEndpointsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListOriginEndpointsRequest,
    output: Schemas_ListOriginEndpointsResponseContent,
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
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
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
      params: Schemas_PutChannelPolicyRequest.mapFields(
        FxStruct_pick(["ChannelName", "ChannelGroupName"]),
      ),
      payload: Schemas_PutChannelPolicyRequest.mapFields(
        FxStruct_pick(["Policy"]),
      ),
    },
    input: Schemas_PutChannelPolicyRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_PutOriginEndpointPolicyRequest.mapFields(
        FxStruct_pick([
          "ChannelName",
          "OriginEndpointName",
          "ChannelGroupName",
        ]),
      ),
      payload: Schemas_PutOriginEndpointPolicyRequest.mapFields(
        FxStruct_pick(["Policy", "CdnAuthConfiguration"]),
      ),
    },
    input: Schemas_PutOriginEndpointPolicyRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_ResetChannelStateRequest.mapFields(
        FxStruct_pick(["ChannelName", "ChannelGroupName"]),
      ),
    },
    input: Schemas_ResetChannelStateRequest,
    output: Schemas_ResetChannelStateResponseContent,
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
      params: Schemas_ResetOriginEndpointStateRequest.mapFields(
        FxStruct_pick([
          "ChannelName",
          "OriginEndpointName",
          "ChannelGroupName",
        ]),
      ),
    },
    input: Schemas_ResetOriginEndpointStateRequest,
    output: Schemas_ResetOriginEndpointStateResponseContent,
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
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_UpdateChannelRequest.mapFields(
        FxStruct_pick(["ChannelName", "ChannelGroupName"]),
      ),
      headers: Schemas_UpdateChannelRequest.mapFields(
        FxStruct_pick(["ETag"]),
      ).pipe(
        FxSchema_encodeKeys({
          ETag: "x-amzn-update-if-match",
        }),
      ),
      payload: Schemas_UpdateChannelRequest.mapFields(
        FxStruct_pick([
          "InputSwitchConfiguration",
          "Description",
          "MultiviewConfiguration",
          "OutputHeaderConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateChannelRequest,
    output: Schemas_UpdateChannelResponseContent,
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
      params: Schemas_UpdateChannelGroupRequest.mapFields(
        FxStruct_pick(["ChannelGroupName"]),
      ),
      headers: Schemas_UpdateChannelGroupRequest.mapFields(
        FxStruct_pick(["ETag"]),
      ).pipe(
        FxSchema_encodeKeys({
          ETag: "x-amzn-update-if-match",
        }),
      ),
      payload: Schemas_UpdateChannelGroupRequest.mapFields(
        FxStruct_pick(["Description"]),
      ),
    },
    input: Schemas_UpdateChannelGroupRequest,
    output: Schemas_UpdateChannelGroupResponseContent,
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
      params: Schemas_UpdateOriginEndpointRequest.mapFields(
        FxStruct_pick([
          "ChannelName",
          "OriginEndpointName",
          "ChannelGroupName",
        ]),
      ),
      headers: Schemas_UpdateOriginEndpointRequest.mapFields(
        FxStruct_pick(["ETag"]),
      ).pipe(
        FxSchema_encodeKeys({
          ETag: "x-amzn-update-if-match",
        }),
      ),
      payload: Schemas_UpdateOriginEndpointRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateOriginEndpointRequest,
    output: Schemas_UpdateOriginEndpointResponseContent,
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
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(cancelHarvestJobOperation()),
  );

/** Create a channel to start receiving content streams. The channel represents the input to MediaPackage for incoming live content from an encoder such as AWS Elemental MediaLive. The channel receives content, and after packaging it, outputs it through an origin endpoint to downstream devices (such as video players or CDNs) that request the content. You can create only one channel with each request. We recommend that you spread out channels between channel groups, such as putting redundant channels in the same AWS Region in different channel groups. */
export const makeCreateChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(createChannelOperation()),
  );

/** Create a channel group to group your channels and origin endpoints. A channel group is the top-level resource that consists of channels and origin endpoints that are associated with it and that provides predictable URLs for stream delivery. All channels and origin endpoints within the channel group are guaranteed to share the DNS. You can create only one channel group with each request. */
export const makeCreateChannelGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(createChannelGroupOperation()),
  );

/** Creates a new harvest job to export content from a MediaPackage v2 channel to an S3 bucket. */
export const makeCreateHarvestJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(createHarvestJobOperation()),
  );

/** The endpoint is attached to a channel, and represents the output of the live content. You can associate multiple endpoints to a single channel. Each endpoint gives players and downstream CDNs (such as Amazon CloudFront) access to the content for playback. Content can't be served from a channel until it has an endpoint. You can create only one endpoint with each request. */
export const makeCreateOriginEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(createOriginEndpointOperation()),
  );

/** Delete a channel to stop AWS Elemental MediaPackage from receiving further content. You must delete the channel's origin endpoints before you can delete the channel. Success means AWS accepted the request. */
export const makeDeleteChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(deleteChannelOperation()),
  );

/** Delete a channel group. You must delete the channel group's channels and origin endpoints before you can delete the channel group. If you delete a channel group, you'll lose access to the egress domain and will have to create a new channel group to replace it. Success means AWS accepted the request. */
export const makeDeleteChannelGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(deleteChannelGroupOperation()),
  );

/** Delete a channel policy. Success means AWS accepted the request. */
export const makeDeleteChannelPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(deleteChannelPolicyOperation()),
  );

/** Origin endpoints can serve content until they're deleted. Delete the endpoint if it should no longer respond to playback requests. You must delete all endpoints from a channel before you can delete the channel. Success means AWS accepted the request. */
export const makeDeleteOriginEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(deleteOriginEndpointOperation()),
  );

/** Delete an origin endpoint policy. Success means AWS accepted the request. */
export const makeDeleteOriginEndpointPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(
      deleteOriginEndpointPolicyOperation(),
    ),
  );

/** Retrieves the specified channel that's configured in AWS Elemental MediaPackage. */
export const makeGetChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(getChannelOperation()),
  );

/** Retrieves the specified channel group that's configured in AWS Elemental MediaPackage. */
export const makeGetChannelGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(getChannelGroupOperation()),
  );

/** Retrieves the specified channel policy that's configured in AWS Elemental MediaPackage. With policies, you can specify who has access to AWS resources and what actions they can perform on those resources. */
export const makeGetChannelPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(getChannelPolicyOperation()),
  );

/** Retrieves the details of a specific harvest job. */
export const makeGetHarvestJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(getHarvestJobOperation()),
  );

/** Retrieves the specified origin endpoint that's configured in AWS Elemental MediaPackage to obtain its playback URL and to view the packaging settings that it's currently using. */
export const makeGetOriginEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(getOriginEndpointOperation()),
  );

/** Retrieves the specified origin endpoint policy that's configured in AWS Elemental MediaPackage. */
export const makeGetOriginEndpointPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(
      getOriginEndpointPolicyOperation(),
    ),
  );

/** Retrieves all channel groups that are configured in Elemental MediaPackage. This call returns one page. Use listChannelGroupsPages to read subsequent pages. */
export const makeListChannelGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(listChannelGroupsOperation()),
  );

/** Retrieves all channels in a specific channel group that are configured in AWS Elemental MediaPackage. This call returns one page. Use listChannelsPages to read subsequent pages. */
export const makeListChannels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(listChannelsOperation()),
  );

/** Retrieves a list of harvest jobs that match the specified criteria. This call returns one page. Use listHarvestJobsPages to read subsequent pages. */
export const makeListHarvestJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(listHarvestJobsOperation()),
  );

/** Retrieves all origin endpoints in a specific channel that are configured in AWS Elemental MediaPackage. This call returns one page. Use listOriginEndpointsPages to read subsequent pages. */
export const makeListOriginEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(listOriginEndpointsOperation()),
  );

/** Lists the tags assigned to a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(listTagsForResourceOperation()),
  );

/** Attaches an IAM policy to the specified channel. With policies, you can specify who has access to AWS resources and what actions they can perform on those resources. You can attach only one policy with each request. Success means AWS accepted the request. */
export const makePutChannelPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(putChannelPolicyOperation()),
  );

/** Attaches an IAM policy to the specified origin endpoint. You can attach only one policy with each request. Success means AWS accepted the request. */
export const makePutOriginEndpointPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(
      putOriginEndpointPolicyOperation(),
    ),
  );

/** Resetting the channel can help to clear errors from misconfigurations in the encoder. A reset refreshes the ingest stream and removes previous content. */
export const makeResetChannelState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(resetChannelStateOperation()),
  );

/** Resetting the origin endpoint can help to resolve unexpected behavior and other content packaging issues. It also helps to preserve special events when you don't want the previous content to be available for viewing. A reset clears out all previous content from the origin endpoint. */
export const makeResetOriginEndpointState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(
      resetOriginEndpointStateOperation(),
    ),
  );

/** Assigns one of more tags (key-value pairs) to the specified MediaPackage resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(untagResourceOperation()),
  );

/** Update the specified channel. You can edit if MediaPackage sends ingest or egress access logs to the CloudWatch log group, if content will be encrypted, the description on a channel, and your channel's policy settings. You can't edit the name of the channel or CloudFront distribution details. */
export const makeUpdateChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(updateChannelOperation()),
  );

/** Update the specified channel group. You can edit the description on a channel group for easier identification later from the AWS Elemental MediaPackage console. You can't edit the name of the channel group. */
export const makeUpdateChannelGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(updateChannelGroupOperation()),
  );

/** Update the specified origin endpoint. Edit the packaging preferences on an endpoint to optimize the viewing experience. You can't edit the name of the endpoint. */
export const makeUpdateOriginEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaPackageV2Service)(updateOriginEndpointOperation()),
  );

/** The makeMediaPackageV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMediaPackageV2Client = /* @__PURE__ */ FxEffect_map(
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
