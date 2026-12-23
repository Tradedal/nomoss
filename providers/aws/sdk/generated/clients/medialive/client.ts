import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { flow } from "effect/Function";
import {
  Empty,
  StreamUint8Array,
  WithHeaders,
} from "effect/http-api/HttpApiSchema";
import { encodeKeys, toCodecStringTree } from "effect/Schema";
import { assign, pick } from "effect/Struct";
import {
  AcceptInputDeviceTransferRequest,
  BadGatewayException,
  BadRequestException,
  BatchDeleteRequest,
  BatchDeleteResponseContent,
  BatchStartRequest,
  BatchStartResponseContent,
  BatchStopRequest,
  BatchStopResponseContent,
  BatchUpdateScheduleRequest,
  BatchUpdateScheduleResponseContent,
  CancelInputDeviceTransferRequest,
  ClaimDeviceRequest,
  ConflictException,
  CreateChannelPlacementGroupRequest,
  CreateChannelPlacementGroupResponseContent,
  CreateChannelRequest,
  CreateChannelResponseContent,
  CreateCloudWatchAlarmTemplateGroupRequest,
  CreateCloudWatchAlarmTemplateGroupResponseContent,
  CreateCloudWatchAlarmTemplateRequest,
  CreateCloudWatchAlarmTemplateResponseContent,
  CreateClusterRequest,
  CreateClusterResponseContent,
  CreateEventBridgeRuleTemplateGroupRequest,
  CreateEventBridgeRuleTemplateGroupResponseContent,
  CreateEventBridgeRuleTemplateRequest,
  CreateEventBridgeRuleTemplateResponseContent,
  CreateInputRequest,
  CreateInputResponseContent,
  CreateInputSecurityGroupRequest,
  CreateInputSecurityGroupResponseContent,
  CreateMultiplexProgramRequest,
  CreateMultiplexProgramResponseContent,
  CreateMultiplexRequest,
  CreateMultiplexResponseContent,
  CreateNetworkRequest,
  CreateNetworkResponseContent,
  CreateNodeRegistrationScriptRequest,
  CreateNodeRegistrationScriptResponseContent,
  CreateNodeRequest,
  CreateNodeResponseContent,
  CreatePartnerInputRequest,
  CreatePartnerInputResponseContent,
  CreateSdiSourceRequest,
  CreateSdiSourceResponseContent,
  CreateSignalMapRequest,
  CreateSignalMapResponseContent,
  CreateTagsRequest,
  DeleteChannelPlacementGroupRequest,
  DeleteChannelPlacementGroupResponseContent,
  DeleteChannelRequest,
  DeleteChannelResponseContent,
  DeleteCloudWatchAlarmTemplateGroupRequest,
  DeleteCloudWatchAlarmTemplateRequest,
  DeleteClusterRequest,
  DeleteClusterResponseContent,
  DeleteEventBridgeRuleTemplateGroupRequest,
  DeleteEventBridgeRuleTemplateRequest,
  DeleteInputRequest,
  DeleteInputSecurityGroupRequest,
  DeleteMultiplexProgramRequest,
  DeleteMultiplexProgramResponseContent,
  DeleteMultiplexRequest,
  DeleteMultiplexResponseContent,
  DeleteNetworkRequest,
  DeleteNetworkResponseContent,
  DeleteNodeRequest,
  DeleteNodeResponseContent,
  DeleteReservationRequest,
  DeleteReservationResponseContent,
  DeleteScheduleRequest,
  DeleteSdiSourceRequest,
  DeleteSdiSourceResponseContent,
  DeleteSignalMapRequest,
  DeleteTagsRequest,
  DescribeAccountConfigurationRequest,
  DescribeAccountConfigurationResponseContent,
  DescribeChannelPlacementGroupRequest,
  DescribeChannelPlacementGroupResponseContent,
  DescribeChannelRequest,
  DescribeChannelResponseContent,
  DescribeClusterRequest,
  DescribeClusterResponseContent,
  DescribeInputDeviceRequest,
  DescribeInputDeviceResponseContent,
  DescribeInputDeviceThumbnailRequest,
  DescribeInputDeviceThumbnailResponse,
  DescribeInputRequest,
  DescribeInputResponseContent,
  DescribeInputSecurityGroupRequest,
  DescribeInputSecurityGroupResponseContent,
  DescribeMultiplexProgramRequest,
  DescribeMultiplexProgramResponseContent,
  DescribeMultiplexRequest,
  DescribeMultiplexResponseContent,
  DescribeNetworkRequest,
  DescribeNetworkResponseContent,
  DescribeNodeRequest,
  DescribeNodeResponseContent,
  DescribeOfferingRequest,
  DescribeOfferingResponseContent,
  DescribeReservationRequest,
  DescribeReservationResponseContent,
  DescribeScheduleRequest,
  DescribeScheduleResponseContent,
  DescribeSdiSourceRequest,
  DescribeSdiSourceResponseContent,
  DescribeThumbnailsRequest,
  DescribeThumbnailsResponseContent,
  ForbiddenException,
  GatewayTimeoutException,
  GetCloudWatchAlarmTemplateGroupRequest,
  GetCloudWatchAlarmTemplateGroupResponseContent,
  GetCloudWatchAlarmTemplateRequest,
  GetCloudWatchAlarmTemplateResponseContent,
  GetEventBridgeRuleTemplateGroupRequest,
  GetEventBridgeRuleTemplateGroupResponseContent,
  GetEventBridgeRuleTemplateRequest,
  GetEventBridgeRuleTemplateResponseContent,
  GetSignalMapRequest,
  GetSignalMapResponseContent,
  InternalServerErrorException,
  ListAlertsRequest,
  ListAlertsResponseContent,
  ListChannelPlacementGroupsRequest,
  ListChannelPlacementGroupsResponseContent,
  ListChannelsRequest,
  ListChannelsResponseContent,
  ListCloudWatchAlarmTemplateGroupsRequest,
  ListCloudWatchAlarmTemplateGroupsResponseContent,
  ListCloudWatchAlarmTemplatesRequest,
  ListCloudWatchAlarmTemplatesResponseContent,
  ListClusterAlertsRequest,
  ListClusterAlertsResponseContent,
  ListClustersRequest,
  ListClustersResponseContent,
  ListEventBridgeRuleTemplateGroupsRequest,
  ListEventBridgeRuleTemplateGroupsResponseContent,
  ListEventBridgeRuleTemplatesRequest,
  ListEventBridgeRuleTemplatesResponseContent,
  ListInputDevicesRequest,
  ListInputDevicesResponseContent,
  ListInputDeviceTransfersRequest,
  ListInputDeviceTransfersResponseContent,
  ListInputSecurityGroupsRequest,
  ListInputSecurityGroupsResponseContent,
  ListInputsRequest,
  ListInputsResponseContent,
  ListMultiplexAlertsRequest,
  ListMultiplexAlertsResponseContent,
  ListMultiplexesRequest,
  ListMultiplexesResponseContent,
  ListMultiplexProgramsRequest,
  ListMultiplexProgramsResponseContent,
  ListNetworksRequest,
  ListNetworksResponseContent,
  ListNodesRequest,
  ListNodesResponseContent,
  ListOfferingsRequest,
  ListOfferingsResponseContent,
  ListReservationsRequest,
  ListReservationsResponseContent,
  ListSdiSourcesRequest,
  ListSdiSourcesResponseContent,
  ListSignalMapsRequest,
  ListSignalMapsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListVersionsRequest,
  ListVersionsResponseContent,
  NotFoundException,
  PurchaseOfferingRequest,
  PurchaseOfferingResponseContent,
  RebootInputDeviceRequest,
  RejectInputDeviceTransferRequest,
  RestartChannelPipelinesRequest,
  RestartChannelPipelinesResponseContent,
  StartChannelRequest,
  StartChannelResponseContent,
  StartDeleteMonitorDeploymentRequest,
  StartDeleteMonitorDeploymentResponseContent,
  StartInputDeviceMaintenanceWindowRequest,
  StartInputDeviceRequest,
  StartMonitorDeploymentRequest,
  StartMonitorDeploymentResponseContent,
  StartMultiplexRequest,
  StartMultiplexResponseContent,
  StartUpdateSignalMapRequest,
  StartUpdateSignalMapResponseContent,
  StopChannelRequest,
  StopChannelResponseContent,
  StopInputDeviceRequest,
  StopMultiplexRequest,
  StopMultiplexResponseContent,
  TooManyRequestsException,
  TransferInputDeviceRequest,
  UnprocessableEntityException,
  UpdateAccountConfigurationRequest,
  UpdateAccountConfigurationResponseContent,
  UpdateChannelClassRequest,
  UpdateChannelClassResponseContent,
  UpdateChannelPlacementGroupRequest,
  UpdateChannelPlacementGroupResponseContent,
  UpdateChannelRequest,
  UpdateChannelResponseContent,
  UpdateCloudWatchAlarmTemplateGroupRequest,
  UpdateCloudWatchAlarmTemplateGroupResponseContent,
  UpdateCloudWatchAlarmTemplateRequest,
  UpdateCloudWatchAlarmTemplateResponseContent,
  UpdateClusterRequest,
  UpdateClusterResponseContent,
  UpdateEventBridgeRuleTemplateGroupRequest,
  UpdateEventBridgeRuleTemplateGroupResponseContent,
  UpdateEventBridgeRuleTemplateRequest,
  UpdateEventBridgeRuleTemplateResponseContent,
  UpdateInputDeviceRequest,
  UpdateInputDeviceResponseContent,
  UpdateInputRequest,
  UpdateInputResponseContent,
  UpdateInputSecurityGroupRequest,
  UpdateInputSecurityGroupResponseContent,
  UpdateMultiplexProgramRequest,
  UpdateMultiplexProgramResponseContent,
  UpdateMultiplexRequest,
  UpdateMultiplexResponseContent,
  UpdateNetworkRequest,
  UpdateNetworkResponseContent,
  UpdateNodeRequest,
  UpdateNodeResponseContent,
  UpdateNodeStateRequest,
  UpdateNodeStateResponseContent,
  UpdateReservationRequest,
  UpdateReservationResponseContent,
  UpdateSdiSourceRequest,
  UpdateSdiSourceResponseContent,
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
  schema: BadGatewayException,
};

const mediaLiveErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: BadRequestException,
};

const mediaLiveErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const mediaLiveErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: ForbiddenException,
};

const mediaLiveErrorGatewayTimeoutException = {
  name: "GatewayTimeoutException",
  retryable: null,
  schema: GatewayTimeoutException,
};

const mediaLiveErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: InternalServerErrorException,
};

const mediaLiveErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: NotFoundException,
};

const mediaLiveErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: TooManyRequestsException,
};

const mediaLiveErrorUnprocessableEntityException = {
  name: "UnprocessableEntityException",
  retryable: null,
  schema: UnprocessableEntityException,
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
      params: AcceptInputDeviceTransferRequest.mapFields(
        pick(["InputDeviceId"]),
      ),
    },
    input: AcceptInputDeviceTransferRequest,
    output: Empty(200),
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
      payload: BatchDeleteRequest.mapFields(
        pick([
          "inputIds",
          "inputSecurityGroupIds",
          "multiplexIds",
          "channelIds",
        ]),
      ),
    },
    input: BatchDeleteRequest,
    output: BatchDeleteResponseContent,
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
      payload: BatchStartRequest.mapFields(
        pick(["multiplexIds", "channelIds"]),
      ),
    },
    input: BatchStartRequest,
    output: BatchStartResponseContent,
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
      payload: BatchStopRequest.mapFields(pick(["multiplexIds", "channelIds"])),
    },
    input: BatchStopRequest,
    output: BatchStopResponseContent,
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
      params: BatchUpdateScheduleRequest.mapFields(pick(["ChannelId"])),
      payload: BatchUpdateScheduleRequest.mapFields(
        pick(["creates", "deletes"]),
      ),
    },
    input: BatchUpdateScheduleRequest,
    output: BatchUpdateScheduleResponseContent,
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
      params: CancelInputDeviceTransferRequest.mapFields(
        pick(["InputDeviceId"]),
      ),
    },
    input: CancelInputDeviceTransferRequest,
    output: Empty(200),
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
      payload: ClaimDeviceRequest.mapFields(pick(["id"])),
    },
    input: ClaimDeviceRequest,
    output: Empty(200),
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
      payload: CreateChannelRequest.mapFields(
        pick([
          "inputAttachments",
          "inputSpecification",
          "channelSecurityGroups",
          "requestId",
          "destinations",
          "vpc",
          "channelEngineVersion",
          "dryRun",
          "maintenance",
          "jpegXsInputSpecification",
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
    input: CreateChannelRequest,
    output: CreateChannelResponseContent,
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
      params: CreateChannelPlacementGroupRequest.mapFields(pick(["ClusterId"])),
      payload: CreateChannelPlacementGroupRequest.mapFields(
        pick(["requestId", "nodes", "tags", "name"]),
      ),
    },
    input: CreateChannelPlacementGroupRequest,
    output: CreateChannelPlacementGroupResponseContent,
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
      payload: CreateCloudWatchAlarmTemplateRequest.mapFields(
        pick([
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
    input: CreateCloudWatchAlarmTemplateRequest,
    output: CreateCloudWatchAlarmTemplateResponseContent,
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
      payload: CreateCloudWatchAlarmTemplateGroupRequest.mapFields(
        pick(["description", "requestId", "tags", "name"]),
      ),
    },
    input: CreateCloudWatchAlarmTemplateGroupRequest,
    output: CreateCloudWatchAlarmTemplateGroupResponseContent,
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
      payload: CreateClusterRequest.mapFields(
        pick([
          "networkSettings",
          "instanceRoleArn",
          "requestId",
          "clusterType",
          "tags",
          "name",
        ]),
      ),
    },
    input: CreateClusterRequest,
    output: CreateClusterResponseContent,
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
      payload: CreateEventBridgeRuleTemplateRequest.mapFields(
        pick([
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
    input: CreateEventBridgeRuleTemplateRequest,
    output: CreateEventBridgeRuleTemplateResponseContent,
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
      payload: CreateEventBridgeRuleTemplateGroupRequest.mapFields(
        pick(["description", "requestId", "tags", "name"]),
      ),
    },
    input: CreateEventBridgeRuleTemplateGroupRequest,
    output: CreateEventBridgeRuleTemplateGroupResponseContent,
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
      payload: CreateInputRequest.mapFields(
        pick([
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
    input: CreateInputRequest,
    output: CreateInputResponseContent,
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
      payload: CreateInputSecurityGroupRequest.mapFields(
        pick(["whitelistRules", "tags"]),
      ),
    },
    input: CreateInputSecurityGroupRequest,
    output: CreateInputSecurityGroupResponseContent,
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
      payload: CreateMultiplexRequest.mapFields(
        pick([
          "requestId",
          "multiplexSettings",
          "availabilityZones",
          "tags",
          "name",
        ]),
      ),
    },
    input: CreateMultiplexRequest,
    output: CreateMultiplexResponseContent,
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
      params: CreateMultiplexProgramRequest.mapFields(pick(["MultiplexId"])),
      payload: CreateMultiplexProgramRequest.mapFields(
        pick(["requestId", "multiplexProgramSettings", "programName"]),
      ),
    },
    input: CreateMultiplexProgramRequest,
    output: CreateMultiplexProgramResponseContent,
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
      payload: CreateNetworkRequest.mapFields(
        pick(["ipPools", "requestId", "routes", "tags", "name"]),
      ),
    },
    input: CreateNetworkRequest,
    output: CreateNetworkResponseContent,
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
      params: CreateNodeRequest.mapFields(pick(["ClusterId"])),
      payload: CreateNodeRequest.mapFields(
        pick(["role", "nodeInterfaceMappings", "requestId", "tags", "name"]),
      ),
    },
    input: CreateNodeRequest,
    output: CreateNodeResponseContent,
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
      params: CreateNodeRegistrationScriptRequest.mapFields(
        pick(["ClusterId"]),
      ),
      payload: CreateNodeRegistrationScriptRequest.mapFields(
        pick(["role", "nodeInterfaceMappings", "requestId", "id", "name"]),
      ),
    },
    input: CreateNodeRegistrationScriptRequest,
    output: CreateNodeRegistrationScriptResponseContent,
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
      params: CreatePartnerInputRequest.mapFields(pick(["InputId"])),
      payload: CreatePartnerInputRequest.mapFields(pick(["requestId", "tags"])),
    },
    input: CreatePartnerInputRequest,
    output: CreatePartnerInputResponseContent,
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
      payload: CreateSdiSourceRequest.mapFields(
        pick(["type", "requestId", "mode", "tags", "name"]),
      ),
    },
    input: CreateSdiSourceRequest,
    output: CreateSdiSourceResponseContent,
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
      payload: CreateSignalMapRequest.mapFields(
        pick([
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
    input: CreateSignalMapRequest,
    output: CreateSignalMapResponseContent,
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
      params: CreateTagsRequest.mapFields(pick(["ResourceArn"])),
      payload: CreateTagsRequest.mapFields(pick(["tags"])),
    },
    input: CreateTagsRequest,
    output: Empty(204),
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
      params: DeleteChannelRequest.mapFields(pick(["ChannelId"])),
    },
    input: DeleteChannelRequest,
    output: DeleteChannelResponseContent,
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
      params: DeleteChannelPlacementGroupRequest.mapFields(
        pick(["ChannelPlacementGroupId", "ClusterId"]),
      ),
    },
    input: DeleteChannelPlacementGroupRequest,
    output: DeleteChannelPlacementGroupResponseContent,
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
      params: DeleteCloudWatchAlarmTemplateRequest.mapFields(
        pick(["Identifier"]),
      ),
    },
    input: DeleteCloudWatchAlarmTemplateRequest,
    output: Empty(204),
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
      params: DeleteCloudWatchAlarmTemplateGroupRequest.mapFields(
        pick(["Identifier"]),
      ),
    },
    input: DeleteCloudWatchAlarmTemplateGroupRequest,
    output: Empty(204),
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
      params: DeleteClusterRequest.mapFields(pick(["ClusterId"])),
    },
    input: DeleteClusterRequest,
    output: DeleteClusterResponseContent,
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
      params: DeleteEventBridgeRuleTemplateRequest.mapFields(
        pick(["Identifier"]),
      ),
    },
    input: DeleteEventBridgeRuleTemplateRequest,
    output: Empty(204),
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
      params: DeleteEventBridgeRuleTemplateGroupRequest.mapFields(
        pick(["Identifier"]),
      ),
    },
    input: DeleteEventBridgeRuleTemplateGroupRequest,
    output: Empty(204),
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
      params: DeleteInputRequest.mapFields(pick(["InputId"])),
    },
    input: DeleteInputRequest,
    output: Empty(200),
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
      params: DeleteInputSecurityGroupRequest.mapFields(
        pick(["InputSecurityGroupId"]),
      ),
    },
    input: DeleteInputSecurityGroupRequest,
    output: Empty(200),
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
      params: DeleteMultiplexRequest.mapFields(pick(["MultiplexId"])),
    },
    input: DeleteMultiplexRequest,
    output: DeleteMultiplexResponseContent,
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
      params: DeleteMultiplexProgramRequest.mapFields(
        pick(["MultiplexId", "ProgramName"]),
      ),
    },
    input: DeleteMultiplexProgramRequest,
    output: DeleteMultiplexProgramResponseContent,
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
      params: DeleteNetworkRequest.mapFields(pick(["NetworkId"])),
    },
    input: DeleteNetworkRequest,
    output: DeleteNetworkResponseContent,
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
      params: DeleteNodeRequest.mapFields(pick(["ClusterId", "NodeId"])),
    },
    input: DeleteNodeRequest,
    output: DeleteNodeResponseContent,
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
      params: DeleteReservationRequest.mapFields(pick(["ReservationId"])),
    },
    input: DeleteReservationRequest,
    output: DeleteReservationResponseContent,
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
      params: DeleteScheduleRequest.mapFields(pick(["ChannelId"])),
    },
    input: DeleteScheduleRequest,
    output: Empty(200),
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
      params: DeleteSdiSourceRequest.mapFields(pick(["SdiSourceId"])),
    },
    input: DeleteSdiSourceRequest,
    output: DeleteSdiSourceResponseContent,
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
      params: DeleteSignalMapRequest.mapFields(pick(["Identifier"])),
    },
    input: DeleteSignalMapRequest,
    output: Empty(204),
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
      params: DeleteTagsRequest.mapFields(pick(["ResourceArn"])),
      query: DeleteTagsRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: DeleteTagsRequest,
    output: Empty(204),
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
    input: DescribeAccountConfigurationRequest,
    output: DescribeAccountConfigurationResponseContent,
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
      params: DescribeChannelRequest.mapFields(pick(["ChannelId"])),
    },
    input: DescribeChannelRequest,
    output: DescribeChannelResponseContent,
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
      params: DescribeChannelPlacementGroupRequest.mapFields(
        pick(["ChannelPlacementGroupId", "ClusterId"]),
      ),
    },
    input: DescribeChannelPlacementGroupRequest,
    output: DescribeChannelPlacementGroupResponseContent,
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
      params: DescribeClusterRequest.mapFields(pick(["ClusterId"])),
    },
    input: DescribeClusterRequest,
    output: DescribeClusterResponseContent,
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
      params: DescribeInputRequest.mapFields(pick(["InputId"])),
    },
    input: DescribeInputRequest,
    output: DescribeInputResponseContent,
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
      params: DescribeInputDeviceRequest.mapFields(pick(["InputDeviceId"])),
    },
    input: DescribeInputDeviceRequest,
    output: DescribeInputDeviceResponseContent,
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
      params: DescribeInputDeviceThumbnailRequest.mapFields(
        pick(["InputDeviceId"]),
      ),
      headers: DescribeInputDeviceThumbnailRequest.mapFields(
        pick(["Accept"]),
      ).pipe(
        encodeKeys({
          Accept: "accept",
        }),
      ),
    },
    input: DescribeInputDeviceThumbnailRequest,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      toCodecStringTree(
        DescribeInputDeviceThumbnailResponse.mapFields(
          pick(["ContentType", "ContentLength", "ETag", "LastModified"]),
        ).pipe(
          encodeKeys({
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
      params: DescribeInputSecurityGroupRequest.mapFields(
        pick(["InputSecurityGroupId"]),
      ),
    },
    input: DescribeInputSecurityGroupRequest,
    output: DescribeInputSecurityGroupResponseContent,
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
      params: DescribeMultiplexRequest.mapFields(pick(["MultiplexId"])),
    },
    input: DescribeMultiplexRequest,
    output: DescribeMultiplexResponseContent,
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
      params: DescribeMultiplexProgramRequest.mapFields(
        pick(["MultiplexId", "ProgramName"]),
      ),
    },
    input: DescribeMultiplexProgramRequest,
    output: DescribeMultiplexProgramResponseContent,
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
      params: DescribeNetworkRequest.mapFields(pick(["NetworkId"])),
    },
    input: DescribeNetworkRequest,
    output: DescribeNetworkResponseContent,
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
      params: DescribeNodeRequest.mapFields(pick(["ClusterId", "NodeId"])),
    },
    input: DescribeNodeRequest,
    output: DescribeNodeResponseContent,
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
      params: DescribeOfferingRequest.mapFields(pick(["OfferingId"])),
    },
    input: DescribeOfferingRequest,
    output: DescribeOfferingResponseContent,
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
      params: DescribeReservationRequest.mapFields(pick(["ReservationId"])),
    },
    input: DescribeReservationRequest,
    output: DescribeReservationResponseContent,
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
      params: DescribeScheduleRequest.mapFields(pick(["ChannelId"])),
      query: DescribeScheduleRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: DescribeScheduleRequest,
    output: DescribeScheduleResponseContent,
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
      params: DescribeSdiSourceRequest.mapFields(pick(["SdiSourceId"])),
    },
    input: DescribeSdiSourceRequest,
    output: DescribeSdiSourceResponseContent,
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
      params: DescribeThumbnailsRequest.mapFields(pick(["ChannelId"])),
      query: DescribeThumbnailsRequest.mapFields(
        pick(["PipelineId", "ThumbnailType"]),
      ).pipe(
        encodeKeys({
          PipelineId: "pipelineId",
          ThumbnailType: "thumbnailType",
        }),
      ),
    },
    input: DescribeThumbnailsRequest,
    output: DescribeThumbnailsResponseContent,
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
      params: GetCloudWatchAlarmTemplateRequest.mapFields(pick(["Identifier"])),
    },
    input: GetCloudWatchAlarmTemplateRequest,
    output: GetCloudWatchAlarmTemplateResponseContent,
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
      params: GetCloudWatchAlarmTemplateGroupRequest.mapFields(
        pick(["Identifier"]),
      ),
    },
    input: GetCloudWatchAlarmTemplateGroupRequest,
    output: GetCloudWatchAlarmTemplateGroupResponseContent,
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
      params: GetEventBridgeRuleTemplateRequest.mapFields(pick(["Identifier"])),
    },
    input: GetEventBridgeRuleTemplateRequest,
    output: GetEventBridgeRuleTemplateResponseContent,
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
      params: GetEventBridgeRuleTemplateGroupRequest.mapFields(
        pick(["Identifier"]),
      ),
    },
    input: GetEventBridgeRuleTemplateGroupRequest,
    output: GetEventBridgeRuleTemplateGroupResponseContent,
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
      params: GetSignalMapRequest.mapFields(pick(["Identifier"])),
    },
    input: GetSignalMapRequest,
    output: GetSignalMapResponseContent,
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
      params: ListAlertsRequest.mapFields(pick(["ChannelId"])),
      query: ListAlertsRequest.mapFields(
        pick(["NextToken", "MaxResults", "StateFilter"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          StateFilter: "stateFilter",
        }),
      ),
    },
    input: ListAlertsRequest,
    output: ListAlertsResponseContent,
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
      params: ListChannelPlacementGroupsRequest.mapFields(pick(["ClusterId"])),
      query: ListChannelPlacementGroupsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListChannelPlacementGroupsRequest,
    output: ListChannelPlacementGroupsResponseContent,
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
      query: ListCloudWatchAlarmTemplateGroupsRequest.mapFields(
        pick(["SignalMapIdentifier", "NextToken", "Scope", "MaxResults"]),
      ).pipe(
        encodeKeys({
          SignalMapIdentifier: "signalMapIdentifier",
          NextToken: "nextToken",
          Scope: "scope",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListCloudWatchAlarmTemplateGroupsRequest,
    output: ListCloudWatchAlarmTemplateGroupsResponseContent,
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
      query: ListCloudWatchAlarmTemplatesRequest.mapFields(
        pick([
          "SignalMapIdentifier",
          "NextToken",
          "Scope",
          "MaxResults",
          "GroupIdentifier",
        ]),
      ).pipe(
        encodeKeys({
          SignalMapIdentifier: "signalMapIdentifier",
          NextToken: "nextToken",
          Scope: "scope",
          MaxResults: "maxResults",
          GroupIdentifier: "groupIdentifier",
        }),
      ),
    },
    input: ListCloudWatchAlarmTemplatesRequest,
    output: ListCloudWatchAlarmTemplatesResponseContent,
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
      params: ListClusterAlertsRequest.mapFields(pick(["ClusterId"])),
      query: ListClusterAlertsRequest.mapFields(
        pick(["NextToken", "MaxResults", "StateFilter"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          StateFilter: "stateFilter",
        }),
      ),
    },
    input: ListClusterAlertsRequest,
    output: ListClusterAlertsResponseContent,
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
      query: ListClustersRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListClustersRequest,
    output: ListClustersResponseContent,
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
      query: ListEventBridgeRuleTemplateGroupsRequest.mapFields(
        pick(["SignalMapIdentifier", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          SignalMapIdentifier: "signalMapIdentifier",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListEventBridgeRuleTemplateGroupsRequest,
    output: ListEventBridgeRuleTemplateGroupsResponseContent,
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
      query: ListEventBridgeRuleTemplatesRequest.mapFields(
        pick([
          "SignalMapIdentifier",
          "NextToken",
          "MaxResults",
          "GroupIdentifier",
        ]),
      ).pipe(
        encodeKeys({
          SignalMapIdentifier: "signalMapIdentifier",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          GroupIdentifier: "groupIdentifier",
        }),
      ),
    },
    input: ListEventBridgeRuleTemplatesRequest,
    output: ListEventBridgeRuleTemplatesResponseContent,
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
      query: ListInputDeviceTransfersRequest.mapFields(
        pick(["NextToken", "MaxResults", "TransferType"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          TransferType: "transferType",
        }),
      ),
    },
    input: ListInputDeviceTransfersRequest,
    output: ListInputDeviceTransfersResponseContent,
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
      query: ListInputDevicesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListInputDevicesRequest,
    output: ListInputDevicesResponseContent,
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
      query: ListInputSecurityGroupsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListInputSecurityGroupsRequest,
    output: ListInputSecurityGroupsResponseContent,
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
      query: ListInputsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListInputsRequest,
    output: ListInputsResponseContent,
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
      params: ListMultiplexAlertsRequest.mapFields(pick(["MultiplexId"])),
      query: ListMultiplexAlertsRequest.mapFields(
        pick(["NextToken", "MaxResults", "StateFilter"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          StateFilter: "stateFilter",
        }),
      ),
    },
    input: ListMultiplexAlertsRequest,
    output: ListMultiplexAlertsResponseContent,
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
      params: ListMultiplexProgramsRequest.mapFields(pick(["MultiplexId"])),
      query: ListMultiplexProgramsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListMultiplexProgramsRequest,
    output: ListMultiplexProgramsResponseContent,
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
      query: ListMultiplexesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListMultiplexesRequest,
    output: ListMultiplexesResponseContent,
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
      query: ListNetworksRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListNetworksRequest,
    output: ListNetworksResponseContent,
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
      params: ListNodesRequest.mapFields(pick(["ClusterId"])),
      query: ListNodesRequest.mapFields(pick(["NextToken", "MaxResults"])).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListNodesRequest,
    output: ListNodesResponseContent,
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
      query: ListOfferingsRequest.mapFields(
        pick([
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
        encodeKeys({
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
    input: ListOfferingsRequest,
    output: ListOfferingsResponseContent,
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
      query: ListReservationsRequest.mapFields(
        pick([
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
        encodeKeys({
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
    input: ListReservationsRequest,
    output: ListReservationsResponseContent,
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
      query: ListSdiSourcesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListSdiSourcesRequest,
    output: ListSdiSourcesResponseContent,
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
      query: ListSignalMapsRequest.mapFields(
        pick([
          "CloudWatchAlarmTemplateGroupIdentifier",
          "NextToken",
          "MaxResults",
          "EventBridgeRuleTemplateGroupIdentifier",
        ]),
      ).pipe(
        encodeKeys({
          CloudWatchAlarmTemplateGroupIdentifier:
            "cloudWatchAlarmTemplateGroupIdentifier",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          EventBridgeRuleTemplateGroupIdentifier:
            "eventBridgeRuleTemplateGroupIdentifier",
        }),
      ),
    },
    input: ListSignalMapsRequest,
    output: ListSignalMapsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
    input: ListVersionsRequest,
    output: ListVersionsResponseContent,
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
      params: PurchaseOfferingRequest.mapFields(pick(["OfferingId"])),
      payload: PurchaseOfferingRequest.mapFields(
        pick([
          "renewalSettings",
          "requestId",
          "start",
          "count",
          "tags",
          "name",
        ]),
      ),
    },
    input: PurchaseOfferingRequest,
    output: PurchaseOfferingResponseContent,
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
      params: RebootInputDeviceRequest.mapFields(pick(["InputDeviceId"])),
      payload: RebootInputDeviceRequest.mapFields(pick(["force"])),
    },
    input: RebootInputDeviceRequest,
    output: Empty(200),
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
      params: RejectInputDeviceTransferRequest.mapFields(
        pick(["InputDeviceId"]),
      ),
    },
    input: RejectInputDeviceTransferRequest,
    output: Empty(200),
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
      params: RestartChannelPipelinesRequest.mapFields(pick(["ChannelId"])),
      payload: RestartChannelPipelinesRequest.mapFields(pick(["pipelineIds"])),
    },
    input: RestartChannelPipelinesRequest,
    output: RestartChannelPipelinesResponseContent,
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
      params: StartChannelRequest.mapFields(pick(["ChannelId"])),
    },
    input: StartChannelRequest,
    output: StartChannelResponseContent,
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
      params: StartDeleteMonitorDeploymentRequest.mapFields(
        pick(["Identifier"]),
      ),
    },
    input: StartDeleteMonitorDeploymentRequest,
    output: StartDeleteMonitorDeploymentResponseContent,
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
      params: StartInputDeviceRequest.mapFields(pick(["InputDeviceId"])),
    },
    input: StartInputDeviceRequest,
    output: Empty(200),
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
      params: StartInputDeviceMaintenanceWindowRequest.mapFields(
        pick(["InputDeviceId"]),
      ),
    },
    input: StartInputDeviceMaintenanceWindowRequest,
    output: Empty(200),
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
      params: StartMonitorDeploymentRequest.mapFields(pick(["Identifier"])),
      payload: StartMonitorDeploymentRequest.mapFields(pick(["dryRun"])),
    },
    input: StartMonitorDeploymentRequest,
    output: StartMonitorDeploymentResponseContent,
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
      params: StartMultiplexRequest.mapFields(pick(["MultiplexId"])),
    },
    input: StartMultiplexRequest,
    output: StartMultiplexResponseContent,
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
      params: StartUpdateSignalMapRequest.mapFields(pick(["Identifier"])),
      payload: StartUpdateSignalMapRequest.mapFields(
        pick([
          "description",
          "eventBridgeRuleTemplateGroupIdentifiers",
          "discoveryEntryPointArn",
          "cloudWatchAlarmTemplateGroupIdentifiers",
          "forceRediscovery",
          "name",
        ]),
      ),
    },
    input: StartUpdateSignalMapRequest,
    output: StartUpdateSignalMapResponseContent,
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
      params: StopChannelRequest.mapFields(pick(["ChannelId"])),
    },
    input: StopChannelRequest,
    output: StopChannelResponseContent,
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
      params: StopInputDeviceRequest.mapFields(pick(["InputDeviceId"])),
    },
    input: StopInputDeviceRequest,
    output: Empty(200),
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
      params: StopMultiplexRequest.mapFields(pick(["MultiplexId"])),
    },
    input: StopMultiplexRequest,
    output: StopMultiplexResponseContent,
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
      params: TransferInputDeviceRequest.mapFields(pick(["InputDeviceId"])),
      payload: TransferInputDeviceRequest.mapFields(
        pick(["targetRegion", "transferMessage", "targetCustomerId"]),
      ),
    },
    input: TransferInputDeviceRequest,
    output: Empty(200),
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
      payload: UpdateAccountConfigurationRequest.mapFields(
        pick(["accountConfiguration"]),
      ),
    },
    input: UpdateAccountConfigurationRequest,
    output: UpdateAccountConfigurationResponseContent,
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
      params: UpdateChannelRequest.mapFields(pick(["ChannelId"])),
      payload: UpdateChannelRequest.mapFields(
        pick([
          "inputAttachments",
          "inputSpecification",
          "channelSecurityGroups",
          "specialRouterSettings",
          "destinations",
          "channelEngineVersion",
          "dryRun",
          "maintenance",
          "jpegXsInputSpecification",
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
    input: UpdateChannelRequest,
    output: UpdateChannelResponseContent,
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
      params: UpdateChannelClassRequest.mapFields(pick(["ChannelId"])),
      payload: UpdateChannelClassRequest.mapFields(
        pick(["channelClass", "destinations"]),
      ),
    },
    input: UpdateChannelClassRequest,
    output: UpdateChannelClassResponseContent,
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
      params: UpdateChannelPlacementGroupRequest.mapFields(
        pick(["ChannelPlacementGroupId", "ClusterId"]),
      ),
      payload: UpdateChannelPlacementGroupRequest.mapFields(
        pick(["nodes", "name"]),
      ),
    },
    input: UpdateChannelPlacementGroupRequest,
    output: UpdateChannelPlacementGroupResponseContent,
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
      params: UpdateCloudWatchAlarmTemplateRequest.mapFields(
        pick(["Identifier"]),
      ),
      payload: UpdateCloudWatchAlarmTemplateRequest.mapFields(
        pick([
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
    input: UpdateCloudWatchAlarmTemplateRequest,
    output: UpdateCloudWatchAlarmTemplateResponseContent,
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
      params: UpdateCloudWatchAlarmTemplateGroupRequest.mapFields(
        pick(["Identifier"]),
      ),
      payload: UpdateCloudWatchAlarmTemplateGroupRequest.mapFields(
        pick(["description"]),
      ),
    },
    input: UpdateCloudWatchAlarmTemplateGroupRequest,
    output: UpdateCloudWatchAlarmTemplateGroupResponseContent,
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
      params: UpdateClusterRequest.mapFields(pick(["ClusterId"])),
      payload: UpdateClusterRequest.mapFields(
        pick(["networkSettings", "name"]),
      ),
    },
    input: UpdateClusterRequest,
    output: UpdateClusterResponseContent,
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
      params: UpdateEventBridgeRuleTemplateRequest.mapFields(
        pick(["Identifier"]),
      ),
      payload: UpdateEventBridgeRuleTemplateRequest.mapFields(
        pick([
          "description",
          "eventTargets",
          "eventType",
          "groupIdentifier",
          "name",
        ]),
      ),
    },
    input: UpdateEventBridgeRuleTemplateRequest,
    output: UpdateEventBridgeRuleTemplateResponseContent,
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
      params: UpdateEventBridgeRuleTemplateGroupRequest.mapFields(
        pick(["Identifier"]),
      ),
      payload: UpdateEventBridgeRuleTemplateGroupRequest.mapFields(
        pick(["description"]),
      ),
    },
    input: UpdateEventBridgeRuleTemplateGroupRequest,
    output: UpdateEventBridgeRuleTemplateGroupResponseContent,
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
      params: UpdateInputRequest.mapFields(pick(["InputId"])),
      payload: UpdateInputRequest.mapFields(
        pick([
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
    input: UpdateInputRequest,
    output: UpdateInputResponseContent,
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
      params: UpdateInputDeviceRequest.mapFields(pick(["InputDeviceId"])),
      payload: UpdateInputDeviceRequest.mapFields(
        pick([
          "uhdDeviceSettings",
          "availabilityZone",
          "hdDeviceSettings",
          "name",
        ]),
      ),
    },
    input: UpdateInputDeviceRequest,
    output: UpdateInputDeviceResponseContent,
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
      params: UpdateInputSecurityGroupRequest.mapFields(
        pick(["InputSecurityGroupId"]),
      ),
      payload: UpdateInputSecurityGroupRequest.mapFields(
        pick(["whitelistRules", "tags"]),
      ),
    },
    input: UpdateInputSecurityGroupRequest,
    output: UpdateInputSecurityGroupResponseContent,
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
      params: UpdateMultiplexRequest.mapFields(pick(["MultiplexId"])),
      payload: UpdateMultiplexRequest.mapFields(
        pick(["multiplexSettings", "packetIdentifiersMapping", "name"]),
      ),
    },
    input: UpdateMultiplexRequest,
    output: UpdateMultiplexResponseContent,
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
      params: UpdateMultiplexProgramRequest.mapFields(
        pick(["MultiplexId", "ProgramName"]),
      ),
      payload: UpdateMultiplexProgramRequest.mapFields(
        pick(["multiplexProgramSettings"]),
      ),
    },
    input: UpdateMultiplexProgramRequest,
    output: UpdateMultiplexProgramResponseContent,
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
      params: UpdateNetworkRequest.mapFields(pick(["NetworkId"])),
      payload: UpdateNetworkRequest.mapFields(
        pick(["ipPools", "routes", "name"]),
      ),
    },
    input: UpdateNetworkRequest,
    output: UpdateNetworkResponseContent,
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
      params: UpdateNodeRequest.mapFields(pick(["ClusterId", "NodeId"])),
      payload: UpdateNodeRequest.mapFields(
        pick(["role", "sdiSourceMappings", "name"]),
      ),
    },
    input: UpdateNodeRequest,
    output: UpdateNodeResponseContent,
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
      params: UpdateNodeStateRequest.mapFields(pick(["ClusterId", "NodeId"])),
      payload: UpdateNodeStateRequest.mapFields(pick(["state"])),
    },
    input: UpdateNodeStateRequest,
    output: UpdateNodeStateResponseContent,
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
      params: UpdateReservationRequest.mapFields(pick(["ReservationId"])),
      payload: UpdateReservationRequest.mapFields(
        pick(["renewalSettings", "name"]),
      ),
    },
    input: UpdateReservationRequest,
    output: UpdateReservationResponseContent,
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
      params: UpdateSdiSourceRequest.mapFields(pick(["SdiSourceId"])),
      payload: UpdateSdiSourceRequest.mapFields(pick(["type", "mode", "name"])),
    },
    input: UpdateSdiSourceRequest,
    output: UpdateSdiSourceResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(acceptInputDeviceTransferOperation()),
  );

/** Starts delete of resources. */
export const makeBatchDelete = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(batchDeleteOperation()),
  );

/** Starts existing resources */
export const makeBatchStart = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(batchStartOperation()),
  );

/** Stops running resources */
export const makeBatchStop = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(batchStopOperation()),
  );

/** Update a channel schedule */
export const makeBatchUpdateSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(batchUpdateScheduleOperation()),
  );

/** Cancel an input device transfer that you have requested. Success means AWS accepted the request. */
export const makeCancelInputDeviceTransfer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(cancelInputDeviceTransferOperation()),
  );

/** Send a request to claim an AWS Elemental device that you have purchased from a third-party vendor. After the request succeeds, you will own the device. Success means AWS accepted the request. */
export const makeClaimDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(claimDeviceOperation()),
  );

/** Creates a new channel */
export const makeCreateChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createChannelOperation()),
  );

/** Create a ChannelPlacementGroup in the specified Cluster. As part of the create operation, you specify the Nodes to attach the group to.After you create a ChannelPlacementGroup, you add Channels to the group (you do this by modifying the Channels to add them to a specific group). You now have an association of Channels to ChannelPlacementGroup, and ChannelPlacementGroup to Nodes. This association means that all the Channels in the group are able to run on any of the Nodes associated with the group. */
export const makeCreateChannelPlacementGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createChannelPlacementGroupOperation()),
  );

/** Creates a cloudwatch alarm template to dynamically generate cloudwatch metric alarms on targeted resource types. */
export const makeCreateCloudWatchAlarmTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      createCloudWatchAlarmTemplateOperation(),
    ),
  );

/** Creates a cloudwatch alarm template group to group your cloudwatch alarm templates and to attach to signal maps for dynamically creating alarms. */
export const makeCreateCloudWatchAlarmTemplateGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      createCloudWatchAlarmTemplateGroupOperation(),
    ),
  );

/** Create a new Cluster. */
export const makeCreateCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createClusterOperation()),
  );

/** Creates an eventbridge rule template to monitor events and send notifications to your targeted resources. */
export const makeCreateEventBridgeRuleTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      createEventBridgeRuleTemplateOperation(),
    ),
  );

/** Creates an eventbridge rule template group to group your eventbridge rule templates and to attach to signal maps for dynamically creating notification rules. */
export const makeCreateEventBridgeRuleTemplateGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      createEventBridgeRuleTemplateGroupOperation(),
    ),
  );

/** Create an input */
export const makeCreateInput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createInputOperation()),
  );

/** Creates a Input Security Group */
export const makeCreateInputSecurityGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createInputSecurityGroupOperation()),
  );

/** Create a new multiplex. */
export const makeCreateMultiplex = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createMultiplexOperation()),
  );

/** Create a new program in the multiplex. */
export const makeCreateMultiplexProgram = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createMultiplexProgramOperation()),
  );

/** Create as many Networks as you need. You will associate one or more Clusters with each Network.Each Network provides MediaLive Anywhere with required information about the network in your organization that you are using for video encoding using MediaLive. */
export const makeCreateNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createNetworkOperation()),
  );

/** Create a Node in the specified Cluster. You can also create Nodes using the CreateNodeRegistrationScript. Note that you can't move a Node to another Cluster. */
export const makeCreateNode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createNodeOperation()),
  );

/** Create the Register Node script for all the nodes intended for a specific Cluster. You will then run the script on each hardware unit that is intended for that Cluster. The script creates a Node in the specified Cluster. It then binds the Node to this hardware unit, and activates the node hardware for use with MediaLive Anywhere. */
export const makeCreateNodeRegistrationScript = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      createNodeRegistrationScriptOperation(),
    ),
  );

/** Create a partner input */
export const makeCreatePartnerInput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createPartnerInputOperation()),
  );

/** Create an SdiSource for each video source that uses the SDI protocol. You will reference the SdiSource when you create an SDI input in MediaLive. You will also reference it in an SdiSourceMapping, in order to create a connection between the logical SdiSource and the physical SDI card and port that the physical SDI source uses. */
export const makeCreateSdiSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createSdiSourceOperation()),
  );

/** Initiates the creation of a new signal map. Will discover a new mediaResourceMap based on the provided discoveryEntryPointArn. */
export const makeCreateSignalMap = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createSignalMapOperation()),
  );

/** Create tags for a resource Success means AWS accepted the request. */
export const makeCreateTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(createTagsOperation()),
  );

/** Starts deletion of channel. The associated outputs are also deleted. */
export const makeDeleteChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteChannelOperation()),
  );

/** Delete the specified ChannelPlacementGroup that exists in the specified Cluster. */
export const makeDeleteChannelPlacementGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteChannelPlacementGroupOperation()),
  );

/** Deletes a cloudwatch alarm template. Success means AWS accepted the request. */
export const makeDeleteCloudWatchAlarmTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      deleteCloudWatchAlarmTemplateOperation(),
    ),
  );

/** Deletes a cloudwatch alarm template group. You must detach this group from all signal maps and ensure its existing templates are moved to another group or deleted. Success means AWS accepted the request. */
export const makeDeleteCloudWatchAlarmTemplateGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      deleteCloudWatchAlarmTemplateGroupOperation(),
    ),
  );

/** Delete a Cluster. The Cluster must be idle. */
export const makeDeleteCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteClusterOperation()),
  );

/** Deletes an eventbridge rule template. Success means AWS accepted the request. */
export const makeDeleteEventBridgeRuleTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      deleteEventBridgeRuleTemplateOperation(),
    ),
  );

/** Deletes an eventbridge rule template group. You must detach this group from all signal maps and ensure its existing templates are moved to another group or deleted. Success means AWS accepted the request. */
export const makeDeleteEventBridgeRuleTemplateGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      deleteEventBridgeRuleTemplateGroupOperation(),
    ),
  );

/** Deletes the input end point Success means AWS accepted the request. */
export const makeDeleteInput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteInputOperation()),
  );

/** Deletes an Input Security Group Success means AWS accepted the request. */
export const makeDeleteInputSecurityGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteInputSecurityGroupOperation()),
  );

/** Delete a multiplex. The multiplex must be idle. */
export const makeDeleteMultiplex = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteMultiplexOperation()),
  );

/** Delete a program from a multiplex. */
export const makeDeleteMultiplexProgram = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteMultiplexProgramOperation()),
  );

/** Delete a Network. The Network must have no resources associated with it. */
export const makeDeleteNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteNetworkOperation()),
  );

/** Delete a Node. The Node must be IDLE. */
export const makeDeleteNode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteNodeOperation()),
  );

/** Delete an expired reservation, or cancel an active reservation during the calendar month (UTC) in which you purchased it. You can't cancel an active reservation that you purchased in an earlier month, including one that renewed automatically. You also can't cancel an active reservation during the last hour of the month, from 23:00 UTC on the last day of the month. */
export const makeDeleteReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteReservationOperation()),
  );

/** Delete all schedule actions on a channel. Success means AWS accepted the request. */
export const makeDeleteSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteScheduleOperation()),
  );

/** Delete an SdiSource. The SdiSource must not be part of any SidSourceMapping and must not be attached to any input. */
export const makeDeleteSdiSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteSdiSourceOperation()),
  );

/** Deletes the specified signal map. Success means AWS accepted the request. */
export const makeDeleteSignalMap = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteSignalMapOperation()),
  );

/** Removes tags for a resource Success means AWS accepted the request. */
export const makeDeleteTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(deleteTagsOperation()),
  );

/** Describe account configuration */
export const makeDescribeAccountConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      describeAccountConfigurationOperation(),
    ),
  );

/** Gets details about a channel */
export const makeDescribeChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeChannelOperation()),
  );

/** Get details about a ChannelPlacementGroup. */
export const makeDescribeChannelPlacementGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      describeChannelPlacementGroupOperation(),
    ),
  );

/** Get details about a Cluster. */
export const makeDescribeCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeClusterOperation()),
  );

/** Produces details about an input */
export const makeDescribeInput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeInputOperation()),
  );

/** Gets the details for the input device */
export const makeDescribeInputDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeInputDeviceOperation()),
  );

/** Get the latest thumbnail data for the input device. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeDescribeInputDeviceThumbnail = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindStreamingOperation(mediaLiveService)(
        describeInputDeviceThumbnailOperation(),
      ),
      map((response) => assign(response.headers, { body: response.body })),
    ),
  );

/** Produces a summary of an Input Security Group */
export const makeDescribeInputSecurityGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeInputSecurityGroupOperation()),
  );

/** Gets details about a multiplex. */
export const makeDescribeMultiplex = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeMultiplexOperation()),
  );

/** Get the details for a program in a multiplex. */
export const makeDescribeMultiplexProgram = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeMultiplexProgramOperation()),
  );

/** Get details about a Network. */
export const makeDescribeNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeNetworkOperation()),
  );

/** Get details about a Node in the specified Cluster. */
export const makeDescribeNode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeNodeOperation()),
  );

/** Get details for an offering. */
export const makeDescribeOffering = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeOfferingOperation()),
  );

/** Get details for a reservation. */
export const makeDescribeReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeReservationOperation()),
  );

/** Get a channel schedule This call returns one page. Use describeSchedulePages to read subsequent pages. */
export const makeDescribeSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeScheduleOperation()),
  );

/** Gets details about a SdiSource. */
export const makeDescribeSdiSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeSdiSourceOperation()),
  );

/** Describe the latest thumbnails data. */
export const makeDescribeThumbnails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(describeThumbnailsOperation()),
  );

/** Retrieves the specified cloudwatch alarm template. */
export const makeGetCloudWatchAlarmTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(getCloudWatchAlarmTemplateOperation()),
  );

/** Retrieves the specified cloudwatch alarm template group. */
export const makeGetCloudWatchAlarmTemplateGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      getCloudWatchAlarmTemplateGroupOperation(),
    ),
  );

/** Retrieves the specified eventbridge rule template. */
export const makeGetEventBridgeRuleTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(getEventBridgeRuleTemplateOperation()),
  );

/** Retrieves the specified eventbridge rule template group. */
export const makeGetEventBridgeRuleTemplateGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      getEventBridgeRuleTemplateGroupOperation(),
    ),
  );

/** Retrieves the specified signal map. */
export const makeGetSignalMap = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(getSignalMapOperation()),
  );

/** List the alerts for a channel with optional filtering based on alert state. This call returns one page. Use listAlertsPages to read subsequent pages. */
export const makeListAlerts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listAlertsOperation()),
  );

/** Retrieve the list of ChannelPlacementGroups in the specified Cluster. This call returns one page. Use listChannelPlacementGroupsPages to read subsequent pages. */
export const makeListChannelPlacementGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listChannelPlacementGroupsOperation()),
  );

/** Produces list of channels that have been created This call returns one page. Use listChannelsPages to read subsequent pages. */
export const makeListChannels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listChannelsOperation()),
  );

/** Lists cloudwatch alarm template groups. This call returns one page. Use listCloudWatchAlarmTemplateGroupsPages to read subsequent pages. */
export const makeListCloudWatchAlarmTemplateGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      listCloudWatchAlarmTemplateGroupsOperation(),
    ),
  );

/** Lists cloudwatch alarm templates. This call returns one page. Use listCloudWatchAlarmTemplatesPages to read subsequent pages. */
export const makeListCloudWatchAlarmTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      listCloudWatchAlarmTemplatesOperation(),
    ),
  );

/** List the alerts for a cluster with optional filtering based on alert state. This call returns one page. Use listClusterAlertsPages to read subsequent pages. */
export const makeListClusterAlerts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listClusterAlertsOperation()),
  );

/** Retrieve the list of Clusters. This call returns one page. Use listClustersPages to read subsequent pages. */
export const makeListClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listClustersOperation()),
  );

/** Lists eventbridge rule template groups. This call returns one page. Use listEventBridgeRuleTemplateGroupsPages to read subsequent pages. */
export const makeListEventBridgeRuleTemplateGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      listEventBridgeRuleTemplateGroupsOperation(),
    ),
  );

/** Lists eventbridge rule templates. This call returns one page. Use listEventBridgeRuleTemplatesPages to read subsequent pages. */
export const makeListEventBridgeRuleTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      listEventBridgeRuleTemplatesOperation(),
    ),
  );

/** List input devices that are currently being transferred. List input devices that you are transferring from your AWS account or input devices that another AWS account is transferring to you. This call returns one page. Use listInputDeviceTransfersPages to read subsequent pages. */
export const makeListInputDeviceTransfers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listInputDeviceTransfersOperation()),
  );

/** List input devices This call returns one page. Use listInputDevicesPages to read subsequent pages. */
export const makeListInputDevices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listInputDevicesOperation()),
  );

/** Produces a list of Input Security Groups for an account This call returns one page. Use listInputSecurityGroupsPages to read subsequent pages. */
export const makeListInputSecurityGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listInputSecurityGroupsOperation()),
  );

/** Produces list of inputs that have been created This call returns one page. Use listInputsPages to read subsequent pages. */
export const makeListInputs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listInputsOperation()),
  );

/** List the alerts for a multiplex with optional filtering based on alert state. This call returns one page. Use listMultiplexAlertsPages to read subsequent pages. */
export const makeListMultiplexAlerts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listMultiplexAlertsOperation()),
  );

/** List the programs that currently exist for a specific multiplex. This call returns one page. Use listMultiplexProgramsPages to read subsequent pages. */
export const makeListMultiplexPrograms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listMultiplexProgramsOperation()),
  );

/** Retrieve a list of the existing multiplexes. This call returns one page. Use listMultiplexesPages to read subsequent pages. */
export const makeListMultiplexes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listMultiplexesOperation()),
  );

/** Retrieve the list of Networks. This call returns one page. Use listNetworksPages to read subsequent pages. */
export const makeListNetworks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listNetworksOperation()),
  );

/** Retrieve the list of Nodes. This call returns one page. Use listNodesPages to read subsequent pages. */
export const makeListNodes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listNodesOperation()),
  );

/** List offerings available for purchase. This call returns one page. Use listOfferingsPages to read subsequent pages. */
export const makeListOfferings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listOfferingsOperation()),
  );

/** List purchased reservations. This call returns one page. Use listReservationsPages to read subsequent pages. */
export const makeListReservations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listReservationsOperation()),
  );

/** List all the SdiSources in the AWS account. This call returns one page. Use listSdiSourcesPages to read subsequent pages. */
export const makeListSdiSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listSdiSourcesOperation()),
  );

/** Lists signal maps. This call returns one page. Use listSignalMapsPages to read subsequent pages. */
export const makeListSignalMaps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listSignalMapsOperation()),
  );

/** Produces list of tags that have been created for a resource */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listTagsForResourceOperation()),
  );

/** Retrieves an array of all the encoder engine versions that are available in this AWS account. */
export const makeListVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(listVersionsOperation()),
  );

/** Purchase an offering and create a reservation. */
export const makePurchaseOffering = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(purchaseOfferingOperation()),
  );

/** Send a reboot command to the specified input device. The device will begin rebooting within a few seconds of sending the command. When the reboot is complete, the device’s connection status will change to connected. Success means AWS accepted the request. */
export const makeRebootInputDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(rebootInputDeviceOperation()),
  );

/** Reject the transfer of the specified input device to your AWS account. Success means AWS accepted the request. */
export const makeRejectInputDeviceTransfer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(rejectInputDeviceTransferOperation()),
  );

/** Restart pipelines in one channel that is currently running. */
export const makeRestartChannelPipelines = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(restartChannelPipelinesOperation()),
  );

/** Starts an existing channel */
export const makeStartChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(startChannelOperation()),
  );

/** Initiates a deployment to delete the monitor of the specified signal map. */
export const makeStartDeleteMonitorDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      startDeleteMonitorDeploymentOperation(),
    ),
  );

/** Start an input device that is attached to a MediaConnect flow. (There is no need to start a device that is attached to a MediaLive input; MediaLive starts the device when the channel starts.) Success means AWS accepted the request. */
export const makeStartInputDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(startInputDeviceOperation()),
  );

/** Start a maintenance window for the specified input device. Starting a maintenance window will give the device up to two hours to install software. If the device was streaming prior to the maintenance, it will resume streaming when the software is fully installed. Devices automatically install updates while they are powered on and their MediaLive channels are stopped. A maintenance window allows you to update a device without having to stop MediaLive channels that use the device. The device must remain powered on and connected to the internet for the duration of the maintenance. Success means AWS accepted the request. */
export const makeStartInputDeviceMaintenanceWindow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      startInputDeviceMaintenanceWindowOperation(),
    ),
  );

/** Initiates a deployment to deploy the latest monitor of the specified signal map. */
export const makeStartMonitorDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(startMonitorDeploymentOperation()),
  );

/** Start (run) the multiplex. Starting the multiplex does not start the channels. You must explicitly start each channel. */
export const makeStartMultiplex = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(startMultiplexOperation()),
  );

/** Initiates an update for the specified signal map. Will discover a new signal map if a changed discoveryEntryPointArn is provided. */
export const makeStartUpdateSignalMap = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(startUpdateSignalMapOperation()),
  );

/** Stops a running channel */
export const makeStopChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(stopChannelOperation()),
  );

/** Stop an input device that is attached to a MediaConnect flow. (There is no need to stop a device that is attached to a MediaLive input; MediaLive automatically stops the device when the channel stops.) Success means AWS accepted the request. */
export const makeStopInputDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(stopInputDeviceOperation()),
  );

/** Stops a running multiplex. If the multiplex isn't running, this action has no effect. */
export const makeStopMultiplex = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(stopMultiplexOperation()),
  );

/** Start an input device transfer to another AWS account. After you make the request, the other account must accept or reject the transfer. Success means AWS accepted the request. */
export const makeTransferInputDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(transferInputDeviceOperation()),
  );

/** Update account configuration */
export const makeUpdateAccountConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateAccountConfigurationOperation()),
  );

/** Updates a channel. */
export const makeUpdateChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateChannelOperation()),
  );

/** Changes the class of the channel. */
export const makeUpdateChannelClass = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateChannelClassOperation()),
  );

/** Change the settings for a ChannelPlacementGroup. */
export const makeUpdateChannelPlacementGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateChannelPlacementGroupOperation()),
  );

/** Updates the specified cloudwatch alarm template. */
export const makeUpdateCloudWatchAlarmTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      updateCloudWatchAlarmTemplateOperation(),
    ),
  );

/** Updates the specified cloudwatch alarm template group. */
export const makeUpdateCloudWatchAlarmTemplateGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      updateCloudWatchAlarmTemplateGroupOperation(),
    ),
  );

/** Change the settings for a Cluster. */
export const makeUpdateCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateClusterOperation()),
  );

/** Updates the specified eventbridge rule template. */
export const makeUpdateEventBridgeRuleTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      updateEventBridgeRuleTemplateOperation(),
    ),
  );

/** Updates the specified eventbridge rule template group. */
export const makeUpdateEventBridgeRuleTemplateGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(
      updateEventBridgeRuleTemplateGroupOperation(),
    ),
  );

/** Updates an input. */
export const makeUpdateInput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateInputOperation()),
  );

/** Updates the parameters for the input device. */
export const makeUpdateInputDevice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateInputDeviceOperation()),
  );

/** Update an Input Security Group's Whilelists. */
export const makeUpdateInputSecurityGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateInputSecurityGroupOperation()),
  );

/** Updates a multiplex. */
export const makeUpdateMultiplex = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateMultiplexOperation()),
  );

/** Update a program in a multiplex. */
export const makeUpdateMultiplexProgram = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateMultiplexProgramOperation()),
  );

/** Change the settings for a Network. */
export const makeUpdateNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateNetworkOperation()),
  );

/** Change the settings for a Node. */
export const makeUpdateNode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateNodeOperation()),
  );

/** Update the state of a node. */
export const makeUpdateNodeState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateNodeStateOperation()),
  );

/** Update reservation. */
export const makeUpdateReservation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateReservationOperation()),
  );

/** Change some of the settings in an SdiSource. */
export const makeUpdateSdiSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaLiveService)(updateSdiSourceOperation()),
  );

/** The makeMediaLiveClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMediaLiveClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const listMultiplexAlertsOperationDefinition = listMultiplexAlertsOperation();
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
    /** Delete an expired reservation, or cancel an active reservation during the calendar month (UTC) in which you purchased it. You can't cancel an active reservation that you purchased in an earlier month, including one that renewed automatically. You also can't cancel an active reservation during the last hour of the month, from 23:00 UTC on the last day of the month. */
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
    describeInputDeviceThumbnail: flow(
      bindStreamingOperation(describeInputDeviceThumbnailOperation()),
      map((response) => assign(response.headers, { body: response.body })),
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
    listMultiplexAlerts: bindOperation(listMultiplexAlertsOperationDefinition),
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
    restartChannelPipelines: bindOperation(restartChannelPipelinesOperation()),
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
    listSdiSourcesPages: bindOperationPages(listSdiSourcesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSignalMapsPages: bindOperationPages(listSignalMapsOperationDefinition),
  };
});
