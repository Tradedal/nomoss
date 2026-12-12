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
  AssociateChannelFlowRequest as Schemas_AssociateChannelFlowRequest,
  BadRequestException as Schemas_BadRequestException,
  BatchCreateChannelMembershipRequest as Schemas_BatchCreateChannelMembershipRequest,
  BatchCreateChannelMembershipResponseContent as Schemas_BatchCreateChannelMembershipResponseContent,
  ChannelFlowCallbackRequest as Schemas_ChannelFlowCallbackRequest,
  ChannelFlowCallbackResponseContent as Schemas_ChannelFlowCallbackResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateChannelBanRequest as Schemas_CreateChannelBanRequest,
  CreateChannelBanResponseContent as Schemas_CreateChannelBanResponseContent,
  CreateChannelFlowRequest as Schemas_CreateChannelFlowRequest,
  CreateChannelFlowResponseContent as Schemas_CreateChannelFlowResponseContent,
  CreateChannelMembershipRequest as Schemas_CreateChannelMembershipRequest,
  CreateChannelMembershipResponseContent as Schemas_CreateChannelMembershipResponseContent,
  CreateChannelModeratorRequest as Schemas_CreateChannelModeratorRequest,
  CreateChannelModeratorResponseContent as Schemas_CreateChannelModeratorResponseContent,
  CreateChannelRequest as Schemas_CreateChannelRequest,
  CreateChannelResponseContent as Schemas_CreateChannelResponseContent,
  DeleteChannelBanRequest as Schemas_DeleteChannelBanRequest,
  DeleteChannelFlowRequest as Schemas_DeleteChannelFlowRequest,
  DeleteChannelMembershipRequest as Schemas_DeleteChannelMembershipRequest,
  DeleteChannelMessageRequest as Schemas_DeleteChannelMessageRequest,
  DeleteChannelModeratorRequest as Schemas_DeleteChannelModeratorRequest,
  DeleteChannelRequest as Schemas_DeleteChannelRequest,
  DeleteMessagingStreamingConfigurationsRequest as Schemas_DeleteMessagingStreamingConfigurationsRequest,
  DescribeChannelBanRequest as Schemas_DescribeChannelBanRequest,
  DescribeChannelBanResponseContent as Schemas_DescribeChannelBanResponseContent,
  DescribeChannelFlowRequest as Schemas_DescribeChannelFlowRequest,
  DescribeChannelFlowResponseContent as Schemas_DescribeChannelFlowResponseContent,
  DescribeChannelMembershipForAppInstanceUserRequest as Schemas_DescribeChannelMembershipForAppInstanceUserRequest,
  DescribeChannelMembershipForAppInstanceUserResponseContent as Schemas_DescribeChannelMembershipForAppInstanceUserResponseContent,
  DescribeChannelMembershipRequest as Schemas_DescribeChannelMembershipRequest,
  DescribeChannelMembershipResponseContent as Schemas_DescribeChannelMembershipResponseContent,
  DescribeChannelModeratedByAppInstanceUserRequest as Schemas_DescribeChannelModeratedByAppInstanceUserRequest,
  DescribeChannelModeratedByAppInstanceUserResponseContent as Schemas_DescribeChannelModeratedByAppInstanceUserResponseContent,
  DescribeChannelModeratorRequest as Schemas_DescribeChannelModeratorRequest,
  DescribeChannelModeratorResponseContent as Schemas_DescribeChannelModeratorResponseContent,
  DescribeChannelRequest as Schemas_DescribeChannelRequest,
  DescribeChannelResponseContent as Schemas_DescribeChannelResponseContent,
  DisassociateChannelFlowRequest as Schemas_DisassociateChannelFlowRequest,
  ForbiddenException as Schemas_ForbiddenException,
  GetChannelMembershipPreferencesRequest as Schemas_GetChannelMembershipPreferencesRequest,
  GetChannelMembershipPreferencesResponseContent as Schemas_GetChannelMembershipPreferencesResponseContent,
  GetChannelMessageRequest as Schemas_GetChannelMessageRequest,
  GetChannelMessageResponseContent as Schemas_GetChannelMessageResponseContent,
  GetChannelMessageStatusRequest as Schemas_GetChannelMessageStatusRequest,
  GetChannelMessageStatusResponseContent as Schemas_GetChannelMessageStatusResponseContent,
  GetMessagingSessionEndpointRequest as Schemas_GetMessagingSessionEndpointRequest,
  GetMessagingSessionEndpointResponseContent as Schemas_GetMessagingSessionEndpointResponseContent,
  GetMessagingStreamingConfigurationsRequest as Schemas_GetMessagingStreamingConfigurationsRequest,
  GetMessagingStreamingConfigurationsResponseContent as Schemas_GetMessagingStreamingConfigurationsResponseContent,
  ListChannelBansRequest as Schemas_ListChannelBansRequest,
  ListChannelBansResponseContent as Schemas_ListChannelBansResponseContent,
  ListChannelFlowsRequest as Schemas_ListChannelFlowsRequest,
  ListChannelFlowsResponseContent as Schemas_ListChannelFlowsResponseContent,
  ListChannelMembershipsForAppInstanceUserRequest as Schemas_ListChannelMembershipsForAppInstanceUserRequest,
  ListChannelMembershipsForAppInstanceUserResponseContent as Schemas_ListChannelMembershipsForAppInstanceUserResponseContent,
  ListChannelMembershipsRequest as Schemas_ListChannelMembershipsRequest,
  ListChannelMembershipsResponseContent as Schemas_ListChannelMembershipsResponseContent,
  ListChannelMessagesRequest as Schemas_ListChannelMessagesRequest,
  ListChannelMessagesResponseContent as Schemas_ListChannelMessagesResponseContent,
  ListChannelModeratorsRequest as Schemas_ListChannelModeratorsRequest,
  ListChannelModeratorsResponseContent as Schemas_ListChannelModeratorsResponseContent,
  ListChannelsAssociatedWithChannelFlowRequest as Schemas_ListChannelsAssociatedWithChannelFlowRequest,
  ListChannelsAssociatedWithChannelFlowResponseContent as Schemas_ListChannelsAssociatedWithChannelFlowResponseContent,
  ListChannelsModeratedByAppInstanceUserRequest as Schemas_ListChannelsModeratedByAppInstanceUserRequest,
  ListChannelsModeratedByAppInstanceUserResponseContent as Schemas_ListChannelsModeratedByAppInstanceUserResponseContent,
  ListChannelsRequest as Schemas_ListChannelsRequest,
  ListChannelsResponseContent as Schemas_ListChannelsResponseContent,
  ListSubChannelsRequest as Schemas_ListSubChannelsRequest,
  ListSubChannelsResponseContent as Schemas_ListSubChannelsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  NotFoundException as Schemas_NotFoundException,
  PutChannelExpirationSettingsRequest as Schemas_PutChannelExpirationSettingsRequest,
  PutChannelExpirationSettingsResponseContent as Schemas_PutChannelExpirationSettingsResponseContent,
  PutChannelMembershipPreferencesRequest as Schemas_PutChannelMembershipPreferencesRequest,
  PutChannelMembershipPreferencesResponseContent as Schemas_PutChannelMembershipPreferencesResponseContent,
  PutMessagingStreamingConfigurationsRequest as Schemas_PutMessagingStreamingConfigurationsRequest,
  PutMessagingStreamingConfigurationsResponseContent as Schemas_PutMessagingStreamingConfigurationsResponseContent,
  RedactChannelMessageRequest as Schemas_RedactChannelMessageRequest,
  RedactChannelMessageResponseContent as Schemas_RedactChannelMessageResponseContent,
  ResourceLimitExceededException as Schemas_ResourceLimitExceededException,
  SearchChannelsRequest as Schemas_SearchChannelsRequest,
  SearchChannelsResponseContent as Schemas_SearchChannelsResponseContent,
  SendChannelMessageRequest as Schemas_SendChannelMessageRequest,
  SendChannelMessageResponseContent as Schemas_SendChannelMessageResponseContent,
  ServiceFailureException as Schemas_ServiceFailureException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottledClientException as Schemas_ThrottledClientException,
  UnauthorizedClientException as Schemas_UnauthorizedClientException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateChannelFlowRequest as Schemas_UpdateChannelFlowRequest,
  UpdateChannelFlowResponseContent as Schemas_UpdateChannelFlowResponseContent,
  UpdateChannelMessageRequest as Schemas_UpdateChannelMessageRequest,
  UpdateChannelMessageResponseContent as Schemas_UpdateChannelMessageResponseContent,
  UpdateChannelReadMarkerRequest as Schemas_UpdateChannelReadMarkerRequest,
  UpdateChannelReadMarkerResponseContent as Schemas_UpdateChannelReadMarkerResponseContent,
  UpdateChannelRequest as Schemas_UpdateChannelRequest,
  UpdateChannelResponseContent as Schemas_UpdateChannelResponseContent,
} from "./schemas.js";

export const chimeSdkMessagingService: AwsServiceDefinition = {
  service: "com.amazonaws.chimesdkmessaging#ChimeMessagingService",
  version: "2021-05-15",
  protocol: "restJson1",
  signingName: "chime",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://messaging-chime.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://messaging-chime.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://messaging-chime.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://messaging-chime.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://messaging-chime.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://messaging-chime.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://messaging-chime-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://messaging-chime-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://messaging-chime-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://messaging-chime-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://messaging-chime-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://messaging-chime-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://messaging-chime.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://messaging-chime.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://messaging-chime.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://messaging-chime.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://messaging-chime.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://messaging-chime.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://messaging-chime-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://messaging-chime-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://messaging-chime-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://messaging-chime-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://messaging-chime-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://messaging-chime-fips.{region}.api.amazonwebservices.eu",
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

const chimeSdkMessagingErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const chimeSdkMessagingErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const chimeSdkMessagingErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const chimeSdkMessagingErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const chimeSdkMessagingErrorServiceFailureException = {
  name: "ServiceFailureException",
  retryable: null,
  schema: Schemas_ServiceFailureException,
};

const chimeSdkMessagingErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const chimeSdkMessagingErrorThrottledClientException = {
  name: "ThrottledClientException",
  retryable: null,
  schema: Schemas_ThrottledClientException,
};

const chimeSdkMessagingErrorUnauthorizedClientException = {
  name: "UnauthorizedClientException",
  retryable: null,
  schema: Schemas_UnauthorizedClientException,
};

const chimeSdkMessagingErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  retryable: null,
  schema: Schemas_ResourceLimitExceededException,
};

const associateChannelFlowOperation = () =>
  ({
    name: "AssociateChannelFlow",
    method: "PUT",
    path: "/channels/:ChannelArn/channel-flow",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateChannelFlowRequest.mapFields(
        FxStruct_pick(["ChannelArn"]),
      ),
      headers: Schemas_AssociateChannelFlowRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
      payload: Schemas_AssociateChannelFlowRequest.mapFields(
        FxStruct_pick(["ChannelFlowArn"]),
      ),
    },
    input: Schemas_AssociateChannelFlowRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorNotFoundException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const batchCreateChannelMembershipOperation = () =>
  ({
    name: "BatchCreateChannelMembership",
    method: "POST",
    path: "/channels/:ChannelArn/memberships?operation=batch-create",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchCreateChannelMembershipRequest.mapFields(
        FxStruct_pick(["ChannelArn"]),
      ),
      headers: Schemas_BatchCreateChannelMembershipRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
      payload: Schemas_BatchCreateChannelMembershipRequest.mapFields(
        FxStruct_pick(["SubChannelId", "Type", "MemberArns"]),
      ),
    },
    input: Schemas_BatchCreateChannelMembershipRequest,
    output: Schemas_BatchCreateChannelMembershipResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorNotFoundException,
      chimeSdkMessagingErrorResourceLimitExceededException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const channelFlowCallbackOperation = () =>
  ({
    name: "ChannelFlowCallback",
    method: "POST",
    path: "/channels/:ChannelArn?operation=channel-flow-callback",
    idempotencyTokens: ["CallbackId"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ChannelFlowCallbackRequest.mapFields(
        FxStruct_pick(["ChannelArn"]),
      ),
      payload: Schemas_ChannelFlowCallbackRequest.mapFields(
        FxStruct_pick(["CallbackId", "DeleteResource", "ChannelMessage"]),
      ),
    },
    input: Schemas_ChannelFlowCallbackRequest,
    output: Schemas_ChannelFlowCallbackResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const createChannelOperation = () =>
  ({
    name: "CreateChannel",
    method: "POST",
    path: "/channels",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      headers: Schemas_CreateChannelRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
      payload: Schemas_CreateChannelRequest.mapFields(
        FxStruct_pick([
          "ExpirationSettings",
          "Mode",
          "Metadata",
          "MemberArns",
          "ChannelId",
          "Name",
          "Privacy",
          "ClientRequestToken",
          "ElasticChannelConfiguration",
          "ModeratorArns",
          "AppInstanceArn",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateChannelRequest,
    output: Schemas_CreateChannelResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorResourceLimitExceededException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const createChannelBanOperation = () =>
  ({
    name: "CreateChannelBan",
    method: "POST",
    path: "/channels/:ChannelArn/bans",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateChannelBanRequest.mapFields(
        FxStruct_pick(["ChannelArn"]),
      ),
      headers: Schemas_CreateChannelBanRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
      payload: Schemas_CreateChannelBanRequest.mapFields(
        FxStruct_pick(["MemberArn"]),
      ),
    },
    input: Schemas_CreateChannelBanRequest,
    output: Schemas_CreateChannelBanResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorResourceLimitExceededException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const createChannelFlowOperation = () =>
  ({
    name: "CreateChannelFlow",
    method: "POST",
    path: "/channel-flows",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateChannelFlowRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "AppInstanceArn",
          "Processors",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateChannelFlowRequest,
    output: Schemas_CreateChannelFlowResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorResourceLimitExceededException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const createChannelMembershipOperation = () =>
  ({
    name: "CreateChannelMembership",
    method: "POST",
    path: "/channels/:ChannelArn/memberships",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateChannelMembershipRequest.mapFields(
        FxStruct_pick(["ChannelArn"]),
      ),
      headers: Schemas_CreateChannelMembershipRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
      payload: Schemas_CreateChannelMembershipRequest.mapFields(
        FxStruct_pick(["SubChannelId", "MemberArn", "Type"]),
      ),
    },
    input: Schemas_CreateChannelMembershipRequest,
    output: Schemas_CreateChannelMembershipResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorNotFoundException,
      chimeSdkMessagingErrorResourceLimitExceededException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const createChannelModeratorOperation = () =>
  ({
    name: "CreateChannelModerator",
    method: "POST",
    path: "/channels/:ChannelArn/moderators",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateChannelModeratorRequest.mapFields(
        FxStruct_pick(["ChannelArn"]),
      ),
      headers: Schemas_CreateChannelModeratorRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
      payload: Schemas_CreateChannelModeratorRequest.mapFields(
        FxStruct_pick(["ChannelModeratorArn"]),
      ),
    },
    input: Schemas_CreateChannelModeratorRequest,
    output: Schemas_CreateChannelModeratorResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorResourceLimitExceededException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteChannelOperation = () =>
  ({
    name: "DeleteChannel",
    method: "DELETE",
    path: "/channels/:ChannelArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteChannelRequest.mapFields(
        FxStruct_pick(["ChannelArn"]),
      ),
      headers: Schemas_DeleteChannelRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_DeleteChannelRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteChannelBanOperation = () =>
  ({
    name: "DeleteChannelBan",
    method: "DELETE",
    path: "/channels/:ChannelArn/bans/:MemberArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteChannelBanRequest.mapFields(
        FxStruct_pick(["ChannelArn", "MemberArn"]),
      ),
      headers: Schemas_DeleteChannelBanRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_DeleteChannelBanRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteChannelFlowOperation = () =>
  ({
    name: "DeleteChannelFlow",
    method: "DELETE",
    path: "/channel-flows/:ChannelFlowArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteChannelFlowRequest.mapFields(
        FxStruct_pick(["ChannelFlowArn"]),
      ),
    },
    input: Schemas_DeleteChannelFlowRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteChannelMembershipOperation = () =>
  ({
    name: "DeleteChannelMembership",
    method: "DELETE",
    path: "/channels/:ChannelArn/memberships/:MemberArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteChannelMembershipRequest.mapFields(
        FxStruct_pick(["ChannelArn", "MemberArn"]),
      ),
      query: Schemas_DeleteChannelMembershipRequest.mapFields(
        FxStruct_pick(["SubChannelId"]),
      ).pipe(
        FxSchema_encodeKeys({
          SubChannelId: "sub-channel-id",
        }),
      ),
      headers: Schemas_DeleteChannelMembershipRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_DeleteChannelMembershipRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteChannelMessageOperation = () =>
  ({
    name: "DeleteChannelMessage",
    method: "DELETE",
    path: "/channels/:ChannelArn/messages/:MessageId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteChannelMessageRequest.mapFields(
        FxStruct_pick(["ChannelArn", "MessageId"]),
      ),
      query: Schemas_DeleteChannelMessageRequest.mapFields(
        FxStruct_pick(["SubChannelId"]),
      ).pipe(
        FxSchema_encodeKeys({
          SubChannelId: "sub-channel-id",
        }),
      ),
      headers: Schemas_DeleteChannelMessageRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_DeleteChannelMessageRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteChannelModeratorOperation = () =>
  ({
    name: "DeleteChannelModerator",
    method: "DELETE",
    path: "/channels/:ChannelArn/moderators/:ChannelModeratorArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteChannelModeratorRequest.mapFields(
        FxStruct_pick(["ChannelArn", "ChannelModeratorArn"]),
      ),
      headers: Schemas_DeleteChannelModeratorRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_DeleteChannelModeratorRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteMessagingStreamingConfigurationsOperation = () =>
  ({
    name: "DeleteMessagingStreamingConfigurations",
    method: "DELETE",
    path: "/app-instances/:AppInstanceArn/streaming-configurations",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteMessagingStreamingConfigurationsRequest.mapFields(
        FxStruct_pick(["AppInstanceArn"]),
      ),
    },
    input: Schemas_DeleteMessagingStreamingConfigurationsRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const describeChannelOperation = () =>
  ({
    name: "DescribeChannel",
    method: "GET",
    path: "/channels/:ChannelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeChannelRequest.mapFields(
        FxStruct_pick(["ChannelArn"]),
      ),
      headers: Schemas_DescribeChannelRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_DescribeChannelRequest,
    output: Schemas_DescribeChannelResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const describeChannelBanOperation = () =>
  ({
    name: "DescribeChannelBan",
    method: "GET",
    path: "/channels/:ChannelArn/bans/:MemberArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeChannelBanRequest.mapFields(
        FxStruct_pick(["ChannelArn", "MemberArn"]),
      ),
      headers: Schemas_DescribeChannelBanRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_DescribeChannelBanRequest,
    output: Schemas_DescribeChannelBanResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorNotFoundException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const describeChannelFlowOperation = () =>
  ({
    name: "DescribeChannelFlow",
    method: "GET",
    path: "/channel-flows/:ChannelFlowArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeChannelFlowRequest.mapFields(
        FxStruct_pick(["ChannelFlowArn"]),
      ),
    },
    input: Schemas_DescribeChannelFlowRequest,
    output: Schemas_DescribeChannelFlowResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const describeChannelMembershipOperation = () =>
  ({
    name: "DescribeChannelMembership",
    method: "GET",
    path: "/channels/:ChannelArn/memberships/:MemberArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeChannelMembershipRequest.mapFields(
        FxStruct_pick(["ChannelArn", "MemberArn"]),
      ),
      query: Schemas_DescribeChannelMembershipRequest.mapFields(
        FxStruct_pick(["SubChannelId"]),
      ).pipe(
        FxSchema_encodeKeys({
          SubChannelId: "sub-channel-id",
        }),
      ),
      headers: Schemas_DescribeChannelMembershipRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_DescribeChannelMembershipRequest,
    output: Schemas_DescribeChannelMembershipResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorNotFoundException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const describeChannelMembershipForAppInstanceUserOperation = () =>
  ({
    name: "DescribeChannelMembershipForAppInstanceUser",
    method: "GET",
    path: "/channels/:ChannelArn?scope=app-instance-user-membership",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_DescribeChannelMembershipForAppInstanceUserRequest.mapFields(
          FxStruct_pick(["ChannelArn"]),
        ),
      query:
        Schemas_DescribeChannelMembershipForAppInstanceUserRequest.mapFields(
          FxStruct_pick(["AppInstanceUserArn"]),
        ).pipe(
          FxSchema_encodeKeys({
            AppInstanceUserArn: "app-instance-user-arn",
          }),
        ),
      headers:
        Schemas_DescribeChannelMembershipForAppInstanceUserRequest.mapFields(
          FxStruct_pick(["ChimeBearer"]),
        ).pipe(
          FxSchema_encodeKeys({
            ChimeBearer: "x-amz-chime-bearer",
          }),
        ),
    },
    input: Schemas_DescribeChannelMembershipForAppInstanceUserRequest,
    output: Schemas_DescribeChannelMembershipForAppInstanceUserResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const describeChannelModeratedByAppInstanceUserOperation = () =>
  ({
    name: "DescribeChannelModeratedByAppInstanceUser",
    method: "GET",
    path: "/channels/:ChannelArn?scope=app-instance-user-moderated-channel",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_DescribeChannelModeratedByAppInstanceUserRequest.mapFields(
          FxStruct_pick(["ChannelArn"]),
        ),
      query: Schemas_DescribeChannelModeratedByAppInstanceUserRequest.mapFields(
        FxStruct_pick(["AppInstanceUserArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          AppInstanceUserArn: "app-instance-user-arn",
        }),
      ),
      headers:
        Schemas_DescribeChannelModeratedByAppInstanceUserRequest.mapFields(
          FxStruct_pick(["ChimeBearer"]),
        ).pipe(
          FxSchema_encodeKeys({
            ChimeBearer: "x-amz-chime-bearer",
          }),
        ),
    },
    input: Schemas_DescribeChannelModeratedByAppInstanceUserRequest,
    output: Schemas_DescribeChannelModeratedByAppInstanceUserResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const describeChannelModeratorOperation = () =>
  ({
    name: "DescribeChannelModerator",
    method: "GET",
    path: "/channels/:ChannelArn/moderators/:ChannelModeratorArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeChannelModeratorRequest.mapFields(
        FxStruct_pick(["ChannelArn", "ChannelModeratorArn"]),
      ),
      headers: Schemas_DescribeChannelModeratorRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_DescribeChannelModeratorRequest,
    output: Schemas_DescribeChannelModeratorResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorNotFoundException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const disassociateChannelFlowOperation = () =>
  ({
    name: "DisassociateChannelFlow",
    method: "DELETE",
    path: "/channels/:ChannelArn/channel-flow/:ChannelFlowArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DisassociateChannelFlowRequest.mapFields(
        FxStruct_pick(["ChannelArn", "ChannelFlowArn"]),
      ),
      headers: Schemas_DisassociateChannelFlowRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_DisassociateChannelFlowRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorNotFoundException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const getChannelMembershipPreferencesOperation = () =>
  ({
    name: "GetChannelMembershipPreferences",
    method: "GET",
    path: "/channels/:ChannelArn/memberships/:MemberArn/preferences",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetChannelMembershipPreferencesRequest.mapFields(
        FxStruct_pick(["ChannelArn", "MemberArn"]),
      ),
      headers: Schemas_GetChannelMembershipPreferencesRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_GetChannelMembershipPreferencesRequest,
    output: Schemas_GetChannelMembershipPreferencesResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const getChannelMessageOperation = () =>
  ({
    name: "GetChannelMessage",
    method: "GET",
    path: "/channels/:ChannelArn/messages/:MessageId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetChannelMessageRequest.mapFields(
        FxStruct_pick(["ChannelArn", "MessageId"]),
      ),
      query: Schemas_GetChannelMessageRequest.mapFields(
        FxStruct_pick(["SubChannelId"]),
      ).pipe(
        FxSchema_encodeKeys({
          SubChannelId: "sub-channel-id",
        }),
      ),
      headers: Schemas_GetChannelMessageRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_GetChannelMessageRequest,
    output: Schemas_GetChannelMessageResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorNotFoundException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const getChannelMessageStatusOperation = () =>
  ({
    name: "GetChannelMessageStatus",
    method: "GET",
    path: "/channels/:ChannelArn/messages/:MessageId?scope=message-status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetChannelMessageStatusRequest.mapFields(
        FxStruct_pick(["ChannelArn", "MessageId"]),
      ),
      query: Schemas_GetChannelMessageStatusRequest.mapFields(
        FxStruct_pick(["SubChannelId"]),
      ).pipe(
        FxSchema_encodeKeys({
          SubChannelId: "sub-channel-id",
        }),
      ),
      headers: Schemas_GetChannelMessageStatusRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_GetChannelMessageStatusRequest,
    output: Schemas_GetChannelMessageStatusResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const getMessagingSessionEndpointOperation = () =>
  ({
    name: "GetMessagingSessionEndpoint",
    method: "GET",
    path: "/endpoints/messaging-session",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetMessagingSessionEndpointRequest.mapFields(
        FxStruct_pick(["NetworkType"]),
      ).pipe(
        FxSchema_encodeKeys({
          NetworkType: "network-type",
        }),
      ),
    },
    input: Schemas_GetMessagingSessionEndpointRequest,
    output: Schemas_GetMessagingSessionEndpointResponseContent,
    errors: [
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const getMessagingStreamingConfigurationsOperation = () =>
  ({
    name: "GetMessagingStreamingConfigurations",
    method: "GET",
    path: "/app-instances/:AppInstanceArn/streaming-configurations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMessagingStreamingConfigurationsRequest.mapFields(
        FxStruct_pick(["AppInstanceArn"]),
      ),
    },
    input: Schemas_GetMessagingStreamingConfigurationsRequest,
    output: Schemas_GetMessagingStreamingConfigurationsResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorNotFoundException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const listChannelBansOperation = () =>
  ({
    name: "ListChannelBans",
    method: "GET",
    path: "/channels/:ChannelArn/bans",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListChannelBansRequest.mapFields(
        FxStruct_pick(["ChannelArn"]),
      ),
      query: Schemas_ListChannelBansRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      headers: Schemas_ListChannelBansRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_ListChannelBansRequest,
    output: Schemas_ListChannelBansResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const listChannelFlowsOperation = () =>
  ({
    name: "ListChannelFlows",
    method: "GET",
    path: "/channel-flows",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListChannelFlowsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "AppInstanceArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
          AppInstanceArn: "app-instance-arn",
        }),
      ),
    },
    input: Schemas_ListChannelFlowsRequest,
    output: Schemas_ListChannelFlowsResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const listChannelMembershipsOperation = () =>
  ({
    name: "ListChannelMemberships",
    method: "GET",
    path: "/channels/:ChannelArn/memberships",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListChannelMembershipsRequest.mapFields(
        FxStruct_pick(["ChannelArn"]),
      ),
      query: Schemas_ListChannelMembershipsRequest.mapFields(
        FxStruct_pick(["SubChannelId", "Type", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          SubChannelId: "sub-channel-id",
          Type: "type",
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      headers: Schemas_ListChannelMembershipsRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_ListChannelMembershipsRequest,
    output: Schemas_ListChannelMembershipsResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const listChannelMembershipsForAppInstanceUserOperation = () =>
  ({
    name: "ListChannelMembershipsForAppInstanceUser",
    method: "GET",
    path: "/channels?scope=app-instance-user-memberships",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListChannelMembershipsForAppInstanceUserRequest.mapFields(
        FxStruct_pick(["AppInstanceUserArn", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          AppInstanceUserArn: "app-instance-user-arn",
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      headers:
        Schemas_ListChannelMembershipsForAppInstanceUserRequest.mapFields(
          FxStruct_pick(["ChimeBearer"]),
        ).pipe(
          FxSchema_encodeKeys({
            ChimeBearer: "x-amz-chime-bearer",
          }),
        ),
    },
    input: Schemas_ListChannelMembershipsForAppInstanceUserRequest,
    output: Schemas_ListChannelMembershipsForAppInstanceUserResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const listChannelMessagesOperation = () =>
  ({
    name: "ListChannelMessages",
    method: "GET",
    path: "/channels/:ChannelArn/messages",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListChannelMessagesRequest.mapFields(
        FxStruct_pick(["ChannelArn"]),
      ),
      query: Schemas_ListChannelMessagesRequest.mapFields(
        FxStruct_pick([
          "SubChannelId",
          "NextToken",
          "MaxResults",
          "SortOrder",
          "NotBefore",
          "NotAfter",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          SubChannelId: "sub-channel-id",
          NextToken: "next-token",
          MaxResults: "max-results",
          SortOrder: "sort-order",
          NotBefore: "not-before",
          NotAfter: "not-after",
        }),
      ),
      headers: Schemas_ListChannelMessagesRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_ListChannelMessagesRequest,
    output: Schemas_ListChannelMessagesResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const listChannelModeratorsOperation = () =>
  ({
    name: "ListChannelModerators",
    method: "GET",
    path: "/channels/:ChannelArn/moderators",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListChannelModeratorsRequest.mapFields(
        FxStruct_pick(["ChannelArn"]),
      ),
      query: Schemas_ListChannelModeratorsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      headers: Schemas_ListChannelModeratorsRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_ListChannelModeratorsRequest,
    output: Schemas_ListChannelModeratorsResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const listChannelsOperation = () =>
  ({
    name: "ListChannels",
    method: "GET",
    path: "/channels",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListChannelsRequest.mapFields(
        FxStruct_pick(["Privacy", "NextToken", "MaxResults", "AppInstanceArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          Privacy: "privacy",
          NextToken: "next-token",
          MaxResults: "max-results",
          AppInstanceArn: "app-instance-arn",
        }),
      ),
      headers: Schemas_ListChannelsRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_ListChannelsRequest,
    output: Schemas_ListChannelsResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const listChannelsAssociatedWithChannelFlowOperation = () =>
  ({
    name: "ListChannelsAssociatedWithChannelFlow",
    method: "GET",
    path: "/channels?scope=channel-flow-associations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListChannelsAssociatedWithChannelFlowRequest.mapFields(
        FxStruct_pick(["NextToken", "ChannelFlowArn", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          ChannelFlowArn: "channel-flow-arn",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListChannelsAssociatedWithChannelFlowRequest,
    output: Schemas_ListChannelsAssociatedWithChannelFlowResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const listChannelsModeratedByAppInstanceUserOperation = () =>
  ({
    name: "ListChannelsModeratedByAppInstanceUser",
    method: "GET",
    path: "/channels?scope=app-instance-user-moderated-channels",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListChannelsModeratedByAppInstanceUserRequest.mapFields(
        FxStruct_pick(["AppInstanceUserArn", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          AppInstanceUserArn: "app-instance-user-arn",
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      headers: Schemas_ListChannelsModeratedByAppInstanceUserRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_ListChannelsModeratedByAppInstanceUserRequest,
    output: Schemas_ListChannelsModeratedByAppInstanceUserResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const listSubChannelsOperation = () =>
  ({
    name: "ListSubChannels",
    method: "GET",
    path: "/channels/:ChannelArn/subchannels",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSubChannelsRequest.mapFields(
        FxStruct_pick(["ChannelArn"]),
      ),
      query: Schemas_ListSubChannelsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      headers: Schemas_ListSubChannelsRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_ListSubChannelsRequest,
    output: Schemas_ListSubChannelsResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN"]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceARN: "arn",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const putChannelExpirationSettingsOperation = () =>
  ({
    name: "PutChannelExpirationSettings",
    method: "PUT",
    path: "/channels/:ChannelArn/expiration-settings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutChannelExpirationSettingsRequest.mapFields(
        FxStruct_pick(["ChannelArn"]),
      ),
      headers: Schemas_PutChannelExpirationSettingsRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
      payload: Schemas_PutChannelExpirationSettingsRequest.mapFields(
        FxStruct_pick(["ExpirationSettings"]),
      ),
    },
    input: Schemas_PutChannelExpirationSettingsRequest,
    output: Schemas_PutChannelExpirationSettingsResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const putChannelMembershipPreferencesOperation = () =>
  ({
    name: "PutChannelMembershipPreferences",
    method: "PUT",
    path: "/channels/:ChannelArn/memberships/:MemberArn/preferences",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutChannelMembershipPreferencesRequest.mapFields(
        FxStruct_pick(["ChannelArn", "MemberArn"]),
      ),
      headers: Schemas_PutChannelMembershipPreferencesRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
      payload: Schemas_PutChannelMembershipPreferencesRequest.mapFields(
        FxStruct_pick(["Preferences"]),
      ),
    },
    input: Schemas_PutChannelMembershipPreferencesRequest,
    output: Schemas_PutChannelMembershipPreferencesResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const putMessagingStreamingConfigurationsOperation = () =>
  ({
    name: "PutMessagingStreamingConfigurations",
    method: "PUT",
    path: "/app-instances/:AppInstanceArn/streaming-configurations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutMessagingStreamingConfigurationsRequest.mapFields(
        FxStruct_pick(["AppInstanceArn"]),
      ),
      payload: Schemas_PutMessagingStreamingConfigurationsRequest.mapFields(
        FxStruct_pick(["StreamingConfigurations"]),
      ),
    },
    input: Schemas_PutMessagingStreamingConfigurationsRequest,
    output: Schemas_PutMessagingStreamingConfigurationsResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorNotFoundException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const redactChannelMessageOperation = () =>
  ({
    name: "RedactChannelMessage",
    method: "POST",
    path: "/channels/:ChannelArn/messages/:MessageId?operation=redact",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RedactChannelMessageRequest.mapFields(
        FxStruct_pick(["ChannelArn", "MessageId"]),
      ),
      headers: Schemas_RedactChannelMessageRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
      payload: Schemas_RedactChannelMessageRequest.mapFields(
        FxStruct_pick(["SubChannelId"]),
      ),
    },
    input: Schemas_RedactChannelMessageRequest,
    output: Schemas_RedactChannelMessageResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const searchChannelsOperation = () =>
  ({
    name: "SearchChannels",
    method: "POST",
    path: "/channels?operation=search",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_SearchChannelsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      headers: Schemas_SearchChannelsRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
      payload: Schemas_SearchChannelsRequest.mapFields(
        FxStruct_pick(["Fields"]),
      ),
    },
    input: Schemas_SearchChannelsRequest,
    output: Schemas_SearchChannelsResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const sendChannelMessageOperation = () =>
  ({
    name: "SendChannelMessage",
    method: "POST",
    path: "/channels/:ChannelArn/messages",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_SendChannelMessageRequest.mapFields(
        FxStruct_pick(["ChannelArn"]),
      ),
      headers: Schemas_SendChannelMessageRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
      payload: Schemas_SendChannelMessageRequest.mapFields(
        FxStruct_pick([
          "Persistence",
          "SubChannelId",
          "ClientRequestToken",
          "MessageAttributes",
          "Type",
          "Target",
          "ContentType",
          "Content",
          "Metadata",
          "PushNotification",
        ]),
      ),
    },
    input: Schemas_SendChannelMessageRequest,
    output: Schemas_SendChannelMessageResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags?operation=tag-resource",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN", "Tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorResourceLimitExceededException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/tags?operation=untag-resource",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN", "TagKeys"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const updateChannelOperation = () =>
  ({
    name: "UpdateChannel",
    method: "PUT",
    path: "/channels/:ChannelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateChannelRequest.mapFields(
        FxStruct_pick(["ChannelArn"]),
      ),
      headers: Schemas_UpdateChannelRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
      payload: Schemas_UpdateChannelRequest.mapFields(
        FxStruct_pick(["Mode", "Metadata", "Name"]),
      ),
    },
    input: Schemas_UpdateChannelRequest,
    output: Schemas_UpdateChannelResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const updateChannelFlowOperation = () =>
  ({
    name: "UpdateChannelFlow",
    method: "PUT",
    path: "/channel-flows/:ChannelFlowArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateChannelFlowRequest.mapFields(
        FxStruct_pick(["ChannelFlowArn"]),
      ),
      payload: Schemas_UpdateChannelFlowRequest.mapFields(
        FxStruct_pick(["Processors", "Name"]),
      ),
    },
    input: Schemas_UpdateChannelFlowRequest,
    output: Schemas_UpdateChannelFlowResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const updateChannelMessageOperation = () =>
  ({
    name: "UpdateChannelMessage",
    method: "PUT",
    path: "/channels/:ChannelArn/messages/:MessageId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateChannelMessageRequest.mapFields(
        FxStruct_pick(["ChannelArn", "MessageId"]),
      ),
      headers: Schemas_UpdateChannelMessageRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
      payload: Schemas_UpdateChannelMessageRequest.mapFields(
        FxStruct_pick(["SubChannelId", "ContentType", "Content", "Metadata"]),
      ),
    },
    input: Schemas_UpdateChannelMessageRequest,
    output: Schemas_UpdateChannelMessageResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

const updateChannelReadMarkerOperation = () =>
  ({
    name: "UpdateChannelReadMarker",
    method: "PUT",
    path: "/channels/:ChannelArn/readMarker",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateChannelReadMarkerRequest.mapFields(
        FxStruct_pick(["ChannelArn"]),
      ),
      headers: Schemas_UpdateChannelReadMarkerRequest.mapFields(
        FxStruct_pick(["ChimeBearer"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChimeBearer: "x-amz-chime-bearer",
        }),
      ),
    },
    input: Schemas_UpdateChannelReadMarkerRequest,
    output: Schemas_UpdateChannelReadMarkerResponseContent,
    errors: [
      chimeSdkMessagingErrorBadRequestException,
      chimeSdkMessagingErrorConflictException,
      chimeSdkMessagingErrorForbiddenException,
      chimeSdkMessagingErrorServiceFailureException,
      chimeSdkMessagingErrorServiceUnavailableException,
      chimeSdkMessagingErrorThrottledClientException,
      chimeSdkMessagingErrorUnauthorizedClientException,
    ],
  }) as const;

/** Associates a channel flow with a channel. Once associated, all messages to that channel go through channel flow processors. To stop processing, use the DisassociateChannelFlow API. Success means AWS accepted the request. */
export const makeAssociateChannelFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      associateChannelFlowOperation(),
    ),
  );

/** Adds a specified number of users and bots to a channel. */
export const makeBatchCreateChannelMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      batchCreateChannelMembershipOperation(),
    ),
  );

/** Calls back Amazon Chime SDK messaging with a processing response message. This should be invoked from the processor Lambda. This is a developer API. */
export const makeChannelFlowCallback = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(channelFlowCallbackOperation()),
  );

/** Creates a channel to which you can add users and send messages. */
export const makeCreateChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(createChannelOperation()),
  );

/** Permanently bans a member from a channel. Moderators can't add banned members to a channel. To undo a ban, you first have to DeleteChannelBan, and then CreateChannelMembership. Bans are cleaned up when you delete users or channels. */
export const makeCreateChannelBan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(createChannelBanOperation()),
  );

/** Creates a channel flow, a container for processors. Processors are AWS Lambda functions that perform actions on chat messages, such as stripping out profanity. You can associate channel flows with channels, and the processors in the channel flow then take action on all messages sent to that channel. This is a developer API. */
export const makeCreateChannelFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(createChannelFlowOperation()),
  );

/** Adds a member to a channel. The InvitedBy field in ChannelMembership is derived from the request header. A channel member can: */
export const makeCreateChannelMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      createChannelMembershipOperation(),
    ),
  );

/** Creates a new ChannelModerator. A channel moderator can: */
export const makeCreateChannelModerator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      createChannelModeratorOperation(),
    ),
  );

/** Immediately makes a channel and its memberships inaccessible and marks them for deletion. This is an irreversible process. Success means AWS accepted the request. */
export const makeDeleteChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(deleteChannelOperation()),
  );

/** Removes a member from a channel's ban list. Success means AWS accepted the request. */
export const makeDeleteChannelBan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(deleteChannelBanOperation()),
  );

/** Deletes a channel flow, an irreversible process. This is a developer API. Success means AWS accepted the request. */
export const makeDeleteChannelFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(deleteChannelFlowOperation()),
  );

/** Removes a member from a channel. Success means AWS accepted the request. */
export const makeDeleteChannelMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      deleteChannelMembershipOperation(),
    ),
  );

/** Deletes a channel message. Only admins can perform this action. Deletion makes messages inaccessible immediately. A background process deletes any revisions created by UpdateChannelMessage. Success means AWS accepted the request. */
export const makeDeleteChannelMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      deleteChannelMessageOperation(),
    ),
  );

/** Deletes a channel moderator. Success means AWS accepted the request. */
export const makeDeleteChannelModerator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      deleteChannelModeratorOperation(),
    ),
  );

/** Deletes the streaming configurations for an AppInstance. For more information, see Streaming messaging data in the Amazon Chime SDK Developer Guide. Success means AWS accepted the request. */
export const makeDeleteMessagingStreamingConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      deleteMessagingStreamingConfigurationsOperation(),
    ),
  );

/** Returns the full details of a channel in an Amazon Chime AppInstance. */
export const makeDescribeChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(describeChannelOperation()),
  );

/** Returns the full details of a channel ban. */
export const makeDescribeChannelBan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(describeChannelBanOperation()),
  );

/** Returns the full details of a channel flow in an Amazon Chime AppInstance. This is a developer API. */
export const makeDescribeChannelFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(describeChannelFlowOperation()),
  );

/** Returns the full details of a user's channel membership. */
export const makeDescribeChannelMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      describeChannelMembershipOperation(),
    ),
  );

/** Returns the details of a channel based on the membership of the specified AppInstanceUser or AppInstanceBot. */
export const makeDescribeChannelMembershipForAppInstanceUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      describeChannelMembershipForAppInstanceUserOperation(),
    ),
  );

/** Returns the full details of a channel moderated by the specified AppInstanceUser or AppInstanceBot. */
export const makeDescribeChannelModeratedByAppInstanceUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      describeChannelModeratedByAppInstanceUserOperation(),
    ),
  );

/** Returns the full details of a single ChannelModerator. */
export const makeDescribeChannelModerator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      describeChannelModeratorOperation(),
    ),
  );

/** Disassociates a channel flow from all its channels. Once disassociated, all messages to that channel stop going through the channel flow processor. Success means AWS accepted the request. */
export const makeDisassociateChannelFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      disassociateChannelFlowOperation(),
    ),
  );

/** Gets the membership preferences of an AppInstanceUser or AppInstanceBot for the specified channel. A user or a bot must be a member of the channel and own the membership in order to retrieve membership preferences. Users or bots in the AppInstanceAdmin and channel moderator roles can't retrieve preferences for other users or bots. Banned users or bots can't retrieve membership preferences for the channel from which they are banned. */
export const makeGetChannelMembershipPreferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      getChannelMembershipPreferencesOperation(),
    ),
  );

/** Gets the full details of a channel message. */
export const makeGetChannelMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(getChannelMessageOperation()),
  );

/** Gets message status for a specified messageId. Use this API to determine the intermediate status of messages going through channel flow processing. The API provides an alternative to retrieving message status if the event was not received because a client wasn't connected to a websocket. */
export const makeGetChannelMessageStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      getChannelMessageStatusOperation(),
    ),
  );

/** The details of the endpoint for the messaging session. */
export const makeGetMessagingSessionEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      getMessagingSessionEndpointOperation(),
    ),
  );

/** Retrieves the data streaming configuration for an AppInstance. For more information, see Streaming messaging data in the Amazon Chime SDK Developer Guide. */
export const makeGetMessagingStreamingConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      getMessagingStreamingConfigurationsOperation(),
    ),
  );

/** Lists all the users and bots banned from a particular channel. This call returns one page. Use listChannelBansPages to read subsequent pages. */
export const makeListChannelBans = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(listChannelBansOperation()),
  );

/** Returns a paginated lists of all the channel flows created under a single Chime. This is a developer API. This call returns one page. Use listChannelFlowsPages to read subsequent pages. */
export const makeListChannelFlows = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(listChannelFlowsOperation()),
  );

/** Lists all channel memberships in a channel. This call returns one page. Use listChannelMembershipsPages to read subsequent pages. */
export const makeListChannelMemberships = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      listChannelMembershipsOperation(),
    ),
  );

/** Lists all channels that an AppInstanceUser or AppInstanceBot is a part of. Only an AppInstanceAdmin can call the API with a user ARN that is not their own. This call returns one page. Use listChannelMembershipsForAppInstanceUserPages to read subsequent pages. */
export const makeListChannelMembershipsForAppInstanceUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      listChannelMembershipsForAppInstanceUserOperation(),
    ),
  );

/** List all the messages in a channel. Returns a paginated list of ChannelMessages. By default, sorted by creation timestamp in descending order. This call returns one page. Use listChannelMessagesPages to read subsequent pages. */
export const makeListChannelMessages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(listChannelMessagesOperation()),
  );

/** Lists all the moderators for a channel. This call returns one page. Use listChannelModeratorsPages to read subsequent pages. */
export const makeListChannelModerators = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      listChannelModeratorsOperation(),
    ),
  );

/** Lists all Channels created under a single Chime App as a paginated list. You can specify filters to narrow results. This call returns one page. Use listChannelsPages to read subsequent pages. */
export const makeListChannels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(listChannelsOperation()),
  );

/** Lists all channels associated with a specified channel flow. You can associate a channel flow with multiple channels, but you can only associate a channel with one channel flow. This is a developer API. This call returns one page. Use listChannelsAssociatedWithChannelFlowPages to read subsequent pages. */
export const makeListChannelsAssociatedWithChannelFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      listChannelsAssociatedWithChannelFlowOperation(),
    ),
  );

/** A list of the channels moderated by an AppInstanceUser. This call returns one page. Use listChannelsModeratedByAppInstanceUserPages to read subsequent pages. */
export const makeListChannelsModeratedByAppInstanceUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      listChannelsModeratedByAppInstanceUserOperation(),
    ),
  );

/** Lists all the SubChannels in an elastic channel when given a channel ID. Available only to the app instance admins and channel moderators of elastic channels. This call returns one page. Use listSubChannelsPages to read subsequent pages. */
export const makeListSubChannels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(listSubChannelsOperation()),
  );

/** Lists the tags applied to an Amazon Chime SDK messaging resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(listTagsForResourceOperation()),
  );

/** Sets the number of days before the channel is automatically deleted. */
export const makePutChannelExpirationSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      putChannelExpirationSettingsOperation(),
    ),
  );

/** Sets the membership preferences of an AppInstanceUser or AppInstanceBot for the specified channel. The user or bot must be a member of the channel. Only the user or bot who owns the membership can set preferences. Users or bots in the AppInstanceAdmin and channel moderator roles can't set preferences for other users. Banned users or bots can't set membership preferences for the channel from which they are banned. */
export const makePutChannelMembershipPreferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      putChannelMembershipPreferencesOperation(),
    ),
  );

/** Sets the data streaming configuration for an AppInstance. For more information, see Streaming messaging data in the Amazon Chime SDK Developer Guide. */
export const makePutMessagingStreamingConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      putMessagingStreamingConfigurationsOperation(),
    ),
  );

/** Redacts message content and metadata. The message exists in the back end, but the action returns null content, and the state shows as redacted. */
export const makeRedactChannelMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      redactChannelMessageOperation(),
    ),
  );

/** Allows the ChimeBearer to search channels by channel members. Users or bots can search across the channels that they belong to. Users in the AppInstanceAdmin role can search across all channels. This call returns one page. Use searchChannelsPages to read subsequent pages. */
export const makeSearchChannels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(searchChannelsOperation()),
  );

/** Sends a message to a particular channel that the member is a part of. */
export const makeSendChannelMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(sendChannelMessageOperation()),
  );

/** Applies the specified tags to the specified Amazon Chime SDK messaging resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified Amazon Chime SDK messaging resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(untagResourceOperation()),
  );

/** Update a channel's attributes. */
export const makeUpdateChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(updateChannelOperation()),
  );

/** Updates channel flow attributes. This is a developer API. */
export const makeUpdateChannelFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(updateChannelFlowOperation()),
  );

/** Updates the content of a message. */
export const makeUpdateChannelMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      updateChannelMessageOperation(),
    ),
  );

/** The details of the time when a user last read messages in a channel. */
export const makeUpdateChannelReadMarker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkMessagingService)(
      updateChannelReadMarkerOperation(),
    ),
  );

/** The makeChimeSDKMessagingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeChimeSDKMessagingClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(chimeSdkMessagingService);
    const bindOperationPages = aws.bindOperationPages(chimeSdkMessagingService);
    const listChannelBansOperationDefinition = listChannelBansOperation();
    const listChannelFlowsOperationDefinition = listChannelFlowsOperation();
    const listChannelMembershipsOperationDefinition =
      listChannelMembershipsOperation();
    const listChannelMembershipsForAppInstanceUserOperationDefinition =
      listChannelMembershipsForAppInstanceUserOperation();
    const listChannelMessagesOperationDefinition =
      listChannelMessagesOperation();
    const listChannelModeratorsOperationDefinition =
      listChannelModeratorsOperation();
    const listChannelsOperationDefinition = listChannelsOperation();
    const listChannelsAssociatedWithChannelFlowOperationDefinition =
      listChannelsAssociatedWithChannelFlowOperation();
    const listChannelsModeratedByAppInstanceUserOperationDefinition =
      listChannelsModeratedByAppInstanceUserOperation();
    const listSubChannelsOperationDefinition = listSubChannelsOperation();
    const searchChannelsOperationDefinition = searchChannelsOperation();
    return {
      /** Associates a channel flow with a channel. Once associated, all messages to that channel go through channel flow processors. To stop processing, use the DisassociateChannelFlow API. Success means AWS accepted the request. */
      associateChannelFlow: bindOperation(associateChannelFlowOperation()),
      /** Adds a specified number of users and bots to a channel. */
      batchCreateChannelMembership: bindOperation(
        batchCreateChannelMembershipOperation(),
      ),
      /** Calls back Amazon Chime SDK messaging with a processing response message. This should be invoked from the processor Lambda. This is a developer API. */
      channelFlowCallback: bindOperation(channelFlowCallbackOperation()),
      /** Creates a channel to which you can add users and send messages. */
      createChannel: bindOperation(createChannelOperation()),
      /** Permanently bans a member from a channel. Moderators can't add banned members to a channel. To undo a ban, you first have to DeleteChannelBan, and then CreateChannelMembership. Bans are cleaned up when you delete users or channels. */
      createChannelBan: bindOperation(createChannelBanOperation()),
      /** Creates a channel flow, a container for processors. Processors are AWS Lambda functions that perform actions on chat messages, such as stripping out profanity. You can associate channel flows with channels, and the processors in the channel flow then take action on all messages sent to that channel. This is a developer API. */
      createChannelFlow: bindOperation(createChannelFlowOperation()),
      /** Adds a member to a channel. The InvitedBy field in ChannelMembership is derived from the request header. A channel member can: */
      createChannelMembership: bindOperation(
        createChannelMembershipOperation(),
      ),
      /** Creates a new ChannelModerator. A channel moderator can: */
      createChannelModerator: bindOperation(createChannelModeratorOperation()),
      /** Immediately makes a channel and its memberships inaccessible and marks them for deletion. This is an irreversible process. Success means AWS accepted the request. */
      deleteChannel: bindOperation(deleteChannelOperation()),
      /** Removes a member from a channel's ban list. Success means AWS accepted the request. */
      deleteChannelBan: bindOperation(deleteChannelBanOperation()),
      /** Deletes a channel flow, an irreversible process. This is a developer API. Success means AWS accepted the request. */
      deleteChannelFlow: bindOperation(deleteChannelFlowOperation()),
      /** Removes a member from a channel. Success means AWS accepted the request. */
      deleteChannelMembership: bindOperation(
        deleteChannelMembershipOperation(),
      ),
      /** Deletes a channel message. Only admins can perform this action. Deletion makes messages inaccessible immediately. A background process deletes any revisions created by UpdateChannelMessage. Success means AWS accepted the request. */
      deleteChannelMessage: bindOperation(deleteChannelMessageOperation()),
      /** Deletes a channel moderator. Success means AWS accepted the request. */
      deleteChannelModerator: bindOperation(deleteChannelModeratorOperation()),
      /** Deletes the streaming configurations for an AppInstance. For more information, see Streaming messaging data in the Amazon Chime SDK Developer Guide. Success means AWS accepted the request. */
      deleteMessagingStreamingConfigurations: bindOperation(
        deleteMessagingStreamingConfigurationsOperation(),
      ),
      /** Returns the full details of a channel in an Amazon Chime AppInstance. */
      describeChannel: bindOperation(describeChannelOperation()),
      /** Returns the full details of a channel ban. */
      describeChannelBan: bindOperation(describeChannelBanOperation()),
      /** Returns the full details of a channel flow in an Amazon Chime AppInstance. This is a developer API. */
      describeChannelFlow: bindOperation(describeChannelFlowOperation()),
      /** Returns the full details of a user's channel membership. */
      describeChannelMembership: bindOperation(
        describeChannelMembershipOperation(),
      ),
      /** Returns the details of a channel based on the membership of the specified AppInstanceUser or AppInstanceBot. */
      describeChannelMembershipForAppInstanceUser: bindOperation(
        describeChannelMembershipForAppInstanceUserOperation(),
      ),
      /** Returns the full details of a channel moderated by the specified AppInstanceUser or AppInstanceBot. */
      describeChannelModeratedByAppInstanceUser: bindOperation(
        describeChannelModeratedByAppInstanceUserOperation(),
      ),
      /** Returns the full details of a single ChannelModerator. */
      describeChannelModerator: bindOperation(
        describeChannelModeratorOperation(),
      ),
      /** Disassociates a channel flow from all its channels. Once disassociated, all messages to that channel stop going through the channel flow processor. Success means AWS accepted the request. */
      disassociateChannelFlow: bindOperation(
        disassociateChannelFlowOperation(),
      ),
      /** Gets the membership preferences of an AppInstanceUser or AppInstanceBot for the specified channel. A user or a bot must be a member of the channel and own the membership in order to retrieve membership preferences. Users or bots in the AppInstanceAdmin and channel moderator roles can't retrieve preferences for other users or bots. Banned users or bots can't retrieve membership preferences for the channel from which they are banned. */
      getChannelMembershipPreferences: bindOperation(
        getChannelMembershipPreferencesOperation(),
      ),
      /** Gets the full details of a channel message. */
      getChannelMessage: bindOperation(getChannelMessageOperation()),
      /** Gets message status for a specified messageId. Use this API to determine the intermediate status of messages going through channel flow processing. The API provides an alternative to retrieving message status if the event was not received because a client wasn't connected to a websocket. */
      getChannelMessageStatus: bindOperation(
        getChannelMessageStatusOperation(),
      ),
      /** The details of the endpoint for the messaging session. */
      getMessagingSessionEndpoint: bindOperation(
        getMessagingSessionEndpointOperation(),
      ),
      /** Retrieves the data streaming configuration for an AppInstance. For more information, see Streaming messaging data in the Amazon Chime SDK Developer Guide. */
      getMessagingStreamingConfigurations: bindOperation(
        getMessagingStreamingConfigurationsOperation(),
      ),
      /** Lists all the users and bots banned from a particular channel. This call returns one page. Use listChannelBansPages to read subsequent pages. */
      listChannelBans: bindOperation(listChannelBansOperationDefinition),
      /** Returns a paginated lists of all the channel flows created under a single Chime. This is a developer API. This call returns one page. Use listChannelFlowsPages to read subsequent pages. */
      listChannelFlows: bindOperation(listChannelFlowsOperationDefinition),
      /** Lists all channel memberships in a channel. This call returns one page. Use listChannelMembershipsPages to read subsequent pages. */
      listChannelMemberships: bindOperation(
        listChannelMembershipsOperationDefinition,
      ),
      /** Lists all channels that an AppInstanceUser or AppInstanceBot is a part of. Only an AppInstanceAdmin can call the API with a user ARN that is not their own. This call returns one page. Use listChannelMembershipsForAppInstanceUserPages to read subsequent pages. */
      listChannelMembershipsForAppInstanceUser: bindOperation(
        listChannelMembershipsForAppInstanceUserOperationDefinition,
      ),
      /** List all the messages in a channel. Returns a paginated list of ChannelMessages. By default, sorted by creation timestamp in descending order. This call returns one page. Use listChannelMessagesPages to read subsequent pages. */
      listChannelMessages: bindOperation(
        listChannelMessagesOperationDefinition,
      ),
      /** Lists all the moderators for a channel. This call returns one page. Use listChannelModeratorsPages to read subsequent pages. */
      listChannelModerators: bindOperation(
        listChannelModeratorsOperationDefinition,
      ),
      /** Lists all Channels created under a single Chime App as a paginated list. You can specify filters to narrow results. This call returns one page. Use listChannelsPages to read subsequent pages. */
      listChannels: bindOperation(listChannelsOperationDefinition),
      /** Lists all channels associated with a specified channel flow. You can associate a channel flow with multiple channels, but you can only associate a channel with one channel flow. This is a developer API. This call returns one page. Use listChannelsAssociatedWithChannelFlowPages to read subsequent pages. */
      listChannelsAssociatedWithChannelFlow: bindOperation(
        listChannelsAssociatedWithChannelFlowOperationDefinition,
      ),
      /** A list of the channels moderated by an AppInstanceUser. This call returns one page. Use listChannelsModeratedByAppInstanceUserPages to read subsequent pages. */
      listChannelsModeratedByAppInstanceUser: bindOperation(
        listChannelsModeratedByAppInstanceUserOperationDefinition,
      ),
      /** Lists all the SubChannels in an elastic channel when given a channel ID. Available only to the app instance admins and channel moderators of elastic channels. This call returns one page. Use listSubChannelsPages to read subsequent pages. */
      listSubChannels: bindOperation(listSubChannelsOperationDefinition),
      /** Lists the tags applied to an Amazon Chime SDK messaging resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Sets the number of days before the channel is automatically deleted. */
      putChannelExpirationSettings: bindOperation(
        putChannelExpirationSettingsOperation(),
      ),
      /** Sets the membership preferences of an AppInstanceUser or AppInstanceBot for the specified channel. The user or bot must be a member of the channel. Only the user or bot who owns the membership can set preferences. Users or bots in the AppInstanceAdmin and channel moderator roles can't set preferences for other users. Banned users or bots can't set membership preferences for the channel from which they are banned. */
      putChannelMembershipPreferences: bindOperation(
        putChannelMembershipPreferencesOperation(),
      ),
      /** Sets the data streaming configuration for an AppInstance. For more information, see Streaming messaging data in the Amazon Chime SDK Developer Guide. */
      putMessagingStreamingConfigurations: bindOperation(
        putMessagingStreamingConfigurationsOperation(),
      ),
      /** Redacts message content and metadata. The message exists in the back end, but the action returns null content, and the state shows as redacted. */
      redactChannelMessage: bindOperation(redactChannelMessageOperation()),
      /** Allows the ChimeBearer to search channels by channel members. Users or bots can search across the channels that they belong to. Users in the AppInstanceAdmin role can search across all channels. This call returns one page. Use searchChannelsPages to read subsequent pages. */
      searchChannels: bindOperation(searchChannelsOperationDefinition),
      /** Sends a message to a particular channel that the member is a part of. */
      sendChannelMessage: bindOperation(sendChannelMessageOperation()),
      /** Applies the specified tags to the specified Amazon Chime SDK messaging resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from the specified Amazon Chime SDK messaging resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Update a channel's attributes. */
      updateChannel: bindOperation(updateChannelOperation()),
      /** Updates channel flow attributes. This is a developer API. */
      updateChannelFlow: bindOperation(updateChannelFlowOperation()),
      /** Updates the content of a message. */
      updateChannelMessage: bindOperation(updateChannelMessageOperation()),
      /** The details of the time when a user last read messages in a channel. */
      updateChannelReadMarker: bindOperation(
        updateChannelReadMarkerOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelBansPages: bindOperationPages(
        listChannelBansOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelFlowsPages: bindOperationPages(
        listChannelFlowsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelMembershipsPages: bindOperationPages(
        listChannelMembershipsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelMembershipsForAppInstanceUserPages: bindOperationPages(
        listChannelMembershipsForAppInstanceUserOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelMessagesPages: bindOperationPages(
        listChannelMessagesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelModeratorsPages: bindOperationPages(
        listChannelModeratorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelsPages: bindOperationPages(listChannelsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelsAssociatedWithChannelFlowPages: bindOperationPages(
        listChannelsAssociatedWithChannelFlowOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelsModeratedByAppInstanceUserPages: bindOperationPages(
        listChannelsModeratedByAppInstanceUserOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSubChannelsPages: bindOperationPages(
        listSubChannelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchChannelsPages: bindOperationPages(
        searchChannelsOperationDefinition,
      ),
    };
  },
);
