import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { flow as FxFunction_flow } from "effect/Function";
import {
  Empty as HttpApiSchema_Empty,
  StreamUint8Array as HttpApiSchema_StreamUint8Array,
  WithHeaders as HttpApiSchema_WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  toCodecStringTree as FxSchema_toCodecStringTree,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
} from "effect/Struct";
import {
  AcceptInputDeviceTransferRequest as Schemas_AcceptInputDeviceTransferRequest,
  BadGatewayException as Schemas_BadGatewayException,
  BadRequestException as Schemas_BadRequestException,
  BatchDeleteRequest as Schemas_BatchDeleteRequest,
  BatchDeleteResponseContent as Schemas_BatchDeleteResponseContent,
  BatchStartRequest as Schemas_BatchStartRequest,
  BatchStartResponseContent as Schemas_BatchStartResponseContent,
  BatchStopRequest as Schemas_BatchStopRequest,
  BatchStopResponseContent as Schemas_BatchStopResponseContent,
  BatchUpdateScheduleRequest as Schemas_BatchUpdateScheduleRequest,
  BatchUpdateScheduleResponseContent as Schemas_BatchUpdateScheduleResponseContent,
  CancelInputDeviceTransferRequest as Schemas_CancelInputDeviceTransferRequest,
  ClaimDeviceRequest as Schemas_ClaimDeviceRequest,
  ConflictException as Schemas_ConflictException,
  CreateChannelPlacementGroupRequest as Schemas_CreateChannelPlacementGroupRequest,
  CreateChannelPlacementGroupResponseContent as Schemas_CreateChannelPlacementGroupResponseContent,
  CreateChannelRequest as Schemas_CreateChannelRequest,
  CreateChannelResponseContent as Schemas_CreateChannelResponseContent,
  CreateCloudWatchAlarmTemplateGroupRequest as Schemas_CreateCloudWatchAlarmTemplateGroupRequest,
  CreateCloudWatchAlarmTemplateGroupResponseContent as Schemas_CreateCloudWatchAlarmTemplateGroupResponseContent,
  CreateCloudWatchAlarmTemplateRequest as Schemas_CreateCloudWatchAlarmTemplateRequest,
  CreateCloudWatchAlarmTemplateResponseContent as Schemas_CreateCloudWatchAlarmTemplateResponseContent,
  CreateClusterRequest as Schemas_CreateClusterRequest,
  CreateClusterResponseContent as Schemas_CreateClusterResponseContent,
  CreateEventBridgeRuleTemplateGroupRequest as Schemas_CreateEventBridgeRuleTemplateGroupRequest,
  CreateEventBridgeRuleTemplateGroupResponseContent as Schemas_CreateEventBridgeRuleTemplateGroupResponseContent,
  CreateEventBridgeRuleTemplateRequest as Schemas_CreateEventBridgeRuleTemplateRequest,
  CreateEventBridgeRuleTemplateResponseContent as Schemas_CreateEventBridgeRuleTemplateResponseContent,
  CreateInputRequest as Schemas_CreateInputRequest,
  CreateInputResponseContent as Schemas_CreateInputResponseContent,
  CreateInputSecurityGroupRequest as Schemas_CreateInputSecurityGroupRequest,
  CreateInputSecurityGroupResponseContent as Schemas_CreateInputSecurityGroupResponseContent,
  CreateMultiplexProgramRequest as Schemas_CreateMultiplexProgramRequest,
  CreateMultiplexProgramResponseContent as Schemas_CreateMultiplexProgramResponseContent,
  CreateMultiplexRequest as Schemas_CreateMultiplexRequest,
  CreateMultiplexResponseContent as Schemas_CreateMultiplexResponseContent,
  CreateNetworkRequest as Schemas_CreateNetworkRequest,
  CreateNetworkResponseContent as Schemas_CreateNetworkResponseContent,
  CreateNodeRegistrationScriptRequest as Schemas_CreateNodeRegistrationScriptRequest,
  CreateNodeRegistrationScriptResponseContent as Schemas_CreateNodeRegistrationScriptResponseContent,
  CreateNodeRequest as Schemas_CreateNodeRequest,
  CreateNodeResponseContent as Schemas_CreateNodeResponseContent,
  CreatePartnerInputRequest as Schemas_CreatePartnerInputRequest,
  CreatePartnerInputResponseContent as Schemas_CreatePartnerInputResponseContent,
  CreateSdiSourceRequest as Schemas_CreateSdiSourceRequest,
  CreateSdiSourceResponseContent as Schemas_CreateSdiSourceResponseContent,
  CreateSignalMapRequest as Schemas_CreateSignalMapRequest,
  CreateSignalMapResponseContent as Schemas_CreateSignalMapResponseContent,
  CreateTagsRequest as Schemas_CreateTagsRequest,
  DeleteChannelPlacementGroupRequest as Schemas_DeleteChannelPlacementGroupRequest,
  DeleteChannelPlacementGroupResponseContent as Schemas_DeleteChannelPlacementGroupResponseContent,
  DeleteChannelRequest as Schemas_DeleteChannelRequest,
  DeleteChannelResponseContent as Schemas_DeleteChannelResponseContent,
  DeleteCloudWatchAlarmTemplateGroupRequest as Schemas_DeleteCloudWatchAlarmTemplateGroupRequest,
  DeleteCloudWatchAlarmTemplateRequest as Schemas_DeleteCloudWatchAlarmTemplateRequest,
  DeleteClusterRequest as Schemas_DeleteClusterRequest,
  DeleteClusterResponseContent as Schemas_DeleteClusterResponseContent,
  DeleteEventBridgeRuleTemplateGroupRequest as Schemas_DeleteEventBridgeRuleTemplateGroupRequest,
  DeleteEventBridgeRuleTemplateRequest as Schemas_DeleteEventBridgeRuleTemplateRequest,
  DeleteInputRequest as Schemas_DeleteInputRequest,
  DeleteInputSecurityGroupRequest as Schemas_DeleteInputSecurityGroupRequest,
  DeleteMultiplexProgramRequest as Schemas_DeleteMultiplexProgramRequest,
  DeleteMultiplexProgramResponseContent as Schemas_DeleteMultiplexProgramResponseContent,
  DeleteMultiplexRequest as Schemas_DeleteMultiplexRequest,
  DeleteMultiplexResponseContent as Schemas_DeleteMultiplexResponseContent,
  DeleteNetworkRequest as Schemas_DeleteNetworkRequest,
  DeleteNetworkResponseContent as Schemas_DeleteNetworkResponseContent,
  DeleteNodeRequest as Schemas_DeleteNodeRequest,
  DeleteNodeResponseContent as Schemas_DeleteNodeResponseContent,
  DeleteReservationRequest as Schemas_DeleteReservationRequest,
  DeleteReservationResponseContent as Schemas_DeleteReservationResponseContent,
  DeleteScheduleRequest as Schemas_DeleteScheduleRequest,
  DeleteSdiSourceRequest as Schemas_DeleteSdiSourceRequest,
  DeleteSdiSourceResponseContent as Schemas_DeleteSdiSourceResponseContent,
  DeleteSignalMapRequest as Schemas_DeleteSignalMapRequest,
  DeleteTagsRequest as Schemas_DeleteTagsRequest,
  DescribeAccountConfigurationRequest as Schemas_DescribeAccountConfigurationRequest,
  DescribeAccountConfigurationResponseContent as Schemas_DescribeAccountConfigurationResponseContent,
  DescribeChannelPlacementGroupRequest as Schemas_DescribeChannelPlacementGroupRequest,
  DescribeChannelPlacementGroupResponseContent as Schemas_DescribeChannelPlacementGroupResponseContent,
  DescribeChannelRequest as Schemas_DescribeChannelRequest,
  DescribeChannelResponseContent as Schemas_DescribeChannelResponseContent,
  DescribeClusterRequest as Schemas_DescribeClusterRequest,
  DescribeClusterResponseContent as Schemas_DescribeClusterResponseContent,
  DescribeInputDeviceRequest as Schemas_DescribeInputDeviceRequest,
  DescribeInputDeviceResponseContent as Schemas_DescribeInputDeviceResponseContent,
  DescribeInputDeviceThumbnailRequest as Schemas_DescribeInputDeviceThumbnailRequest,
  DescribeInputDeviceThumbnailResponse as Schemas_DescribeInputDeviceThumbnailResponse,
  DescribeInputRequest as Schemas_DescribeInputRequest,
  DescribeInputResponseContent as Schemas_DescribeInputResponseContent,
  DescribeInputSecurityGroupRequest as Schemas_DescribeInputSecurityGroupRequest,
  DescribeInputSecurityGroupResponseContent as Schemas_DescribeInputSecurityGroupResponseContent,
  DescribeMultiplexProgramRequest as Schemas_DescribeMultiplexProgramRequest,
  DescribeMultiplexProgramResponseContent as Schemas_DescribeMultiplexProgramResponseContent,
  DescribeMultiplexRequest as Schemas_DescribeMultiplexRequest,
  DescribeMultiplexResponseContent as Schemas_DescribeMultiplexResponseContent,
  DescribeNetworkRequest as Schemas_DescribeNetworkRequest,
  DescribeNetworkResponseContent as Schemas_DescribeNetworkResponseContent,
  DescribeNodeRequest as Schemas_DescribeNodeRequest,
  DescribeNodeResponseContent as Schemas_DescribeNodeResponseContent,
  DescribeOfferingRequest as Schemas_DescribeOfferingRequest,
  DescribeOfferingResponseContent as Schemas_DescribeOfferingResponseContent,
  DescribeReservationRequest as Schemas_DescribeReservationRequest,
  DescribeReservationResponseContent as Schemas_DescribeReservationResponseContent,
  DescribeScheduleRequest as Schemas_DescribeScheduleRequest,
  DescribeScheduleResponseContent as Schemas_DescribeScheduleResponseContent,
  DescribeSdiSourceRequest as Schemas_DescribeSdiSourceRequest,
  DescribeSdiSourceResponseContent as Schemas_DescribeSdiSourceResponseContent,
  DescribeThumbnailsRequest as Schemas_DescribeThumbnailsRequest,
  DescribeThumbnailsResponseContent as Schemas_DescribeThumbnailsResponseContent,
  ForbiddenException as Schemas_ForbiddenException,
  GatewayTimeoutException as Schemas_GatewayTimeoutException,
  GetCloudWatchAlarmTemplateGroupRequest as Schemas_GetCloudWatchAlarmTemplateGroupRequest,
  GetCloudWatchAlarmTemplateGroupResponseContent as Schemas_GetCloudWatchAlarmTemplateGroupResponseContent,
  GetCloudWatchAlarmTemplateRequest as Schemas_GetCloudWatchAlarmTemplateRequest,
  GetCloudWatchAlarmTemplateResponseContent as Schemas_GetCloudWatchAlarmTemplateResponseContent,
  GetEventBridgeRuleTemplateGroupRequest as Schemas_GetEventBridgeRuleTemplateGroupRequest,
  GetEventBridgeRuleTemplateGroupResponseContent as Schemas_GetEventBridgeRuleTemplateGroupResponseContent,
  GetEventBridgeRuleTemplateRequest as Schemas_GetEventBridgeRuleTemplateRequest,
  GetEventBridgeRuleTemplateResponseContent as Schemas_GetEventBridgeRuleTemplateResponseContent,
  GetSignalMapRequest as Schemas_GetSignalMapRequest,
  GetSignalMapResponseContent as Schemas_GetSignalMapResponseContent,
  InternalServerErrorException as Schemas_InternalServerErrorException,
  ListAlertsRequest as Schemas_ListAlertsRequest,
  ListAlertsResponseContent as Schemas_ListAlertsResponseContent,
  ListChannelPlacementGroupsRequest as Schemas_ListChannelPlacementGroupsRequest,
  ListChannelPlacementGroupsResponseContent as Schemas_ListChannelPlacementGroupsResponseContent,
  ListChannelsRequest as Schemas_ListChannelsRequest,
  ListChannelsResponseContent as Schemas_ListChannelsResponseContent,
  ListCloudWatchAlarmTemplateGroupsRequest as Schemas_ListCloudWatchAlarmTemplateGroupsRequest,
  ListCloudWatchAlarmTemplateGroupsResponseContent as Schemas_ListCloudWatchAlarmTemplateGroupsResponseContent,
  ListCloudWatchAlarmTemplatesRequest as Schemas_ListCloudWatchAlarmTemplatesRequest,
  ListCloudWatchAlarmTemplatesResponseContent as Schemas_ListCloudWatchAlarmTemplatesResponseContent,
  ListClusterAlertsRequest as Schemas_ListClusterAlertsRequest,
  ListClusterAlertsResponseContent as Schemas_ListClusterAlertsResponseContent,
  ListClustersRequest as Schemas_ListClustersRequest,
  ListClustersResponseContent as Schemas_ListClustersResponseContent,
  ListEventBridgeRuleTemplateGroupsRequest as Schemas_ListEventBridgeRuleTemplateGroupsRequest,
  ListEventBridgeRuleTemplateGroupsResponseContent as Schemas_ListEventBridgeRuleTemplateGroupsResponseContent,
  ListEventBridgeRuleTemplatesRequest as Schemas_ListEventBridgeRuleTemplatesRequest,
  ListEventBridgeRuleTemplatesResponseContent as Schemas_ListEventBridgeRuleTemplatesResponseContent,
  ListInputDevicesRequest as Schemas_ListInputDevicesRequest,
  ListInputDevicesResponseContent as Schemas_ListInputDevicesResponseContent,
  ListInputDeviceTransfersRequest as Schemas_ListInputDeviceTransfersRequest,
  ListInputDeviceTransfersResponseContent as Schemas_ListInputDeviceTransfersResponseContent,
  ListInputSecurityGroupsRequest as Schemas_ListInputSecurityGroupsRequest,
  ListInputSecurityGroupsResponseContent as Schemas_ListInputSecurityGroupsResponseContent,
  ListInputsRequest as Schemas_ListInputsRequest,
  ListInputsResponseContent as Schemas_ListInputsResponseContent,
  ListMultiplexAlertsRequest as Schemas_ListMultiplexAlertsRequest,
  ListMultiplexAlertsResponseContent as Schemas_ListMultiplexAlertsResponseContent,
  ListMultiplexesRequest as Schemas_ListMultiplexesRequest,
  ListMultiplexesResponseContent as Schemas_ListMultiplexesResponseContent,
  ListMultiplexProgramsRequest as Schemas_ListMultiplexProgramsRequest,
  ListMultiplexProgramsResponseContent as Schemas_ListMultiplexProgramsResponseContent,
  ListNetworksRequest as Schemas_ListNetworksRequest,
  ListNetworksResponseContent as Schemas_ListNetworksResponseContent,
  ListNodesRequest as Schemas_ListNodesRequest,
  ListNodesResponseContent as Schemas_ListNodesResponseContent,
  ListOfferingsRequest as Schemas_ListOfferingsRequest,
  ListOfferingsResponseContent as Schemas_ListOfferingsResponseContent,
  ListReservationsRequest as Schemas_ListReservationsRequest,
  ListReservationsResponseContent as Schemas_ListReservationsResponseContent,
  ListSdiSourcesRequest as Schemas_ListSdiSourcesRequest,
  ListSdiSourcesResponseContent as Schemas_ListSdiSourcesResponseContent,
  ListSignalMapsRequest as Schemas_ListSignalMapsRequest,
  ListSignalMapsResponseContent as Schemas_ListSignalMapsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListVersionsRequest as Schemas_ListVersionsRequest,
  ListVersionsResponseContent as Schemas_ListVersionsResponseContent,
  NotFoundException as Schemas_NotFoundException,
  PurchaseOfferingRequest as Schemas_PurchaseOfferingRequest,
  PurchaseOfferingResponseContent as Schemas_PurchaseOfferingResponseContent,
  RebootInputDeviceRequest as Schemas_RebootInputDeviceRequest,
  RejectInputDeviceTransferRequest as Schemas_RejectInputDeviceTransferRequest,
  RestartChannelPipelinesRequest as Schemas_RestartChannelPipelinesRequest,
  RestartChannelPipelinesResponseContent as Schemas_RestartChannelPipelinesResponseContent,
  StartChannelRequest as Schemas_StartChannelRequest,
  StartChannelResponseContent as Schemas_StartChannelResponseContent,
  StartDeleteMonitorDeploymentRequest as Schemas_StartDeleteMonitorDeploymentRequest,
  StartDeleteMonitorDeploymentResponseContent as Schemas_StartDeleteMonitorDeploymentResponseContent,
  StartInputDeviceMaintenanceWindowRequest as Schemas_StartInputDeviceMaintenanceWindowRequest,
  StartInputDeviceRequest as Schemas_StartInputDeviceRequest,
  StartMonitorDeploymentRequest as Schemas_StartMonitorDeploymentRequest,
  StartMonitorDeploymentResponseContent as Schemas_StartMonitorDeploymentResponseContent,
  StartMultiplexRequest as Schemas_StartMultiplexRequest,
  StartMultiplexResponseContent as Schemas_StartMultiplexResponseContent,
  StartUpdateSignalMapRequest as Schemas_StartUpdateSignalMapRequest,
  StartUpdateSignalMapResponseContent as Schemas_StartUpdateSignalMapResponseContent,
  StopChannelRequest as Schemas_StopChannelRequest,
  StopChannelResponseContent as Schemas_StopChannelResponseContent,
  StopInputDeviceRequest as Schemas_StopInputDeviceRequest,
  StopMultiplexRequest as Schemas_StopMultiplexRequest,
  StopMultiplexResponseContent as Schemas_StopMultiplexResponseContent,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  TransferInputDeviceRequest as Schemas_TransferInputDeviceRequest,
  UnprocessableEntityException as Schemas_UnprocessableEntityException,
  UpdateAccountConfigurationRequest as Schemas_UpdateAccountConfigurationRequest,
  UpdateAccountConfigurationResponseContent as Schemas_UpdateAccountConfigurationResponseContent,
  UpdateChannelClassRequest as Schemas_UpdateChannelClassRequest,
  UpdateChannelClassResponseContent as Schemas_UpdateChannelClassResponseContent,
  UpdateChannelPlacementGroupRequest as Schemas_UpdateChannelPlacementGroupRequest,
  UpdateChannelPlacementGroupResponseContent as Schemas_UpdateChannelPlacementGroupResponseContent,
  UpdateChannelRequest as Schemas_UpdateChannelRequest,
  UpdateChannelResponseContent as Schemas_UpdateChannelResponseContent,
  UpdateCloudWatchAlarmTemplateGroupRequest as Schemas_UpdateCloudWatchAlarmTemplateGroupRequest,
  UpdateCloudWatchAlarmTemplateGroupResponseContent as Schemas_UpdateCloudWatchAlarmTemplateGroupResponseContent,
  UpdateCloudWatchAlarmTemplateRequest as Schemas_UpdateCloudWatchAlarmTemplateRequest,
  UpdateCloudWatchAlarmTemplateResponseContent as Schemas_UpdateCloudWatchAlarmTemplateResponseContent,
  UpdateClusterRequest as Schemas_UpdateClusterRequest,
  UpdateClusterResponseContent as Schemas_UpdateClusterResponseContent,
  UpdateEventBridgeRuleTemplateGroupRequest as Schemas_UpdateEventBridgeRuleTemplateGroupRequest,
  UpdateEventBridgeRuleTemplateGroupResponseContent as Schemas_UpdateEventBridgeRuleTemplateGroupResponseContent,
  UpdateEventBridgeRuleTemplateRequest as Schemas_UpdateEventBridgeRuleTemplateRequest,
  UpdateEventBridgeRuleTemplateResponseContent as Schemas_UpdateEventBridgeRuleTemplateResponseContent,
  UpdateInputDeviceRequest as Schemas_UpdateInputDeviceRequest,
  UpdateInputDeviceResponseContent as Schemas_UpdateInputDeviceResponseContent,
  UpdateInputRequest as Schemas_UpdateInputRequest,
  UpdateInputResponseContent as Schemas_UpdateInputResponseContent,
  UpdateInputSecurityGroupRequest as Schemas_UpdateInputSecurityGroupRequest,
  UpdateInputSecurityGroupResponseContent as Schemas_UpdateInputSecurityGroupResponseContent,
  UpdateMultiplexProgramRequest as Schemas_UpdateMultiplexProgramRequest,
  UpdateMultiplexProgramResponseContent as Schemas_UpdateMultiplexProgramResponseContent,
  UpdateMultiplexRequest as Schemas_UpdateMultiplexRequest,
  UpdateMultiplexResponseContent as Schemas_UpdateMultiplexResponseContent,
  UpdateNetworkRequest as Schemas_UpdateNetworkRequest,
  UpdateNetworkResponseContent as Schemas_UpdateNetworkResponseContent,
  UpdateNodeRequest as Schemas_UpdateNodeRequest,
  UpdateNodeResponseContent as Schemas_UpdateNodeResponseContent,
  UpdateNodeStateRequest as Schemas_UpdateNodeStateRequest,
  UpdateNodeStateResponseContent as Schemas_UpdateNodeStateResponseContent,
  UpdateReservationRequest as Schemas_UpdateReservationRequest,
  UpdateReservationResponseContent as Schemas_UpdateReservationResponseContent,
  UpdateSdiSourceRequest as Schemas_UpdateSdiSourceRequest,
  UpdateSdiSourceResponseContent as Schemas_UpdateSdiSourceResponseContent,
} from "./schemas.js";

export const mediaLiveService: AwsServiceDefinition = {
  service: "com.amazonaws.medialive#MediaLive",
  version: "2017-10-14",
  protocol: "restJson1",
  signingName: "medialive",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://medialive.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://medialive.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://medialive.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://medialive.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://medialive.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://medialive.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://medialive-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://medialive-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://medialive-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://medialive-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://medialive-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://medialive-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://medialive.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://medialive.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://medialive.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://medialive.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://medialive.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://medialive.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://medialive-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://medialive-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://medialive-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://medialive-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://medialive-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://medialive-fips.{region}.api.amazonwebservices.eu",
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

const mediaLiveErrorBadGatewayException = {
  name: "BadGatewayException",
  retryable: null,
  schema: Schemas_BadGatewayException,
};

const mediaLiveErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const mediaLiveErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const mediaLiveErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const mediaLiveErrorGatewayTimeoutException = {
  name: "GatewayTimeoutException",
  retryable: null,
  schema: Schemas_GatewayTimeoutException,
};

const mediaLiveErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: Schemas_InternalServerErrorException,
};

const mediaLiveErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const mediaLiveErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const mediaLiveErrorUnprocessableEntityException = {
  name: "UnprocessableEntityException",
  retryable: null,
  schema: Schemas_UnprocessableEntityException,
};

const acceptInputDeviceTransferOperation = () =>
  ({
    name: "AcceptInputDeviceTransfer",
    method: "POST",
    path: "/prod/inputDevices/:InputDeviceId/accept",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AcceptInputDeviceTransferRequest.mapFields(
        FxStruct_pick(["InputDeviceId"]),
      ),
    },
    input: Schemas_AcceptInputDeviceTransferRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const batchDeleteOperation = () =>
  ({
    name: "BatchDelete",
    method: "POST",
    path: "/prod/batch/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchDeleteRequest.mapFields(
        FxStruct_pick([
          "inputIds",
          "inputSecurityGroupIds",
          "multiplexIds",
          "channelIds",
        ]),
      ),
    },
    input: Schemas_BatchDeleteRequest,
    output: Schemas_BatchDeleteResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const batchStartOperation = () =>
  ({
    name: "BatchStart",
    method: "POST",
    path: "/prod/batch/start",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchStartRequest.mapFields(
        FxStruct_pick(["multiplexIds", "channelIds"]),
      ),
    },
    input: Schemas_BatchStartRequest,
    output: Schemas_BatchStartResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const batchStopOperation = () =>
  ({
    name: "BatchStop",
    method: "POST",
    path: "/prod/batch/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchStopRequest.mapFields(
        FxStruct_pick(["multiplexIds", "channelIds"]),
      ),
    },
    input: Schemas_BatchStopRequest,
    output: Schemas_BatchStopResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const batchUpdateScheduleOperation = () =>
  ({
    name: "BatchUpdateSchedule",
    method: "PUT",
    path: "/prod/channels/:ChannelId/schedule",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchUpdateScheduleRequest.mapFields(
        FxStruct_pick(["ChannelId"]),
      ),
      payload: Schemas_BatchUpdateScheduleRequest.mapFields(
        FxStruct_pick(["creates", "deletes"]),
      ),
    },
    input: Schemas_BatchUpdateScheduleRequest,
    output: Schemas_BatchUpdateScheduleResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const cancelInputDeviceTransferOperation = () =>
  ({
    name: "CancelInputDeviceTransfer",
    method: "POST",
    path: "/prod/inputDevices/:InputDeviceId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelInputDeviceTransferRequest.mapFields(
        FxStruct_pick(["InputDeviceId"]),
      ),
    },
    input: Schemas_CancelInputDeviceTransferRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const claimDeviceOperation = () =>
  ({
    name: "ClaimDevice",
    method: "POST",
    path: "/prod/claimDevice",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ClaimDeviceRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_ClaimDeviceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const createChannelOperation = () =>
  ({
    name: "CreateChannel",
    method: "POST",
    path: "/prod/channels",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateChannelRequest.mapFields(
        FxStruct_pick([
          "inputAttachments",
          "inputSpecification",
          "channelSecurityGroups",
          "requestId",
          "destinations",
          "vpc",
          "channelEngineVersion",
          "dryRun",
          "maintenance",
          "logLevel",
          "roleArn",
          "name",
          "channelClass",
          "encoderSettings",
          "linkedChannelSettings",
          "anywhereSettings",
          "cdiInputSpecification",
          "tags",
          "inferenceSettings",
          "reserved",
        ]),
      ),
    },
    input: Schemas_CreateChannelRequest,
    output: Schemas_CreateChannelResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const createChannelPlacementGroupOperation = () =>
  ({
    name: "CreateChannelPlacementGroup",
    method: "POST",
    path: "/prod/clusters/:ClusterId/channelplacementgroups",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateChannelPlacementGroupRequest.mapFields(
        FxStruct_pick(["ClusterId"]),
      ),
      payload: Schemas_CreateChannelPlacementGroupRequest.mapFields(
        FxStruct_pick(["requestId", "nodes", "tags", "name"]),
      ),
    },
    input: Schemas_CreateChannelPlacementGroupRequest,
    output: Schemas_CreateChannelPlacementGroupResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const createCloudWatchAlarmTemplateOperation = () =>
  ({
    name: "CreateCloudWatchAlarmTemplate",
    method: "POST",
    path: "/prod/cloudwatch-alarm-templates",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateCloudWatchAlarmTemplateRequest.mapFields(
        FxStruct_pick([
          "targetResourceType",
          "comparisonOperator",
          "treatMissingData",
          "description",
          "requestId",
          "period",
          "evaluationPeriods",
          "groupIdentifier",
          "name",
          "metricName",
          "statistic",
          "datapointsToAlarm",
          "tags",
          "threshold",
        ]),
      ),
    },
    input: Schemas_CreateCloudWatchAlarmTemplateRequest,
    output: Schemas_CreateCloudWatchAlarmTemplateResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const createCloudWatchAlarmTemplateGroupOperation = () =>
  ({
    name: "CreateCloudWatchAlarmTemplateGroup",
    method: "POST",
    path: "/prod/cloudwatch-alarm-template-groups",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateCloudWatchAlarmTemplateGroupRequest.mapFields(
        FxStruct_pick(["description", "requestId", "tags", "name"]),
      ),
    },
    input: Schemas_CreateCloudWatchAlarmTemplateGroupRequest,
    output: Schemas_CreateCloudWatchAlarmTemplateGroupResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const createClusterOperation = () =>
  ({
    name: "CreateCluster",
    method: "POST",
    path: "/prod/clusters",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateClusterRequest.mapFields(
        FxStruct_pick([
          "networkSettings",
          "instanceRoleArn",
          "requestId",
          "clusterType",
          "tags",
          "name",
        ]),
      ),
    },
    input: Schemas_CreateClusterRequest,
    output: Schemas_CreateClusterResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const createEventBridgeRuleTemplateOperation = () =>
  ({
    name: "CreateEventBridgeRuleTemplate",
    method: "POST",
    path: "/prod/eventbridge-rule-templates",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateEventBridgeRuleTemplateRequest.mapFields(
        FxStruct_pick([
          "description",
          "requestId",
          "eventTargets",
          "eventType",
          "tags",
          "groupIdentifier",
          "name",
        ]),
      ),
    },
    input: Schemas_CreateEventBridgeRuleTemplateRequest,
    output: Schemas_CreateEventBridgeRuleTemplateResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const createEventBridgeRuleTemplateGroupOperation = () =>
  ({
    name: "CreateEventBridgeRuleTemplateGroup",
    method: "POST",
    path: "/prod/eventbridge-rule-template-groups",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateEventBridgeRuleTemplateGroupRequest.mapFields(
        FxStruct_pick(["description", "requestId", "tags", "name"]),
      ),
    },
    input: Schemas_CreateEventBridgeRuleTemplateGroupRequest,
    output: Schemas_CreateEventBridgeRuleTemplateGroupResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const createInputOperation = () =>
  ({
    name: "CreateInput",
    method: "POST",
    path: "/prod/inputs",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateInputRequest.mapFields(
        FxStruct_pick([
          "srtSettings",
          "inputNetworkLocation",
          "requestId",
          "destinations",
          "vpc",
          "mediaConnectFlows",
          "sources",
          "roleArn",
          "name",
          "routerSettings",
          "type",
          "smpte2110ReceiverGroupSettings",
          "sdiSources",
          "inputSecurityGroups",
          "multicastSettings",
          "inputDevices",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateInputRequest,
    output: Schemas_CreateInputResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const createInputSecurityGroupOperation = () =>
  ({
    name: "CreateInputSecurityGroup",
    method: "POST",
    path: "/prod/inputSecurityGroups",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateInputSecurityGroupRequest.mapFields(
        FxStruct_pick(["whitelistRules", "tags"]),
      ),
    },
    input: Schemas_CreateInputSecurityGroupRequest,
    output: Schemas_CreateInputSecurityGroupResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const createMultiplexOperation = () =>
  ({
    name: "CreateMultiplex",
    method: "POST",
    path: "/prod/multiplexes",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateMultiplexRequest.mapFields(
        FxStruct_pick([
          "requestId",
          "multiplexSettings",
          "availabilityZones",
          "tags",
          "name",
        ]),
      ),
    },
    input: Schemas_CreateMultiplexRequest,
    output: Schemas_CreateMultiplexResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const createMultiplexProgramOperation = () =>
  ({
    name: "CreateMultiplexProgram",
    method: "POST",
    path: "/prod/multiplexes/:MultiplexId/programs",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateMultiplexProgramRequest.mapFields(
        FxStruct_pick(["MultiplexId"]),
      ),
      payload: Schemas_CreateMultiplexProgramRequest.mapFields(
        FxStruct_pick(["requestId", "multiplexProgramSettings", "programName"]),
      ),
    },
    input: Schemas_CreateMultiplexProgramRequest,
    output: Schemas_CreateMultiplexProgramResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const createNetworkOperation = () =>
  ({
    name: "CreateNetwork",
    method: "POST",
    path: "/prod/networks",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateNetworkRequest.mapFields(
        FxStruct_pick(["ipPools", "requestId", "routes", "tags", "name"]),
      ),
    },
    input: Schemas_CreateNetworkRequest,
    output: Schemas_CreateNetworkResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const createNodeOperation = () =>
  ({
    name: "CreateNode",
    method: "POST",
    path: "/prod/clusters/:ClusterId/nodes",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateNodeRequest.mapFields(FxStruct_pick(["ClusterId"])),
      payload: Schemas_CreateNodeRequest.mapFields(
        FxStruct_pick([
          "role",
          "nodeInterfaceMappings",
          "requestId",
          "tags",
          "name",
        ]),
      ),
    },
    input: Schemas_CreateNodeRequest,
    output: Schemas_CreateNodeResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const createNodeRegistrationScriptOperation = () =>
  ({
    name: "CreateNodeRegistrationScript",
    method: "POST",
    path: "/prod/clusters/:ClusterId/nodeRegistrationScript",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateNodeRegistrationScriptRequest.mapFields(
        FxStruct_pick(["ClusterId"]),
      ),
      payload: Schemas_CreateNodeRegistrationScriptRequest.mapFields(
        FxStruct_pick([
          "role",
          "nodeInterfaceMappings",
          "requestId",
          "id",
          "name",
        ]),
      ),
    },
    input: Schemas_CreateNodeRegistrationScriptRequest,
    output: Schemas_CreateNodeRegistrationScriptResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const createPartnerInputOperation = () =>
  ({
    name: "CreatePartnerInput",
    method: "POST",
    path: "/prod/inputs/:InputId/partners",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreatePartnerInputRequest.mapFields(
        FxStruct_pick(["InputId"]),
      ),
      payload: Schemas_CreatePartnerInputRequest.mapFields(
        FxStruct_pick(["requestId", "tags"]),
      ),
    },
    input: Schemas_CreatePartnerInputRequest,
    output: Schemas_CreatePartnerInputResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const createSdiSourceOperation = () =>
  ({
    name: "CreateSdiSource",
    method: "POST",
    path: "/prod/sdiSources",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSdiSourceRequest.mapFields(
        FxStruct_pick(["type", "requestId", "mode", "tags", "name"]),
      ),
    },
    input: Schemas_CreateSdiSourceRequest,
    output: Schemas_CreateSdiSourceResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const createSignalMapOperation = () =>
  ({
    name: "CreateSignalMap",
    method: "POST",
    path: "/prod/signal-maps",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateSignalMapRequest.mapFields(
        FxStruct_pick([
          "description",
          "requestId",
          "eventBridgeRuleTemplateGroupIdentifiers",
          "discoveryEntryPointArn",
          "cloudWatchAlarmTemplateGroupIdentifiers",
          "tags",
          "name",
        ]),
      ),
    },
    input: Schemas_CreateSignalMapRequest,
    output: Schemas_CreateSignalMapResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const createTagsOperation = () =>
  ({
    name: "CreateTags",
    method: "POST",
    path: "/prod/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_CreateTagsRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_CreateTagsRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_CreateTagsRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
    ],
  }) as const;

const deleteChannelOperation = () =>
  ({
    name: "DeleteChannel",
    method: "DELETE",
    path: "/prod/channels/:ChannelId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteChannelRequest.mapFields(
        FxStruct_pick(["ChannelId"]),
      ),
    },
    input: Schemas_DeleteChannelRequest,
    output: Schemas_DeleteChannelResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const deleteChannelPlacementGroupOperation = () =>
  ({
    name: "DeleteChannelPlacementGroup",
    method: "DELETE",
    path: "/prod/clusters/:ClusterId/channelplacementgroups/:ChannelPlacementGroupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteChannelPlacementGroupRequest.mapFields(
        FxStruct_pick(["ChannelPlacementGroupId", "ClusterId"]),
      ),
    },
    input: Schemas_DeleteChannelPlacementGroupRequest,
    output: Schemas_DeleteChannelPlacementGroupResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const deleteCloudWatchAlarmTemplateOperation = () =>
  ({
    name: "DeleteCloudWatchAlarmTemplate",
    method: "DELETE",
    path: "/prod/cloudwatch-alarm-templates/:Identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteCloudWatchAlarmTemplateRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteCloudWatchAlarmTemplateRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const deleteCloudWatchAlarmTemplateGroupOperation = () =>
  ({
    name: "DeleteCloudWatchAlarmTemplateGroup",
    method: "DELETE",
    path: "/prod/cloudwatch-alarm-template-groups/:Identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteCloudWatchAlarmTemplateGroupRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteCloudWatchAlarmTemplateGroupRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const deleteClusterOperation = () =>
  ({
    name: "DeleteCluster",
    method: "DELETE",
    path: "/prod/clusters/:ClusterId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteClusterRequest.mapFields(
        FxStruct_pick(["ClusterId"]),
      ),
    },
    input: Schemas_DeleteClusterRequest,
    output: Schemas_DeleteClusterResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const deleteEventBridgeRuleTemplateOperation = () =>
  ({
    name: "DeleteEventBridgeRuleTemplate",
    method: "DELETE",
    path: "/prod/eventbridge-rule-templates/:Identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteEventBridgeRuleTemplateRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteEventBridgeRuleTemplateRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const deleteEventBridgeRuleTemplateGroupOperation = () =>
  ({
    name: "DeleteEventBridgeRuleTemplateGroup",
    method: "DELETE",
    path: "/prod/eventbridge-rule-template-groups/:Identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteEventBridgeRuleTemplateGroupRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteEventBridgeRuleTemplateGroupRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const deleteInputOperation = () =>
  ({
    name: "DeleteInput",
    method: "DELETE",
    path: "/prod/inputs/:InputId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteInputRequest.mapFields(FxStruct_pick(["InputId"])),
    },
    input: Schemas_DeleteInputRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const deleteInputSecurityGroupOperation = () =>
  ({
    name: "DeleteInputSecurityGroup",
    method: "DELETE",
    path: "/prod/inputSecurityGroups/:InputSecurityGroupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteInputSecurityGroupRequest.mapFields(
        FxStruct_pick(["InputSecurityGroupId"]),
      ),
    },
    input: Schemas_DeleteInputSecurityGroupRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const deleteMultiplexOperation = () =>
  ({
    name: "DeleteMultiplex",
    method: "DELETE",
    path: "/prod/multiplexes/:MultiplexId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteMultiplexRequest.mapFields(
        FxStruct_pick(["MultiplexId"]),
      ),
    },
    input: Schemas_DeleteMultiplexRequest,
    output: Schemas_DeleteMultiplexResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const deleteMultiplexProgramOperation = () =>
  ({
    name: "DeleteMultiplexProgram",
    method: "DELETE",
    path: "/prod/multiplexes/:MultiplexId/programs/:ProgramName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteMultiplexProgramRequest.mapFields(
        FxStruct_pick(["MultiplexId", "ProgramName"]),
      ),
    },
    input: Schemas_DeleteMultiplexProgramRequest,
    output: Schemas_DeleteMultiplexProgramResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const deleteNetworkOperation = () =>
  ({
    name: "DeleteNetwork",
    method: "DELETE",
    path: "/prod/networks/:NetworkId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteNetworkRequest.mapFields(
        FxStruct_pick(["NetworkId"]),
      ),
    },
    input: Schemas_DeleteNetworkRequest,
    output: Schemas_DeleteNetworkResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const deleteNodeOperation = () =>
  ({
    name: "DeleteNode",
    method: "DELETE",
    path: "/prod/clusters/:ClusterId/nodes/:NodeId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteNodeRequest.mapFields(
        FxStruct_pick(["ClusterId", "NodeId"]),
      ),
    },
    input: Schemas_DeleteNodeRequest,
    output: Schemas_DeleteNodeResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const deleteReservationOperation = () =>
  ({
    name: "DeleteReservation",
    method: "DELETE",
    path: "/prod/reservations/:ReservationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteReservationRequest.mapFields(
        FxStruct_pick(["ReservationId"]),
      ),
    },
    input: Schemas_DeleteReservationRequest,
    output: Schemas_DeleteReservationResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const deleteScheduleOperation = () =>
  ({
    name: "DeleteSchedule",
    method: "DELETE",
    path: "/prod/channels/:ChannelId/schedule",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteScheduleRequest.mapFields(
        FxStruct_pick(["ChannelId"]),
      ),
    },
    input: Schemas_DeleteScheduleRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const deleteSdiSourceOperation = () =>
  ({
    name: "DeleteSdiSource",
    method: "DELETE",
    path: "/prod/sdiSources/:SdiSourceId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteSdiSourceRequest.mapFields(
        FxStruct_pick(["SdiSourceId"]),
      ),
    },
    input: Schemas_DeleteSdiSourceRequest,
    output: Schemas_DeleteSdiSourceResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const deleteSignalMapOperation = () =>
  ({
    name: "DeleteSignalMap",
    method: "DELETE",
    path: "/prod/signal-maps/:Identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteSignalMapRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteSignalMapRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const deleteTagsOperation = () =>
  ({
    name: "DeleteTags",
    method: "DELETE",
    path: "/prod/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteTagsRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_DeleteTagsRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_DeleteTagsRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
    ],
  }) as const;

const describeAccountConfigurationOperation = () =>
  ({
    name: "DescribeAccountConfiguration",
    method: "GET",
    path: "/prod/accountConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DescribeAccountConfigurationRequest,
    output: Schemas_DescribeAccountConfigurationResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const describeChannelOperation = () =>
  ({
    name: "DescribeChannel",
    method: "GET",
    path: "/prod/channels/:ChannelId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeChannelRequest.mapFields(
        FxStruct_pick(["ChannelId"]),
      ),
    },
    input: Schemas_DescribeChannelRequest,
    output: Schemas_DescribeChannelResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const describeChannelPlacementGroupOperation = () =>
  ({
    name: "DescribeChannelPlacementGroup",
    method: "GET",
    path: "/prod/clusters/:ClusterId/channelplacementgroups/:ChannelPlacementGroupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeChannelPlacementGroupRequest.mapFields(
        FxStruct_pick(["ChannelPlacementGroupId", "ClusterId"]),
      ),
    },
    input: Schemas_DescribeChannelPlacementGroupRequest,
    output: Schemas_DescribeChannelPlacementGroupResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const describeClusterOperation = () =>
  ({
    name: "DescribeCluster",
    method: "GET",
    path: "/prod/clusters/:ClusterId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeClusterRequest.mapFields(
        FxStruct_pick(["ClusterId"]),
      ),
    },
    input: Schemas_DescribeClusterRequest,
    output: Schemas_DescribeClusterResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const describeInputOperation = () =>
  ({
    name: "DescribeInput",
    method: "GET",
    path: "/prod/inputs/:InputId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeInputRequest.mapFields(
        FxStruct_pick(["InputId"]),
      ),
    },
    input: Schemas_DescribeInputRequest,
    output: Schemas_DescribeInputResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const describeInputDeviceOperation = () =>
  ({
    name: "DescribeInputDevice",
    method: "GET",
    path: "/prod/inputDevices/:InputDeviceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeInputDeviceRequest.mapFields(
        FxStruct_pick(["InputDeviceId"]),
      ),
    },
    input: Schemas_DescribeInputDeviceRequest,
    output: Schemas_DescribeInputDeviceResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const describeInputDeviceThumbnailOperation = () =>
  ({
    name: "DescribeInputDeviceThumbnail",
    method: "GET",
    path: "/prod/inputDevices/:InputDeviceId/thumbnailData",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeInputDeviceThumbnailRequest.mapFields(
        FxStruct_pick(["InputDeviceId"]),
      ),
      headers: Schemas_DescribeInputDeviceThumbnailRequest.mapFields(
        FxStruct_pick(["Accept"]),
      ).pipe(
        FxSchema_encodeKeys({
          Accept: "accept",
        }),
      ),
    },
    input: Schemas_DescribeInputDeviceThumbnailRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_DescribeInputDeviceThumbnailResponse.mapFields(
          FxStruct_pick([
            "ContentType",
            "ContentLength",
            "ETag",
            "LastModified",
          ]),
        ).pipe(
          FxSchema_encodeKeys({
            ContentType: "content-type",
            ContentLength: "content-length",
            ETag: "etag",
            LastModified: "last-modified",
          }),
        ),
      ),
    ),
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const describeInputSecurityGroupOperation = () =>
  ({
    name: "DescribeInputSecurityGroup",
    method: "GET",
    path: "/prod/inputSecurityGroups/:InputSecurityGroupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeInputSecurityGroupRequest.mapFields(
        FxStruct_pick(["InputSecurityGroupId"]),
      ),
    },
    input: Schemas_DescribeInputSecurityGroupRequest,
    output: Schemas_DescribeInputSecurityGroupResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const describeMultiplexOperation = () =>
  ({
    name: "DescribeMultiplex",
    method: "GET",
    path: "/prod/multiplexes/:MultiplexId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeMultiplexRequest.mapFields(
        FxStruct_pick(["MultiplexId"]),
      ),
    },
    input: Schemas_DescribeMultiplexRequest,
    output: Schemas_DescribeMultiplexResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const describeMultiplexProgramOperation = () =>
  ({
    name: "DescribeMultiplexProgram",
    method: "GET",
    path: "/prod/multiplexes/:MultiplexId/programs/:ProgramName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeMultiplexProgramRequest.mapFields(
        FxStruct_pick(["MultiplexId", "ProgramName"]),
      ),
    },
    input: Schemas_DescribeMultiplexProgramRequest,
    output: Schemas_DescribeMultiplexProgramResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const describeNetworkOperation = () =>
  ({
    name: "DescribeNetwork",
    method: "GET",
    path: "/prod/networks/:NetworkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeNetworkRequest.mapFields(
        FxStruct_pick(["NetworkId"]),
      ),
    },
    input: Schemas_DescribeNetworkRequest,
    output: Schemas_DescribeNetworkResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const describeNodeOperation = () =>
  ({
    name: "DescribeNode",
    method: "GET",
    path: "/prod/clusters/:ClusterId/nodes/:NodeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeNodeRequest.mapFields(
        FxStruct_pick(["ClusterId", "NodeId"]),
      ),
    },
    input: Schemas_DescribeNodeRequest,
    output: Schemas_DescribeNodeResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const describeOfferingOperation = () =>
  ({
    name: "DescribeOffering",
    method: "GET",
    path: "/prod/offerings/:OfferingId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeOfferingRequest.mapFields(
        FxStruct_pick(["OfferingId"]),
      ),
    },
    input: Schemas_DescribeOfferingRequest,
    output: Schemas_DescribeOfferingResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const describeReservationOperation = () =>
  ({
    name: "DescribeReservation",
    method: "GET",
    path: "/prod/reservations/:ReservationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeReservationRequest.mapFields(
        FxStruct_pick(["ReservationId"]),
      ),
    },
    input: Schemas_DescribeReservationRequest,
    output: Schemas_DescribeReservationResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const describeScheduleOperation = () =>
  ({
    name: "DescribeSchedule",
    method: "GET",
    path: "/prod/channels/:ChannelId/schedule",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeScheduleRequest.mapFields(
        FxStruct_pick(["ChannelId"]),
      ),
      query: Schemas_DescribeScheduleRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_DescribeScheduleRequest,
    output: Schemas_DescribeScheduleResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const describeSdiSourceOperation = () =>
  ({
    name: "DescribeSdiSource",
    method: "GET",
    path: "/prod/sdiSources/:SdiSourceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeSdiSourceRequest.mapFields(
        FxStruct_pick(["SdiSourceId"]),
      ),
    },
    input: Schemas_DescribeSdiSourceRequest,
    output: Schemas_DescribeSdiSourceResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const describeThumbnailsOperation = () =>
  ({
    name: "DescribeThumbnails",
    method: "GET",
    path: "/prod/channels/:ChannelId/thumbnails",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeThumbnailsRequest.mapFields(
        FxStruct_pick(["ChannelId"]),
      ),
      query: Schemas_DescribeThumbnailsRequest.mapFields(
        FxStruct_pick(["PipelineId", "ThumbnailType"]),
      ).pipe(
        FxSchema_encodeKeys({
          PipelineId: "pipelineId",
          ThumbnailType: "thumbnailType",
        }),
      ),
    },
    input: Schemas_DescribeThumbnailsRequest,
    output: Schemas_DescribeThumbnailsResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const getCloudWatchAlarmTemplateOperation = () =>
  ({
    name: "GetCloudWatchAlarmTemplate",
    method: "GET",
    path: "/prod/cloudwatch-alarm-templates/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCloudWatchAlarmTemplateRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetCloudWatchAlarmTemplateRequest,
    output: Schemas_GetCloudWatchAlarmTemplateResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const getCloudWatchAlarmTemplateGroupOperation = () =>
  ({
    name: "GetCloudWatchAlarmTemplateGroup",
    method: "GET",
    path: "/prod/cloudwatch-alarm-template-groups/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCloudWatchAlarmTemplateGroupRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetCloudWatchAlarmTemplateGroupRequest,
    output: Schemas_GetCloudWatchAlarmTemplateGroupResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const getEventBridgeRuleTemplateOperation = () =>
  ({
    name: "GetEventBridgeRuleTemplate",
    method: "GET",
    path: "/prod/eventbridge-rule-templates/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEventBridgeRuleTemplateRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetEventBridgeRuleTemplateRequest,
    output: Schemas_GetEventBridgeRuleTemplateResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const getEventBridgeRuleTemplateGroupOperation = () =>
  ({
    name: "GetEventBridgeRuleTemplateGroup",
    method: "GET",
    path: "/prod/eventbridge-rule-template-groups/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEventBridgeRuleTemplateGroupRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetEventBridgeRuleTemplateGroupRequest,
    output: Schemas_GetEventBridgeRuleTemplateGroupResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const getSignalMapOperation = () =>
  ({
    name: "GetSignalMap",
    method: "GET",
    path: "/prod/signal-maps/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSignalMapRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetSignalMapRequest,
    output: Schemas_GetSignalMapResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listAlertsOperation = () =>
  ({
    name: "ListAlerts",
    method: "GET",
    path: "/prod/channels/:ChannelId/alerts",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAlertsRequest.mapFields(FxStruct_pick(["ChannelId"])),
      query: Schemas_ListAlertsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "StateFilter"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          StateFilter: "stateFilter",
        }),
      ),
    },
    input: Schemas_ListAlertsRequest,
    output: Schemas_ListAlertsResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listChannelPlacementGroupsOperation = () =>
  ({
    name: "ListChannelPlacementGroups",
    method: "GET",
    path: "/prod/clusters/:ClusterId/channelplacementgroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListChannelPlacementGroupsRequest.mapFields(
        FxStruct_pick(["ClusterId"]),
      ),
      query: Schemas_ListChannelPlacementGroupsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListChannelPlacementGroupsRequest,
    output: Schemas_ListChannelPlacementGroupsResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listChannelsOperation = () =>
  ({
    name: "ListChannels",
    method: "GET",
    path: "/prod/channels",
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
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listCloudWatchAlarmTemplateGroupsOperation = () =>
  ({
    name: "ListCloudWatchAlarmTemplateGroups",
    method: "GET",
    path: "/prod/cloudwatch-alarm-template-groups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCloudWatchAlarmTemplateGroupsRequest.mapFields(
        FxStruct_pick([
          "SignalMapIdentifier",
          "NextToken",
          "Scope",
          "MaxResults",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          SignalMapIdentifier: "signalMapIdentifier",
          NextToken: "nextToken",
          Scope: "scope",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListCloudWatchAlarmTemplateGroupsRequest,
    output: Schemas_ListCloudWatchAlarmTemplateGroupsResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listCloudWatchAlarmTemplatesOperation = () =>
  ({
    name: "ListCloudWatchAlarmTemplates",
    method: "GET",
    path: "/prod/cloudwatch-alarm-templates",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCloudWatchAlarmTemplatesRequest.mapFields(
        FxStruct_pick([
          "SignalMapIdentifier",
          "NextToken",
          "Scope",
          "MaxResults",
          "GroupIdentifier",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          SignalMapIdentifier: "signalMapIdentifier",
          NextToken: "nextToken",
          Scope: "scope",
          MaxResults: "maxResults",
          GroupIdentifier: "groupIdentifier",
        }),
      ),
    },
    input: Schemas_ListCloudWatchAlarmTemplatesRequest,
    output: Schemas_ListCloudWatchAlarmTemplatesResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listClusterAlertsOperation = () =>
  ({
    name: "ListClusterAlerts",
    method: "GET",
    path: "/prod/clusters/:ClusterId/alerts",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListClusterAlertsRequest.mapFields(
        FxStruct_pick(["ClusterId"]),
      ),
      query: Schemas_ListClusterAlertsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "StateFilter"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          StateFilter: "stateFilter",
        }),
      ),
    },
    input: Schemas_ListClusterAlertsRequest,
    output: Schemas_ListClusterAlertsResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listClustersOperation = () =>
  ({
    name: "ListClusters",
    method: "GET",
    path: "/prod/clusters",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListClustersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListClustersRequest,
    output: Schemas_ListClustersResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listEventBridgeRuleTemplateGroupsOperation = () =>
  ({
    name: "ListEventBridgeRuleTemplateGroups",
    method: "GET",
    path: "/prod/eventbridge-rule-template-groups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEventBridgeRuleTemplateGroupsRequest.mapFields(
        FxStruct_pick(["SignalMapIdentifier", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          SignalMapIdentifier: "signalMapIdentifier",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListEventBridgeRuleTemplateGroupsRequest,
    output: Schemas_ListEventBridgeRuleTemplateGroupsResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listEventBridgeRuleTemplatesOperation = () =>
  ({
    name: "ListEventBridgeRuleTemplates",
    method: "GET",
    path: "/prod/eventbridge-rule-templates",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEventBridgeRuleTemplatesRequest.mapFields(
        FxStruct_pick([
          "SignalMapIdentifier",
          "NextToken",
          "MaxResults",
          "GroupIdentifier",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          SignalMapIdentifier: "signalMapIdentifier",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          GroupIdentifier: "groupIdentifier",
        }),
      ),
    },
    input: Schemas_ListEventBridgeRuleTemplatesRequest,
    output: Schemas_ListEventBridgeRuleTemplatesResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listInputDeviceTransfersOperation = () =>
  ({
    name: "ListInputDeviceTransfers",
    method: "GET",
    path: "/prod/inputDeviceTransfers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListInputDeviceTransfersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "TransferType"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          TransferType: "transferType",
        }),
      ),
    },
    input: Schemas_ListInputDeviceTransfersRequest,
    output: Schemas_ListInputDeviceTransfersResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const listInputDevicesOperation = () =>
  ({
    name: "ListInputDevices",
    method: "GET",
    path: "/prod/inputDevices",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListInputDevicesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListInputDevicesRequest,
    output: Schemas_ListInputDevicesResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listInputSecurityGroupsOperation = () =>
  ({
    name: "ListInputSecurityGroups",
    method: "GET",
    path: "/prod/inputSecurityGroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListInputSecurityGroupsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListInputSecurityGroupsRequest,
    output: Schemas_ListInputSecurityGroupsResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listInputsOperation = () =>
  ({
    name: "ListInputs",
    method: "GET",
    path: "/prod/inputs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListInputsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListInputsRequest,
    output: Schemas_ListInputsResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listMultiplexAlertsOperation = () =>
  ({
    name: "ListMultiplexAlerts",
    method: "GET",
    path: "/prod/multiplexes/:MultiplexId/alerts",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListMultiplexAlertsRequest.mapFields(
        FxStruct_pick(["MultiplexId"]),
      ),
      query: Schemas_ListMultiplexAlertsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "StateFilter"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          StateFilter: "stateFilter",
        }),
      ),
    },
    input: Schemas_ListMultiplexAlertsRequest,
    output: Schemas_ListMultiplexAlertsResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listMultiplexProgramsOperation = () =>
  ({
    name: "ListMultiplexPrograms",
    method: "GET",
    path: "/prod/multiplexes/:MultiplexId/programs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListMultiplexProgramsRequest.mapFields(
        FxStruct_pick(["MultiplexId"]),
      ),
      query: Schemas_ListMultiplexProgramsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListMultiplexProgramsRequest,
    output: Schemas_ListMultiplexProgramsResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listMultiplexesOperation = () =>
  ({
    name: "ListMultiplexes",
    method: "GET",
    path: "/prod/multiplexes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMultiplexesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListMultiplexesRequest,
    output: Schemas_ListMultiplexesResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listNetworksOperation = () =>
  ({
    name: "ListNetworks",
    method: "GET",
    path: "/prod/networks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListNetworksRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListNetworksRequest,
    output: Schemas_ListNetworksResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listNodesOperation = () =>
  ({
    name: "ListNodes",
    method: "GET",
    path: "/prod/clusters/:ClusterId/nodes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListNodesRequest.mapFields(FxStruct_pick(["ClusterId"])),
      query: Schemas_ListNodesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListNodesRequest,
    output: Schemas_ListNodesResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listOfferingsOperation = () =>
  ({
    name: "ListOfferings",
    method: "GET",
    path: "/prod/offerings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListOfferingsRequest.mapFields(
        FxStruct_pick([
          "ChannelClass",
          "Codec",
          "VideoQuality",
          "NextToken",
          "MaxResults",
          "MaximumBitrate",
          "SpecialFeature",
          "Duration",
          "ResourceType",
          "ChannelConfiguration",
          "MaximumFramerate",
          "Resolution",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          ChannelClass: "channelClass",
          Codec: "codec",
          VideoQuality: "videoQuality",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          MaximumBitrate: "maximumBitrate",
          SpecialFeature: "specialFeature",
          Duration: "duration",
          ResourceType: "resourceType",
          ChannelConfiguration: "channelConfiguration",
          MaximumFramerate: "maximumFramerate",
          Resolution: "resolution",
        }),
      ),
    },
    input: Schemas_ListOfferingsRequest,
    output: Schemas_ListOfferingsResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listReservationsOperation = () =>
  ({
    name: "ListReservations",
    method: "GET",
    path: "/prod/reservations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListReservationsRequest.mapFields(
        FxStruct_pick([
          "ChannelClass",
          "Codec",
          "VideoQuality",
          "NextToken",
          "MaxResults",
          "MaximumBitrate",
          "SpecialFeature",
          "ResourceType",
          "MaximumFramerate",
          "Resolution",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          ChannelClass: "channelClass",
          Codec: "codec",
          VideoQuality: "videoQuality",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          MaximumBitrate: "maximumBitrate",
          SpecialFeature: "specialFeature",
          ResourceType: "resourceType",
          MaximumFramerate: "maximumFramerate",
          Resolution: "resolution",
        }),
      ),
    },
    input: Schemas_ListReservationsRequest,
    output: Schemas_ListReservationsResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listSdiSourcesOperation = () =>
  ({
    name: "ListSdiSources",
    method: "GET",
    path: "/prod/sdiSources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSdiSourcesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListSdiSourcesRequest,
    output: Schemas_ListSdiSourcesResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listSignalMapsOperation = () =>
  ({
    name: "ListSignalMaps",
    method: "GET",
    path: "/prod/signal-maps",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSignalMapsRequest.mapFields(
        FxStruct_pick([
          "CloudWatchAlarmTemplateGroupIdentifier",
          "NextToken",
          "MaxResults",
          "EventBridgeRuleTemplateGroupIdentifier",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          CloudWatchAlarmTemplateGroupIdentifier:
            "cloudWatchAlarmTemplateGroupIdentifier",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          EventBridgeRuleTemplateGroupIdentifier:
            "eventBridgeRuleTemplateGroupIdentifier",
        }),
      ),
    },
    input: Schemas_ListSignalMapsRequest,
    output: Schemas_ListSignalMapsResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/prod/tags/:ResourceArn",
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
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
    ],
  }) as const;

const listVersionsOperation = () =>
  ({
    name: "ListVersions",
    method: "GET",
    path: "/prod/versions",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_ListVersionsRequest,
    output: Schemas_ListVersionsResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const purchaseOfferingOperation = () =>
  ({
    name: "PurchaseOffering",
    method: "POST",
    path: "/prod/offerings/:OfferingId/purchase",
    idempotencyTokens: ["requestId"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_PurchaseOfferingRequest.mapFields(
        FxStruct_pick(["OfferingId"]),
      ),
      payload: Schemas_PurchaseOfferingRequest.mapFields(
        FxStruct_pick([
          "renewalSettings",
          "requestId",
          "start",
          "count",
          "tags",
          "name",
        ]),
      ),
    },
    input: Schemas_PurchaseOfferingRequest,
    output: Schemas_PurchaseOfferingResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const rebootInputDeviceOperation = () =>
  ({
    name: "RebootInputDevice",
    method: "POST",
    path: "/prod/inputDevices/:InputDeviceId/reboot",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RebootInputDeviceRequest.mapFields(
        FxStruct_pick(["InputDeviceId"]),
      ),
      payload: Schemas_RebootInputDeviceRequest.mapFields(
        FxStruct_pick(["force"]),
      ),
    },
    input: Schemas_RebootInputDeviceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const rejectInputDeviceTransferOperation = () =>
  ({
    name: "RejectInputDeviceTransfer",
    method: "POST",
    path: "/prod/inputDevices/:InputDeviceId/reject",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RejectInputDeviceTransferRequest.mapFields(
        FxStruct_pick(["InputDeviceId"]),
      ),
    },
    input: Schemas_RejectInputDeviceTransferRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const restartChannelPipelinesOperation = () =>
  ({
    name: "RestartChannelPipelines",
    method: "POST",
    path: "/prod/channels/:ChannelId/restartChannelPipelines",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RestartChannelPipelinesRequest.mapFields(
        FxStruct_pick(["ChannelId"]),
      ),
      payload: Schemas_RestartChannelPipelinesRequest.mapFields(
        FxStruct_pick(["pipelineIds"]),
      ),
    },
    input: Schemas_RestartChannelPipelinesRequest,
    output: Schemas_RestartChannelPipelinesResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const startChannelOperation = () =>
  ({
    name: "StartChannel",
    method: "POST",
    path: "/prod/channels/:ChannelId/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartChannelRequest.mapFields(
        FxStruct_pick(["ChannelId"]),
      ),
    },
    input: Schemas_StartChannelRequest,
    output: Schemas_StartChannelResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const startDeleteMonitorDeploymentOperation = () =>
  ({
    name: "StartDeleteMonitorDeployment",
    method: "DELETE",
    path: "/prod/signal-maps/:Identifier/monitor-deployment",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StartDeleteMonitorDeploymentRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_StartDeleteMonitorDeploymentRequest,
    output: Schemas_StartDeleteMonitorDeploymentResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const startInputDeviceOperation = () =>
  ({
    name: "StartInputDevice",
    method: "POST",
    path: "/prod/inputDevices/:InputDeviceId/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartInputDeviceRequest.mapFields(
        FxStruct_pick(["InputDeviceId"]),
      ),
    },
    input: Schemas_StartInputDeviceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const startInputDeviceMaintenanceWindowOperation = () =>
  ({
    name: "StartInputDeviceMaintenanceWindow",
    method: "POST",
    path: "/prod/inputDevices/:InputDeviceId/startInputDeviceMaintenanceWindow",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartInputDeviceMaintenanceWindowRequest.mapFields(
        FxStruct_pick(["InputDeviceId"]),
      ),
    },
    input: Schemas_StartInputDeviceMaintenanceWindowRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const startMonitorDeploymentOperation = () =>
  ({
    name: "StartMonitorDeployment",
    method: "POST",
    path: "/prod/signal-maps/:Identifier/monitor-deployment",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StartMonitorDeploymentRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_StartMonitorDeploymentRequest.mapFields(
        FxStruct_pick(["dryRun"]),
      ),
    },
    input: Schemas_StartMonitorDeploymentRequest,
    output: Schemas_StartMonitorDeploymentResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const startMultiplexOperation = () =>
  ({
    name: "StartMultiplex",
    method: "POST",
    path: "/prod/multiplexes/:MultiplexId/start",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StartMultiplexRequest.mapFields(
        FxStruct_pick(["MultiplexId"]),
      ),
    },
    input: Schemas_StartMultiplexRequest,
    output: Schemas_StartMultiplexResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const startUpdateSignalMapOperation = () =>
  ({
    name: "StartUpdateSignalMap",
    method: "PATCH",
    path: "/prod/signal-maps/:Identifier",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StartUpdateSignalMapRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_StartUpdateSignalMapRequest.mapFields(
        FxStruct_pick([
          "description",
          "eventBridgeRuleTemplateGroupIdentifiers",
          "discoveryEntryPointArn",
          "cloudWatchAlarmTemplateGroupIdentifiers",
          "forceRediscovery",
          "name",
        ]),
      ),
    },
    input: Schemas_StartUpdateSignalMapRequest,
    output: Schemas_StartUpdateSignalMapResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const stopChannelOperation = () =>
  ({
    name: "StopChannel",
    method: "POST",
    path: "/prod/channels/:ChannelId/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopChannelRequest.mapFields(
        FxStruct_pick(["ChannelId"]),
      ),
    },
    input: Schemas_StopChannelRequest,
    output: Schemas_StopChannelResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const stopInputDeviceOperation = () =>
  ({
    name: "StopInputDevice",
    method: "POST",
    path: "/prod/inputDevices/:InputDeviceId/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopInputDeviceRequest.mapFields(
        FxStruct_pick(["InputDeviceId"]),
      ),
    },
    input: Schemas_StopInputDeviceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const stopMultiplexOperation = () =>
  ({
    name: "StopMultiplex",
    method: "POST",
    path: "/prod/multiplexes/:MultiplexId/stop",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StopMultiplexRequest.mapFields(
        FxStruct_pick(["MultiplexId"]),
      ),
    },
    input: Schemas_StopMultiplexRequest,
    output: Schemas_StopMultiplexResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const transferInputDeviceOperation = () =>
  ({
    name: "TransferInputDevice",
    method: "POST",
    path: "/prod/inputDevices/:InputDeviceId/transfer",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TransferInputDeviceRequest.mapFields(
        FxStruct_pick(["InputDeviceId"]),
      ),
      payload: Schemas_TransferInputDeviceRequest.mapFields(
        FxStruct_pick(["targetRegion", "transferMessage", "targetCustomerId"]),
      ),
    },
    input: Schemas_TransferInputDeviceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const updateAccountConfigurationOperation = () =>
  ({
    name: "UpdateAccountConfiguration",
    method: "PUT",
    path: "/prod/accountConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateAccountConfigurationRequest.mapFields(
        FxStruct_pick(["accountConfiguration"]),
      ),
    },
    input: Schemas_UpdateAccountConfigurationRequest,
    output: Schemas_UpdateAccountConfigurationResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const updateChannelOperation = () =>
  ({
    name: "UpdateChannel",
    method: "PUT",
    path: "/prod/channels/:ChannelId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateChannelRequest.mapFields(
        FxStruct_pick(["ChannelId"]),
      ),
      payload: Schemas_UpdateChannelRequest.mapFields(
        FxStruct_pick([
          "inputAttachments",
          "inputSpecification",
          "channelSecurityGroups",
          "specialRouterSettings",
          "destinations",
          "channelEngineVersion",
          "dryRun",
          "maintenance",
          "logLevel",
          "roleArn",
          "name",
          "encoderSettings",
          "linkedChannelSettings",
          "anywhereSettings",
          "cdiInputSpecification",
          "inferenceSettings",
        ]),
      ),
    },
    input: Schemas_UpdateChannelRequest,
    output: Schemas_UpdateChannelResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const updateChannelClassOperation = () =>
  ({
    name: "UpdateChannelClass",
    method: "PUT",
    path: "/prod/channels/:ChannelId/channelClass",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateChannelClassRequest.mapFields(
        FxStruct_pick(["ChannelId"]),
      ),
      payload: Schemas_UpdateChannelClassRequest.mapFields(
        FxStruct_pick(["channelClass", "destinations"]),
      ),
    },
    input: Schemas_UpdateChannelClassRequest,
    output: Schemas_UpdateChannelClassResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const updateChannelPlacementGroupOperation = () =>
  ({
    name: "UpdateChannelPlacementGroup",
    method: "PUT",
    path: "/prod/clusters/:ClusterId/channelplacementgroups/:ChannelPlacementGroupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateChannelPlacementGroupRequest.mapFields(
        FxStruct_pick(["ChannelPlacementGroupId", "ClusterId"]),
      ),
      payload: Schemas_UpdateChannelPlacementGroupRequest.mapFields(
        FxStruct_pick(["nodes", "name"]),
      ),
    },
    input: Schemas_UpdateChannelPlacementGroupRequest,
    output: Schemas_UpdateChannelPlacementGroupResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const updateCloudWatchAlarmTemplateOperation = () =>
  ({
    name: "UpdateCloudWatchAlarmTemplate",
    method: "PATCH",
    path: "/prod/cloudwatch-alarm-templates/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCloudWatchAlarmTemplateRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_UpdateCloudWatchAlarmTemplateRequest.mapFields(
        FxStruct_pick([
          "targetResourceType",
          "comparisonOperator",
          "treatMissingData",
          "description",
          "period",
          "evaluationPeriods",
          "groupIdentifier",
          "name",
          "metricName",
          "statistic",
          "datapointsToAlarm",
          "threshold",
        ]),
      ),
    },
    input: Schemas_UpdateCloudWatchAlarmTemplateRequest,
    output: Schemas_UpdateCloudWatchAlarmTemplateResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const updateCloudWatchAlarmTemplateGroupOperation = () =>
  ({
    name: "UpdateCloudWatchAlarmTemplateGroup",
    method: "PATCH",
    path: "/prod/cloudwatch-alarm-template-groups/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCloudWatchAlarmTemplateGroupRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_UpdateCloudWatchAlarmTemplateGroupRequest.mapFields(
        FxStruct_pick(["description"]),
      ),
    },
    input: Schemas_UpdateCloudWatchAlarmTemplateGroupRequest,
    output: Schemas_UpdateCloudWatchAlarmTemplateGroupResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const updateClusterOperation = () =>
  ({
    name: "UpdateCluster",
    method: "PUT",
    path: "/prod/clusters/:ClusterId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateClusterRequest.mapFields(
        FxStruct_pick(["ClusterId"]),
      ),
      payload: Schemas_UpdateClusterRequest.mapFields(
        FxStruct_pick(["networkSettings", "name"]),
      ),
    },
    input: Schemas_UpdateClusterRequest,
    output: Schemas_UpdateClusterResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const updateEventBridgeRuleTemplateOperation = () =>
  ({
    name: "UpdateEventBridgeRuleTemplate",
    method: "PATCH",
    path: "/prod/eventbridge-rule-templates/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateEventBridgeRuleTemplateRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_UpdateEventBridgeRuleTemplateRequest.mapFields(
        FxStruct_pick([
          "description",
          "eventTargets",
          "eventType",
          "groupIdentifier",
          "name",
        ]),
      ),
    },
    input: Schemas_UpdateEventBridgeRuleTemplateRequest,
    output: Schemas_UpdateEventBridgeRuleTemplateResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const updateEventBridgeRuleTemplateGroupOperation = () =>
  ({
    name: "UpdateEventBridgeRuleTemplateGroup",
    method: "PATCH",
    path: "/prod/eventbridge-rule-template-groups/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateEventBridgeRuleTemplateGroupRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_UpdateEventBridgeRuleTemplateGroupRequest.mapFields(
        FxStruct_pick(["description"]),
      ),
    },
    input: Schemas_UpdateEventBridgeRuleTemplateGroupRequest,
    output: Schemas_UpdateEventBridgeRuleTemplateGroupResponseContent,
    errors: [
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const updateInputOperation = () =>
  ({
    name: "UpdateInput",
    method: "PUT",
    path: "/prod/inputs/:InputId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateInputRequest.mapFields(FxStruct_pick(["InputId"])),
      payload: Schemas_UpdateInputRequest.mapFields(
        FxStruct_pick([
          "srtSettings",
          "specialRouterSettings",
          "destinations",
          "mediaConnectFlows",
          "sources",
          "roleArn",
          "name",
          "smpte2110ReceiverGroupSettings",
          "sdiSources",
          "inputSecurityGroups",
          "multicastSettings",
          "inputDevices",
        ]),
      ),
    },
    input: Schemas_UpdateInputRequest,
    output: Schemas_UpdateInputResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
    ],
  }) as const;

const updateInputDeviceOperation = () =>
  ({
    name: "UpdateInputDevice",
    method: "PUT",
    path: "/prod/inputDevices/:InputDeviceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateInputDeviceRequest.mapFields(
        FxStruct_pick(["InputDeviceId"]),
      ),
      payload: Schemas_UpdateInputDeviceRequest.mapFields(
        FxStruct_pick([
          "uhdDeviceSettings",
          "availabilityZone",
          "hdDeviceSettings",
          "name",
        ]),
      ),
    },
    input: Schemas_UpdateInputDeviceRequest,
    output: Schemas_UpdateInputDeviceResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const updateInputSecurityGroupOperation = () =>
  ({
    name: "UpdateInputSecurityGroup",
    method: "PUT",
    path: "/prod/inputSecurityGroups/:InputSecurityGroupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateInputSecurityGroupRequest.mapFields(
        FxStruct_pick(["InputSecurityGroupId"]),
      ),
      payload: Schemas_UpdateInputSecurityGroupRequest.mapFields(
        FxStruct_pick(["whitelistRules", "tags"]),
      ),
    },
    input: Schemas_UpdateInputSecurityGroupRequest,
    output: Schemas_UpdateInputSecurityGroupResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
    ],
  }) as const;

const updateMultiplexOperation = () =>
  ({
    name: "UpdateMultiplex",
    method: "PUT",
    path: "/prod/multiplexes/:MultiplexId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMultiplexRequest.mapFields(
        FxStruct_pick(["MultiplexId"]),
      ),
      payload: Schemas_UpdateMultiplexRequest.mapFields(
        FxStruct_pick([
          "multiplexSettings",
          "packetIdentifiersMapping",
          "name",
        ]),
      ),
    },
    input: Schemas_UpdateMultiplexRequest,
    output: Schemas_UpdateMultiplexResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const updateMultiplexProgramOperation = () =>
  ({
    name: "UpdateMultiplexProgram",
    method: "PUT",
    path: "/prod/multiplexes/:MultiplexId/programs/:ProgramName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMultiplexProgramRequest.mapFields(
        FxStruct_pick(["MultiplexId", "ProgramName"]),
      ),
      payload: Schemas_UpdateMultiplexProgramRequest.mapFields(
        FxStruct_pick(["multiplexProgramSettings"]),
      ),
    },
    input: Schemas_UpdateMultiplexProgramRequest,
    output: Schemas_UpdateMultiplexProgramResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const updateNetworkOperation = () =>
  ({
    name: "UpdateNetwork",
    method: "PUT",
    path: "/prod/networks/:NetworkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateNetworkRequest.mapFields(
        FxStruct_pick(["NetworkId"]),
      ),
      payload: Schemas_UpdateNetworkRequest.mapFields(
        FxStruct_pick(["ipPools", "routes", "name"]),
      ),
    },
    input: Schemas_UpdateNetworkRequest,
    output: Schemas_UpdateNetworkResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const updateNodeOperation = () =>
  ({
    name: "UpdateNode",
    method: "PUT",
    path: "/prod/clusters/:ClusterId/nodes/:NodeId",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_UpdateNodeRequest.mapFields(
        FxStruct_pick(["ClusterId", "NodeId"]),
      ),
      payload: Schemas_UpdateNodeRequest.mapFields(
        FxStruct_pick(["role", "sdiSourceMappings", "name"]),
      ),
    },
    input: Schemas_UpdateNodeRequest,
    output: Schemas_UpdateNodeResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const updateNodeStateOperation = () =>
  ({
    name: "UpdateNodeState",
    method: "PUT",
    path: "/prod/clusters/:ClusterId/nodes/:NodeId/state",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_UpdateNodeStateRequest.mapFields(
        FxStruct_pick(["ClusterId", "NodeId"]),
      ),
      payload: Schemas_UpdateNodeStateRequest.mapFields(
        FxStruct_pick(["state"]),
      ),
    },
    input: Schemas_UpdateNodeStateRequest,
    output: Schemas_UpdateNodeStateResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
      mediaLiveErrorUnprocessableEntityException,
    ],
  }) as const;

const updateReservationOperation = () =>
  ({
    name: "UpdateReservation",
    method: "PUT",
    path: "/prod/reservations/:ReservationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateReservationRequest.mapFields(
        FxStruct_pick(["ReservationId"]),
      ),
      payload: Schemas_UpdateReservationRequest.mapFields(
        FxStruct_pick(["renewalSettings", "name"]),
      ),
    },
    input: Schemas_UpdateReservationRequest,
    output: Schemas_UpdateReservationResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorNotFoundException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

const updateSdiSourceOperation = () =>
  ({
    name: "UpdateSdiSource",
    method: "PUT",
    path: "/prod/sdiSources/:SdiSourceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSdiSourceRequest.mapFields(
        FxStruct_pick(["SdiSourceId"]),
      ),
      payload: Schemas_UpdateSdiSourceRequest.mapFields(
        FxStruct_pick(["type", "mode", "name"]),
      ),
    },
    input: Schemas_UpdateSdiSourceRequest,
    output: Schemas_UpdateSdiSourceResponseContent,
    errors: [
      mediaLiveErrorBadGatewayException,
      mediaLiveErrorBadRequestException,
      mediaLiveErrorConflictException,
      mediaLiveErrorForbiddenException,
      mediaLiveErrorGatewayTimeoutException,
      mediaLiveErrorInternalServerErrorException,
      mediaLiveErrorTooManyRequestsException,
    ],
  }) as const;

/** Accept an incoming input device transfer. The ownership of the device will transfer to your AWS account. Success means AWS accepted the request. */
export const makeAcceptInputDeviceTransfer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(acceptInputDeviceTransferOperation()),
  );

/** Starts delete of resources. */
export const makeBatchDelete = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(batchDeleteOperation()),
  );

/** Starts existing resources */
export const makeBatchStart = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(batchStartOperation()),
  );

/** Stops running resources */
export const makeBatchStop = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(batchStopOperation()),
  );

/** Update a channel schedule */
export const makeBatchUpdateSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(batchUpdateScheduleOperation()),
  );

/** Cancel an input device transfer that you have requested. Success means AWS accepted the request. */
export const makeCancelInputDeviceTransfer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(cancelInputDeviceTransferOperation()),
  );

/** Send a request to claim an AWS Elemental device that you have purchased from a third-party vendor. After the request succeeds, you will own the device. Success means AWS accepted the request. */
export const makeClaimDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(claimDeviceOperation()),
  );

/** Creates a new channel */
export const makeCreateChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createChannelOperation()),
  );

/** Create a ChannelPlacementGroup in the specified Cluster. As part of the create operation, you specify the Nodes to attach the group to.After you create a ChannelPlacementGroup, you add Channels to the group (you do this by modifying the Channels to add them to a specific group). You now have an association of Channels to ChannelPlacementGroup, and ChannelPlacementGroup to Nodes. This association means that all the Channels in the group are able to run on any of the Nodes associated with the group. */
export const makeCreateChannelPlacementGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createChannelPlacementGroupOperation()),
  );

/** Creates a cloudwatch alarm template to dynamically generate cloudwatch metric alarms on targeted resource types. */
export const makeCreateCloudWatchAlarmTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      createCloudWatchAlarmTemplateOperation(),
    ),
  );

/** Creates a cloudwatch alarm template group to group your cloudwatch alarm templates and to attach to signal maps for dynamically creating alarms. */
export const makeCreateCloudWatchAlarmTemplateGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      createCloudWatchAlarmTemplateGroupOperation(),
    ),
  );

/** Create a new Cluster. */
export const makeCreateCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createClusterOperation()),
  );

/** Creates an eventbridge rule template to monitor events and send notifications to your targeted resources. */
export const makeCreateEventBridgeRuleTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      createEventBridgeRuleTemplateOperation(),
    ),
  );

/** Creates an eventbridge rule template group to group your eventbridge rule templates and to attach to signal maps for dynamically creating notification rules. */
export const makeCreateEventBridgeRuleTemplateGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      createEventBridgeRuleTemplateGroupOperation(),
    ),
  );

/** Create an input */
export const makeCreateInput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createInputOperation()),
  );

/** Creates a Input Security Group */
export const makeCreateInputSecurityGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createInputSecurityGroupOperation()),
  );

/** Create a new multiplex. */
export const makeCreateMultiplex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createMultiplexOperation()),
  );

/** Create a new program in the multiplex. */
export const makeCreateMultiplexProgram = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createMultiplexProgramOperation()),
  );

/** Create as many Networks as you need. You will associate one or more Clusters with each Network.Each Network provides MediaLive Anywhere with required information about the network in your organization that you are using for video encoding using MediaLive. */
export const makeCreateNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createNetworkOperation()),
  );

/** Create a Node in the specified Cluster. You can also create Nodes using the CreateNodeRegistrationScript. Note that you can't move a Node to another Cluster. */
export const makeCreateNode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createNodeOperation()),
  );

/** Create the Register Node script for all the nodes intended for a specific Cluster. You will then run the script on each hardware unit that is intended for that Cluster. The script creates a Node in the specified Cluster. It then binds the Node to this hardware unit, and activates the node hardware for use with MediaLive Anywhere. */
export const makeCreateNodeRegistrationScript = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      createNodeRegistrationScriptOperation(),
    ),
  );

/** Create a partner input */
export const makeCreatePartnerInput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createPartnerInputOperation()),
  );

/** Create an SdiSource for each video source that uses the SDI protocol. You will reference the SdiSource when you create an SDI input in MediaLive. You will also reference it in an SdiSourceMapping, in order to create a connection between the logical SdiSource and the physical SDI card and port that the physical SDI source uses. */
export const makeCreateSdiSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createSdiSourceOperation()),
  );

/** Initiates the creation of a new signal map. Will discover a new mediaResourceMap based on the provided discoveryEntryPointArn. */
export const makeCreateSignalMap = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createSignalMapOperation()),
  );

/** Create tags for a resource Success means AWS accepted the request. */
export const makeCreateTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createTagsOperation()),
  );

/** Starts deletion of channel. The associated outputs are also deleted. */
export const makeDeleteChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteChannelOperation()),
  );

/** Delete the specified ChannelPlacementGroup that exists in the specified Cluster. */
export const makeDeleteChannelPlacementGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteChannelPlacementGroupOperation()),
  );

/** Deletes a cloudwatch alarm template. Success means AWS accepted the request. */
export const makeDeleteCloudWatchAlarmTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      deleteCloudWatchAlarmTemplateOperation(),
    ),
  );

/** Deletes a cloudwatch alarm template group. You must detach this group from all signal maps and ensure its existing templates are moved to another group or deleted. Success means AWS accepted the request. */
export const makeDeleteCloudWatchAlarmTemplateGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      deleteCloudWatchAlarmTemplateGroupOperation(),
    ),
  );

/** Delete a Cluster. The Cluster must be idle. */
export const makeDeleteCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteClusterOperation()),
  );

/** Deletes an eventbridge rule template. Success means AWS accepted the request. */
export const makeDeleteEventBridgeRuleTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      deleteEventBridgeRuleTemplateOperation(),
    ),
  );

/** Deletes an eventbridge rule template group. You must detach this group from all signal maps and ensure its existing templates are moved to another group or deleted. Success means AWS accepted the request. */
export const makeDeleteEventBridgeRuleTemplateGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      deleteEventBridgeRuleTemplateGroupOperation(),
    ),
  );

/** Deletes the input end point Success means AWS accepted the request. */
export const makeDeleteInput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteInputOperation()),
  );

/** Deletes an Input Security Group Success means AWS accepted the request. */
export const makeDeleteInputSecurityGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteInputSecurityGroupOperation()),
  );

/** Delete a multiplex. The multiplex must be idle. */
export const makeDeleteMultiplex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteMultiplexOperation()),
  );

/** Delete a program from a multiplex. */
export const makeDeleteMultiplexProgram = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteMultiplexProgramOperation()),
  );

/** Delete a Network. The Network must have no resources associated with it. */
export const makeDeleteNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteNetworkOperation()),
  );

/** Delete a Node. The Node must be IDLE. */
export const makeDeleteNode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteNodeOperation()),
  );

/** Delete an expired reservation. */
export const makeDeleteReservation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteReservationOperation()),
  );

/** Delete all schedule actions on a channel. Success means AWS accepted the request. */
export const makeDeleteSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteScheduleOperation()),
  );

/** Delete an SdiSource. The SdiSource must not be part of any SidSourceMapping and must not be attached to any input. */
export const makeDeleteSdiSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteSdiSourceOperation()),
  );

/** Deletes the specified signal map. Success means AWS accepted the request. */
export const makeDeleteSignalMap = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteSignalMapOperation()),
  );

/** Removes tags for a resource Success means AWS accepted the request. */
export const makeDeleteTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteTagsOperation()),
  );

/** Describe account configuration */
export const makeDescribeAccountConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      describeAccountConfigurationOperation(),
    ),
  );

/** Gets details about a channel */
export const makeDescribeChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeChannelOperation()),
  );

/** Get details about a ChannelPlacementGroup. */
export const makeDescribeChannelPlacementGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      describeChannelPlacementGroupOperation(),
    ),
  );

/** Get details about a Cluster. */
export const makeDescribeCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeClusterOperation()),
  );

/** Produces details about an input */
export const makeDescribeInput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeInputOperation()),
  );

/** Gets the details for the input device */
export const makeDescribeInputDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeInputDeviceOperation()),
  );

/** Get the latest thumbnail data for the input device. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeDescribeInputDeviceThumbnail = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(mediaLiveService)(
        describeInputDeviceThumbnailOperation(),
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { body: response.body }),
      ),
    ),
  );

/** Produces a summary of an Input Security Group */
export const makeDescribeInputSecurityGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeInputSecurityGroupOperation()),
  );

/** Gets details about a multiplex. */
export const makeDescribeMultiplex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeMultiplexOperation()),
  );

/** Get the details for a program in a multiplex. */
export const makeDescribeMultiplexProgram = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeMultiplexProgramOperation()),
  );

/** Get details about a Network. */
export const makeDescribeNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeNetworkOperation()),
  );

/** Get details about a Node in the specified Cluster. */
export const makeDescribeNode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeNodeOperation()),
  );

/** Get details for an offering. */
export const makeDescribeOffering = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeOfferingOperation()),
  );

/** Get details for a reservation. */
export const makeDescribeReservation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeReservationOperation()),
  );

/** Get a channel schedule This call returns one page. Use describeSchedulePages to read subsequent pages. */
export const makeDescribeSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeScheduleOperation()),
  );

/** Gets details about a SdiSource. */
export const makeDescribeSdiSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeSdiSourceOperation()),
  );

/** Describe the latest thumbnails data. */
export const makeDescribeThumbnails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeThumbnailsOperation()),
  );

/** Retrieves the specified cloudwatch alarm template. */
export const makeGetCloudWatchAlarmTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(getCloudWatchAlarmTemplateOperation()),
  );

/** Retrieves the specified cloudwatch alarm template group. */
export const makeGetCloudWatchAlarmTemplateGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      getCloudWatchAlarmTemplateGroupOperation(),
    ),
  );

/** Retrieves the specified eventbridge rule template. */
export const makeGetEventBridgeRuleTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(getEventBridgeRuleTemplateOperation()),
  );

/** Retrieves the specified eventbridge rule template group. */
export const makeGetEventBridgeRuleTemplateGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      getEventBridgeRuleTemplateGroupOperation(),
    ),
  );

/** Retrieves the specified signal map. */
export const makeGetSignalMap = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(getSignalMapOperation()),
  );

/** List the alerts for a channel with optional filtering based on alert state. This call returns one page. Use listAlertsPages to read subsequent pages. */
export const makeListAlerts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listAlertsOperation()),
  );

/** Retrieve the list of ChannelPlacementGroups in the specified Cluster. This call returns one page. Use listChannelPlacementGroupsPages to read subsequent pages. */
export const makeListChannelPlacementGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listChannelPlacementGroupsOperation()),
  );

/** Produces list of channels that have been created This call returns one page. Use listChannelsPages to read subsequent pages. */
export const makeListChannels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listChannelsOperation()),
  );

/** Lists cloudwatch alarm template groups. This call returns one page. Use listCloudWatchAlarmTemplateGroupsPages to read subsequent pages. */
export const makeListCloudWatchAlarmTemplateGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      listCloudWatchAlarmTemplateGroupsOperation(),
    ),
  );

/** Lists cloudwatch alarm templates. This call returns one page. Use listCloudWatchAlarmTemplatesPages to read subsequent pages. */
export const makeListCloudWatchAlarmTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      listCloudWatchAlarmTemplatesOperation(),
    ),
  );

/** List the alerts for a cluster with optional filtering based on alert state. This call returns one page. Use listClusterAlertsPages to read subsequent pages. */
export const makeListClusterAlerts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listClusterAlertsOperation()),
  );

/** Retrieve the list of Clusters. This call returns one page. Use listClustersPages to read subsequent pages. */
export const makeListClusters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listClustersOperation()),
  );

/** Lists eventbridge rule template groups. This call returns one page. Use listEventBridgeRuleTemplateGroupsPages to read subsequent pages. */
export const makeListEventBridgeRuleTemplateGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      listEventBridgeRuleTemplateGroupsOperation(),
    ),
  );

/** Lists eventbridge rule templates. This call returns one page. Use listEventBridgeRuleTemplatesPages to read subsequent pages. */
export const makeListEventBridgeRuleTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      listEventBridgeRuleTemplatesOperation(),
    ),
  );

/** List input devices that are currently being transferred. List input devices that you are transferring from your AWS account or input devices that another AWS account is transferring to you. This call returns one page. Use listInputDeviceTransfersPages to read subsequent pages. */
export const makeListInputDeviceTransfers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listInputDeviceTransfersOperation()),
  );

/** List input devices This call returns one page. Use listInputDevicesPages to read subsequent pages. */
export const makeListInputDevices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listInputDevicesOperation()),
  );

/** Produces a list of Input Security Groups for an account This call returns one page. Use listInputSecurityGroupsPages to read subsequent pages. */
export const makeListInputSecurityGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listInputSecurityGroupsOperation()),
  );

/** Produces list of inputs that have been created This call returns one page. Use listInputsPages to read subsequent pages. */
export const makeListInputs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listInputsOperation()),
  );

/** List the alerts for a multiplex with optional filtering based on alert state. This call returns one page. Use listMultiplexAlertsPages to read subsequent pages. */
export const makeListMultiplexAlerts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listMultiplexAlertsOperation()),
  );

/** List the programs that currently exist for a specific multiplex. This call returns one page. Use listMultiplexProgramsPages to read subsequent pages. */
export const makeListMultiplexPrograms = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listMultiplexProgramsOperation()),
  );

/** Retrieve a list of the existing multiplexes. This call returns one page. Use listMultiplexesPages to read subsequent pages. */
export const makeListMultiplexes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listMultiplexesOperation()),
  );

/** Retrieve the list of Networks. This call returns one page. Use listNetworksPages to read subsequent pages. */
export const makeListNetworks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listNetworksOperation()),
  );

/** Retrieve the list of Nodes. This call returns one page. Use listNodesPages to read subsequent pages. */
export const makeListNodes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listNodesOperation()),
  );

/** List offerings available for purchase. This call returns one page. Use listOfferingsPages to read subsequent pages. */
export const makeListOfferings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listOfferingsOperation()),
  );

/** List purchased reservations. This call returns one page. Use listReservationsPages to read subsequent pages. */
export const makeListReservations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listReservationsOperation()),
  );

/** List all the SdiSources in the AWS account. This call returns one page. Use listSdiSourcesPages to read subsequent pages. */
export const makeListSdiSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listSdiSourcesOperation()),
  );

/** Lists signal maps. This call returns one page. Use listSignalMapsPages to read subsequent pages. */
export const makeListSignalMaps = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listSignalMapsOperation()),
  );

/** Produces list of tags that have been created for a resource */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listTagsForResourceOperation()),
  );

/** Retrieves an array of all the encoder engine versions that are available in this AWS account. */
export const makeListVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listVersionsOperation()),
  );

/** Purchase an offering and create a reservation. */
export const makePurchaseOffering = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(purchaseOfferingOperation()),
  );

/** Send a reboot command to the specified input device. The device will begin rebooting within a few seconds of sending the command. When the reboot is complete, the device’s connection status will change to connected. Success means AWS accepted the request. */
export const makeRebootInputDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(rebootInputDeviceOperation()),
  );

/** Reject the transfer of the specified input device to your AWS account. Success means AWS accepted the request. */
export const makeRejectInputDeviceTransfer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(rejectInputDeviceTransferOperation()),
  );

/** Restart pipelines in one channel that is currently running. */
export const makeRestartChannelPipelines = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(restartChannelPipelinesOperation()),
  );

/** Starts an existing channel */
export const makeStartChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(startChannelOperation()),
  );

/** Initiates a deployment to delete the monitor of the specified signal map. */
export const makeStartDeleteMonitorDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      startDeleteMonitorDeploymentOperation(),
    ),
  );

/** Start an input device that is attached to a MediaConnect flow. (There is no need to start a device that is attached to a MediaLive input; MediaLive starts the device when the channel starts.) Success means AWS accepted the request. */
export const makeStartInputDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(startInputDeviceOperation()),
  );

/** Start a maintenance window for the specified input device. Starting a maintenance window will give the device up to two hours to install software. If the device was streaming prior to the maintenance, it will resume streaming when the software is fully installed. Devices automatically install updates while they are powered on and their MediaLive channels are stopped. A maintenance window allows you to update a device without having to stop MediaLive channels that use the device. The device must remain powered on and connected to the internet for the duration of the maintenance. Success means AWS accepted the request. */
export const makeStartInputDeviceMaintenanceWindow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      startInputDeviceMaintenanceWindowOperation(),
    ),
  );

/** Initiates a deployment to deploy the latest monitor of the specified signal map. */
export const makeStartMonitorDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(startMonitorDeploymentOperation()),
  );

/** Start (run) the multiplex. Starting the multiplex does not start the channels. You must explicitly start each channel. */
export const makeStartMultiplex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(startMultiplexOperation()),
  );

/** Initiates an update for the specified signal map. Will discover a new signal map if a changed discoveryEntryPointArn is provided. */
export const makeStartUpdateSignalMap = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(startUpdateSignalMapOperation()),
  );

/** Stops a running channel */
export const makeStopChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(stopChannelOperation()),
  );

/** Stop an input device that is attached to a MediaConnect flow. (There is no need to stop a device that is attached to a MediaLive input; MediaLive automatically stops the device when the channel stops.) Success means AWS accepted the request. */
export const makeStopInputDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(stopInputDeviceOperation()),
  );

/** Stops a running multiplex. If the multiplex isn't running, this action has no effect. */
export const makeStopMultiplex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(stopMultiplexOperation()),
  );

/** Start an input device transfer to another AWS account. After you make the request, the other account must accept or reject the transfer. Success means AWS accepted the request. */
export const makeTransferInputDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(transferInputDeviceOperation()),
  );

/** Update account configuration */
export const makeUpdateAccountConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateAccountConfigurationOperation()),
  );

/** Updates a channel. */
export const makeUpdateChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateChannelOperation()),
  );

/** Changes the class of the channel. */
export const makeUpdateChannelClass = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateChannelClassOperation()),
  );

/** Change the settings for a ChannelPlacementGroup. */
export const makeUpdateChannelPlacementGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateChannelPlacementGroupOperation()),
  );

/** Updates the specified cloudwatch alarm template. */
export const makeUpdateCloudWatchAlarmTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      updateCloudWatchAlarmTemplateOperation(),
    ),
  );

/** Updates the specified cloudwatch alarm template group. */
export const makeUpdateCloudWatchAlarmTemplateGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      updateCloudWatchAlarmTemplateGroupOperation(),
    ),
  );

/** Change the settings for a Cluster. */
export const makeUpdateCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateClusterOperation()),
  );

/** Updates the specified eventbridge rule template. */
export const makeUpdateEventBridgeRuleTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      updateEventBridgeRuleTemplateOperation(),
    ),
  );

/** Updates the specified eventbridge rule template group. */
export const makeUpdateEventBridgeRuleTemplateGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      updateEventBridgeRuleTemplateGroupOperation(),
    ),
  );

/** Updates an input. */
export const makeUpdateInput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateInputOperation()),
  );

/** Updates the parameters for the input device. */
export const makeUpdateInputDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateInputDeviceOperation()),
  );

/** Update an Input Security Group's Whilelists. */
export const makeUpdateInputSecurityGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateInputSecurityGroupOperation()),
  );

/** Updates a multiplex. */
export const makeUpdateMultiplex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateMultiplexOperation()),
  );

/** Update a program in a multiplex. */
export const makeUpdateMultiplexProgram = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateMultiplexProgramOperation()),
  );

/** Change the settings for a Network. */
export const makeUpdateNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateNetworkOperation()),
  );

/** Change the settings for a Node. */
export const makeUpdateNode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateNodeOperation()),
  );

/** Update the state of a node. */
export const makeUpdateNodeState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateNodeStateOperation()),
  );

/** Update reservation. */
export const makeUpdateReservation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateReservationOperation()),
  );

/** Change some of the settings in an SdiSource. */
export const makeUpdateSdiSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateSdiSourceOperation()),
  );

/** The makeMediaLiveClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMediaLiveClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(mediaLiveService);
    const bindStreamingOperation = aws.bindStreamingOperation(mediaLiveService);
    const bindOperationPages = aws.bindOperationPages(mediaLiveService);
    const describeScheduleOperationDefinition = describeScheduleOperation();
    const listAlertsOperationDefinition = listAlertsOperation();
    const listChannelPlacementGroupsOperationDefinition =
      listChannelPlacementGroupsOperation();
    const listChannelsOperationDefinition = listChannelsOperation();
    const listCloudWatchAlarmTemplateGroupsOperationDefinition =
      listCloudWatchAlarmTemplateGroupsOperation();
    const listCloudWatchAlarmTemplatesOperationDefinition =
      listCloudWatchAlarmTemplatesOperation();
    const listClusterAlertsOperationDefinition = listClusterAlertsOperation();
    const listClustersOperationDefinition = listClustersOperation();
    const listEventBridgeRuleTemplateGroupsOperationDefinition =
      listEventBridgeRuleTemplateGroupsOperation();
    const listEventBridgeRuleTemplatesOperationDefinition =
      listEventBridgeRuleTemplatesOperation();
    const listInputDeviceTransfersOperationDefinition =
      listInputDeviceTransfersOperation();
    const listInputDevicesOperationDefinition = listInputDevicesOperation();
    const listInputSecurityGroupsOperationDefinition =
      listInputSecurityGroupsOperation();
    const listInputsOperationDefinition = listInputsOperation();
    const listMultiplexAlertsOperationDefinition =
      listMultiplexAlertsOperation();
    const listMultiplexProgramsOperationDefinition =
      listMultiplexProgramsOperation();
    const listMultiplexesOperationDefinition = listMultiplexesOperation();
    const listNetworksOperationDefinition = listNetworksOperation();
    const listNodesOperationDefinition = listNodesOperation();
    const listOfferingsOperationDefinition = listOfferingsOperation();
    const listReservationsOperationDefinition = listReservationsOperation();
    const listSdiSourcesOperationDefinition = listSdiSourcesOperation();
    const listSignalMapsOperationDefinition = listSignalMapsOperation();
    return {
      /** Accept an incoming input device transfer. The ownership of the device will transfer to your AWS account. Success means AWS accepted the request. */
      acceptInputDeviceTransfer: bindOperation(
        acceptInputDeviceTransferOperation(),
      ),
      /** Starts delete of resources. */
      batchDelete: bindOperation(batchDeleteOperation()),
      /** Starts existing resources */
      batchStart: bindOperation(batchStartOperation()),
      /** Stops running resources */
      batchStop: bindOperation(batchStopOperation()),
      /** Update a channel schedule */
      batchUpdateSchedule: bindOperation(batchUpdateScheduleOperation()),
      /** Cancel an input device transfer that you have requested. Success means AWS accepted the request. */
      cancelInputDeviceTransfer: bindOperation(
        cancelInputDeviceTransferOperation(),
      ),
      /** Send a request to claim an AWS Elemental device that you have purchased from a third-party vendor. After the request succeeds, you will own the device. Success means AWS accepted the request. */
      claimDevice: bindOperation(claimDeviceOperation()),
      /** Creates a new channel */
      createChannel: bindOperation(createChannelOperation()),
      /** Create a ChannelPlacementGroup in the specified Cluster. As part of the create operation, you specify the Nodes to attach the group to.After you create a ChannelPlacementGroup, you add Channels to the group (you do this by modifying the Channels to add them to a specific group). You now have an association of Channels to ChannelPlacementGroup, and ChannelPlacementGroup to Nodes. This association means that all the Channels in the group are able to run on any of the Nodes associated with the group. */
      createChannelPlacementGroup: bindOperation(
        createChannelPlacementGroupOperation(),
      ),
      /** Creates a cloudwatch alarm template to dynamically generate cloudwatch metric alarms on targeted resource types. */
      createCloudWatchAlarmTemplate: bindOperation(
        createCloudWatchAlarmTemplateOperation(),
      ),
      /** Creates a cloudwatch alarm template group to group your cloudwatch alarm templates and to attach to signal maps for dynamically creating alarms. */
      createCloudWatchAlarmTemplateGroup: bindOperation(
        createCloudWatchAlarmTemplateGroupOperation(),
      ),
      /** Create a new Cluster. */
      createCluster: bindOperation(createClusterOperation()),
      /** Creates an eventbridge rule template to monitor events and send notifications to your targeted resources. */
      createEventBridgeRuleTemplate: bindOperation(
        createEventBridgeRuleTemplateOperation(),
      ),
      /** Creates an eventbridge rule template group to group your eventbridge rule templates and to attach to signal maps for dynamically creating notification rules. */
      createEventBridgeRuleTemplateGroup: bindOperation(
        createEventBridgeRuleTemplateGroupOperation(),
      ),
      /** Create an input */
      createInput: bindOperation(createInputOperation()),
      /** Creates a Input Security Group */
      createInputSecurityGroup: bindOperation(
        createInputSecurityGroupOperation(),
      ),
      /** Create a new multiplex. */
      createMultiplex: bindOperation(createMultiplexOperation()),
      /** Create a new program in the multiplex. */
      createMultiplexProgram: bindOperation(createMultiplexProgramOperation()),
      /** Create as many Networks as you need. You will associate one or more Clusters with each Network.Each Network provides MediaLive Anywhere with required information about the network in your organization that you are using for video encoding using MediaLive. */
      createNetwork: bindOperation(createNetworkOperation()),
      /** Create a Node in the specified Cluster. You can also create Nodes using the CreateNodeRegistrationScript. Note that you can't move a Node to another Cluster. */
      createNode: bindOperation(createNodeOperation()),
      /** Create the Register Node script for all the nodes intended for a specific Cluster. You will then run the script on each hardware unit that is intended for that Cluster. The script creates a Node in the specified Cluster. It then binds the Node to this hardware unit, and activates the node hardware for use with MediaLive Anywhere. */
      createNodeRegistrationScript: bindOperation(
        createNodeRegistrationScriptOperation(),
      ),
      /** Create a partner input */
      createPartnerInput: bindOperation(createPartnerInputOperation()),
      /** Create an SdiSource for each video source that uses the SDI protocol. You will reference the SdiSource when you create an SDI input in MediaLive. You will also reference it in an SdiSourceMapping, in order to create a connection between the logical SdiSource and the physical SDI card and port that the physical SDI source uses. */
      createSdiSource: bindOperation(createSdiSourceOperation()),
      /** Initiates the creation of a new signal map. Will discover a new mediaResourceMap based on the provided discoveryEntryPointArn. */
      createSignalMap: bindOperation(createSignalMapOperation()),
      /** Create tags for a resource Success means AWS accepted the request. */
      createTags: bindOperation(createTagsOperation()),
      /** Starts deletion of channel. The associated outputs are also deleted. */
      deleteChannel: bindOperation(deleteChannelOperation()),
      /** Delete the specified ChannelPlacementGroup that exists in the specified Cluster. */
      deleteChannelPlacementGroup: bindOperation(
        deleteChannelPlacementGroupOperation(),
      ),
      /** Deletes a cloudwatch alarm template. Success means AWS accepted the request. */
      deleteCloudWatchAlarmTemplate: bindOperation(
        deleteCloudWatchAlarmTemplateOperation(),
      ),
      /** Deletes a cloudwatch alarm template group. You must detach this group from all signal maps and ensure its existing templates are moved to another group or deleted. Success means AWS accepted the request. */
      deleteCloudWatchAlarmTemplateGroup: bindOperation(
        deleteCloudWatchAlarmTemplateGroupOperation(),
      ),
      /** Delete a Cluster. The Cluster must be idle. */
      deleteCluster: bindOperation(deleteClusterOperation()),
      /** Deletes an eventbridge rule template. Success means AWS accepted the request. */
      deleteEventBridgeRuleTemplate: bindOperation(
        deleteEventBridgeRuleTemplateOperation(),
      ),
      /** Deletes an eventbridge rule template group. You must detach this group from all signal maps and ensure its existing templates are moved to another group or deleted. Success means AWS accepted the request. */
      deleteEventBridgeRuleTemplateGroup: bindOperation(
        deleteEventBridgeRuleTemplateGroupOperation(),
      ),
      /** Deletes the input end point Success means AWS accepted the request. */
      deleteInput: bindOperation(deleteInputOperation()),
      /** Deletes an Input Security Group Success means AWS accepted the request. */
      deleteInputSecurityGroup: bindOperation(
        deleteInputSecurityGroupOperation(),
      ),
      /** Delete a multiplex. The multiplex must be idle. */
      deleteMultiplex: bindOperation(deleteMultiplexOperation()),
      /** Delete a program from a multiplex. */
      deleteMultiplexProgram: bindOperation(deleteMultiplexProgramOperation()),
      /** Delete a Network. The Network must have no resources associated with it. */
      deleteNetwork: bindOperation(deleteNetworkOperation()),
      /** Delete a Node. The Node must be IDLE. */
      deleteNode: bindOperation(deleteNodeOperation()),
      /** Delete an expired reservation. */
      deleteReservation: bindOperation(deleteReservationOperation()),
      /** Delete all schedule actions on a channel. Success means AWS accepted the request. */
      deleteSchedule: bindOperation(deleteScheduleOperation()),
      /** Delete an SdiSource. The SdiSource must not be part of any SidSourceMapping and must not be attached to any input. */
      deleteSdiSource: bindOperation(deleteSdiSourceOperation()),
      /** Deletes the specified signal map. Success means AWS accepted the request. */
      deleteSignalMap: bindOperation(deleteSignalMapOperation()),
      /** Removes tags for a resource Success means AWS accepted the request. */
      deleteTags: bindOperation(deleteTagsOperation()),
      /** Describe account configuration */
      describeAccountConfiguration: bindOperation(
        describeAccountConfigurationOperation(),
      ),
      /** Gets details about a channel */
      describeChannel: bindOperation(describeChannelOperation()),
      /** Get details about a ChannelPlacementGroup. */
      describeChannelPlacementGroup: bindOperation(
        describeChannelPlacementGroupOperation(),
      ),
      /** Get details about a Cluster. */
      describeCluster: bindOperation(describeClusterOperation()),
      /** Produces details about an input */
      describeInput: bindOperation(describeInputOperation()),
      /** Gets the details for the input device */
      describeInputDevice: bindOperation(describeInputDeviceOperation()),
      /** Get the latest thumbnail data for the input device. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      describeInputDeviceThumbnail: FxFunction_flow(
        bindStreamingOperation(describeInputDeviceThumbnailOperation()),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { body: response.body }),
        ),
      ),
      /** Produces a summary of an Input Security Group */
      describeInputSecurityGroup: bindOperation(
        describeInputSecurityGroupOperation(),
      ),
      /** Gets details about a multiplex. */
      describeMultiplex: bindOperation(describeMultiplexOperation()),
      /** Get the details for a program in a multiplex. */
      describeMultiplexProgram: bindOperation(
        describeMultiplexProgramOperation(),
      ),
      /** Get details about a Network. */
      describeNetwork: bindOperation(describeNetworkOperation()),
      /** Get details about a Node in the specified Cluster. */
      describeNode: bindOperation(describeNodeOperation()),
      /** Get details for an offering. */
      describeOffering: bindOperation(describeOfferingOperation()),
      /** Get details for a reservation. */
      describeReservation: bindOperation(describeReservationOperation()),
      /** Get a channel schedule This call returns one page. Use describeSchedulePages to read subsequent pages. */
      describeSchedule: bindOperation(describeScheduleOperationDefinition),
      /** Gets details about a SdiSource. */
      describeSdiSource: bindOperation(describeSdiSourceOperation()),
      /** Describe the latest thumbnails data. */
      describeThumbnails: bindOperation(describeThumbnailsOperation()),
      /** Retrieves the specified cloudwatch alarm template. */
      getCloudWatchAlarmTemplate: bindOperation(
        getCloudWatchAlarmTemplateOperation(),
      ),
      /** Retrieves the specified cloudwatch alarm template group. */
      getCloudWatchAlarmTemplateGroup: bindOperation(
        getCloudWatchAlarmTemplateGroupOperation(),
      ),
      /** Retrieves the specified eventbridge rule template. */
      getEventBridgeRuleTemplate: bindOperation(
        getEventBridgeRuleTemplateOperation(),
      ),
      /** Retrieves the specified eventbridge rule template group. */
      getEventBridgeRuleTemplateGroup: bindOperation(
        getEventBridgeRuleTemplateGroupOperation(),
      ),
      /** Retrieves the specified signal map. */
      getSignalMap: bindOperation(getSignalMapOperation()),
      /** List the alerts for a channel with optional filtering based on alert state. This call returns one page. Use listAlertsPages to read subsequent pages. */
      listAlerts: bindOperation(listAlertsOperationDefinition),
      /** Retrieve the list of ChannelPlacementGroups in the specified Cluster. This call returns one page. Use listChannelPlacementGroupsPages to read subsequent pages. */
      listChannelPlacementGroups: bindOperation(
        listChannelPlacementGroupsOperationDefinition,
      ),
      /** Produces list of channels that have been created This call returns one page. Use listChannelsPages to read subsequent pages. */
      listChannels: bindOperation(listChannelsOperationDefinition),
      /** Lists cloudwatch alarm template groups. This call returns one page. Use listCloudWatchAlarmTemplateGroupsPages to read subsequent pages. */
      listCloudWatchAlarmTemplateGroups: bindOperation(
        listCloudWatchAlarmTemplateGroupsOperationDefinition,
      ),
      /** Lists cloudwatch alarm templates. This call returns one page. Use listCloudWatchAlarmTemplatesPages to read subsequent pages. */
      listCloudWatchAlarmTemplates: bindOperation(
        listCloudWatchAlarmTemplatesOperationDefinition,
      ),
      /** List the alerts for a cluster with optional filtering based on alert state. This call returns one page. Use listClusterAlertsPages to read subsequent pages. */
      listClusterAlerts: bindOperation(listClusterAlertsOperationDefinition),
      /** Retrieve the list of Clusters. This call returns one page. Use listClustersPages to read subsequent pages. */
      listClusters: bindOperation(listClustersOperationDefinition),
      /** Lists eventbridge rule template groups. This call returns one page. Use listEventBridgeRuleTemplateGroupsPages to read subsequent pages. */
      listEventBridgeRuleTemplateGroups: bindOperation(
        listEventBridgeRuleTemplateGroupsOperationDefinition,
      ),
      /** Lists eventbridge rule templates. This call returns one page. Use listEventBridgeRuleTemplatesPages to read subsequent pages. */
      listEventBridgeRuleTemplates: bindOperation(
        listEventBridgeRuleTemplatesOperationDefinition,
      ),
      /** List input devices that are currently being transferred. List input devices that you are transferring from your AWS account or input devices that another AWS account is transferring to you. This call returns one page. Use listInputDeviceTransfersPages to read subsequent pages. */
      listInputDeviceTransfers: bindOperation(
        listInputDeviceTransfersOperationDefinition,
      ),
      /** List input devices This call returns one page. Use listInputDevicesPages to read subsequent pages. */
      listInputDevices: bindOperation(listInputDevicesOperationDefinition),
      /** Produces a list of Input Security Groups for an account This call returns one page. Use listInputSecurityGroupsPages to read subsequent pages. */
      listInputSecurityGroups: bindOperation(
        listInputSecurityGroupsOperationDefinition,
      ),
      /** Produces list of inputs that have been created This call returns one page. Use listInputsPages to read subsequent pages. */
      listInputs: bindOperation(listInputsOperationDefinition),
      /** List the alerts for a multiplex with optional filtering based on alert state. This call returns one page. Use listMultiplexAlertsPages to read subsequent pages. */
      listMultiplexAlerts: bindOperation(
        listMultiplexAlertsOperationDefinition,
      ),
      /** List the programs that currently exist for a specific multiplex. This call returns one page. Use listMultiplexProgramsPages to read subsequent pages. */
      listMultiplexPrograms: bindOperation(
        listMultiplexProgramsOperationDefinition,
      ),
      /** Retrieve a list of the existing multiplexes. This call returns one page. Use listMultiplexesPages to read subsequent pages. */
      listMultiplexes: bindOperation(listMultiplexesOperationDefinition),
      /** Retrieve the list of Networks. This call returns one page. Use listNetworksPages to read subsequent pages. */
      listNetworks: bindOperation(listNetworksOperationDefinition),
      /** Retrieve the list of Nodes. This call returns one page. Use listNodesPages to read subsequent pages. */
      listNodes: bindOperation(listNodesOperationDefinition),
      /** List offerings available for purchase. This call returns one page. Use listOfferingsPages to read subsequent pages. */
      listOfferings: bindOperation(listOfferingsOperationDefinition),
      /** List purchased reservations. This call returns one page. Use listReservationsPages to read subsequent pages. */
      listReservations: bindOperation(listReservationsOperationDefinition),
      /** List all the SdiSources in the AWS account. This call returns one page. Use listSdiSourcesPages to read subsequent pages. */
      listSdiSources: bindOperation(listSdiSourcesOperationDefinition),
      /** Lists signal maps. This call returns one page. Use listSignalMapsPages to read subsequent pages. */
      listSignalMaps: bindOperation(listSignalMapsOperationDefinition),
      /** Produces list of tags that have been created for a resource */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Retrieves an array of all the encoder engine versions that are available in this AWS account. */
      listVersions: bindOperation(listVersionsOperation()),
      /** Purchase an offering and create a reservation. */
      purchaseOffering: bindOperation(purchaseOfferingOperation()),
      /** Send a reboot command to the specified input device. The device will begin rebooting within a few seconds of sending the command. When the reboot is complete, the device’s connection status will change to connected. Success means AWS accepted the request. */
      rebootInputDevice: bindOperation(rebootInputDeviceOperation()),
      /** Reject the transfer of the specified input device to your AWS account. Success means AWS accepted the request. */
      rejectInputDeviceTransfer: bindOperation(
        rejectInputDeviceTransferOperation(),
      ),
      /** Restart pipelines in one channel that is currently running. */
      restartChannelPipelines: bindOperation(
        restartChannelPipelinesOperation(),
      ),
      /** Starts an existing channel */
      startChannel: bindOperation(startChannelOperation()),
      /** Initiates a deployment to delete the monitor of the specified signal map. */
      startDeleteMonitorDeployment: bindOperation(
        startDeleteMonitorDeploymentOperation(),
      ),
      /** Start an input device that is attached to a MediaConnect flow. (There is no need to start a device that is attached to a MediaLive input; MediaLive starts the device when the channel starts.) Success means AWS accepted the request. */
      startInputDevice: bindOperation(startInputDeviceOperation()),
      /** Start a maintenance window for the specified input device. Starting a maintenance window will give the device up to two hours to install software. If the device was streaming prior to the maintenance, it will resume streaming when the software is fully installed. Devices automatically install updates while they are powered on and their MediaLive channels are stopped. A maintenance window allows you to update a device without having to stop MediaLive channels that use the device. The device must remain powered on and connected to the internet for the duration of the maintenance. Success means AWS accepted the request. */
      startInputDeviceMaintenanceWindow: bindOperation(
        startInputDeviceMaintenanceWindowOperation(),
      ),
      /** Initiates a deployment to deploy the latest monitor of the specified signal map. */
      startMonitorDeployment: bindOperation(startMonitorDeploymentOperation()),
      /** Start (run) the multiplex. Starting the multiplex does not start the channels. You must explicitly start each channel. */
      startMultiplex: bindOperation(startMultiplexOperation()),
      /** Initiates an update for the specified signal map. Will discover a new signal map if a changed discoveryEntryPointArn is provided. */
      startUpdateSignalMap: bindOperation(startUpdateSignalMapOperation()),
      /** Stops a running channel */
      stopChannel: bindOperation(stopChannelOperation()),
      /** Stop an input device that is attached to a MediaConnect flow. (There is no need to stop a device that is attached to a MediaLive input; MediaLive automatically stops the device when the channel stops.) Success means AWS accepted the request. */
      stopInputDevice: bindOperation(stopInputDeviceOperation()),
      /** Stops a running multiplex. If the multiplex isn't running, this action has no effect. */
      stopMultiplex: bindOperation(stopMultiplexOperation()),
      /** Start an input device transfer to another AWS account. After you make the request, the other account must accept or reject the transfer. Success means AWS accepted the request. */
      transferInputDevice: bindOperation(transferInputDeviceOperation()),
      /** Update account configuration */
      updateAccountConfiguration: bindOperation(
        updateAccountConfigurationOperation(),
      ),
      /** Updates a channel. */
      updateChannel: bindOperation(updateChannelOperation()),
      /** Changes the class of the channel. */
      updateChannelClass: bindOperation(updateChannelClassOperation()),
      /** Change the settings for a ChannelPlacementGroup. */
      updateChannelPlacementGroup: bindOperation(
        updateChannelPlacementGroupOperation(),
      ),
      /** Updates the specified cloudwatch alarm template. */
      updateCloudWatchAlarmTemplate: bindOperation(
        updateCloudWatchAlarmTemplateOperation(),
      ),
      /** Updates the specified cloudwatch alarm template group. */
      updateCloudWatchAlarmTemplateGroup: bindOperation(
        updateCloudWatchAlarmTemplateGroupOperation(),
      ),
      /** Change the settings for a Cluster. */
      updateCluster: bindOperation(updateClusterOperation()),
      /** Updates the specified eventbridge rule template. */
      updateEventBridgeRuleTemplate: bindOperation(
        updateEventBridgeRuleTemplateOperation(),
      ),
      /** Updates the specified eventbridge rule template group. */
      updateEventBridgeRuleTemplateGroup: bindOperation(
        updateEventBridgeRuleTemplateGroupOperation(),
      ),
      /** Updates an input. */
      updateInput: bindOperation(updateInputOperation()),
      /** Updates the parameters for the input device. */
      updateInputDevice: bindOperation(updateInputDeviceOperation()),
      /** Update an Input Security Group's Whilelists. */
      updateInputSecurityGroup: bindOperation(
        updateInputSecurityGroupOperation(),
      ),
      /** Updates a multiplex. */
      updateMultiplex: bindOperation(updateMultiplexOperation()),
      /** Update a program in a multiplex. */
      updateMultiplexProgram: bindOperation(updateMultiplexProgramOperation()),
      /** Change the settings for a Network. */
      updateNetwork: bindOperation(updateNetworkOperation()),
      /** Change the settings for a Node. */
      updateNode: bindOperation(updateNodeOperation()),
      /** Update the state of a node. */
      updateNodeState: bindOperation(updateNodeStateOperation()),
      /** Update reservation. */
      updateReservation: bindOperation(updateReservationOperation()),
      /** Change some of the settings in an SdiSource. */
      updateSdiSource: bindOperation(updateSdiSourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeSchedulePages: bindOperationPages(
        describeScheduleOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAlertsPages: bindOperationPages(listAlertsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelPlacementGroupsPages: bindOperationPages(
        listChannelPlacementGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelsPages: bindOperationPages(listChannelsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCloudWatchAlarmTemplateGroupsPages: bindOperationPages(
        listCloudWatchAlarmTemplateGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCloudWatchAlarmTemplatesPages: bindOperationPages(
        listCloudWatchAlarmTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listClusterAlertsPages: bindOperationPages(
        listClusterAlertsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listClustersPages: bindOperationPages(listClustersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventBridgeRuleTemplateGroupsPages: bindOperationPages(
        listEventBridgeRuleTemplateGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventBridgeRuleTemplatesPages: bindOperationPages(
        listEventBridgeRuleTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInputDeviceTransfersPages: bindOperationPages(
        listInputDeviceTransfersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInputDevicesPages: bindOperationPages(
        listInputDevicesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInputSecurityGroupsPages: bindOperationPages(
        listInputSecurityGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInputsPages: bindOperationPages(listInputsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMultiplexAlertsPages: bindOperationPages(
        listMultiplexAlertsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMultiplexProgramsPages: bindOperationPages(
        listMultiplexProgramsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMultiplexesPages: bindOperationPages(
        listMultiplexesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNetworksPages: bindOperationPages(listNetworksOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNodesPages: bindOperationPages(listNodesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOfferingsPages: bindOperationPages(listOfferingsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReservationsPages: bindOperationPages(
        listReservationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSdiSourcesPages: bindOperationPages(
        listSdiSourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSignalMapsPages: bindOperationPages(
        listSignalMapsOperationDefinition,
      ),
    };
  },
);
