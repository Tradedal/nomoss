// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isPropertyNames,
  Json,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Uint8Array as Schema_Uint8Array,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const AcceptInputDeviceTransferRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InputDeviceId: Schema_String,
    }),
  );

export type AcceptInputDeviceTransferRequest =
  typeof AcceptInputDeviceTransferRequest.Type;

export const BadGatewayException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BadGatewayException = typeof BadGatewayException.Type;

export const BadRequestException = BadGatewayException;

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = BadGatewayException;

export type ConflictException = typeof ConflictException.Type;

export const ForbiddenException = BadGatewayException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const GatewayTimeoutException = BadGatewayException;

export type GatewayTimeoutException = typeof GatewayTimeoutException.Type;

export const InternalServerErrorException = BadGatewayException;

export type InternalServerErrorException =
  typeof InternalServerErrorException.Type;

export const NotFoundException = BadGatewayException;

export type NotFoundException = typeof NotFoundException.Type;

export const TooManyRequestsException = BadGatewayException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const BatchDeleteRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channelIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    inputIds: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    inputSecurityGroupIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    multiplexIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }),
);

export type BatchDeleteRequest = typeof BatchDeleteRequest.Type;

export const BatchStartRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channelIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    multiplexIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }),
);

export type BatchStartRequest = typeof BatchStartRequest.Type;

export const BatchStopRequest = BatchStartRequest;

export type BatchStopRequest = typeof BatchStopRequest.Type;

export const CancelInputDeviceTransferRequest =
  AcceptInputDeviceTransferRequest;

export type CancelInputDeviceTransferRequest =
  typeof CancelInputDeviceTransferRequest.Type;

export const ClaimDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ClaimDeviceRequest = typeof ClaimDeviceRequest.Type;

export const CreateNodeRegistrationScriptResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nodeRegistrationScript: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateNodeRegistrationScriptResponseContent =
  typeof CreateNodeRegistrationScriptResponseContent.Type;

export const DeleteChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelId: Schema_String,
  }),
);

export type DeleteChannelRequest = typeof DeleteChannelRequest.Type;

export const DeleteChannelPlacementGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ChannelPlacementGroupId: Schema_String,
      ClusterId: Schema_String,
    }),
  );

export type DeleteChannelPlacementGroupRequest =
  typeof DeleteChannelPlacementGroupRequest.Type;

export const DeleteCloudWatchAlarmTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Identifier: Schema_String,
    }),
  );

export type DeleteCloudWatchAlarmTemplateRequest =
  typeof DeleteCloudWatchAlarmTemplateRequest.Type;

export const DeleteCloudWatchAlarmTemplateGroupRequest =
  DeleteCloudWatchAlarmTemplateRequest;

export type DeleteCloudWatchAlarmTemplateGroupRequest =
  typeof DeleteCloudWatchAlarmTemplateGroupRequest.Type;

export const DeleteClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterId: Schema_String,
  }),
);

export type DeleteClusterRequest = typeof DeleteClusterRequest.Type;

export const DeleteEventBridgeRuleTemplateRequest =
  DeleteCloudWatchAlarmTemplateRequest;

export type DeleteEventBridgeRuleTemplateRequest =
  typeof DeleteEventBridgeRuleTemplateRequest.Type;

export const DeleteEventBridgeRuleTemplateGroupRequest =
  DeleteCloudWatchAlarmTemplateRequest;

export type DeleteEventBridgeRuleTemplateGroupRequest =
  typeof DeleteEventBridgeRuleTemplateGroupRequest.Type;

export const DeleteInputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InputId: Schema_String,
  }),
);

export type DeleteInputRequest = typeof DeleteInputRequest.Type;

export const DeleteInputSecurityGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InputSecurityGroupId: Schema_String,
    }),
);

export type DeleteInputSecurityGroupRequest =
  typeof DeleteInputSecurityGroupRequest.Type;

export const DeleteMultiplexRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MultiplexId: Schema_String,
  }),
);

export type DeleteMultiplexRequest = typeof DeleteMultiplexRequest.Type;

export const DeleteMultiplexProgramRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MultiplexId: Schema_String,
      ProgramName: Schema_String,
    }),
);

export type DeleteMultiplexProgramRequest =
  typeof DeleteMultiplexProgramRequest.Type;

export const DeleteNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NetworkId: Schema_String,
  }),
);

export type DeleteNetworkRequest = typeof DeleteNetworkRequest.Type;

export const DeleteNodeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterId: Schema_String,
    NodeId: Schema_String,
  }),
);

export type DeleteNodeRequest = typeof DeleteNodeRequest.Type;

export const DeleteReservationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReservationId: Schema_String,
  }),
);

export type DeleteReservationRequest = typeof DeleteReservationRequest.Type;

export const DeleteScheduleRequest = DeleteChannelRequest;

export type DeleteScheduleRequest = typeof DeleteScheduleRequest.Type;

export const DeleteSdiSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SdiSourceId: Schema_String,
  }),
);

export type DeleteSdiSourceRequest = typeof DeleteSdiSourceRequest.Type;

export const DeleteSignalMapRequest = DeleteCloudWatchAlarmTemplateRequest;

export type DeleteSignalMapRequest = typeof DeleteSignalMapRequest.Type;

export const DeleteTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type DeleteTagsRequest = typeof DeleteTagsRequest.Type;

export const DescribeAccountConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type DescribeAccountConfigurationRequest =
  typeof DescribeAccountConfigurationRequest.Type;

export const DescribeChannelRequest = DeleteChannelRequest;

export type DescribeChannelRequest = typeof DescribeChannelRequest.Type;

export const DescribeChannelPlacementGroupRequest =
  DeleteChannelPlacementGroupRequest;

export type DescribeChannelPlacementGroupRequest =
  typeof DescribeChannelPlacementGroupRequest.Type;

export const DescribeClusterRequest = DeleteClusterRequest;

export type DescribeClusterRequest = typeof DescribeClusterRequest.Type;

export const DescribeInputRequest = DeleteInputRequest;

export type DescribeInputRequest = typeof DescribeInputRequest.Type;

export const DescribeInputDeviceRequest = AcceptInputDeviceTransferRequest;

export type DescribeInputDeviceRequest = typeof DescribeInputDeviceRequest.Type;

export const DescribeInputSecurityGroupRequest =
  DeleteInputSecurityGroupRequest;

export type DescribeInputSecurityGroupRequest =
  typeof DescribeInputSecurityGroupRequest.Type;

export const DescribeMultiplexRequest = DeleteMultiplexRequest;

export type DescribeMultiplexRequest = typeof DescribeMultiplexRequest.Type;

export const DescribeMultiplexProgramRequest = DeleteMultiplexProgramRequest;

export type DescribeMultiplexProgramRequest =
  typeof DescribeMultiplexProgramRequest.Type;

export const DescribeNetworkRequest = DeleteNetworkRequest;

export type DescribeNetworkRequest = typeof DescribeNetworkRequest.Type;

export const DescribeNodeRequest = DeleteNodeRequest;

export type DescribeNodeRequest = typeof DescribeNodeRequest.Type;

export const DescribeOfferingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OfferingId: Schema_String,
  }),
);

export type DescribeOfferingRequest = typeof DescribeOfferingRequest.Type;

export const DescribeReservationRequest = DeleteReservationRequest;

export type DescribeReservationRequest = typeof DescribeReservationRequest.Type;

export const DescribeScheduleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelId: Schema_String,
    MaxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DescribeScheduleRequest = typeof DescribeScheduleRequest.Type;

export const DescribeSdiSourceRequest = DeleteSdiSourceRequest;

export type DescribeSdiSourceRequest = typeof DescribeSdiSourceRequest.Type;

export const DescribeThumbnailsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelId: Schema_String,
    PipelineId: Schema_String,
    ThumbnailType: Schema_String,
  }),
);

export type DescribeThumbnailsRequest = typeof DescribeThumbnailsRequest.Type;

export const GetCloudWatchAlarmTemplateRequest =
  DeleteCloudWatchAlarmTemplateRequest;

export type GetCloudWatchAlarmTemplateRequest =
  typeof GetCloudWatchAlarmTemplateRequest.Type;

export const GetCloudWatchAlarmTemplateGroupRequest =
  DeleteCloudWatchAlarmTemplateRequest;

export type GetCloudWatchAlarmTemplateGroupRequest =
  typeof GetCloudWatchAlarmTemplateGroupRequest.Type;

export const GetEventBridgeRuleTemplateRequest =
  DeleteCloudWatchAlarmTemplateRequest;

export type GetEventBridgeRuleTemplateRequest =
  typeof GetEventBridgeRuleTemplateRequest.Type;

export const GetEventBridgeRuleTemplateGroupRequest =
  DeleteCloudWatchAlarmTemplateRequest;

export type GetEventBridgeRuleTemplateGroupRequest =
  typeof GetEventBridgeRuleTemplateGroupRequest.Type;

export const GetSignalMapRequest = DeleteCloudWatchAlarmTemplateRequest;

export type GetSignalMapRequest = typeof GetSignalMapRequest.Type;

export const ListAlertsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelId: Schema_String,
    MaxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    StateFilter: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAlertsRequest = typeof ListAlertsRequest.Type;

export const ListChannelPlacementGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterId: Schema_String,
      MaxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListChannelPlacementGroupsRequest =
  typeof ListChannelPlacementGroupsRequest.Type;

export const ListChannelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListChannelsRequest = typeof ListChannelsRequest.Type;

export const ListCloudWatchAlarmTemplateGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Scope: optionalKey(optionalRestJsonMember(Schema_String)),
      SignalMapIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCloudWatchAlarmTemplateGroupsRequest =
  typeof ListCloudWatchAlarmTemplateGroupsRequest.Type;

export const ListCloudWatchAlarmTemplatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GroupIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Scope: optionalKey(optionalRestJsonMember(Schema_String)),
      SignalMapIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCloudWatchAlarmTemplatesRequest =
  typeof ListCloudWatchAlarmTemplatesRequest.Type;

export const ListClusterAlertsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterId: Schema_String,
    MaxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    StateFilter: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListClusterAlertsRequest = typeof ListClusterAlertsRequest.Type;

export const ListClustersRequest = ListChannelsRequest;

export type ListClustersRequest = typeof ListClustersRequest.Type;

export const ListEventBridgeRuleTemplateGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      SignalMapIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEventBridgeRuleTemplateGroupsRequest =
  typeof ListEventBridgeRuleTemplateGroupsRequest.Type;

export const ListEventBridgeRuleTemplatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GroupIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      SignalMapIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEventBridgeRuleTemplatesRequest =
  typeof ListEventBridgeRuleTemplatesRequest.Type;

export const ListInputDeviceTransfersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      TransferType: Schema_String,
    }),
);

export type ListInputDeviceTransfersRequest =
  typeof ListInputDeviceTransfersRequest.Type;

export const ListInputDevicesRequest = ListChannelsRequest;

export type ListInputDevicesRequest = typeof ListInputDevicesRequest.Type;

export const ListInputSecurityGroupsRequest = ListChannelsRequest;

export type ListInputSecurityGroupsRequest =
  typeof ListInputSecurityGroupsRequest.Type;

export const ListInputsRequest = ListChannelsRequest;

export type ListInputsRequest = typeof ListInputsRequest.Type;

export const ListMultiplexAlertsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    MultiplexId: Schema_String,
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    StateFilter: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMultiplexAlertsRequest = typeof ListMultiplexAlertsRequest.Type;

export const ListMultiplexProgramsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      MultiplexId: Schema_String,
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListMultiplexProgramsRequest =
  typeof ListMultiplexProgramsRequest.Type;

export const ListMultiplexesRequest = ListChannelsRequest;

export type ListMultiplexesRequest = typeof ListMultiplexesRequest.Type;

export const ListNetworksRequest = ListChannelsRequest;

export type ListNetworksRequest = typeof ListNetworksRequest.Type;

export const ListNodesRequest = ListChannelPlacementGroupsRequest;

export type ListNodesRequest = typeof ListNodesRequest.Type;

export const ListOfferingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelClass: optionalKey(optionalRestJsonMember(Schema_String)),
    ChannelConfiguration: optionalKey(optionalRestJsonMember(Schema_String)),
    Codec: optionalKey(optionalRestJsonMember(Schema_String)),
    Duration: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    MaximumBitrate: optionalKey(optionalRestJsonMember(Schema_String)),
    MaximumFramerate: optionalKey(optionalRestJsonMember(Schema_String)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Resolution: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    SpecialFeature: optionalKey(optionalRestJsonMember(Schema_String)),
    VideoQuality: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListOfferingsRequest = typeof ListOfferingsRequest.Type;

export const ListReservationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelClass: optionalKey(optionalRestJsonMember(Schema_String)),
    Codec: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    MaximumBitrate: optionalKey(optionalRestJsonMember(Schema_String)),
    MaximumFramerate: optionalKey(optionalRestJsonMember(Schema_String)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Resolution: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    SpecialFeature: optionalKey(optionalRestJsonMember(Schema_String)),
    VideoQuality: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListReservationsRequest = typeof ListReservationsRequest.Type;

export const ListSdiSourcesRequest = ListChannelsRequest;

export type ListSdiSourcesRequest = typeof ListSdiSourcesRequest.Type;

export const ListSignalMapsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CloudWatchAlarmTemplateGroupIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    EventBridgeRuleTemplateGroupIdentifier: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListSignalMapsRequest = typeof ListSignalMapsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListVersionsRequest = DescribeAccountConfigurationRequest;

export type ListVersionsRequest = typeof ListVersionsRequest.Type;

export const RejectInputDeviceTransferRequest =
  AcceptInputDeviceTransferRequest;

export type RejectInputDeviceTransferRequest =
  typeof RejectInputDeviceTransferRequest.Type;

export const StartChannelRequest = DeleteChannelRequest;

export type StartChannelRequest = typeof StartChannelRequest.Type;

export const StartDeleteMonitorDeploymentRequest =
  DeleteCloudWatchAlarmTemplateRequest;

export type StartDeleteMonitorDeploymentRequest =
  typeof StartDeleteMonitorDeploymentRequest.Type;

export const StartInputDeviceRequest = AcceptInputDeviceTransferRequest;

export type StartInputDeviceRequest = typeof StartInputDeviceRequest.Type;

export const StartInputDeviceMaintenanceWindowRequest =
  AcceptInputDeviceTransferRequest;

export type StartInputDeviceMaintenanceWindowRequest =
  typeof StartInputDeviceMaintenanceWindowRequest.Type;

export const StartMonitorDeploymentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      dryRun: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Identifier: Schema_String,
    }),
);

export type StartMonitorDeploymentRequest =
  typeof StartMonitorDeploymentRequest.Type;

export const StartMultiplexRequest = DeleteMultiplexRequest;

export type StartMultiplexRequest = typeof StartMultiplexRequest.Type;

export const StartUpdateSignalMapRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      cloudWatchAlarmTemplateGroupIdentifiers: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      discoveryEntryPointArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      eventBridgeRuleTemplateGroupIdentifiers: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      forceRediscovery: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Identifier: Schema_String,
      name: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type StartUpdateSignalMapRequest =
  typeof StartUpdateSignalMapRequest.Type;

export const StopChannelRequest = DeleteChannelRequest;

export type StopChannelRequest = typeof StopChannelRequest.Type;

export const StopInputDeviceRequest = AcceptInputDeviceTransferRequest;

export type StopInputDeviceRequest = typeof StopInputDeviceRequest.Type;

export const StopMultiplexRequest = DeleteMultiplexRequest;

export type StopMultiplexRequest = typeof StopMultiplexRequest.Type;

export const TransferInputDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InputDeviceId: Schema_String,
    targetCustomerId: optionalKey(optionalRestJsonMember(Schema_String)),
    targetRegion: optionalKey(optionalRestJsonMember(Schema_String)),
    transferMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type TransferInputDeviceRequest = typeof TransferInputDeviceRequest.Type;

export const UpdateChannelPlacementGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ChannelPlacementGroupId: Schema_String,
      ClusterId: Schema_String,
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      nodes: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    }),
  );

export type UpdateChannelPlacementGroupRequest =
  typeof UpdateChannelPlacementGroupRequest.Type;

export const UpdateCloudWatchAlarmTemplateGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      Identifier: Schema_String,
    }),
  );

export type UpdateCloudWatchAlarmTemplateGroupRequest =
  typeof UpdateCloudWatchAlarmTemplateGroupRequest.Type;

export const UpdateEventBridgeRuleTemplateGroupRequest =
  UpdateCloudWatchAlarmTemplateGroupRequest;

export type UpdateEventBridgeRuleTemplateGroupRequest =
  typeof UpdateEventBridgeRuleTemplateGroupRequest.Type;

export const ValidationError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    elementPath: optionalKey(optionalRestJsonMember(Schema_String)),
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ValidationError" }),
);

export type ValidationError = typeof ValidationError.Type;

export const BatchFailedResultModel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    code: optionalKey(optionalRestJsonMember(Schema_String)),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BatchFailedResultModel" }),
);

export type BatchFailedResultModel = typeof BatchFailedResultModel.Type;

export const BatchSuccessfulResultModel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    state: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BatchSuccessfulResultModel" }),
);

export type BatchSuccessfulResultModel = typeof BatchSuccessfulResultModel.Type;

export const BatchScheduleActionDeleteRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      actionNames: Schema_Array(Schema_String),
    }).annotate({ identifier: "BatchScheduleActionDeleteRequest" }),
  );

export type BatchScheduleActionDeleteRequest =
  typeof BatchScheduleActionDeleteRequest.Type;

export const ChannelClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelClass" }),
);

export type ChannelClass = typeof ChannelClass.Type;

export const LogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogLevel" }),
);

export type LogLevel = typeof LogLevel.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const VpcOutputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    publicAddressAllocationIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    securityGroupIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    subnetIds: Schema_Array(Schema_String),
  }).annotate({ identifier: "VpcOutputSettings" }),
);

export type VpcOutputSettings = typeof VpcOutputSettings.Type;

export const AnywhereSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channelPlacementGroupId: optionalKey(optionalRestJsonMember(Schema_String)),
    clusterId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AnywhereSettings" }),
);

export type AnywhereSettings = typeof AnywhereSettings.Type;

export const ChannelEngineVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      version: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ChannelEngineVersionRequest" }),
);

export type ChannelEngineVersionRequest =
  typeof ChannelEngineVersionRequest.Type;

export const ChannelPlacementGroupState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelPlacementGroupState" }),
);

export type ChannelPlacementGroupState = typeof ChannelPlacementGroupState.Type;

export const CloudWatchAlarmTemplateComparisonOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CloudWatchAlarmTemplateComparisonOperator",
    }),
  );

export type CloudWatchAlarmTemplateComparisonOperator =
  typeof CloudWatchAlarmTemplateComparisonOperator.Type;

export const CloudWatchAlarmTemplateStatistic =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "CloudWatchAlarmTemplateStatistic" }),
  );

export type CloudWatchAlarmTemplateStatistic =
  typeof CloudWatchAlarmTemplateStatistic.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const CloudWatchAlarmTemplateTargetResourceType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CloudWatchAlarmTemplateTargetResourceType",
    }),
  );

export type CloudWatchAlarmTemplateTargetResourceType =
  typeof CloudWatchAlarmTemplateTargetResourceType.Type;

export const CloudWatchAlarmTemplateTreatMissingData =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CloudWatchAlarmTemplateTreatMissingData",
    }),
  );

export type CloudWatchAlarmTemplateTreatMissingData =
  typeof CloudWatchAlarmTemplateTreatMissingData.Type;

export const ClusterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClusterType" }),
);

export type ClusterType = typeof ClusterType.Type;

export const ClusterState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClusterState" }),
);

export type ClusterState = typeof ClusterState.Type;

export const EventBridgeRuleTemplateTarget = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String,
    }).annotate({ identifier: "EventBridgeRuleTemplateTarget" }),
);

export type EventBridgeRuleTemplateTarget =
  typeof EventBridgeRuleTemplateTarget.Type;

export const EventBridgeRuleTemplateEventType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "EventBridgeRuleTemplateEventType" }),
  );

export type EventBridgeRuleTemplateEventType =
  typeof EventBridgeRuleTemplateEventType.Type;

export const InputDeviceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InputDeviceSettings" }),
);

export type InputDeviceSettings = typeof InputDeviceSettings.Type;

export const MediaConnectFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MediaConnectFlowRequest" }),
);

export type MediaConnectFlowRequest = typeof MediaConnectFlowRequest.Type;

export const InputSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    passwordParam: optionalKey(optionalRestJsonMember(Schema_String)),
    url: optionalKey(optionalRestJsonMember(Schema_String)),
    username: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InputSourceRequest" }),
);

export type InputSourceRequest = typeof InputSourceRequest.Type;

export const InputType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputType" }),
);

export type InputType = typeof InputType.Type;

export const InputVpcRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    securityGroupIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    subnetIds: Schema_Array(Schema_String),
  }).annotate({ identifier: "InputVpcRequest" }),
);

export type InputVpcRequest = typeof InputVpcRequest.Type;

export const InputNetworkLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputNetworkLocation" }),
);

export type InputNetworkLocation = typeof InputNetworkLocation.Type;

export const InputWhitelistRuleCidr = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidr: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InputWhitelistRuleCidr" }),
);

export type InputWhitelistRuleCidr = typeof InputWhitelistRuleCidr.Type;

export const MultiplexSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maximumVideoBufferDelayMilliseconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    transportStreamBitrate: Schema_Number.check(Schema_isFinite()),
    transportStreamId: Schema_Number.check(Schema_isFinite()),
    transportStreamReservedBitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "MultiplexSettings" }),
);

export type MultiplexSettings = typeof MultiplexSettings.Type;

export const IpPoolCreateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidr: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IpPoolCreateRequest" }),
);

export type IpPoolCreateRequest = typeof IpPoolCreateRequest.Type;

export const RouteCreateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidr: optionalKey(optionalRestJsonMember(Schema_String)),
    gateway: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RouteCreateRequest" }),
);

export type RouteCreateRequest = typeof RouteCreateRequest.Type;

export const IpPool = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidr: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IpPool" }),
);

export type IpPool = typeof IpPool.Type;

export const Route = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidr: optionalKey(optionalRestJsonMember(Schema_String)),
    gateway: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Route" }),
);

export type Route = typeof Route.Type;

export const NetworkState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkState" }),
);

export type NetworkState = typeof NetworkState.Type;

export const NodeRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NodeRole" }),
);

export type NodeRole = typeof NodeRole.Type;

export const NodeConnectionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NodeConnectionState" }),
);

export type NodeConnectionState = typeof NodeConnectionState.Type;

export const NodeState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NodeState" }),
);

export type NodeState = typeof NodeState.Type;

export const SdiSourceMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cardNumber: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    channelNumber: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sdiSource: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SdiSourceMapping" }),
);

export type SdiSourceMapping = typeof SdiSourceMapping.Type;

export const SdiSourceMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SdiSourceMode" }),
);

export type SdiSourceMode = typeof SdiSourceMode.Type;

export const SdiSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SdiSourceType" }),
);

export type SdiSourceType = typeof SdiSourceType.Type;

export const SignalMapStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SignalMapStatus" }),
);

export type SignalMapStatus = typeof SignalMapStatus.Type;

export const ChannelEgressEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceIp: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ChannelEgressEndpoint" }),
);

export type ChannelEgressEndpoint = typeof ChannelEgressEndpoint.Type;

export const ChannelState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelState" }),
);

export type ChannelState = typeof ChannelState.Type;

export const VpcOutputSettingsDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      availabilityZones: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      networkInterfaceIds: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      securityGroupIds: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      subnetIds: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "VpcOutputSettingsDescription" }),
);

export type VpcOutputSettingsDescription =
  typeof VpcOutputSettingsDescription.Type;

export const DescribeAnywhereSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channelPlacementGroupId: optionalKey(optionalRestJsonMember(Schema_String)),
    clusterId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DescribeAnywhereSettings" }),
);

export type DescribeAnywhereSettings = typeof DescribeAnywhereSettings.Type;

export const ChannelEngineVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      expirationDate: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      version: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ChannelEngineVersionResponse" }),
);

export type ChannelEngineVersionResponse =
  typeof ChannelEngineVersionResponse.Type;

export const MultiplexState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MultiplexState" }),
);

export type MultiplexState = typeof MultiplexState.Type;

export const MultiplexProgramPacketIdentifiersMap =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      audioPids: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_Number.check(Schema_isFinite())),
        ),
      ),
      dvbSubPids: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_Number.check(Schema_isFinite())),
        ),
      ),
      dvbTeletextPid: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      etvPlatformPid: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      etvSignalPid: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      klvDataPids: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_Number.check(Schema_isFinite())),
        ),
      ),
      pcrPid: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      pmtPid: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      privateMetadataPid: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      scte27Pids: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_Number.check(Schema_isFinite())),
        ),
      ),
      scte35Pid: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      timedMetadataPid: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      videoPid: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      aribCaptionsPid: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      dvbTeletextPids: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_Number.check(Schema_isFinite())),
        ),
      ),
      ecmPid: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      smpte2038Pid: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "MultiplexProgramPacketIdentifiersMap" }),
  );

export type MultiplexProgramPacketIdentifiersMap =
  typeof MultiplexProgramPacketIdentifiersMap.Type;

export const MultiplexProgramPipelineDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      activeChannelPipeline: optionalKey(optionalRestJsonMember(Schema_String)),
      pipelineId: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "MultiplexProgramPipelineDetail" }),
);

export type MultiplexProgramPipelineDetail =
  typeof MultiplexProgramPipelineDetail.Type;

export const OfferingDurationUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OfferingDurationUnits" }),
);

export type OfferingDurationUnits = typeof OfferingDurationUnits.Type;

export const OfferingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OfferingType" }),
);

export type OfferingType = typeof OfferingType.Type;

export const ReservationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReservationState" }),
);

export type ReservationState = typeof ReservationState.Type;

export const AccountConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    kmsKeyId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AccountConfiguration" }),
);

export type AccountConfiguration = typeof AccountConfiguration.Type;

export const InputClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputClass" }),
);

export type InputClass = typeof InputClass.Type;

export const InputSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputSourceType" }),
);

export type InputSourceType = typeof InputSourceType.Type;

export const MediaConnectFlow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MediaConnectFlow" }),
);

export type MediaConnectFlow = typeof MediaConnectFlow.Type;

export const InputSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    passwordParam: optionalKey(optionalRestJsonMember(Schema_String)),
    url: optionalKey(optionalRestJsonMember(Schema_String)),
    username: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InputSource" }),
);

export type InputSource = typeof InputSource.Type;

export const InputState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputState" }),
);

export type InputState = typeof InputState.Type;

export const InputDeviceConnectionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputDeviceConnectionState" }),
);

export type InputDeviceConnectionState = typeof InputDeviceConnectionState.Type;

export const DeviceSettingsSyncState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeviceSettingsSyncState" }),
);

export type DeviceSettingsSyncState = typeof DeviceSettingsSyncState.Type;

export const DeviceUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeviceUpdateStatus" }),
);

export type DeviceUpdateStatus = typeof DeviceUpdateStatus.Type;

export const InputDeviceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputDeviceType" }),
);

export type InputDeviceType = typeof InputDeviceType.Type;

export const InputDeviceOutputType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputDeviceOutputType" }),
);

export type InputDeviceOutputType = typeof InputDeviceOutputType.Type;

export const AcceptHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AcceptHeader" }),
);

export type AcceptHeader = typeof AcceptHeader.Type;

export const ContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentType" }),
);

export type ContentType = typeof ContentType.Type;

export const InputSecurityGroupState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputSecurityGroupState" }),
);

export type InputSecurityGroupState = typeof InputSecurityGroupState.Type;

export const InputWhitelistRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidr: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InputWhitelistRule" }),
);

export type InputWhitelistRule = typeof InputWhitelistRule.Type;

export const MultiplexProgramSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channelId: optionalKey(optionalRestJsonMember(Schema_String)),
    programName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MultiplexProgramSummary" }),
);

export type MultiplexProgramSummary = typeof MultiplexProgramSummary.Type;

export const RebootInputDeviceForce = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RebootInputDeviceForce" }),
);

export type RebootInputDeviceForce = typeof RebootInputDeviceForce.Type;

export const ChannelPipelineIdToRestart = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelPipelineIdToRestart" }),
);

export type ChannelPipelineIdToRestart = typeof ChannelPipelineIdToRestart.Type;

export const SpecialRouterSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    routerArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SpecialRouterSettings" }),
);

export type SpecialRouterSettings = typeof SpecialRouterSettings.Type;

export const InputDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InputDeviceRequest" }),
);

export type InputDeviceRequest = typeof InputDeviceRequest.Type;

export const IpPoolUpdateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidr: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IpPoolUpdateRequest" }),
);

export type IpPoolUpdateRequest = typeof IpPoolUpdateRequest.Type;

export const RouteUpdateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidr: optionalKey(optionalRestJsonMember(Schema_String)),
    gateway: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RouteUpdateRequest" }),
);

export type RouteUpdateRequest = typeof RouteUpdateRequest.Type;

export const SdiSourceMappingUpdateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      cardNumber: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      channelNumber: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      sdiSource: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SdiSourceMappingUpdateRequest" }),
);

export type SdiSourceMappingUpdateRequest =
  typeof SdiSourceMappingUpdateRequest.Type;

export const UpdateNodeStateShape = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateNodeStateShape" }),
);

export type UpdateNodeStateShape = typeof UpdateNodeStateShape.Type;

export const CdiInputResolution = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CdiInputResolution" }),
);

export type CdiInputResolution = typeof CdiInputResolution.Type;

export const MediaPackageOutputDestinationSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      channelId: optionalKey(optionalRestJsonMember(Schema_String)),
      channelGroup: optionalKey(optionalRestJsonMember(Schema_String)),
      channelName: optionalKey(optionalRestJsonMember(Schema_String)),
      channelEndpointId: optionalKey(optionalRestJsonMember(Schema_String)),
      mediaPackageRegionName: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "MediaPackageOutputDestinationSettings" }),
  );

export type MediaPackageOutputDestinationSettings =
  typeof MediaPackageOutputDestinationSettings.Type;

export const MultiplexProgramChannelDestinationSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      multiplexId: optionalKey(optionalRestJsonMember(Schema_String)),
      programName: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "MultiplexProgramChannelDestinationSettings" }),
  );

export type MultiplexProgramChannelDestinationSettings =
  typeof MultiplexProgramChannelDestinationSettings.Type;

export const OutputDestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    passwordParam: optionalKey(optionalRestJsonMember(Schema_String)),
    streamName: optionalKey(optionalRestJsonMember(Schema_String)),
    url: optionalKey(optionalRestJsonMember(Schema_String)),
    username: optionalKey(optionalRestJsonMember(Schema_String)),
    virtualSourceAddress: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "OutputDestinationSettings" }),
);

export type OutputDestinationSettings = typeof OutputDestinationSettings.Type;

export const InputCodec = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputCodec" }),
);

export type InputCodec = typeof InputCodec.Type;

export const InputMaximumBitrate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputMaximumBitrate" }),
);

export type InputMaximumBitrate = typeof InputMaximumBitrate.Type;

export const InputResolution = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputResolution" }),
);

export type InputResolution = typeof InputResolution.Type;

export const MaintenanceDay = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MaintenanceDay" }),
);

export type MaintenanceDay = typeof MaintenanceDay.Type;

export const AudioFeedInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioSelectorName: optionalKey(optionalRestJsonMember(Schema_String)),
    feedInput: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AudioFeedInput" }),
);

export type AudioFeedInput = typeof AudioFeedInput.Type;

export const EnrichmentMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnrichmentMethod" }),
);

export type EnrichmentMethod = typeof EnrichmentMethod.Type;

export const JpegXsInputMaximumBitrate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JpegXsInputMaximumBitrate" }),
);

export type JpegXsInputMaximumBitrate = typeof JpegXsInputMaximumBitrate.Type;

export const JpegXsInputResolution = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JpegXsInputResolution" }),
);

export type JpegXsInputResolution = typeof JpegXsInputResolution.Type;

export const InterfaceMappingCreateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      logicalInterfaceName: optionalKey(optionalRestJsonMember(Schema_String)),
      networkId: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "InterfaceMappingCreateRequest" }),
);

export type InterfaceMappingCreateRequest =
  typeof InterfaceMappingCreateRequest.Type;

export const InterfaceMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logicalInterfaceName: optionalKey(optionalRestJsonMember(Schema_String)),
    networkId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InterfaceMapping" }),
);

export type InterfaceMapping = typeof InterfaceMapping.Type;

export const InputRequestDestinationRoute = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      cidr: optionalKey(optionalRestJsonMember(Schema_String)),
      gateway: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "InputRequestDestinationRoute" }),
);

export type InputRequestDestinationRoute =
  typeof InputRequestDestinationRoute.Type;

export const MulticastSourceCreateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sourceIp: optionalKey(optionalRestJsonMember(Schema_String)),
      url: Schema_String,
      secondarySourceIp: optionalKey(optionalRestJsonMember(Schema_String)),
      secondaryUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "MulticastSourceCreateRequest" }),
);

export type MulticastSourceCreateRequest =
  typeof MulticastSourceCreateRequest.Type;

export const RouterDestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availabilityZoneName: Schema_String,
  }).annotate({ identifier: "RouterDestinationSettings" }),
);

export type RouterDestinationSettings = typeof RouterDestinationSettings.Type;

export const RouterEncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouterEncryptionType" }),
);

export type RouterEncryptionType = typeof RouterEncryptionType.Type;

export const PreferredChannelPipeline = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PreferredChannelPipeline" }),
);

export type PreferredChannelPipeline = typeof PreferredChannelPipeline.Type;

export const MultiplexProgramServiceDescriptor =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      providerName: Schema_String,
      serviceName: Schema_String,
    }).annotate({ identifier: "MultiplexProgramServiceDescriptor" }),
  );

export type MultiplexProgramServiceDescriptor =
  typeof MultiplexProgramServiceDescriptor.Type;

export const NetworkInterfaceMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkInterfaceMode" }),
);

export type NetworkInterfaceMode = typeof NetworkInterfaceMode.Type;

export const SdiSourceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SdiSourceState" }),
);

export type SdiSourceState = typeof SdiSourceState.Type;

export const SignalMapMonitorDeploymentStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "SignalMapMonitorDeploymentStatus" }),
  );

export type SignalMapMonitorDeploymentStatus =
  typeof SignalMapMonitorDeploymentStatus.Type;

export const MultiplexMediaConnectOutputDestinationSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      entitlementArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({
      identifier: "MultiplexMediaConnectOutputDestinationSettings",
    }),
  );

export type MultiplexMediaConnectOutputDestinationSettings =
  typeof MultiplexMediaConnectOutputDestinationSettings.Type;

export const ReservationAutomaticRenewal = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ReservationAutomaticRenewal" }),
);

export type ReservationAutomaticRenewal =
  typeof ReservationAutomaticRenewal.Type;

export const ReservationCodec = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReservationCodec" }),
);

export type ReservationCodec = typeof ReservationCodec.Type;

export const ReservationMaximumBitrate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReservationMaximumBitrate" }),
);

export type ReservationMaximumBitrate = typeof ReservationMaximumBitrate.Type;

export const ReservationMaximumFramerate = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ReservationMaximumFramerate" }),
);

export type ReservationMaximumFramerate =
  typeof ReservationMaximumFramerate.Type;

export const ReservationResolution = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReservationResolution" }),
);

export type ReservationResolution = typeof ReservationResolution.Type;

export const ReservationResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReservationResourceType" }),
);

export type ReservationResourceType = typeof ReservationResourceType.Type;

export const ReservationSpecialFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReservationSpecialFeature" }),
);

export type ReservationSpecialFeature = typeof ReservationSpecialFeature.Type;

export const ReservationVideoQuality = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReservationVideoQuality" }),
);

export type ReservationVideoQuality = typeof ReservationVideoQuality.Type;

export const InputDestinationVpc = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availabilityZone: optionalKey(optionalRestJsonMember(Schema_String)),
    networkInterfaceId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InputDestinationVpc" }),
);

export type InputDestinationVpc = typeof InputDestinationVpc.Type;

export const InputDestinationRoute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidr: optionalKey(optionalRestJsonMember(Schema_String)),
    gateway: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InputDestinationRoute" }),
);

export type InputDestinationRoute = typeof InputDestinationRoute.Type;

export const MulticastSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceIp: optionalKey(optionalRestJsonMember(Schema_String)),
    url: Schema_String,
    secondarySourceIp: optionalKey(optionalRestJsonMember(Schema_String)),
    secondaryUrl: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MulticastSource" }),
);

export type MulticastSource = typeof MulticastSource.Type;

export const RouterDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availabilityZoneName: optionalKey(optionalRestJsonMember(Schema_String)),
    routerOutputArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RouterDestination" }),
);

export type RouterDestination = typeof RouterDestination.Type;

export const InputDeviceActiveInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputDeviceActiveInput" }),
);

export type InputDeviceActiveInput = typeof InputDeviceActiveInput.Type;

export const InputDeviceConfiguredInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputDeviceConfiguredInput" }),
);

export type InputDeviceConfiguredInput = typeof InputDeviceConfiguredInput.Type;

export const InputDeviceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputDeviceState" }),
);

export type InputDeviceState = typeof InputDeviceState.Type;

export const InputDeviceScanType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputDeviceScanType" }),
);

export type InputDeviceScanType = typeof InputDeviceScanType.Type;

export const InputDeviceIpScheme = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputDeviceIpScheme" }),
);

export type InputDeviceIpScheme = typeof InputDeviceIpScheme.Type;

export const InputDeviceCodec = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputDeviceCodec" }),
);

export type InputDeviceCodec = typeof InputDeviceCodec.Type;

export const InputDeviceMediaConnectSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
      roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
      secretArn: optionalKey(optionalRestJsonMember(Schema_String)),
      sourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "InputDeviceMediaConnectSettings" }),
);

export type InputDeviceMediaConnectSettings =
  typeof InputDeviceMediaConnectSettings.Type;

export const ChannelAlertState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelAlertState" }),
);

export type ChannelAlertState = typeof ChannelAlertState.Type;

export const ClusterAlertState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClusterAlertState" }),
);

export type ClusterAlertState = typeof ClusterAlertState.Type;

export const InputDeviceTransferType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputDeviceTransferType" }),
);

export type InputDeviceTransferType = typeof InputDeviceTransferType.Type;

export const MultiplexAlertState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MultiplexAlertState" }),
);

export type MultiplexAlertState = typeof MultiplexAlertState.Type;

export const MultiplexSettingsSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    transportStreamBitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "MultiplexSettingsSummary" }),
);

export type MultiplexSettingsSummary = typeof MultiplexSettingsSummary.Type;

export const InterfaceMappingUpdateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      logicalInterfaceName: optionalKey(optionalRestJsonMember(Schema_String)),
      networkId: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "InterfaceMappingUpdateRequest" }),
);

export type InterfaceMappingUpdateRequest =
  typeof InterfaceMappingUpdateRequest.Type;

export const MulticastSourceUpdateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sourceIp: optionalKey(optionalRestJsonMember(Schema_String)),
      url: Schema_String,
      secondarySourceIp: optionalKey(optionalRestJsonMember(Schema_String)),
      secondaryUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "MulticastSourceUpdateRequest" }),
);

export type MulticastSourceUpdateRequest =
  typeof MulticastSourceUpdateRequest.Type;

export const InputDeviceMediaConnectConfigurableSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
      roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
      secretArn: optionalKey(optionalRestJsonMember(Schema_String)),
      sourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "InputDeviceMediaConnectConfigurableSettings" }),
  );

export type InputDeviceMediaConnectConfigurableSettings =
  typeof InputDeviceMediaConnectConfigurableSettings.Type;

export const ConnectionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionMode" }),
);

export type ConnectionMode = typeof ConnectionMode.Type;

export const MediaConnectRouterOutputEncryptionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "MediaConnectRouterOutputEncryptionType",
    }),
  );

export type MediaConnectRouterOutputEncryptionType =
  typeof MediaConnectRouterOutputEncryptionType.Type;

export const AudioType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioType" }),
);

export type AudioType = typeof AudioType.Type;

export const AudioDescriptionAudioTypeControl =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "AudioDescriptionAudioTypeControl" }),
  );

export type AudioDescriptionAudioTypeControl =
  typeof AudioDescriptionAudioTypeControl.Type;

export const AudioDescriptionLanguageCodeControl =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AudioDescriptionLanguageCodeControl",
    }),
  );

export type AudioDescriptionLanguageCodeControl =
  typeof AudioDescriptionLanguageCodeControl.Type;

export const DashRoleAudio = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashRoleAudio" }),
);

export type DashRoleAudio = typeof DashRoleAudio.Type;

export const DvbDashAccessibility = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DvbDashAccessibility" }),
);

export type DvbDashAccessibility = typeof DvbDashAccessibility.Type;

export const InputLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    passwordParam: optionalKey(optionalRestJsonMember(Schema_String)),
    uri: Schema_String,
    username: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InputLocation" }),
);

export type InputLocation = typeof InputLocation.Type;

export const AvailBlankingState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AvailBlankingState" }),
);

export type AvailBlankingState = typeof AvailBlankingState.Type;

export const Scte35SegmentationScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Scte35SegmentationScope" }),
);

export type Scte35SegmentationScope = typeof Scte35SegmentationScope.Type;

export const BlackoutSlateNetworkEndBlackout = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "BlackoutSlateNetworkEndBlackout" }),
);

export type BlackoutSlateNetworkEndBlackout =
  typeof BlackoutSlateNetworkEndBlackout.Type;

export const BlackoutSlateState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BlackoutSlateState" }),
);

export type BlackoutSlateState = typeof BlackoutSlateState.Type;

export const AccessibilityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessibilityType" }),
);

export type AccessibilityType = typeof AccessibilityType.Type;

export const DashRoleCaption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashRoleCaption" }),
);

export type DashRoleCaption = typeof DashRoleCaption.Type;

export const FeatureActivationsInputPrepareScheduleActions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "FeatureActivationsInputPrepareScheduleActions",
    }),
  );

export type FeatureActivationsInputPrepareScheduleActions =
  typeof FeatureActivationsInputPrepareScheduleActions.Type;

export const FeatureActivationsOutputStaticImageOverlayScheduleActions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "FeatureActivationsOutputStaticImageOverlayScheduleActions",
    }),
  );

export type FeatureActivationsOutputStaticImageOverlayScheduleActions =
  typeof FeatureActivationsOutputStaticImageOverlayScheduleActions.Type;

export const GlobalConfigurationInputEndAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "GlobalConfigurationInputEndAction" }),
  );

export type GlobalConfigurationInputEndAction =
  typeof GlobalConfigurationInputEndAction.Type;

export const GlobalConfigurationOutputLockingMode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "GlobalConfigurationOutputLockingMode",
    }),
  );

export type GlobalConfigurationOutputLockingMode =
  typeof GlobalConfigurationOutputLockingMode.Type;

export const GlobalConfigurationOutputTimingSource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "GlobalConfigurationOutputTimingSource",
    }),
  );

export type GlobalConfigurationOutputTimingSource =
  typeof GlobalConfigurationOutputTimingSource.Type;

export const GlobalConfigurationLowFramerateInputs =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "GlobalConfigurationLowFramerateInputs",
    }),
  );

export type GlobalConfigurationLowFramerateInputs =
  typeof GlobalConfigurationLowFramerateInputs.Type;

export const MotionGraphicsInsertion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MotionGraphicsInsertion" }),
);

export type MotionGraphicsInsertion = typeof MotionGraphicsInsertion.Type;

export const MotionGraphicsOverlay = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    videoDescriptionNames: Schema_Array(Schema_String),
  }).annotate({ identifier: "MotionGraphicsOverlay" }),
);

export type MotionGraphicsOverlay = typeof MotionGraphicsOverlay.Type;

export const NielsenPcmToId3TaggingState = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "NielsenPcmToId3TaggingState" }),
);

export type NielsenPcmToId3TaggingState =
  typeof NielsenPcmToId3TaggingState.Type;

export const TimecodeConfigSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimecodeConfigSource" }),
);

export type TimecodeConfigSource = typeof TimecodeConfigSource.Type;

export const VideoDescriptionRespondToAfd = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "VideoDescriptionRespondToAfd" }),
);

export type VideoDescriptionRespondToAfd =
  typeof VideoDescriptionRespondToAfd.Type;

export const VideoDescriptionScalingBehavior = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "VideoDescriptionScalingBehavior" }),
);

export type VideoDescriptionScalingBehavior =
  typeof VideoDescriptionScalingBehavior.Type;

export const VideoPositionRectangle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    height: Schema_Number.check(Schema_isFinite()),
    width: Schema_Number.check(Schema_isFinite()),
    x: Schema_Number.check(Schema_isFinite()),
    y: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "VideoPositionRectangle" }),
);

export type VideoPositionRectangle = typeof VideoPositionRectangle.Type;

export const ThumbnailState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThumbnailState" }),
);

export type ThumbnailState = typeof ThumbnailState.Type;

export const InputPreference = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputPreference" }),
);

export type InputPreference = typeof InputPreference.Type;

export const InputDeblockFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputDeblockFilter" }),
);

export type InputDeblockFilter = typeof InputDeblockFilter.Type;

export const InputDenoiseFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputDenoiseFilter" }),
);

export type InputDenoiseFilter = typeof InputDenoiseFilter.Type;

export const InputFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputFilter" }),
);

export type InputFilter = typeof InputFilter.Type;

export const Smpte2038DataPreference = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Smpte2038DataPreference" }),
);

export type Smpte2038DataPreference = typeof Smpte2038DataPreference.Type;

export const InputSourceEndBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputSourceEndBehavior" }),
);

export type InputSourceEndBehavior = typeof InputSourceEndBehavior.Type;

export const LinkedChannelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LinkedChannelType" }),
);

export type LinkedChannelType = typeof LinkedChannelType.Type;

export const MultiplexStatmuxVideoSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maximumBitrate: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      minimumBitrate: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      priority: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "MultiplexStatmuxVideoSettings" }),
);

export type MultiplexStatmuxVideoSettings =
  typeof MultiplexStatmuxVideoSettings.Type;

export const MediaResourceNeighbor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String,
    name: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MediaResourceNeighbor" }),
);

export type MediaResourceNeighbor = typeof MediaResourceNeighbor.Type;

export const MediaConnectRouterOutputConnection =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      routerInputArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "MediaConnectRouterOutputConnection" }),
  );

export type MediaConnectRouterOutputConnection =
  typeof MediaConnectRouterOutputConnection.Type;

export const InputDeviceUhdAudioChannelPairProfile =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "InputDeviceUhdAudioChannelPairProfile",
    }),
  );

export type InputDeviceUhdAudioChannelPairProfile =
  typeof InputDeviceUhdAudioChannelPairProfile.Type;

export const HlsId3SegmentTaggingScheduleActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tag: optionalKey(optionalRestJsonMember(Schema_String)),
      id3: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "HlsId3SegmentTaggingScheduleActionSettings" }),
  );

export type HlsId3SegmentTaggingScheduleActionSettings =
  typeof HlsId3SegmentTaggingScheduleActionSettings.Type;

export const HlsTimedMetadataScheduleActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id3: Schema_String,
    }).annotate({ identifier: "HlsTimedMetadataScheduleActionSettings" }),
  );

export type HlsTimedMetadataScheduleActionSettings =
  typeof HlsTimedMetadataScheduleActionSettings.Type;

export const MotionGraphicsDeactivateScheduleActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "MotionGraphicsDeactivateScheduleActionSettings",
    }),
  );

export type MotionGraphicsDeactivateScheduleActionSettings =
  typeof MotionGraphicsDeactivateScheduleActionSettings.Type;

export const Scte35ReturnToNetworkScheduleActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      spliceEventId: Schema_Number.check(Schema_isFinite()),
    }).annotate({ identifier: "Scte35ReturnToNetworkScheduleActionSettings" }),
  );

export type Scte35ReturnToNetworkScheduleActionSettings =
  typeof Scte35ReturnToNetworkScheduleActionSettings.Type;

export const Scte35SpliceInsertScheduleActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      duration: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      spliceEventId: Schema_Number.check(Schema_isFinite()),
    }).annotate({ identifier: "Scte35SpliceInsertScheduleActionSettings" }),
  );

export type Scte35SpliceInsertScheduleActionSettings =
  typeof Scte35SpliceInsertScheduleActionSettings.Type;

export const StaticImageDeactivateScheduleActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      fadeOut: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      layer: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "StaticImageDeactivateScheduleActionSettings" }),
  );

export type StaticImageDeactivateScheduleActionSettings =
  typeof StaticImageDeactivateScheduleActionSettings.Type;

export const StaticImageOutputDeactivateScheduleActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      fadeOut: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      layer: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      outputNames: Schema_Array(Schema_String),
    }).annotate({
      identifier: "StaticImageOutputDeactivateScheduleActionSettings",
    }),
  );

export type StaticImageOutputDeactivateScheduleActionSettings =
  typeof StaticImageOutputDeactivateScheduleActionSettings.Type;

export const Id3SegmentTaggingScheduleActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id3: optionalKey(optionalRestJsonMember(Schema_String)),
      tag: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "Id3SegmentTaggingScheduleActionSettings" }),
  );

export type Id3SegmentTaggingScheduleActionSettings =
  typeof Id3SegmentTaggingScheduleActionSettings.Type;

export const TimedMetadataScheduleActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id3: Schema_String,
    }).annotate({ identifier: "TimedMetadataScheduleActionSettings" }),
  );

export type TimedMetadataScheduleActionSettings =
  typeof TimedMetadataScheduleActionSettings.Type;

export const FixedModeScheduleActionStartSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      time: Schema_String,
    }).annotate({ identifier: "FixedModeScheduleActionStartSettings" }),
  );

export type FixedModeScheduleActionStartSettings =
  typeof FixedModeScheduleActionStartSettings.Type;

export const ImmediateModeScheduleActionStartSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "ImmediateModeScheduleActionStartSettings" }),
  );

export type ImmediateModeScheduleActionStartSettings =
  typeof ImmediateModeScheduleActionStartSettings.Type;

export const ThumbnailType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThumbnailType" }),
);

export type ThumbnailType = typeof ThumbnailType.Type;

export const InputDeviceConfigurableAudioChannelPairProfile =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "InputDeviceConfigurableAudioChannelPairProfile",
    }),
  );

export type InputDeviceConfigurableAudioChannelPairProfile =
  typeof InputDeviceConfigurableAudioChannelPairProfile.Type;

export const AudioNormalizationAlgorithm = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AudioNormalizationAlgorithm" }),
);

export type AudioNormalizationAlgorithm =
  typeof AudioNormalizationAlgorithm.Type;

export const AudioNormalizationAlgorithmControl =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AudioNormalizationAlgorithmControl",
    }),
  );

export type AudioNormalizationAlgorithmControl =
  typeof AudioNormalizationAlgorithmControl.Type;

export const AudioNormalizationPeakCalculation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "AudioNormalizationPeakCalculation" }),
  );

export type AudioNormalizationPeakCalculation =
  typeof AudioNormalizationPeakCalculation.Type;

export const PassThroughSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "PassThroughSettings" }),
);

export type PassThroughSettings = typeof PassThroughSettings.Type;

export const Esam = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    acquisitionPointId: Schema_String,
    adAvailOffset: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    passwordParam: optionalKey(optionalRestJsonMember(Schema_String)),
    poisEndpoint: Schema_String,
    username: optionalKey(optionalRestJsonMember(Schema_String)),
    zoneIdentity: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Esam" }),
);

export type Esam = typeof Esam.Type;

export const AribDestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AribDestinationSettings" }),
);

export type AribDestinationSettings = typeof AribDestinationSettings.Type;

export const EmbeddedPlusScte20DestinationSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "EmbeddedPlusScte20DestinationSettings" }),
  );

export type EmbeddedPlusScte20DestinationSettings =
  typeof EmbeddedPlusScte20DestinationSettings.Type;

export const RtmpCaptionInfoDestinationSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "RtmpCaptionInfoDestinationSettings" }),
  );

export type RtmpCaptionInfoDestinationSettings =
  typeof RtmpCaptionInfoDestinationSettings.Type;

export const Scte20PlusEmbeddedDestinationSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "Scte20PlusEmbeddedDestinationSettings" }),
  );

export type Scte20PlusEmbeddedDestinationSettings =
  typeof Scte20PlusEmbeddedDestinationSettings.Type;

export const Scte27DestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Scte27DestinationSettings" }),
);

export type Scte27DestinationSettings = typeof Scte27DestinationSettings.Type;

export const SmpteTtDestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "SmpteTtDestinationSettings" }),
);

export type SmpteTtDestinationSettings = typeof SmpteTtDestinationSettings.Type;

export const TeletextDestinationSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "TeletextDestinationSettings" }),
);

export type TeletextDestinationSettings =
  typeof TeletextDestinationSettings.Type;

export const InputLossImageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputLossImageType" }),
);

export type InputLossImageType = typeof InputLossImageType.Type;

export const EpochLockingSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    customEpoch: optionalKey(optionalRestJsonMember(Schema_String)),
    jamSyncTime: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EpochLockingSettings" }),
);

export type EpochLockingSettings = typeof EpochLockingSettings.Type;

export const DisabledLockingSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    customEpoch: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DisabledLockingSettings" }),
);

export type DisabledLockingSettings = typeof DisabledLockingSettings.Type;

export const HtmlMotionGraphicsSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "HtmlMotionGraphicsSettings" }),
);

export type HtmlMotionGraphicsSettings = typeof HtmlMotionGraphicsSettings.Type;

export const MultiplexGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "MultiplexGroupSettings" }),
);

export type MultiplexGroupSettings = typeof MultiplexGroupSettings.Type;

export const MediaConnectRouterGroupSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      availabilityZones: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "MediaConnectRouterGroupSettings" }),
);

export type MediaConnectRouterGroupSettings =
  typeof MediaConnectRouterGroupSettings.Type;

export const ColorSpace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColorSpace" }),
);

export type ColorSpace = typeof ColorSpace.Type;

export const NetworkInputServerValidation = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "NetworkInputServerValidation" }),
);

export type NetworkInputServerValidation =
  typeof NetworkInputServerValidation.Type;

export const MulticastInputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MulticastInputSettings" }),
);

export type MulticastInputSettings = typeof MulticastInputSettings.Type;

export const VideoSelectorColorSpace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoSelectorColorSpace" }),
);

export type VideoSelectorColorSpace = typeof VideoSelectorColorSpace.Type;

export const VideoSelectorColorSpaceUsage = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "VideoSelectorColorSpaceUsage" }),
);

export type VideoSelectorColorSpaceUsage =
  typeof VideoSelectorColorSpaceUsage.Type;

export const Algorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Algorithm" }),
);

export type Algorithm = typeof Algorithm.Type;

export const InputSdpLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mediaIndex: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sdpUrl: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InputSdpLocation" }),
);

export type InputSdpLocation = typeof InputSdpLocation.Type;

export const MotionGraphicsOverlayActivateSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String,
      passwordParam: optionalKey(optionalRestJsonMember(Schema_String)),
      url: Schema_String,
      username: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "MotionGraphicsOverlayActivateSettings" }),
  );

export type MotionGraphicsOverlayActivateSettings =
  typeof MotionGraphicsOverlayActivateSettings.Type;

export const Scte35InputMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Scte35InputMode" }),
);

export type Scte35InputMode = typeof Scte35InputMode.Type;

export const FollowPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FollowPoint" }),
);

export type FollowPoint = typeof FollowPoint.Type;

export const NielsenWatermarksDistributionTypes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "NielsenWatermarksDistributionTypes",
    }),
  );

export type NielsenWatermarksDistributionTypes =
  typeof NielsenWatermarksDistributionTypes.Type;

export const AacCodingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AacCodingMode" }),
);

export type AacCodingMode = typeof AacCodingMode.Type;

export const AacInputType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AacInputType" }),
);

export type AacInputType = typeof AacInputType.Type;

export const AacProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AacProfile" }),
);

export type AacProfile = typeof AacProfile.Type;

export const AacRateControlMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AacRateControlMode" }),
);

export type AacRateControlMode = typeof AacRateControlMode.Type;

export const AacRawFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AacRawFormat" }),
);

export type AacRawFormat = typeof AacRawFormat.Type;

export const AacSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AacSpec" }),
);

export type AacSpec = typeof AacSpec.Type;

export const AacVbrQuality = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AacVbrQuality" }),
);

export type AacVbrQuality = typeof AacVbrQuality.Type;

export const Ac3BitstreamMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ac3BitstreamMode" }),
);

export type Ac3BitstreamMode = typeof Ac3BitstreamMode.Type;

export const Ac3CodingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ac3CodingMode" }),
);

export type Ac3CodingMode = typeof Ac3CodingMode.Type;

export const Ac3DrcProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ac3DrcProfile" }),
);

export type Ac3DrcProfile = typeof Ac3DrcProfile.Type;

export const Ac3LfeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ac3LfeFilter" }),
);

export type Ac3LfeFilter = typeof Ac3LfeFilter.Type;

export const Ac3MetadataControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ac3MetadataControl" }),
);

export type Ac3MetadataControl = typeof Ac3MetadataControl.Type;

export const Ac3AttenuationControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ac3AttenuationControl" }),
);

export type Ac3AttenuationControl = typeof Ac3AttenuationControl.Type;

export const Eac3AtmosCodingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3AtmosCodingMode" }),
);

export type Eac3AtmosCodingMode = typeof Eac3AtmosCodingMode.Type;

export const Eac3AtmosDrcLine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3AtmosDrcLine" }),
);

export type Eac3AtmosDrcLine = typeof Eac3AtmosDrcLine.Type;

export const Eac3AtmosDrcRf = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3AtmosDrcRf" }),
);

export type Eac3AtmosDrcRf = typeof Eac3AtmosDrcRf.Type;

export const Eac3AttenuationControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3AttenuationControl" }),
);

export type Eac3AttenuationControl = typeof Eac3AttenuationControl.Type;

export const Eac3BitstreamMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3BitstreamMode" }),
);

export type Eac3BitstreamMode = typeof Eac3BitstreamMode.Type;

export const Eac3CodingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3CodingMode" }),
);

export type Eac3CodingMode = typeof Eac3CodingMode.Type;

export const Eac3DcFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3DcFilter" }),
);

export type Eac3DcFilter = typeof Eac3DcFilter.Type;

export const Eac3DrcLine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3DrcLine" }),
);

export type Eac3DrcLine = typeof Eac3DrcLine.Type;

export const Eac3DrcRf = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3DrcRf" }),
);

export type Eac3DrcRf = typeof Eac3DrcRf.Type;

export const Eac3LfeControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3LfeControl" }),
);

export type Eac3LfeControl = typeof Eac3LfeControl.Type;

export const Eac3LfeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3LfeFilter" }),
);

export type Eac3LfeFilter = typeof Eac3LfeFilter.Type;

export const Eac3MetadataControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3MetadataControl" }),
);

export type Eac3MetadataControl = typeof Eac3MetadataControl.Type;

export const Eac3PassthroughControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3PassthroughControl" }),
);

export type Eac3PassthroughControl = typeof Eac3PassthroughControl.Type;

export const Eac3PhaseControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3PhaseControl" }),
);

export type Eac3PhaseControl = typeof Eac3PhaseControl.Type;

export const Eac3StereoDownmix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3StereoDownmix" }),
);

export type Eac3StereoDownmix = typeof Eac3StereoDownmix.Type;

export const Eac3SurroundExMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3SurroundExMode" }),
);

export type Eac3SurroundExMode = typeof Eac3SurroundExMode.Type;

export const Eac3SurroundMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3SurroundMode" }),
);

export type Eac3SurroundMode = typeof Eac3SurroundMode.Type;

export const Mp2CodingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mp2CodingMode" }),
);

export type Mp2CodingMode = typeof Mp2CodingMode.Type;

export const WavCodingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WavCodingMode" }),
);

export type WavCodingMode = typeof WavCodingMode.Type;

export const InputChannelLevel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gain: Schema_Number.check(Schema_isFinite()),
    inputChannel: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "InputChannelLevel" }),
);

export type InputChannelLevel = typeof InputChannelLevel.Type;

export const Scte35SpliceInsertNoRegionalBlackoutBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "Scte35SpliceInsertNoRegionalBlackoutBehavior",
    }),
  );

export type Scte35SpliceInsertNoRegionalBlackoutBehavior =
  typeof Scte35SpliceInsertNoRegionalBlackoutBehavior.Type;

export const Scte35SpliceInsertWebDeliveryAllowedBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "Scte35SpliceInsertWebDeliveryAllowedBehavior",
    }),
  );

export type Scte35SpliceInsertWebDeliveryAllowedBehavior =
  typeof Scte35SpliceInsertWebDeliveryAllowedBehavior.Type;

export const Scte35AposNoRegionalBlackoutBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "Scte35AposNoRegionalBlackoutBehavior",
    }),
  );

export type Scte35AposNoRegionalBlackoutBehavior =
  typeof Scte35AposNoRegionalBlackoutBehavior.Type;

export const Scte35AposWebDeliveryAllowedBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "Scte35AposWebDeliveryAllowedBehavior",
    }),
  );

export type Scte35AposWebDeliveryAllowedBehavior =
  typeof Scte35AposWebDeliveryAllowedBehavior.Type;

export const BurnInAlignment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BurnInAlignment" }),
);

export type BurnInAlignment = typeof BurnInAlignment.Type;

export const BurnInBackgroundColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BurnInBackgroundColor" }),
);

export type BurnInBackgroundColor = typeof BurnInBackgroundColor.Type;

export const BurnInFontColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BurnInFontColor" }),
);

export type BurnInFontColor = typeof BurnInFontColor.Type;

export const BurnInOutlineColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BurnInOutlineColor" }),
);

export type BurnInOutlineColor = typeof BurnInOutlineColor.Type;

export const BurnInShadowColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BurnInShadowColor" }),
);

export type BurnInShadowColor = typeof BurnInShadowColor.Type;

export const BurnInTeletextGridControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BurnInTeletextGridControl" }),
);

export type BurnInTeletextGridControl = typeof BurnInTeletextGridControl.Type;

export const BurnInDestinationSubtitleRows = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "BurnInDestinationSubtitleRows" }),
);

export type BurnInDestinationSubtitleRows =
  typeof BurnInDestinationSubtitleRows.Type;

export const DvbSubDestinationAlignment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DvbSubDestinationAlignment" }),
);

export type DvbSubDestinationAlignment = typeof DvbSubDestinationAlignment.Type;

export const DvbSubDestinationBackgroundColor =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DvbSubDestinationBackgroundColor" }),
  );

export type DvbSubDestinationBackgroundColor =
  typeof DvbSubDestinationBackgroundColor.Type;

export const DvbSubDestinationFontColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DvbSubDestinationFontColor" }),
);

export type DvbSubDestinationFontColor = typeof DvbSubDestinationFontColor.Type;

export const DvbSubDestinationOutlineColor = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DvbSubDestinationOutlineColor" }),
);

export type DvbSubDestinationOutlineColor =
  typeof DvbSubDestinationOutlineColor.Type;

export const DvbSubDestinationShadowColor = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DvbSubDestinationShadowColor" }),
);

export type DvbSubDestinationShadowColor =
  typeof DvbSubDestinationShadowColor.Type;

export const DvbSubDestinationTeletextGridControl =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DvbSubDestinationTeletextGridControl",
    }),
  );

export type DvbSubDestinationTeletextGridControl =
  typeof DvbSubDestinationTeletextGridControl.Type;

export const DvbSubDestinationSubtitleRows = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DvbSubDestinationSubtitleRows" }),
);

export type DvbSubDestinationSubtitleRows =
  typeof DvbSubDestinationSubtitleRows.Type;

export const EbuTtDFillLineGapControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EbuTtDFillLineGapControl" }),
);

export type EbuTtDFillLineGapControl = typeof EbuTtDFillLineGapControl.Type;

export const EbuTtDDestinationStyleControl = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EbuTtDDestinationStyleControl" }),
);

export type EbuTtDDestinationStyleControl =
  typeof EbuTtDDestinationStyleControl.Type;

export const EmbeddedCaptionPositionSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      yPositionLine: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "EmbeddedCaptionPositionSettings" }),
);

export type EmbeddedCaptionPositionSettings =
  typeof EmbeddedCaptionPositionSettings.Type;

export const EmbeddedDestinationStyleControl = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "EmbeddedDestinationStyleControl" }),
);

export type EmbeddedDestinationStyleControl =
  typeof EmbeddedDestinationStyleControl.Type;

export const EmbeddedModeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EmbeddedModeType" }),
);

export type EmbeddedModeType = typeof EmbeddedModeType.Type;

export const TtmlDestinationStyleControl = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "TtmlDestinationStyleControl" }),
);

export type TtmlDestinationStyleControl =
  typeof TtmlDestinationStyleControl.Type;

export const TextCaptionPositionSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      yPositionPercentage: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "TextCaptionPositionSettings" }),
);

export type TextCaptionPositionSettings =
  typeof TextCaptionPositionSettings.Type;

export const WebvttDestinationStyleControl = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "WebvttDestinationStyleControl" }),
);

export type WebvttDestinationStyleControl =
  typeof WebvttDestinationStyleControl.Type;

export const PipelineLockingMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PipelineLockingMethod" }),
);

export type PipelineLockingMethod = typeof PipelineLockingMethod.Type;

export const OutputLocationRef = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinationRefId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "OutputLocationRef" }),
);

export type OutputLocationRef = typeof OutputLocationRef.Type;

export const HlsAdMarkers = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsAdMarkers" }),
);

export type HlsAdMarkers = typeof HlsAdMarkers.Type;

export const CaptionLanguageMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    captionChannel: Schema_Number.check(Schema_isFinite()),
    languageCode: Schema_String,
    languageDescription: Schema_String,
  }).annotate({ identifier: "CaptionLanguageMapping" }),
);

export type CaptionLanguageMapping = typeof CaptionLanguageMapping.Type;

export const HlsCaptionLanguageSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsCaptionLanguageSetting" }),
);

export type HlsCaptionLanguageSetting = typeof HlsCaptionLanguageSetting.Type;

export const HlsClientCache = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsClientCache" }),
);

export type HlsClientCache = typeof HlsClientCache.Type;

export const HlsCodecSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsCodecSpecification" }),
);

export type HlsCodecSpecification = typeof HlsCodecSpecification.Type;

export const HlsDirectoryStructure = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsDirectoryStructure" }),
);

export type HlsDirectoryStructure = typeof HlsDirectoryStructure.Type;

export const HlsDiscontinuityTags = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsDiscontinuityTags" }),
);

export type HlsDiscontinuityTags = typeof HlsDiscontinuityTags.Type;

export const HlsEncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsEncryptionType" }),
);

export type HlsEncryptionType = typeof HlsEncryptionType.Type;

export const HlsId3SegmentTaggingState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsId3SegmentTaggingState" }),
);

export type HlsId3SegmentTaggingState = typeof HlsId3SegmentTaggingState.Type;

export const IFrameOnlyPlaylistType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IFrameOnlyPlaylistType" }),
);

export type IFrameOnlyPlaylistType = typeof IFrameOnlyPlaylistType.Type;

export const HlsIncompleteSegmentBehavior = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "HlsIncompleteSegmentBehavior" }),
);

export type HlsIncompleteSegmentBehavior =
  typeof HlsIncompleteSegmentBehavior.Type;

export const InputLossActionForHlsOut = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputLossActionForHlsOut" }),
);

export type InputLossActionForHlsOut = typeof InputLossActionForHlsOut.Type;

export const HlsIvInManifest = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsIvInManifest" }),
);

export type HlsIvInManifest = typeof HlsIvInManifest.Type;

export const HlsIvSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsIvSource" }),
);

export type HlsIvSource = typeof HlsIvSource.Type;

export const HlsManifestCompression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsManifestCompression" }),
);

export type HlsManifestCompression = typeof HlsManifestCompression.Type;

export const HlsManifestDurationFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsManifestDurationFormat" }),
);

export type HlsManifestDurationFormat = typeof HlsManifestDurationFormat.Type;

export const HlsMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsMode" }),
);

export type HlsMode = typeof HlsMode.Type;

export const HlsOutputSelection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsOutputSelection" }),
);

export type HlsOutputSelection = typeof HlsOutputSelection.Type;

export const HlsProgramDateTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsProgramDateTime" }),
);

export type HlsProgramDateTime = typeof HlsProgramDateTime.Type;

export const HlsProgramDateTimeClock = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsProgramDateTimeClock" }),
);

export type HlsProgramDateTimeClock = typeof HlsProgramDateTimeClock.Type;

export const HlsRedundantManifest = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsRedundantManifest" }),
);

export type HlsRedundantManifest = typeof HlsRedundantManifest.Type;

export const HlsSegmentationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsSegmentationMode" }),
);

export type HlsSegmentationMode = typeof HlsSegmentationMode.Type;

export const HlsStreamInfResolution = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsStreamInfResolution" }),
);

export type HlsStreamInfResolution = typeof HlsStreamInfResolution.Type;

export const HlsTimedMetadataId3Frame = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsTimedMetadataId3Frame" }),
);

export type HlsTimedMetadataId3Frame = typeof HlsTimedMetadataId3Frame.Type;

export const HlsTsFileMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsTsFileMode" }),
);

export type HlsTsFileMode = typeof HlsTsFileMode.Type;

export const SmoothGroupAudioOnlyTimecodeControl =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "SmoothGroupAudioOnlyTimecodeControl",
    }),
  );

export type SmoothGroupAudioOnlyTimecodeControl =
  typeof SmoothGroupAudioOnlyTimecodeControl.Type;

export const SmoothGroupCertificateMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SmoothGroupCertificateMode" }),
);

export type SmoothGroupCertificateMode = typeof SmoothGroupCertificateMode.Type;

export const SmoothGroupEventIdMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SmoothGroupEventIdMode" }),
);

export type SmoothGroupEventIdMode = typeof SmoothGroupEventIdMode.Type;

export const SmoothGroupEventStopBehavior = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SmoothGroupEventStopBehavior" }),
);

export type SmoothGroupEventStopBehavior =
  typeof SmoothGroupEventStopBehavior.Type;

export const InputLossActionForMsSmoothOut = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "InputLossActionForMsSmoothOut" }),
);

export type InputLossActionForMsSmoothOut =
  typeof InputLossActionForMsSmoothOut.Type;

export const SmoothGroupSegmentationMode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SmoothGroupSegmentationMode" }),
);

export type SmoothGroupSegmentationMode =
  typeof SmoothGroupSegmentationMode.Type;

export const SmoothGroupSparseTrackType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SmoothGroupSparseTrackType" }),
);

export type SmoothGroupSparseTrackType = typeof SmoothGroupSparseTrackType.Type;

export const SmoothGroupStreamManifestBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "SmoothGroupStreamManifestBehavior" }),
  );

export type SmoothGroupStreamManifestBehavior =
  typeof SmoothGroupStreamManifestBehavior.Type;

export const SmoothGroupTimestampOffsetMode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "SmoothGroupTimestampOffsetMode" }),
);

export type SmoothGroupTimestampOffsetMode =
  typeof SmoothGroupTimestampOffsetMode.Type;

export const RtmpAdMarkers = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RtmpAdMarkers" }),
);

export type RtmpAdMarkers = typeof RtmpAdMarkers.Type;

export const AuthenticationScheme = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthenticationScheme" }),
);

export type AuthenticationScheme = typeof AuthenticationScheme.Type;

export const RtmpCacheFullBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RtmpCacheFullBehavior" }),
);

export type RtmpCacheFullBehavior = typeof RtmpCacheFullBehavior.Type;

export const RtmpCaptionData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RtmpCaptionData" }),
);

export type RtmpCaptionData = typeof RtmpCaptionData.Type;

export const InputLossActionForRtmpOut = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputLossActionForRtmpOut" }),
);

export type InputLossActionForRtmpOut = typeof InputLossActionForRtmpOut.Type;

export const IncludeFillerNalUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IncludeFillerNalUnits" }),
);

export type IncludeFillerNalUnits = typeof IncludeFillerNalUnits.Type;

export const InputLossActionForUdpOut = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputLossActionForUdpOut" }),
);

export type InputLossActionForUdpOut = typeof InputLossActionForUdpOut.Type;

export const UdpTimedMetadataId3Frame = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UdpTimedMetadataId3Frame" }),
);

export type UdpTimedMetadataId3Frame = typeof UdpTimedMetadataId3Frame.Type;

export const CmafNielsenId3Behavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafNielsenId3Behavior" }),
);

export type CmafNielsenId3Behavior = typeof CmafNielsenId3Behavior.Type;

export const Scte35Type = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Scte35Type" }),
);

export type Scte35Type = typeof Scte35Type.Type;

export const CmafIngestSegmentLengthUnits = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CmafIngestSegmentLengthUnits" }),
);

export type CmafIngestSegmentLengthUnits =
  typeof CmafIngestSegmentLengthUnits.Type;

export const CmafKLVBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafKLVBehavior" }),
);

export type CmafKLVBehavior = typeof CmafKLVBehavior.Type;

export const CmafId3Behavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafId3Behavior" }),
);

export type CmafId3Behavior = typeof CmafId3Behavior.Type;

export const CmafIngestCaptionLanguageMapping =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      captionChannel: Schema_Number.check(Schema_isFinite()),
      languageCode: Schema_String,
    }).annotate({ identifier: "CmafIngestCaptionLanguageMapping" }),
  );

export type CmafIngestCaptionLanguageMapping =
  typeof CmafIngestCaptionLanguageMapping.Type;

export const CmafTimedMetadataId3Frame = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafTimedMetadataId3Frame" }),
);

export type CmafTimedMetadataId3Frame = typeof CmafTimedMetadataId3Frame.Type;

export const CmafTimedMetadataPassthrough = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CmafTimedMetadataPassthrough" }),
);

export type CmafTimedMetadataPassthrough =
  typeof CmafTimedMetadataPassthrough.Type;

export const FrameCaptureOutputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nameModifier: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FrameCaptureOutputSettings" }),
);

export type FrameCaptureOutputSettings = typeof FrameCaptureOutputSettings.Type;

export const CmafIngestOutputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nameModifier: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CmafIngestOutputSettings" }),
);

export type CmafIngestOutputSettings = typeof CmafIngestOutputSettings.Type;

export const FrameCaptureIntervalUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FrameCaptureIntervalUnit" }),
);

export type FrameCaptureIntervalUnit = typeof FrameCaptureIntervalUnit.Type;

export const H264AdaptiveQuantization = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264AdaptiveQuantization" }),
);

export type H264AdaptiveQuantization = typeof H264AdaptiveQuantization.Type;

export const AfdSignaling = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AfdSignaling" }),
);

export type AfdSignaling = typeof AfdSignaling.Type;

export const H264ColorMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264ColorMetadata" }),
);

export type H264ColorMetadata = typeof H264ColorMetadata.Type;

export const H264EntropyEncoding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264EntropyEncoding" }),
);

export type H264EntropyEncoding = typeof H264EntropyEncoding.Type;

export const FixedAfd = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FixedAfd" }),
);

export type FixedAfd = typeof FixedAfd.Type;

export const H264FlickerAq = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264FlickerAq" }),
);

export type H264FlickerAq = typeof H264FlickerAq.Type;

export const H264ForceFieldPictures = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264ForceFieldPictures" }),
);

export type H264ForceFieldPictures = typeof H264ForceFieldPictures.Type;

export const H264FramerateControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264FramerateControl" }),
);

export type H264FramerateControl = typeof H264FramerateControl.Type;

export const H264GopBReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264GopBReference" }),
);

export type H264GopBReference = typeof H264GopBReference.Type;

export const H264GopSizeUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264GopSizeUnits" }),
);

export type H264GopSizeUnits = typeof H264GopSizeUnits.Type;

export const H264Level = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264Level" }),
);

export type H264Level = typeof H264Level.Type;

export const H264LookAheadRateControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264LookAheadRateControl" }),
);

export type H264LookAheadRateControl = typeof H264LookAheadRateControl.Type;

export const H264ParControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264ParControl" }),
);

export type H264ParControl = typeof H264ParControl.Type;

export const H264Profile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264Profile" }),
);

export type H264Profile = typeof H264Profile.Type;

export const H264QualityLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264QualityLevel" }),
);

export type H264QualityLevel = typeof H264QualityLevel.Type;

export const H264RateControlMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264RateControlMode" }),
);

export type H264RateControlMode = typeof H264RateControlMode.Type;

export const H264ScanType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264ScanType" }),
);

export type H264ScanType = typeof H264ScanType.Type;

export const H264SceneChangeDetect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264SceneChangeDetect" }),
);

export type H264SceneChangeDetect = typeof H264SceneChangeDetect.Type;

export const H264SpatialAq = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264SpatialAq" }),
);

export type H264SpatialAq = typeof H264SpatialAq.Type;

export const H264SubGopLength = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264SubGopLength" }),
);

export type H264SubGopLength = typeof H264SubGopLength.Type;

export const H264Syntax = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264Syntax" }),
);

export type H264Syntax = typeof H264Syntax.Type;

export const H264TemporalAq = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264TemporalAq" }),
);

export type H264TemporalAq = typeof H264TemporalAq.Type;

export const H264TimecodeInsertionBehavior = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "H264TimecodeInsertionBehavior" }),
);

export type H264TimecodeInsertionBehavior =
  typeof H264TimecodeInsertionBehavior.Type;

export const H264AllowExplicitWeightedPrediction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "H264AllowExplicitWeightedPrediction",
    }),
  );

export type H264AllowExplicitWeightedPrediction =
  typeof H264AllowExplicitWeightedPrediction.Type;

export const H265AdaptiveQuantization = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265AdaptiveQuantization" }),
);

export type H265AdaptiveQuantization = typeof H265AdaptiveQuantization.Type;

export const H265AlternativeTransferFunction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "H265AlternativeTransferFunction" }),
);

export type H265AlternativeTransferFunction =
  typeof H265AlternativeTransferFunction.Type;

export const H265ColorMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265ColorMetadata" }),
);

export type H265ColorMetadata = typeof H265ColorMetadata.Type;

export const H265FlickerAq = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265FlickerAq" }),
);

export type H265FlickerAq = typeof H265FlickerAq.Type;

export const H265GopSizeUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265GopSizeUnits" }),
);

export type H265GopSizeUnits = typeof H265GopSizeUnits.Type;

export const H265Level = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265Level" }),
);

export type H265Level = typeof H265Level.Type;

export const H265LookAheadRateControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265LookAheadRateControl" }),
);

export type H265LookAheadRateControl = typeof H265LookAheadRateControl.Type;

export const H265Profile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265Profile" }),
);

export type H265Profile = typeof H265Profile.Type;

export const H265RateControlMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265RateControlMode" }),
);

export type H265RateControlMode = typeof H265RateControlMode.Type;

export const H265ScanType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265ScanType" }),
);

export type H265ScanType = typeof H265ScanType.Type;

export const H265SceneChangeDetect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265SceneChangeDetect" }),
);

export type H265SceneChangeDetect = typeof H265SceneChangeDetect.Type;

export const H265Tier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265Tier" }),
);

export type H265Tier = typeof H265Tier.Type;

export const H265TimecodeInsertionBehavior = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "H265TimecodeInsertionBehavior" }),
);

export type H265TimecodeInsertionBehavior =
  typeof H265TimecodeInsertionBehavior.Type;

export const H265MvOverPictureBoundaries = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "H265MvOverPictureBoundaries" }),
);

export type H265MvOverPictureBoundaries =
  typeof H265MvOverPictureBoundaries.Type;

export const H265MvTemporalPredictor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265MvTemporalPredictor" }),
);

export type H265MvTemporalPredictor = typeof H265MvTemporalPredictor.Type;

export const H265TilePadding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265TilePadding" }),
);

export type H265TilePadding = typeof H265TilePadding.Type;

export const H265TreeblockSize = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265TreeblockSize" }),
);

export type H265TreeblockSize = typeof H265TreeblockSize.Type;

export const H265Deblocking = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265Deblocking" }),
);

export type H265Deblocking = typeof H265Deblocking.Type;

export const H265GopBReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265GopBReference" }),
);

export type H265GopBReference = typeof H265GopBReference.Type;

export const H265SubGopLength = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265SubGopLength" }),
);

export type H265SubGopLength = typeof H265SubGopLength.Type;

export const Mpeg2AdaptiveQuantization = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2AdaptiveQuantization" }),
);

export type Mpeg2AdaptiveQuantization = typeof Mpeg2AdaptiveQuantization.Type;

export const Mpeg2ColorMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2ColorMetadata" }),
);

export type Mpeg2ColorMetadata = typeof Mpeg2ColorMetadata.Type;

export const Mpeg2ColorSpace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2ColorSpace" }),
);

export type Mpeg2ColorSpace = typeof Mpeg2ColorSpace.Type;

export const Mpeg2DisplayRatio = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2DisplayRatio" }),
);

export type Mpeg2DisplayRatio = typeof Mpeg2DisplayRatio.Type;

export const Mpeg2GopSizeUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2GopSizeUnits" }),
);

export type Mpeg2GopSizeUnits = typeof Mpeg2GopSizeUnits.Type;

export const Mpeg2ScanType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2ScanType" }),
);

export type Mpeg2ScanType = typeof Mpeg2ScanType.Type;

export const Mpeg2SubGopLength = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2SubGopLength" }),
);

export type Mpeg2SubGopLength = typeof Mpeg2SubGopLength.Type;

export const Mpeg2TimecodeInsertionBehavior = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "Mpeg2TimecodeInsertionBehavior" }),
);

export type Mpeg2TimecodeInsertionBehavior =
  typeof Mpeg2TimecodeInsertionBehavior.Type;

export const Av1GopSizeUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Av1GopSizeUnits" }),
);

export type Av1GopSizeUnits = typeof Av1GopSizeUnits.Type;

export const Av1Level = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Av1Level" }),
);

export type Av1Level = typeof Av1Level.Type;

export const Av1LookAheadRateControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Av1LookAheadRateControl" }),
);

export type Av1LookAheadRateControl = typeof Av1LookAheadRateControl.Type;

export const Av1SceneChangeDetect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Av1SceneChangeDetect" }),
);

export type Av1SceneChangeDetect = typeof Av1SceneChangeDetect.Type;

export const Av1RateControlMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Av1RateControlMode" }),
);

export type Av1RateControlMode = typeof Av1RateControlMode.Type;

export const Av1SpatialAq = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Av1SpatialAq" }),
);

export type Av1SpatialAq = typeof Av1SpatialAq.Type;

export const Av1TemporalAq = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Av1TemporalAq" }),
);

export type Av1TemporalAq = typeof Av1TemporalAq.Type;

export const Av1TimecodeInsertionBehavior = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "Av1TimecodeInsertionBehavior" }),
);

export type Av1TimecodeInsertionBehavior =
  typeof Av1TimecodeInsertionBehavior.Type;

export const Av1BitDepth = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Av1BitDepth" }),
);

export type Av1BitDepth = typeof Av1BitDepth.Type;

export const AudioSilenceFailoverSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      audioSelectorName: Schema_String,
      audioSilenceThresholdMsec: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AudioSilenceFailoverSettings" }),
);

export type AudioSilenceFailoverSettings =
  typeof AudioSilenceFailoverSettings.Type;

export const InputLossFailoverSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inputLossThresholdMsec: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "InputLossFailoverSettings" }),
);

export type InputLossFailoverSettings = typeof InputLossFailoverSettings.Type;

export const VideoBlackFailoverSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    blackDetectThreshold: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    videoBlackThresholdMsec: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "VideoBlackFailoverSettings" }),
);

export type VideoBlackFailoverSettings = typeof VideoBlackFailoverSettings.Type;

export const AudioHlsRenditionSelection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    groupId: Schema_String,
    name: Schema_String,
  }).annotate({ identifier: "AudioHlsRenditionSelection" }),
);

export type AudioHlsRenditionSelection = typeof AudioHlsRenditionSelection.Type;

export const AncillarySourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceAncillaryChannelNumber: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AncillarySourceSettings" }),
);

export type AncillarySourceSettings = typeof AncillarySourceSettings.Type;

export const AribSourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AribSourceSettings" }),
);

export type AribSourceSettings = typeof AribSourceSettings.Type;

export const WebvttSourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    groupId: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "WebvttSourceSettings" }),
);

export type WebvttSourceSettings = typeof WebvttSourceSettings.Type;

export const HlsScte35SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsScte35SourceType" }),
);

export type HlsScte35SourceType = typeof HlsScte35SourceType.Type;

export const Hdr10Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxCll: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxFall: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Hdr10Settings" }),
);

export type Hdr10Settings = typeof Hdr10Settings.Type;

export const VideoSelectorPid = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pid: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "VideoSelectorPid" }),
);

export type VideoSelectorPid = typeof VideoSelectorPid.Type;

export const VideoSelectorProgramId = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    programId: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "VideoSelectorProgramId" }),
);

export type VideoSelectorProgramId = typeof VideoSelectorProgramId.Type;

export const InputTimecodeSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputTimecodeSource" }),
);

export type InputTimecodeSource = typeof InputTimecodeSource.Type;

export const StartTimecode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    timecode: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "StartTimecode" }),
);

export type StartTimecode = typeof StartTimecode.Type;

export const PipelineId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PipelineId" }),
);

export type PipelineId = typeof PipelineId.Type;

export const NielsenWatermarksCbetStepaside = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "NielsenWatermarksCbetStepaside" }),
);

export type NielsenWatermarksCbetStepaside =
  typeof NielsenWatermarksCbetStepaside.Type;

export const NielsenWatermarkTimezones = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NielsenWatermarkTimezones" }),
);

export type NielsenWatermarkTimezones = typeof NielsenWatermarkTimezones.Type;

export const HlsBasicPutSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectionRetryInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    filecacheDuration: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numRetries: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    restartDelay: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "HlsBasicPutSettings" }),
);

export type HlsBasicPutSettings = typeof HlsBasicPutSettings.Type;

export const MediaPackageV2CaptionLanguageSetting =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "MediaPackageV2CaptionLanguageSetting",
    }),
  );

export type MediaPackageV2CaptionLanguageSetting =
  typeof MediaPackageV2CaptionLanguageSetting.Type;

export const HlsH265PackagingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsH265PackagingType" }),
);

export type HlsH265PackagingType = typeof HlsH265PackagingType.Type;

export const MsSmoothH265PackagingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MsSmoothH265PackagingType" }),
);

export type MsSmoothH265PackagingType = typeof MsSmoothH265PackagingType.Type;

export const RtmpOutputCertificateMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RtmpOutputCertificateMode" }),
);

export type RtmpOutputCertificateMode = typeof RtmpOutputCertificateMode.Type;

export const SrtEncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SrtEncryptionType" }),
);

export type SrtEncryptionType = typeof SrtEncryptionType.Type;

export const MediaConnectRouterOutputConnectionMap =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      pipeline0: optionalKey(optionalRestJsonMember(Schema_String)),
      pipeline1: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "MediaConnectRouterOutputConnectionMap" }),
  );

export type MediaConnectRouterOutputConnectionMap =
  typeof MediaConnectRouterOutputConnectionMap.Type;

export const TimecodeBurninFontSize = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimecodeBurninFontSize" }),
);

export type TimecodeBurninFontSize = typeof TimecodeBurninFontSize.Type;

export const TimecodeBurninPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimecodeBurninPosition" }),
);

export type TimecodeBurninPosition = typeof TimecodeBurninPosition.Type;

export const ColorSpacePassthroughSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "ColorSpacePassthroughSettings" }),
);

export type ColorSpacePassthroughSettings =
  typeof ColorSpacePassthroughSettings.Type;

export const Rec601Settings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Rec601Settings" }),
);

export type Rec601Settings = typeof Rec601Settings.Type;

export const Rec709Settings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Rec709Settings" }),
);

export type Rec709Settings = typeof Rec709Settings.Type;

export const AutoFilterSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AutoFilterSettings" }),
);

export type AutoFilterSettings = typeof AutoFilterSettings.Type;

export const NoneFilterSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "NoneFilterSettings" }),
);

export type NoneFilterSettings = typeof NoneFilterSettings.Type;

export const DolbyVision81Settings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "DolbyVision81Settings" }),
);

export type DolbyVision81Settings = typeof DolbyVision81Settings.Type;

export const Hlg2020Settings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Hlg2020Settings" }),
);

export type Hlg2020Settings = typeof Hlg2020Settings.Type;

export const DolbyVision84Settings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "DolbyVision84Settings" }),
);

export type DolbyVision84Settings = typeof DolbyVision84Settings.Type;

export const AudioLanguageSelectionPolicy = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AudioLanguageSelectionPolicy" }),
);

export type AudioLanguageSelectionPolicy =
  typeof AudioLanguageSelectionPolicy.Type;

export const DvbSubOcrLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DvbSubOcrLanguage" }),
);

export type DvbSubOcrLanguage = typeof DvbSubOcrLanguage.Type;

export const EmbeddedConvert608To708 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EmbeddedConvert608To708" }),
);

export type EmbeddedConvert608To708 = typeof EmbeddedConvert608To708.Type;

export const EmbeddedScte20Detection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EmbeddedScte20Detection" }),
);

export type EmbeddedScte20Detection = typeof EmbeddedScte20Detection.Type;

export const Scte20Convert608To708 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Scte20Convert608To708" }),
);

export type Scte20Convert608To708 = typeof Scte20Convert608To708.Type;

export const Scte27OcrLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Scte27OcrLanguage" }),
);

export type Scte27OcrLanguage = typeof Scte27OcrLanguage.Type;

export const CaptionRectangle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    height: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    leftOffset: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    topOffset: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    width: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "CaptionRectangle" }),
);

export type CaptionRectangle = typeof CaptionRectangle.Type;

export const CaptionSynchronizationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CaptionSynchronizationMode" }),
);

export type CaptionSynchronizationMode = typeof CaptionSynchronizationMode.Type;

export const LastFrameClippingBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LastFrameClippingBehavior" }),
);

export type LastFrameClippingBehavior = typeof LastFrameClippingBehavior.Type;

export const S3CannedAcl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3CannedAcl" }),
);

export type S3CannedAcl = typeof S3CannedAcl.Type;

export const HlsAkamaiHttpTransferMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsAkamaiHttpTransferMode" }),
);

export type HlsAkamaiHttpTransferMode = typeof HlsAkamaiHttpTransferMode.Type;

export const HlsMediaStoreStorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsMediaStoreStorageClass" }),
);

export type HlsMediaStoreStorageClass = typeof HlsMediaStoreStorageClass.Type;

export const HlsWebdavHttpTransferMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsWebdavHttpTransferMode" }),
);

export type HlsWebdavHttpTransferMode = typeof HlsWebdavHttpTransferMode.Type;

export const AbWatermarkingProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AbWatermarkingProfile" }),
);

export type AbWatermarkingProfile = typeof AbWatermarkingProfile.Type;

export const AbWatermarkerIdLength = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AbWatermarkerIdLength" }),
);

export type AbWatermarkerIdLength = typeof AbWatermarkerIdLength.Type;

export const RawSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "RawSettings" }),
);

export type RawSettings = typeof RawSettings.Type;

export const FrameCaptureHlsSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "FrameCaptureHlsSettings" }),
);

export type FrameCaptureHlsSettings = typeof FrameCaptureHlsSettings.Type;

export const HlsAutoSelect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsAutoSelect" }),
);

export type HlsAutoSelect = typeof HlsAutoSelect.Type;

export const HlsDefault = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsDefault" }),
);

export type HlsDefault = typeof HlsDefault.Type;

export const OutputUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutputUsage" }),
);

export type OutputUsage = typeof OutputUsage.Type;

export const FecOutputIncludeFec = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FecOutputIncludeFec" }),
);

export type FecOutputIncludeFec = typeof FecOutputIncludeFec.Type;

export const TemporalFilterPostFilterSharpening =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "TemporalFilterPostFilterSharpening",
    }),
  );

export type TemporalFilterPostFilterSharpening =
  typeof TemporalFilterPostFilterSharpening.Type;

export const TemporalFilterStrength = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TemporalFilterStrength" }),
);

export type TemporalFilterStrength = typeof TemporalFilterStrength.Type;

export const BandwidthReductionPostFilterSharpening =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "BandwidthReductionPostFilterSharpening",
    }),
  );

export type BandwidthReductionPostFilterSharpening =
  typeof BandwidthReductionPostFilterSharpening.Type;

export const BandwidthReductionFilterStrength =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "BandwidthReductionFilterStrength" }),
  );

export type BandwidthReductionFilterStrength =
  typeof BandwidthReductionFilterStrength.Type;

export const PerceptualFilterStrength = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PerceptualFilterStrength" }),
);

export type PerceptualFilterStrength = typeof PerceptualFilterStrength.Type;

export const DolbyEProgramSelection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DolbyEProgramSelection" }),
);

export type DolbyEProgramSelection = typeof DolbyEProgramSelection.Type;

export const Scte35SegmentationCancelIndicator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "Scte35SegmentationCancelIndicator" }),
  );

export type Scte35SegmentationCancelIndicator =
  typeof Scte35SegmentationCancelIndicator.Type;

export const AbWatermarkingFrequencyMode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AbWatermarkingFrequencyMode" }),
);

export type AbWatermarkingFrequencyMode =
  typeof AbWatermarkingFrequencyMode.Type;

export const AbWatermarkingVmaskPreset = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AbWatermarkingVmaskPreset" }),
);

export type AbWatermarkingVmaskPreset = typeof AbWatermarkingVmaskPreset.Type;

export const M2tsAbsentInputAudioBehavior = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "M2tsAbsentInputAudioBehavior" }),
);

export type M2tsAbsentInputAudioBehavior =
  typeof M2tsAbsentInputAudioBehavior.Type;

export const M2tsArib = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsArib" }),
);

export type M2tsArib = typeof M2tsArib.Type;

export const M2tsAribCaptionsPidControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsAribCaptionsPidControl" }),
);

export type M2tsAribCaptionsPidControl = typeof M2tsAribCaptionsPidControl.Type;

export const M2tsAudioBufferModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsAudioBufferModel" }),
);

export type M2tsAudioBufferModel = typeof M2tsAudioBufferModel.Type;

export const M2tsAudioStreamType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsAudioStreamType" }),
);

export type M2tsAudioStreamType = typeof M2tsAudioStreamType.Type;

export const M2tsBufferModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsBufferModel" }),
);

export type M2tsBufferModel = typeof M2tsBufferModel.Type;

export const M2tsCcDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsCcDescriptor" }),
);

export type M2tsCcDescriptor = typeof M2tsCcDescriptor.Type;

export const DvbNitSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: Schema_Number.check(Schema_isFinite()),
    networkName: Schema_String,
    repInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "DvbNitSettings" }),
);

export type DvbNitSettings = typeof DvbNitSettings.Type;

export const DvbTdtSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    repInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "DvbTdtSettings" }),
);

export type DvbTdtSettings = typeof DvbTdtSettings.Type;

export const M2tsEbifControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsEbifControl" }),
);

export type M2tsEbifControl = typeof M2tsEbifControl.Type;

export const M2tsAudioInterval = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsAudioInterval" }),
);

export type M2tsAudioInterval = typeof M2tsAudioInterval.Type;

export const M2tsEbpPlacement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsEbpPlacement" }),
);

export type M2tsEbpPlacement = typeof M2tsEbpPlacement.Type;

export const M2tsEsRateInPes = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsEsRateInPes" }),
);

export type M2tsEsRateInPes = typeof M2tsEsRateInPes.Type;

export const M2tsKlv = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsKlv" }),
);

export type M2tsKlv = typeof M2tsKlv.Type;

export const M2tsNielsenId3Behavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsNielsenId3Behavior" }),
);

export type M2tsNielsenId3Behavior = typeof M2tsNielsenId3Behavior.Type;

export const M2tsPcrControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsPcrControl" }),
);

export type M2tsPcrControl = typeof M2tsPcrControl.Type;

export const M2tsRateMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsRateMode" }),
);

export type M2tsRateMode = typeof M2tsRateMode.Type;

export const M2tsScte35Control = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsScte35Control" }),
);

export type M2tsScte35Control = typeof M2tsScte35Control.Type;

export const M2tsSegmentationMarkers = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsSegmentationMarkers" }),
);

export type M2tsSegmentationMarkers = typeof M2tsSegmentationMarkers.Type;

export const M2tsSegmentationStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsSegmentationStyle" }),
);

export type M2tsSegmentationStyle = typeof M2tsSegmentationStyle.Type;

export const M2tsTimedMetadataBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsTimedMetadataBehavior" }),
);

export type M2tsTimedMetadataBehavior = typeof M2tsTimedMetadataBehavior.Type;

export const AudioOnlyHlsTrackType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioOnlyHlsTrackType" }),
);

export type AudioOnlyHlsTrackType = typeof AudioOnlyHlsTrackType.Type;

export const AudioOnlyHlsSegmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioOnlyHlsSegmentType" }),
);

export type AudioOnlyHlsSegmentType = typeof AudioOnlyHlsSegmentType.Type;

export const Fmp4NielsenId3Behavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Fmp4NielsenId3Behavior" }),
);

export type Fmp4NielsenId3Behavior = typeof Fmp4NielsenId3Behavior.Type;

export const Fmp4TimedMetadataBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Fmp4TimedMetadataBehavior" }),
);

export type Fmp4TimedMetadataBehavior = typeof Fmp4TimedMetadataBehavior.Type;

export const Scte35ArchiveAllowedFlag = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Scte35ArchiveAllowedFlag" }),
);

export type Scte35ArchiveAllowedFlag = typeof Scte35ArchiveAllowedFlag.Type;

export const Scte35DeviceRestrictions = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Scte35DeviceRestrictions" }),
);

export type Scte35DeviceRestrictions = typeof Scte35DeviceRestrictions.Type;

export const Scte35NoRegionalBlackoutFlag = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "Scte35NoRegionalBlackoutFlag" }),
);

export type Scte35NoRegionalBlackoutFlag =
  typeof Scte35NoRegionalBlackoutFlag.Type;

export const Scte35WebDeliveryAllowedFlag = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "Scte35WebDeliveryAllowedFlag" }),
);

export type Scte35WebDeliveryAllowedFlag =
  typeof Scte35WebDeliveryAllowedFlag.Type;

export const DvbSdtOutputSdt = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DvbSdtOutputSdt" }),
);

export type DvbSdtOutputSdt = typeof DvbSdtOutputSdt.Type;

export const M3u8NielsenId3Behavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M3u8NielsenId3Behavior" }),
);

export type M3u8NielsenId3Behavior = typeof M3u8NielsenId3Behavior.Type;

export const M3u8PcrControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M3u8PcrControl" }),
);

export type M3u8PcrControl = typeof M3u8PcrControl.Type;

export const M3u8Scte35Behavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M3u8Scte35Behavior" }),
);

export type M3u8Scte35Behavior = typeof M3u8Scte35Behavior.Type;

export const M3u8TimedMetadataBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M3u8TimedMetadataBehavior" }),
);

export type M3u8TimedMetadataBehavior = typeof M3u8TimedMetadataBehavior.Type;

export const M3u8KlvBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M3u8KlvBehavior" }),
);

export type M3u8KlvBehavior = typeof M3u8KlvBehavior.Type;

export const UnprocessableEntityException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(optionalRestJsonMember(Schema_String)),
      validationErrors: optionalKey(
        optionalRestJsonMember(Schema_Array(ValidationError)),
      ),
    }),
);

export type UnprocessableEntityException =
  typeof UnprocessableEntityException.Type;

export const BatchDeleteResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    failed: optionalKey(
      optionalRestJsonMember(Schema_Array(BatchFailedResultModel)),
    ),
    successful: optionalKey(
      optionalRestJsonMember(Schema_Array(BatchSuccessfulResultModel)),
    ),
  }),
);

export type BatchDeleteResponseContent = typeof BatchDeleteResponseContent.Type;

export const BatchStartResponseContent = BatchDeleteResponseContent;

export type BatchStartResponseContent = typeof BatchStartResponseContent.Type;

export const BatchStopResponseContent = BatchDeleteResponseContent;

export type BatchStopResponseContent = typeof BatchStopResponseContent.Type;

export const CreateChannelPlacementGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterId: Schema_String,
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      nodes: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
      requestId: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateChannelPlacementGroupRequest =
  typeof CreateChannelPlacementGroupRequest.Type;

export const CreatePartnerInputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InputId: Schema_String,
    requestId: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreatePartnerInputRequest = typeof CreatePartnerInputRequest.Type;

export const CreateTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateTagsRequest = typeof CreateTagsRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const CreateChannelPlacementGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      channels: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      clusterId: optionalKey(optionalRestJsonMember(Schema_String)),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      nodes: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
      state: optionalKey(optionalRestJsonMember(ChannelPlacementGroupState)),
    }),
  );

export type CreateChannelPlacementGroupResponseContent =
  typeof CreateChannelPlacementGroupResponseContent.Type;

export const DeleteChannelPlacementGroupResponseContent =
  CreateChannelPlacementGroupResponseContent;

export type DeleteChannelPlacementGroupResponseContent =
  typeof DeleteChannelPlacementGroupResponseContent.Type;

export const DescribeChannelPlacementGroupResponseContent =
  CreateChannelPlacementGroupResponseContent;

export type DescribeChannelPlacementGroupResponseContent =
  typeof DescribeChannelPlacementGroupResponseContent.Type;

export const UpdateChannelPlacementGroupResponseContent =
  CreateChannelPlacementGroupResponseContent;

export type UpdateChannelPlacementGroupResponseContent =
  typeof UpdateChannelPlacementGroupResponseContent.Type;

export const DescribeChannelPlacementGroupSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      channels: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      clusterId: optionalKey(optionalRestJsonMember(Schema_String)),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      nodes: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
      state: optionalKey(optionalRestJsonMember(ChannelPlacementGroupState)),
    }).annotate({ identifier: "DescribeChannelPlacementGroupSummary" }),
  );

export type DescribeChannelPlacementGroupSummary =
  typeof DescribeChannelPlacementGroupSummary.Type;

export const CreateCloudWatchAlarmTemplateGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      name: Schema_String,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      requestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateCloudWatchAlarmTemplateGroupRequest =
  typeof CreateCloudWatchAlarmTemplateGroupRequest.Type;

export const CreateCloudWatchAlarmTemplateGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      modifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateCloudWatchAlarmTemplateGroupResponseContent =
  typeof CreateCloudWatchAlarmTemplateGroupResponseContent.Type;

export const CreateEventBridgeRuleTemplateGroupRequest =
  CreateCloudWatchAlarmTemplateGroupRequest;

export type CreateEventBridgeRuleTemplateGroupRequest =
  typeof CreateEventBridgeRuleTemplateGroupRequest.Type;

export const CreateEventBridgeRuleTemplateGroupResponseContent =
  CreateCloudWatchAlarmTemplateGroupResponseContent;

export type CreateEventBridgeRuleTemplateGroupResponseContent =
  typeof CreateEventBridgeRuleTemplateGroupResponseContent.Type;

export const CreateSignalMapRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudWatchAlarmTemplateGroupIdentifiers: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    discoveryEntryPointArn: Schema_String,
    eventBridgeRuleTemplateGroupIdentifiers: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    name: Schema_String,
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    requestId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateSignalMapRequest = typeof CreateSignalMapRequest.Type;

export const GetCloudWatchAlarmTemplateGroupResponseContent =
  CreateCloudWatchAlarmTemplateGroupResponseContent;

export type GetCloudWatchAlarmTemplateGroupResponseContent =
  typeof GetCloudWatchAlarmTemplateGroupResponseContent.Type;

export const GetEventBridgeRuleTemplateGroupResponseContent =
  CreateCloudWatchAlarmTemplateGroupResponseContent;

export type GetEventBridgeRuleTemplateGroupResponseContent =
  typeof GetEventBridgeRuleTemplateGroupResponseContent.Type;

export const UpdateCloudWatchAlarmTemplateGroupResponseContent =
  CreateCloudWatchAlarmTemplateGroupResponseContent;

export type UpdateCloudWatchAlarmTemplateGroupResponseContent =
  typeof UpdateCloudWatchAlarmTemplateGroupResponseContent.Type;

export const UpdateEventBridgeRuleTemplateGroupResponseContent =
  CreateCloudWatchAlarmTemplateGroupResponseContent;

export type UpdateEventBridgeRuleTemplateGroupResponseContent =
  typeof UpdateEventBridgeRuleTemplateGroupResponseContent.Type;

export const CloudWatchAlarmTemplateGroupSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_String,
      modifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      name: Schema_String,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      templateCount: Schema_Number.check(Schema_isFinite()),
    }).annotate({ identifier: "CloudWatchAlarmTemplateGroupSummary" }),
  );

export type CloudWatchAlarmTemplateGroupSummary =
  typeof CloudWatchAlarmTemplateGroupSummary.Type;

export const EventBridgeRuleTemplateGroupSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_String,
      modifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      name: Schema_String,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      templateCount: Schema_Number.check(Schema_isFinite()),
    }).annotate({ identifier: "EventBridgeRuleTemplateGroupSummary" }),
  );

export type EventBridgeRuleTemplateGroupSummary =
  typeof EventBridgeRuleTemplateGroupSummary.Type;

export const CreateCloudWatchAlarmTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      comparisonOperator: CloudWatchAlarmTemplateComparisonOperator,
      datapointsToAlarm: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      evaluationPeriods: Schema_Number.check(Schema_isFinite()),
      groupIdentifier: Schema_String,
      metricName: Schema_String,
      name: Schema_String,
      period: Schema_Number.check(Schema_isFinite()),
      statistic: CloudWatchAlarmTemplateStatistic,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      targetResourceType: CloudWatchAlarmTemplateTargetResourceType,
      threshold: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      treatMissingData: CloudWatchAlarmTemplateTreatMissingData,
      requestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateCloudWatchAlarmTemplateRequest =
  typeof CreateCloudWatchAlarmTemplateRequest.Type;

export const CreateCloudWatchAlarmTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      comparisonOperator: optionalKey(
        optionalRestJsonMember(CloudWatchAlarmTemplateComparisonOperator),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      datapointsToAlarm: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      evaluationPeriods: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      groupId: optionalKey(optionalRestJsonMember(Schema_String)),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      metricName: optionalKey(optionalRestJsonMember(Schema_String)),
      modifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      period: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      statistic: optionalKey(
        optionalRestJsonMember(CloudWatchAlarmTemplateStatistic),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      targetResourceType: optionalKey(
        optionalRestJsonMember(CloudWatchAlarmTemplateTargetResourceType),
      ),
      threshold: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      treatMissingData: optionalKey(
        optionalRestJsonMember(CloudWatchAlarmTemplateTreatMissingData),
      ),
    }),
  );

export type CreateCloudWatchAlarmTemplateResponseContent =
  typeof CreateCloudWatchAlarmTemplateResponseContent.Type;

export const GetCloudWatchAlarmTemplateResponseContent =
  CreateCloudWatchAlarmTemplateResponseContent;

export type GetCloudWatchAlarmTemplateResponseContent =
  typeof GetCloudWatchAlarmTemplateResponseContent.Type;

export const UpdateCloudWatchAlarmTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      comparisonOperator: optionalKey(
        optionalRestJsonMember(CloudWatchAlarmTemplateComparisonOperator),
      ),
      datapointsToAlarm: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      evaluationPeriods: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      groupIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
      Identifier: Schema_String,
      metricName: optionalKey(optionalRestJsonMember(Schema_String)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      period: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      statistic: optionalKey(
        optionalRestJsonMember(CloudWatchAlarmTemplateStatistic),
      ),
      targetResourceType: optionalKey(
        optionalRestJsonMember(CloudWatchAlarmTemplateTargetResourceType),
      ),
      threshold: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      treatMissingData: optionalKey(
        optionalRestJsonMember(CloudWatchAlarmTemplateTreatMissingData),
      ),
    }),
  );

export type UpdateCloudWatchAlarmTemplateRequest =
  typeof UpdateCloudWatchAlarmTemplateRequest.Type;

export const UpdateCloudWatchAlarmTemplateResponseContent =
  CreateCloudWatchAlarmTemplateResponseContent;

export type UpdateCloudWatchAlarmTemplateResponseContent =
  typeof UpdateCloudWatchAlarmTemplateResponseContent.Type;

export const CloudWatchAlarmTemplateSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String,
      comparisonOperator: CloudWatchAlarmTemplateComparisonOperator,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      datapointsToAlarm: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      evaluationPeriods: Schema_Number.check(Schema_isFinite()),
      groupId: Schema_String,
      id: Schema_String,
      metricName: Schema_String,
      modifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      name: Schema_String,
      period: Schema_Number.check(Schema_isFinite()),
      statistic: CloudWatchAlarmTemplateStatistic,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      targetResourceType: CloudWatchAlarmTemplateTargetResourceType,
      threshold: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      treatMissingData: CloudWatchAlarmTemplateTreatMissingData,
    }).annotate({ identifier: "CloudWatchAlarmTemplateSummary" }),
);

export type CloudWatchAlarmTemplateSummary =
  typeof CloudWatchAlarmTemplateSummary.Type;

export const CreateEventBridgeRuleTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      eventTargets: optionalKey(
        optionalRestJsonMember(Schema_Array(EventBridgeRuleTemplateTarget)),
      ),
      eventType: EventBridgeRuleTemplateEventType,
      groupIdentifier: Schema_String,
      name: Schema_String,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      requestId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateEventBridgeRuleTemplateRequest =
  typeof CreateEventBridgeRuleTemplateRequest.Type;

export const CreateEventBridgeRuleTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      eventTargets: optionalKey(
        optionalRestJsonMember(Schema_Array(EventBridgeRuleTemplateTarget)),
      ),
      eventType: optionalKey(
        optionalRestJsonMember(EventBridgeRuleTemplateEventType),
      ),
      groupId: optionalKey(optionalRestJsonMember(Schema_String)),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      modifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateEventBridgeRuleTemplateResponseContent =
  typeof CreateEventBridgeRuleTemplateResponseContent.Type;

export const GetEventBridgeRuleTemplateResponseContent =
  CreateEventBridgeRuleTemplateResponseContent;

export type GetEventBridgeRuleTemplateResponseContent =
  typeof GetEventBridgeRuleTemplateResponseContent.Type;

export const UpdateEventBridgeRuleTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      eventTargets: optionalKey(
        optionalRestJsonMember(Schema_Array(EventBridgeRuleTemplateTarget)),
      ),
      eventType: optionalKey(
        optionalRestJsonMember(EventBridgeRuleTemplateEventType),
      ),
      groupIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
      Identifier: Schema_String,
      name: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateEventBridgeRuleTemplateRequest =
  typeof UpdateEventBridgeRuleTemplateRequest.Type;

export const UpdateEventBridgeRuleTemplateResponseContent =
  CreateEventBridgeRuleTemplateResponseContent;

export type UpdateEventBridgeRuleTemplateResponseContent =
  typeof UpdateEventBridgeRuleTemplateResponseContent.Type;

export const EventBridgeRuleTemplateSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      eventTargetCount: Schema_Number.check(Schema_isFinite()),
      eventType: EventBridgeRuleTemplateEventType,
      groupId: Schema_String,
      id: Schema_String,
      modifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      name: Schema_String,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "EventBridgeRuleTemplateSummary" }),
);

export type EventBridgeRuleTemplateSummary =
  typeof EventBridgeRuleTemplateSummary.Type;

export const CreateInputSecurityGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(Tags)),
      whitelistRules: optionalKey(
        optionalRestJsonMember(Schema_Array(InputWhitelistRuleCidr)),
      ),
    }),
);

export type CreateInputSecurityGroupRequest =
  typeof CreateInputSecurityGroupRequest.Type;

export const UpdateInputSecurityGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InputSecurityGroupId: Schema_String,
      tags: optionalKey(optionalRestJsonMember(Tags)),
      whitelistRules: optionalKey(
        optionalRestJsonMember(Schema_Array(InputWhitelistRuleCidr)),
      ),
    }),
);

export type UpdateInputSecurityGroupRequest =
  typeof UpdateInputSecurityGroupRequest.Type;

export const CreateMultiplexRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availabilityZones: Schema_Array(Schema_String),
    multiplexSettings: MultiplexSettings,
    name: Schema_String,
    requestId: Schema_String,
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateMultiplexRequest = typeof CreateMultiplexRequest.Type;

export const CreateNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ipPools: optionalKey(
      optionalRestJsonMember(Schema_Array(IpPoolCreateRequest)),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    requestId: optionalKey(optionalRestJsonMember(Schema_String)),
    routes: optionalKey(
      optionalRestJsonMember(Schema_Array(RouteCreateRequest)),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateNetworkRequest = typeof CreateNetworkRequest.Type;

export const CreateNetworkResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      associatedClusterIds: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      ipPools: optionalKey(optionalRestJsonMember(Schema_Array(IpPool))),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      routes: optionalKey(optionalRestJsonMember(Schema_Array(Route))),
      state: optionalKey(optionalRestJsonMember(NetworkState)),
    }),
);

export type CreateNetworkResponseContent =
  typeof CreateNetworkResponseContent.Type;

export const DeleteNetworkResponseContent = CreateNetworkResponseContent;

export type DeleteNetworkResponseContent =
  typeof DeleteNetworkResponseContent.Type;

export const DescribeNetworkResponseContent = CreateNetworkResponseContent;

export type DescribeNetworkResponseContent =
  typeof DescribeNetworkResponseContent.Type;

export const UpdateNetworkResponseContent = CreateNetworkResponseContent;

export type UpdateNetworkResponseContent =
  typeof UpdateNetworkResponseContent.Type;

export const DescribeNetworkSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    associatedClusterIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    ipPools: optionalKey(optionalRestJsonMember(Schema_Array(IpPool))),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    routes: optionalKey(optionalRestJsonMember(Schema_Array(Route))),
    state: optionalKey(optionalRestJsonMember(NetworkState)),
  }).annotate({ identifier: "DescribeNetworkSummary" }),
);

export type DescribeNetworkSummary = typeof DescribeNetworkSummary.Type;

export const CreateSdiSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mode: optionalKey(optionalRestJsonMember(SdiSourceMode)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    requestId: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    type: optionalKey(optionalRestJsonMember(SdiSourceType)),
  }),
);

export type CreateSdiSourceRequest = typeof CreateSdiSourceRequest.Type;

export const UpdateSdiSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mode: optionalKey(optionalRestJsonMember(SdiSourceMode)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    SdiSourceId: Schema_String,
    type: optionalKey(optionalRestJsonMember(SdiSourceType)),
  }),
);

export type UpdateSdiSourceRequest = typeof UpdateSdiSourceRequest.Type;

export const ListVersionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      versions: optionalKey(
        optionalRestJsonMember(Schema_Array(ChannelEngineVersionResponse)),
      ),
    }),
);

export type ListVersionsResponseContent =
  typeof ListVersionsResponseContent.Type;

export const MultiplexPacketIdentifiersMapping =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, MultiplexProgramPacketIdentifiersMap).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "MultiplexPacketIdentifiersMapping",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type MultiplexPacketIdentifiersMapping =
  typeof MultiplexPacketIdentifiersMapping.Type;

export const DescribeAccountConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountConfiguration: optionalKey(
        optionalRestJsonMember(AccountConfiguration),
      ),
    }),
  );

export type DescribeAccountConfigurationResponseContent =
  typeof DescribeAccountConfigurationResponseContent.Type;

export const UpdateAccountConfigurationRequest =
  DescribeAccountConfigurationResponseContent;

export type UpdateAccountConfigurationRequest =
  typeof UpdateAccountConfigurationRequest.Type;

export const UpdateAccountConfigurationResponseContent =
  DescribeAccountConfigurationResponseContent;

export type UpdateAccountConfigurationResponseContent =
  typeof UpdateAccountConfigurationResponseContent.Type;

export const DescribeInputDeviceThumbnailRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InputDeviceId: Schema_String,
      Accept: AcceptHeader,
    }),
  );

export type DescribeInputDeviceThumbnailRequest =
  typeof DescribeInputDeviceThumbnailRequest.Type;

export const DescribeInputDeviceThumbnailResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      body: optionalKey(Schema_Uint8Array.annotate({ expected: "Uint8Array" })),
      ContentType: optionalKey(optionalRestJsonMember(ContentType)),
      ContentLength: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ETag: optionalKey(optionalRestJsonMember(Schema_String)),
      LastModified: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeInputDeviceThumbnailResponse =
  typeof DescribeInputDeviceThumbnailResponse.Type;

export const DescribeInputSecurityGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      inputs: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
      state: optionalKey(optionalRestJsonMember(InputSecurityGroupState)),
      tags: optionalKey(optionalRestJsonMember(Tags)),
      whitelistRules: optionalKey(
        optionalRestJsonMember(Schema_Array(InputWhitelistRule)),
      ),
      channels: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type DescribeInputSecurityGroupResponseContent =
  typeof DescribeInputSecurityGroupResponseContent.Type;

export const InputSecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    inputs: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    state: optionalKey(optionalRestJsonMember(InputSecurityGroupState)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    whitelistRules: optionalKey(
      optionalRestJsonMember(Schema_Array(InputWhitelistRule)),
    ),
    channels: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "InputSecurityGroup" }),
);

export type InputSecurityGroup = typeof InputSecurityGroup.Type;

export const ListMultiplexProgramsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      multiplexPrograms: optionalKey(
        optionalRestJsonMember(Schema_Array(MultiplexProgramSummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListMultiplexProgramsResponseContent =
  typeof ListMultiplexProgramsResponseContent.Type;

export const RebootInputDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    force: optionalKey(optionalRestJsonMember(RebootInputDeviceForce)),
    InputDeviceId: Schema_String,
  }),
);

export type RebootInputDeviceRequest = typeof RebootInputDeviceRequest.Type;

export const RestartChannelPipelinesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ChannelId: Schema_String,
      pipelineIds: optionalKey(
        optionalRestJsonMember(Schema_Array(ChannelPipelineIdToRestart)),
      ),
    }),
);

export type RestartChannelPipelinesRequest =
  typeof RestartChannelPipelinesRequest.Type;

export const UpdateNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ipPools: optionalKey(
      optionalRestJsonMember(Schema_Array(IpPoolUpdateRequest)),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    NetworkId: Schema_String,
    routes: optionalKey(
      optionalRestJsonMember(Schema_Array(RouteUpdateRequest)),
    ),
  }),
);

export type UpdateNetworkRequest = typeof UpdateNetworkRequest.Type;

export const UpdateNodeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterId: Schema_String,
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    NodeId: Schema_String,
    role: optionalKey(optionalRestJsonMember(NodeRole)),
    sdiSourceMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(SdiSourceMappingUpdateRequest)),
    ),
  }),
);

export type UpdateNodeRequest = typeof UpdateNodeRequest.Type;

export const UpdateNodeStateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterId: Schema_String,
    NodeId: Schema_String,
    state: optionalKey(optionalRestJsonMember(UpdateNodeStateShape)),
  }),
);

export type UpdateNodeStateRequest = typeof UpdateNodeStateRequest.Type;

export const CdiInputSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resolution: optionalKey(optionalRestJsonMember(CdiInputResolution)),
  }).annotate({ identifier: "CdiInputSpecification" }),
);

export type CdiInputSpecification = typeof CdiInputSpecification.Type;

export const InputSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    codec: optionalKey(optionalRestJsonMember(InputCodec)),
    maximumBitrate: optionalKey(optionalRestJsonMember(InputMaximumBitrate)),
    resolution: optionalKey(optionalRestJsonMember(InputResolution)),
  }).annotate({ identifier: "InputSpecification" }),
);

export type InputSpecification = typeof InputSpecification.Type;

export const MaintenanceCreateSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maintenanceDay: optionalKey(optionalRestJsonMember(MaintenanceDay)),
    maintenanceStartTime: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MaintenanceCreateSettings" }),
);

export type MaintenanceCreateSettings = typeof MaintenanceCreateSettings.Type;

export const MaintenanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maintenanceDay: optionalKey(optionalRestJsonMember(MaintenanceDay)),
    maintenanceDeadline: optionalKey(optionalRestJsonMember(Schema_String)),
    maintenanceScheduledDate: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    maintenanceStartTime: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MaintenanceStatus" }),
);

export type MaintenanceStatus = typeof MaintenanceStatus.Type;

export const MaintenanceUpdateSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maintenanceDay: optionalKey(optionalRestJsonMember(MaintenanceDay)),
    maintenanceScheduledDate: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    maintenanceStartTime: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MaintenanceUpdateSettings" }),
);

export type MaintenanceUpdateSettings = typeof MaintenanceUpdateSettings.Type;

export const InferenceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    feedArn: optionalKey(optionalRestJsonMember(Schema_String)),
    audioFeedInputs: optionalKey(
      optionalRestJsonMember(Schema_Array(AudioFeedInput)),
    ),
    enrichmentMethods: optionalKey(
      optionalRestJsonMember(Schema_Array(EnrichmentMethod)),
    ),
  }).annotate({ identifier: "InferenceSettings" }),
);

export type InferenceSettings = typeof InferenceSettings.Type;

export const DescribeInferenceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    feedArn: optionalKey(optionalRestJsonMember(Schema_String)),
    audioFeedInputs: optionalKey(
      optionalRestJsonMember(Schema_Array(AudioFeedInput)),
    ),
    enrichmentMethods: optionalKey(
      optionalRestJsonMember(Schema_Array(EnrichmentMethod)),
    ),
  }).annotate({ identifier: "DescribeInferenceSettings" }),
);

export type DescribeInferenceSettings = typeof DescribeInferenceSettings.Type;

export const JpegXsInputSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    codec: optionalKey(optionalRestJsonMember(InputCodec)),
    maximumBitrate: optionalKey(
      optionalRestJsonMember(JpegXsInputMaximumBitrate),
    ),
    resolution: optionalKey(optionalRestJsonMember(JpegXsInputResolution)),
  }).annotate({ identifier: "JpegXsInputSpecification" }),
);

export type JpegXsInputSpecification = typeof JpegXsInputSpecification.Type;

export const ClusterNetworkSettingsCreateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      defaultRoute: optionalKey(optionalRestJsonMember(Schema_String)),
      interfaceMappings: optionalKey(
        optionalRestJsonMember(Schema_Array(InterfaceMappingCreateRequest)),
      ),
    }).annotate({ identifier: "ClusterNetworkSettingsCreateRequest" }),
  );

export type ClusterNetworkSettingsCreateRequest =
  typeof ClusterNetworkSettingsCreateRequest.Type;

export const ClusterNetworkSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    defaultRoute: optionalKey(optionalRestJsonMember(Schema_String)),
    interfaceMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(InterfaceMapping)),
    ),
  }).annotate({ identifier: "ClusterNetworkSettings" }),
);

export type ClusterNetworkSettings = typeof ClusterNetworkSettings.Type;

export const InputDestinationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    streamName: optionalKey(optionalRestJsonMember(Schema_String)),
    network: optionalKey(optionalRestJsonMember(Schema_String)),
    networkRoutes: optionalKey(
      optionalRestJsonMember(Schema_Array(InputRequestDestinationRoute)),
    ),
    staticIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InputDestinationRequest" }),
);

export type InputDestinationRequest = typeof InputDestinationRequest.Type;

export const MulticastSettingsCreateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sources: optionalKey(
        optionalRestJsonMember(Schema_Array(MulticastSourceCreateRequest)),
      ),
    }).annotate({ identifier: "MulticastSettingsCreateRequest" }),
);

export type MulticastSettingsCreateRequest =
  typeof MulticastSettingsCreateRequest.Type;

export const RouterSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinations: optionalKey(
      optionalRestJsonMember(Schema_Array(RouterDestinationSettings)),
    ),
    encryptionType: optionalKey(optionalRestJsonMember(RouterEncryptionType)),
    secretArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RouterSettings" }),
);

export type RouterSettings = typeof RouterSettings.Type;

export const NodeInterfaceMappingCreateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      logicalInterfaceName: optionalKey(optionalRestJsonMember(Schema_String)),
      networkInterfaceMode: optionalKey(
        optionalRestJsonMember(NetworkInterfaceMode),
      ),
      physicalInterfaceName: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "NodeInterfaceMappingCreateRequest" }),
  );

export type NodeInterfaceMappingCreateRequest =
  typeof NodeInterfaceMappingCreateRequest.Type;

export const NodeInterfaceMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logicalInterfaceName: optionalKey(optionalRestJsonMember(Schema_String)),
    networkInterfaceMode: optionalKey(
      optionalRestJsonMember(NetworkInterfaceMode),
    ),
    physicalInterfaceName: optionalKey(optionalRestJsonMember(Schema_String)),
    physicalInterfaceIpAddresses: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "NodeInterfaceMapping" }),
);

export type NodeInterfaceMapping = typeof NodeInterfaceMapping.Type;

export const SdiSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    inputs: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    mode: optionalKey(optionalRestJsonMember(SdiSourceMode)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    state: optionalKey(optionalRestJsonMember(SdiSourceState)),
    type: optionalKey(optionalRestJsonMember(SdiSourceType)),
  }).annotate({ identifier: "SdiSource" }),
);

export type SdiSource = typeof SdiSource.Type;

export const SdiSourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    inputs: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    mode: optionalKey(optionalRestJsonMember(SdiSourceMode)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    state: optionalKey(optionalRestJsonMember(SdiSourceState)),
    type: optionalKey(optionalRestJsonMember(SdiSourceType)),
  }).annotate({ identifier: "SdiSourceSummary" }),
);

export type SdiSourceSummary = typeof SdiSourceSummary.Type;

export const SuccessfulMonitorDeployment = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      detailsUri: Schema_String,
      status: SignalMapMonitorDeploymentStatus,
    }).annotate({ identifier: "SuccessfulMonitorDeployment" }),
);

export type SuccessfulMonitorDeployment =
  typeof SuccessfulMonitorDeployment.Type;

export const MonitorDeployment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    detailsUri: optionalKey(optionalRestJsonMember(Schema_String)),
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    status: SignalMapMonitorDeploymentStatus,
  }).annotate({ identifier: "MonitorDeployment" }),
);

export type MonitorDeployment = typeof MonitorDeployment.Type;

export const SignalMapSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_String,
    modifiedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    monitorDeploymentStatus: SignalMapMonitorDeploymentStatus,
    name: Schema_String,
    status: SignalMapStatus,
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "SignalMapSummary" }),
);

export type SignalMapSummary = typeof SignalMapSummary.Type;

export const MultiplexOutputDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mediaConnectSettings: optionalKey(
      optionalRestJsonMember(MultiplexMediaConnectOutputDestinationSettings),
    ),
  }).annotate({ identifier: "MultiplexOutputDestination" }),
);

export type MultiplexOutputDestination = typeof MultiplexOutputDestination.Type;

export const RenewalSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    automaticRenewal: optionalKey(
      optionalRestJsonMember(ReservationAutomaticRenewal),
    ),
    renewalCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "RenewalSettings" }),
);

export type RenewalSettings = typeof RenewalSettings.Type;

export const ReservationResourceSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      channelClass: optionalKey(optionalRestJsonMember(ChannelClass)),
      codec: optionalKey(optionalRestJsonMember(ReservationCodec)),
      maximumBitrate: optionalKey(
        optionalRestJsonMember(ReservationMaximumBitrate),
      ),
      maximumFramerate: optionalKey(
        optionalRestJsonMember(ReservationMaximumFramerate),
      ),
      resolution: optionalKey(optionalRestJsonMember(ReservationResolution)),
      resourceType: optionalKey(
        optionalRestJsonMember(ReservationResourceType),
      ),
      specialFeature: optionalKey(
        optionalRestJsonMember(ReservationSpecialFeature),
      ),
      videoQuality: optionalKey(
        optionalRestJsonMember(ReservationVideoQuality),
      ),
    }).annotate({ identifier: "ReservationResourceSpecification" }),
  );

export type ReservationResourceSpecification =
  typeof ReservationResourceSpecification.Type;

export const InputDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ip: optionalKey(optionalRestJsonMember(Schema_String)),
    port: optionalKey(optionalRestJsonMember(Schema_String)),
    url: optionalKey(optionalRestJsonMember(Schema_String)),
    vpc: optionalKey(optionalRestJsonMember(InputDestinationVpc)),
    network: optionalKey(optionalRestJsonMember(Schema_String)),
    networkRoutes: optionalKey(
      optionalRestJsonMember(Schema_Array(InputDestinationRoute)),
    ),
  }).annotate({ identifier: "InputDestination" }),
);

export type InputDestination = typeof InputDestination.Type;

export const MulticastSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sources: optionalKey(optionalRestJsonMember(Schema_Array(MulticastSource))),
  }).annotate({ identifier: "MulticastSettings" }),
);

export type MulticastSettings = typeof MulticastSettings.Type;

export const RouterInputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinations: optionalKey(
      optionalRestJsonMember(Schema_Array(RouterDestination)),
    ),
    encryptionType: optionalKey(optionalRestJsonMember(RouterEncryptionType)),
    secretArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RouterInputSettings" }),
);

export type RouterInputSettings = typeof RouterInputSettings.Type;

export const InputDeviceHdSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    activeInput: optionalKey(optionalRestJsonMember(InputDeviceActiveInput)),
    configuredInput: optionalKey(
      optionalRestJsonMember(InputDeviceConfiguredInput),
    ),
    deviceState: optionalKey(optionalRestJsonMember(InputDeviceState)),
    framerate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    height: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxBitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    scanType: optionalKey(optionalRestJsonMember(InputDeviceScanType)),
    width: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    latencyMs: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "InputDeviceHdSettings" }),
);

export type InputDeviceHdSettings = typeof InputDeviceHdSettings.Type;

export const InputDeviceNetworkSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dnsAddresses: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    gateway: optionalKey(optionalRestJsonMember(Schema_String)),
    ipAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    ipScheme: optionalKey(optionalRestJsonMember(InputDeviceIpScheme)),
    subnetMask: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InputDeviceNetworkSettings" }),
);

export type InputDeviceNetworkSettings = typeof InputDeviceNetworkSettings.Type;

export const ChannelAlert = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alertType: optionalKey(optionalRestJsonMember(Schema_String)),
    clearedTimestamp: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    pipelineId: optionalKey(optionalRestJsonMember(Schema_String)),
    setTimestamp: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    state: optionalKey(optionalRestJsonMember(ChannelAlertState)),
  }).annotate({ identifier: "ChannelAlert" }),
);

export type ChannelAlert = typeof ChannelAlert.Type;

export const ClusterAlert = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alertType: optionalKey(optionalRestJsonMember(Schema_String)),
    channelId: optionalKey(optionalRestJsonMember(Schema_String)),
    clearedTimestamp: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    nodeId: optionalKey(optionalRestJsonMember(Schema_String)),
    setTimestamp: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    state: optionalKey(optionalRestJsonMember(ClusterAlertState)),
  }).annotate({ identifier: "ClusterAlert" }),
);

export type ClusterAlert = typeof ClusterAlert.Type;

export const TransferringInputDeviceSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      message: optionalKey(optionalRestJsonMember(Schema_String)),
      targetCustomerId: optionalKey(optionalRestJsonMember(Schema_String)),
      transferType: optionalKey(
        optionalRestJsonMember(InputDeviceTransferType),
      ),
    }).annotate({ identifier: "TransferringInputDeviceSummary" }),
);

export type TransferringInputDeviceSummary =
  typeof TransferringInputDeviceSummary.Type;

export const MultiplexAlert = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alertType: optionalKey(optionalRestJsonMember(Schema_String)),
    clearedTimestamp: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    pipelineId: optionalKey(optionalRestJsonMember(Schema_String)),
    setTimestamp: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    state: optionalKey(optionalRestJsonMember(MultiplexAlertState)),
  }).annotate({ identifier: "MultiplexAlert" }),
);

export type MultiplexAlert = typeof MultiplexAlert.Type;

export const MultiplexSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    availabilityZones: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    multiplexSettings: optionalKey(
      optionalRestJsonMember(MultiplexSettingsSummary),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    pipelinesRunningCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    programCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    state: optionalKey(optionalRestJsonMember(MultiplexState)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "MultiplexSummary" }),
);

export type MultiplexSummary = typeof MultiplexSummary.Type;

export const ClusterNetworkSettingsUpdateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      defaultRoute: optionalKey(optionalRestJsonMember(Schema_String)),
      interfaceMappings: optionalKey(
        optionalRestJsonMember(Schema_Array(InterfaceMappingUpdateRequest)),
      ),
    }).annotate({ identifier: "ClusterNetworkSettingsUpdateRequest" }),
  );

export type ClusterNetworkSettingsUpdateRequest =
  typeof ClusterNetworkSettingsUpdateRequest.Type;

export const MulticastSettingsUpdateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sources: optionalKey(
        optionalRestJsonMember(Schema_Array(MulticastSourceUpdateRequest)),
      ),
    }).annotate({ identifier: "MulticastSettingsUpdateRequest" }),
);

export type MulticastSettingsUpdateRequest =
  typeof MulticastSettingsUpdateRequest.Type;

export const SrtOutputDestinationSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      encryptionPassphraseSecretArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      streamId: optionalKey(optionalRestJsonMember(Schema_String)),
      url: optionalKey(optionalRestJsonMember(Schema_String)),
      connectionMode: optionalKey(optionalRestJsonMember(ConnectionMode)),
      listenerPort: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "SrtOutputDestinationSettings" }),
);

export type SrtOutputDestinationSettings =
  typeof SrtOutputDestinationSettings.Type;

export const MediaConnectRouterOutputDestinationSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      encryptionType: optionalKey(
        optionalRestJsonMember(MediaConnectRouterOutputEncryptionType),
      ),
      secretArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "MediaConnectRouterOutputDestinationSettings" }),
  );

export type MediaConnectRouterOutputDestinationSettings =
  typeof MediaConnectRouterOutputDestinationSettings.Type;

export const StaticImageActivateScheduleActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      duration: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      fadeIn: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      fadeOut: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      height: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      image: InputLocation,
      imageX: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      imageY: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      layer: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      opacity: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      width: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "StaticImageActivateScheduleActionSettings" }),
  );

export type StaticImageActivateScheduleActionSettings =
  typeof StaticImageActivateScheduleActionSettings.Type;

export const StaticImageOutputActivateScheduleActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      duration: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      fadeIn: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      fadeOut: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      height: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      image: InputLocation,
      imageX: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      imageY: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      layer: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      opacity: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      outputNames: Schema_Array(Schema_String),
      width: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier: "StaticImageOutputActivateScheduleActionSettings",
    }),
  );

export type StaticImageOutputActivateScheduleActionSettings =
  typeof StaticImageOutputActivateScheduleActionSettings.Type;

export const StaticKeySettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    keyProviderServer: optionalKey(optionalRestJsonMember(InputLocation)),
    staticKeyValue: Schema_String,
  }).annotate({ identifier: "StaticKeySettings" }),
);

export type StaticKeySettings = typeof StaticKeySettings.Type;

export const AvailBlanking = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availBlankingImage: optionalKey(optionalRestJsonMember(InputLocation)),
    state: optionalKey(optionalRestJsonMember(AvailBlankingState)),
  }).annotate({ identifier: "AvailBlanking" }),
);

export type AvailBlanking = typeof AvailBlanking.Type;

export const BlackoutSlate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    blackoutSlateImage: optionalKey(optionalRestJsonMember(InputLocation)),
    networkEndBlackout: optionalKey(
      optionalRestJsonMember(BlackoutSlateNetworkEndBlackout),
    ),
    networkEndBlackoutImage: optionalKey(optionalRestJsonMember(InputLocation)),
    networkId: optionalKey(optionalRestJsonMember(Schema_String)),
    state: optionalKey(optionalRestJsonMember(BlackoutSlateState)),
  }).annotate({ identifier: "BlackoutSlate" }),
);

export type BlackoutSlate = typeof BlackoutSlate.Type;

export const FeatureActivations = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inputPrepareScheduleActions: optionalKey(
      optionalRestJsonMember(FeatureActivationsInputPrepareScheduleActions),
    ),
    outputStaticImageOverlayScheduleActions: optionalKey(
      optionalRestJsonMember(
        FeatureActivationsOutputStaticImageOverlayScheduleActions,
      ),
    ),
  }).annotate({ identifier: "FeatureActivations" }),
);

export type FeatureActivations = typeof FeatureActivations.Type;

export const NielsenConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    distributorId: optionalKey(optionalRestJsonMember(Schema_String)),
    nielsenPcmToId3Tagging: optionalKey(
      optionalRestJsonMember(NielsenPcmToId3TaggingState),
    ),
  }).annotate({ identifier: "NielsenConfiguration" }),
);

export type NielsenConfiguration = typeof NielsenConfiguration.Type;

export const TimecodeConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: TimecodeConfigSource,
    syncThreshold: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TimecodeConfig" }),
);

export type TimecodeConfig = typeof TimecodeConfig.Type;

export const ThumbnailConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    state: ThumbnailState,
  }).annotate({ identifier: "ThumbnailConfiguration" }),
);

export type ThumbnailConfiguration = typeof ThumbnailConfiguration.Type;

export const FollowerChannelSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    linkedChannelType: optionalKey(optionalRestJsonMember(LinkedChannelType)),
    primaryChannelArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FollowerChannelSettings" }),
);

export type FollowerChannelSettings = typeof FollowerChannelSettings.Type;

export const PrimaryChannelSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    linkedChannelType: optionalKey(optionalRestJsonMember(LinkedChannelType)),
  }).annotate({ identifier: "PrimaryChannelSettings" }),
);

export type PrimaryChannelSettings = typeof PrimaryChannelSettings.Type;

export const DescribeFollowerChannelSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      linkedChannelType: optionalKey(optionalRestJsonMember(LinkedChannelType)),
      primaryChannelArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "DescribeFollowerChannelSettings" }),
);

export type DescribeFollowerChannelSettings =
  typeof DescribeFollowerChannelSettings.Type;

export const DescribePrimaryChannelSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      followingChannelArns: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      linkedChannelType: optionalKey(optionalRestJsonMember(LinkedChannelType)),
    }).annotate({ identifier: "DescribePrimaryChannelSettings" }),
);

export type DescribePrimaryChannelSettings =
  typeof DescribePrimaryChannelSettings.Type;

export const MultiplexVideoSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    constantBitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    statmuxSettings: optionalKey(
      optionalRestJsonMember(MultiplexStatmuxVideoSettings),
    ),
  }).annotate({ identifier: "MultiplexVideoSettings" }),
);

export type MultiplexVideoSettings = typeof MultiplexVideoSettings.Type;

export const MediaResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinations: optionalKey(
      optionalRestJsonMember(Schema_Array(MediaResourceNeighbor)),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    sources: optionalKey(
      optionalRestJsonMember(Schema_Array(MediaResourceNeighbor)),
    ),
  }).annotate({ identifier: "MediaResource" }),
);

export type MediaResource = typeof MediaResource.Type;

export const MediaConnectRouterOutputConnections =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, MediaConnectRouterOutputConnection).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "MediaConnectRouterOutputConnections",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type MediaConnectRouterOutputConnections =
  typeof MediaConnectRouterOutputConnections.Type;

export const InputDeviceUhdAudioChannelPairConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      profile: optionalKey(
        optionalRestJsonMember(InputDeviceUhdAudioChannelPairProfile),
      ),
    }).annotate({ identifier: "InputDeviceUhdAudioChannelPairConfig" }),
  );

export type InputDeviceUhdAudioChannelPairConfig =
  typeof InputDeviceUhdAudioChannelPairConfig.Type;

export const Thumbnail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    body: optionalKey(optionalRestJsonMember(Schema_String)),
    contentType: optionalKey(optionalRestJsonMember(Schema_String)),
    thumbnailType: optionalKey(optionalRestJsonMember(ThumbnailType)),
    timeStamp: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "Thumbnail" }),
);

export type Thumbnail = typeof Thumbnail.Type;

export const InputDeviceConfigurableAudioChannelPairConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      profile: optionalKey(
        optionalRestJsonMember(InputDeviceConfigurableAudioChannelPairProfile),
      ),
    }).annotate({
      identifier: "InputDeviceConfigurableAudioChannelPairConfig",
    }),
  );

export type InputDeviceConfigurableAudioChannelPairConfig =
  typeof InputDeviceConfigurableAudioChannelPairConfig.Type;

export const AudioNormalizationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    algorithm: optionalKey(optionalRestJsonMember(AudioNormalizationAlgorithm)),
    algorithmControl: optionalKey(
      optionalRestJsonMember(AudioNormalizationAlgorithmControl),
    ),
    targetLkfs: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    peakCalculation: optionalKey(
      optionalRestJsonMember(AudioNormalizationPeakCalculation),
    ),
    peakLimiterThreshold: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AudioNormalizationSettings" }),
);

export type AudioNormalizationSettings = typeof AudioNormalizationSettings.Type;

export const InputLossBehavior = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    blackFrameMsec: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    inputLossImageColor: optionalKey(optionalRestJsonMember(Schema_String)),
    inputLossImageSlate: optionalKey(optionalRestJsonMember(InputLocation)),
    inputLossImageType: optionalKey(optionalRestJsonMember(InputLossImageType)),
    repeatFrameMsec: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "InputLossBehavior" }),
);

export type InputLossBehavior = typeof InputLossBehavior.Type;

export const MotionGraphicsSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    htmlMotionGraphicsSettings: optionalKey(
      optionalRestJsonMember(HtmlMotionGraphicsSettings),
    ),
  }).annotate({ identifier: "MotionGraphicsSettings" }),
);

export type MotionGraphicsSettings = typeof MotionGraphicsSettings.Type;

export const ColorCorrection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inputColorSpace: ColorSpace,
    outputColorSpace: ColorSpace,
    uri: Schema_String,
  }).annotate({ identifier: "ColorCorrection" }),
);

export type ColorCorrection = typeof ColorCorrection.Type;

export const SrtCallerDecryptionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    algorithm: optionalKey(optionalRestJsonMember(Algorithm)),
    passphraseSecretArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SrtCallerDecryptionRequest" }),
);

export type SrtCallerDecryptionRequest = typeof SrtCallerDecryptionRequest.Type;

export const SrtListenerDecryptionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      algorithm: Algorithm,
      passphraseSecretArn: Schema_String,
    }).annotate({ identifier: "SrtListenerDecryptionRequest" }),
);

export type SrtListenerDecryptionRequest =
  typeof SrtListenerDecryptionRequest.Type;

export const SrtCallerDecryption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    algorithm: optionalKey(optionalRestJsonMember(Algorithm)),
    passphraseSecretArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SrtCallerDecryption" }),
);

export type SrtCallerDecryption = typeof SrtCallerDecryption.Type;

export const SrtListenerDecryption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    algorithm: Algorithm,
    passphraseSecretArn: Schema_String,
  }).annotate({ identifier: "SrtListenerDecryption" }),
);

export type SrtListenerDecryption = typeof SrtListenerDecryption.Type;

export const Smpte2110ReceiverGroupSdpSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ancillarySdps: optionalKey(
        optionalRestJsonMember(Schema_Array(InputSdpLocation)),
      ),
      audioSdps: optionalKey(
        optionalRestJsonMember(Schema_Array(InputSdpLocation)),
      ),
      videoSdp: optionalKey(optionalRestJsonMember(InputSdpLocation)),
    }).annotate({ identifier: "Smpte2110ReceiverGroupSdpSettings" }),
  );

export type Smpte2110ReceiverGroupSdpSettings =
  typeof Smpte2110ReceiverGroupSdpSettings.Type;

export const MotionGraphicsActivateScheduleActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      duration: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      passwordParam: optionalKey(optionalRestJsonMember(Schema_String)),
      url: optionalKey(optionalRestJsonMember(Schema_String)),
      username: optionalKey(optionalRestJsonMember(Schema_String)),
      overlays: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MotionGraphicsOverlayActivateSettings),
        ),
      ),
    }).annotate({ identifier: "MotionGraphicsActivateScheduleActionSettings" }),
  );

export type MotionGraphicsActivateScheduleActionSettings =
  typeof MotionGraphicsActivateScheduleActionSettings.Type;

export const Scte35InputScheduleActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      inputAttachmentNameReference: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      mode: Scte35InputMode,
    }).annotate({ identifier: "Scte35InputScheduleActionSettings" }),
  );

export type Scte35InputScheduleActionSettings =
  typeof Scte35InputScheduleActionSettings.Type;

export const FollowModeScheduleActionStartSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      followPoint: FollowPoint,
      referenceActionName: Schema_String,
    }).annotate({ identifier: "FollowModeScheduleActionStartSettings" }),
  );

export type FollowModeScheduleActionStartSettings =
  typeof FollowModeScheduleActionStartSettings.Type;

export const AacSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    codingMode: optionalKey(optionalRestJsonMember(AacCodingMode)),
    inputType: optionalKey(optionalRestJsonMember(AacInputType)),
    profile: optionalKey(optionalRestJsonMember(AacProfile)),
    rateControlMode: optionalKey(optionalRestJsonMember(AacRateControlMode)),
    rawFormat: optionalKey(optionalRestJsonMember(AacRawFormat)),
    sampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    spec: optionalKey(optionalRestJsonMember(AacSpec)),
    vbrQuality: optionalKey(optionalRestJsonMember(AacVbrQuality)),
  }).annotate({ identifier: "AacSettings" }),
);

export type AacSettings = typeof AacSettings.Type;

export const Ac3Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    bitstreamMode: optionalKey(optionalRestJsonMember(Ac3BitstreamMode)),
    codingMode: optionalKey(optionalRestJsonMember(Ac3CodingMode)),
    dialnorm: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    drcProfile: optionalKey(optionalRestJsonMember(Ac3DrcProfile)),
    lfeFilter: optionalKey(optionalRestJsonMember(Ac3LfeFilter)),
    metadataControl: optionalKey(optionalRestJsonMember(Ac3MetadataControl)),
    attenuationControl: optionalKey(
      optionalRestJsonMember(Ac3AttenuationControl),
    ),
  }).annotate({ identifier: "Ac3Settings" }),
);

export type Ac3Settings = typeof Ac3Settings.Type;

export const Eac3AtmosSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    codingMode: optionalKey(optionalRestJsonMember(Eac3AtmosCodingMode)),
    dialnorm: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    drcLine: optionalKey(optionalRestJsonMember(Eac3AtmosDrcLine)),
    drcRf: optionalKey(optionalRestJsonMember(Eac3AtmosDrcRf)),
    heightTrim: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    surroundTrim: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Eac3AtmosSettings" }),
);

export type Eac3AtmosSettings = typeof Eac3AtmosSettings.Type;

export const Eac3Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attenuationControl: optionalKey(
      optionalRestJsonMember(Eac3AttenuationControl),
    ),
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    bitstreamMode: optionalKey(optionalRestJsonMember(Eac3BitstreamMode)),
    codingMode: optionalKey(optionalRestJsonMember(Eac3CodingMode)),
    dcFilter: optionalKey(optionalRestJsonMember(Eac3DcFilter)),
    dialnorm: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    drcLine: optionalKey(optionalRestJsonMember(Eac3DrcLine)),
    drcRf: optionalKey(optionalRestJsonMember(Eac3DrcRf)),
    lfeControl: optionalKey(optionalRestJsonMember(Eac3LfeControl)),
    lfeFilter: optionalKey(optionalRestJsonMember(Eac3LfeFilter)),
    loRoCenterMixLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    loRoSurroundMixLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ltRtCenterMixLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ltRtSurroundMixLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    metadataControl: optionalKey(optionalRestJsonMember(Eac3MetadataControl)),
    passthroughControl: optionalKey(
      optionalRestJsonMember(Eac3PassthroughControl),
    ),
    phaseControl: optionalKey(optionalRestJsonMember(Eac3PhaseControl)),
    stereoDownmix: optionalKey(optionalRestJsonMember(Eac3StereoDownmix)),
    surroundExMode: optionalKey(optionalRestJsonMember(Eac3SurroundExMode)),
    surroundMode: optionalKey(optionalRestJsonMember(Eac3SurroundMode)),
  }).annotate({ identifier: "Eac3Settings" }),
);

export type Eac3Settings = typeof Eac3Settings.Type;

export const Mp2Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    codingMode: optionalKey(optionalRestJsonMember(Mp2CodingMode)),
    sampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Mp2Settings" }),
);

export type Mp2Settings = typeof Mp2Settings.Type;

export const WavSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitDepth: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    codingMode: optionalKey(optionalRestJsonMember(WavCodingMode)),
    sampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "WavSettings" }),
);

export type WavSettings = typeof WavSettings.Type;

export const AudioChannelMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inputChannelLevels: Schema_Array(InputChannelLevel),
    outputChannel: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "AudioChannelMapping" }),
);

export type AudioChannelMapping = typeof AudioChannelMapping.Type;

export const Scte35SpliceInsert = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adAvailOffset: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    noRegionalBlackoutFlag: optionalKey(
      optionalRestJsonMember(Scte35SpliceInsertNoRegionalBlackoutBehavior),
    ),
    webDeliveryAllowedFlag: optionalKey(
      optionalRestJsonMember(Scte35SpliceInsertWebDeliveryAllowedBehavior),
    ),
  }).annotate({ identifier: "Scte35SpliceInsert" }),
);

export type Scte35SpliceInsert = typeof Scte35SpliceInsert.Type;

export const Scte35TimeSignalApos = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adAvailOffset: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    noRegionalBlackoutFlag: optionalKey(
      optionalRestJsonMember(Scte35AposNoRegionalBlackoutBehavior),
    ),
    webDeliveryAllowedFlag: optionalKey(
      optionalRestJsonMember(Scte35AposWebDeliveryAllowedBehavior),
    ),
  }).annotate({ identifier: "Scte35TimeSignalApos" }),
);

export type Scte35TimeSignalApos = typeof Scte35TimeSignalApos.Type;

export const BurnInDestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alignment: optionalKey(optionalRestJsonMember(BurnInAlignment)),
    backgroundColor: optionalKey(optionalRestJsonMember(BurnInBackgroundColor)),
    backgroundOpacity: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    font: optionalKey(optionalRestJsonMember(InputLocation)),
    fontColor: optionalKey(optionalRestJsonMember(BurnInFontColor)),
    fontOpacity: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    fontResolution: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    fontSize: optionalKey(optionalRestJsonMember(Schema_String)),
    outlineColor: optionalKey(optionalRestJsonMember(BurnInOutlineColor)),
    outlineSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    shadowColor: optionalKey(optionalRestJsonMember(BurnInShadowColor)),
    shadowOpacity: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    shadowXOffset: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    shadowYOffset: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    teletextGridControl: optionalKey(
      optionalRestJsonMember(BurnInTeletextGridControl),
    ),
    xPosition: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    yPosition: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    subtitleRows: optionalKey(
      optionalRestJsonMember(BurnInDestinationSubtitleRows),
    ),
  }).annotate({ identifier: "BurnInDestinationSettings" }),
);

export type BurnInDestinationSettings = typeof BurnInDestinationSettings.Type;

export const DvbSubDestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alignment: optionalKey(optionalRestJsonMember(DvbSubDestinationAlignment)),
    backgroundColor: optionalKey(
      optionalRestJsonMember(DvbSubDestinationBackgroundColor),
    ),
    backgroundOpacity: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    font: optionalKey(optionalRestJsonMember(InputLocation)),
    fontColor: optionalKey(optionalRestJsonMember(DvbSubDestinationFontColor)),
    fontOpacity: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    fontResolution: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    fontSize: optionalKey(optionalRestJsonMember(Schema_String)),
    outlineColor: optionalKey(
      optionalRestJsonMember(DvbSubDestinationOutlineColor),
    ),
    outlineSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    shadowColor: optionalKey(
      optionalRestJsonMember(DvbSubDestinationShadowColor),
    ),
    shadowOpacity: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    shadowXOffset: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    shadowYOffset: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    teletextGridControl: optionalKey(
      optionalRestJsonMember(DvbSubDestinationTeletextGridControl),
    ),
    xPosition: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    yPosition: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    subtitleRows: optionalKey(
      optionalRestJsonMember(DvbSubDestinationSubtitleRows),
    ),
  }).annotate({ identifier: "DvbSubDestinationSettings" }),
);

export type DvbSubDestinationSettings = typeof DvbSubDestinationSettings.Type;

export const EbuTtDDestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    copyrightHolder: optionalKey(optionalRestJsonMember(Schema_String)),
    fillLineGap: optionalKey(optionalRestJsonMember(EbuTtDFillLineGapControl)),
    fontFamily: optionalKey(optionalRestJsonMember(Schema_String)),
    styleControl: optionalKey(
      optionalRestJsonMember(EbuTtDDestinationStyleControl),
    ),
    defaultFontSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    defaultLineHeight: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "EbuTtDDestinationSettings" }),
);

export type EbuTtDDestinationSettings = typeof EbuTtDDestinationSettings.Type;

export const EmbeddedDestinationSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      position: optionalKey(
        optionalRestJsonMember(EmbeddedCaptionPositionSettings),
      ),
      styleControl: optionalKey(
        optionalRestJsonMember(EmbeddedDestinationStyleControl),
      ),
      captionServiceChannel: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      embeddedMode: optionalKey(optionalRestJsonMember(EmbeddedModeType)),
    }).annotate({ identifier: "EmbeddedDestinationSettings" }),
);

export type EmbeddedDestinationSettings =
  typeof EmbeddedDestinationSettings.Type;

export const TtmlDestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    styleControl: optionalKey(
      optionalRestJsonMember(TtmlDestinationStyleControl),
    ),
    position: optionalKey(optionalRestJsonMember(TextCaptionPositionSettings)),
  }).annotate({ identifier: "TtmlDestinationSettings" }),
);

export type TtmlDestinationSettings = typeof TtmlDestinationSettings.Type;

export const WebvttDestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    styleControl: optionalKey(
      optionalRestJsonMember(WebvttDestinationStyleControl),
    ),
    position: optionalKey(optionalRestJsonMember(TextCaptionPositionSettings)),
  }).annotate({ identifier: "WebvttDestinationSettings" }),
);

export type WebvttDestinationSettings = typeof WebvttDestinationSettings.Type;

export const PipelineLockingSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineLockingMethod: optionalKey(
      optionalRestJsonMember(PipelineLockingMethod),
    ),
    customEpoch: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PipelineLockingSettings" }),
);

export type PipelineLockingSettings = typeof PipelineLockingSettings.Type;

export const AdditionalDestinations = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destination: OutputLocationRef,
  }).annotate({ identifier: "AdditionalDestinations" }),
);

export type AdditionalDestinations = typeof AdditionalDestinations.Type;

export const MediaPackageAdditionalDestinations =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destination: OutputLocationRef,
    }).annotate({ identifier: "MediaPackageAdditionalDestinations" }),
  );

export type MediaPackageAdditionalDestinations =
  typeof MediaPackageAdditionalDestinations.Type;

export const MsSmoothGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    acquisitionPointId: optionalKey(optionalRestJsonMember(Schema_String)),
    audioOnlyTimecodeControl: optionalKey(
      optionalRestJsonMember(SmoothGroupAudioOnlyTimecodeControl),
    ),
    certificateMode: optionalKey(
      optionalRestJsonMember(SmoothGroupCertificateMode),
    ),
    connectionRetryInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    destination: OutputLocationRef,
    eventId: optionalKey(optionalRestJsonMember(Schema_String)),
    eventIdMode: optionalKey(optionalRestJsonMember(SmoothGroupEventIdMode)),
    eventStopBehavior: optionalKey(
      optionalRestJsonMember(SmoothGroupEventStopBehavior),
    ),
    filecacheDuration: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    fragmentLength: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    inputLossAction: optionalKey(
      optionalRestJsonMember(InputLossActionForMsSmoothOut),
    ),
    numRetries: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    restartDelay: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    segmentationMode: optionalKey(
      optionalRestJsonMember(SmoothGroupSegmentationMode),
    ),
    sendDelayMs: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sparseTrackType: optionalKey(
      optionalRestJsonMember(SmoothGroupSparseTrackType),
    ),
    streamManifestBehavior: optionalKey(
      optionalRestJsonMember(SmoothGroupStreamManifestBehavior),
    ),
    timestampOffset: optionalKey(optionalRestJsonMember(Schema_String)),
    timestampOffsetMode: optionalKey(
      optionalRestJsonMember(SmoothGroupTimestampOffsetMode),
    ),
  }).annotate({ identifier: "MsSmoothGroupSettings" }),
);

export type MsSmoothGroupSettings = typeof MsSmoothGroupSettings.Type;

export const RtmpGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adMarkers: optionalKey(optionalRestJsonMember(Schema_Array(RtmpAdMarkers))),
    authenticationScheme: optionalKey(
      optionalRestJsonMember(AuthenticationScheme),
    ),
    cacheFullBehavior: optionalKey(
      optionalRestJsonMember(RtmpCacheFullBehavior),
    ),
    cacheLength: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    captionData: optionalKey(optionalRestJsonMember(RtmpCaptionData)),
    inputLossAction: optionalKey(
      optionalRestJsonMember(InputLossActionForRtmpOut),
    ),
    restartDelay: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    includeFillerNalUnits: optionalKey(
      optionalRestJsonMember(IncludeFillerNalUnits),
    ),
  }).annotate({ identifier: "RtmpGroupSettings" }),
);

export type RtmpGroupSettings = typeof RtmpGroupSettings.Type;

export const SrtGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inputLossAction: optionalKey(
      optionalRestJsonMember(InputLossActionForUdpOut),
    ),
  }).annotate({ identifier: "SrtGroupSettings" }),
);

export type SrtGroupSettings = typeof SrtGroupSettings.Type;

export const UdpGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inputLossAction: optionalKey(
      optionalRestJsonMember(InputLossActionForUdpOut),
    ),
    timedMetadataId3Frame: optionalKey(
      optionalRestJsonMember(UdpTimedMetadataId3Frame),
    ),
    timedMetadataId3Period: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "UdpGroupSettings" }),
);

export type UdpGroupSettings = typeof UdpGroupSettings.Type;

export const FailoverConditionSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioSilenceSettings: optionalKey(
      optionalRestJsonMember(AudioSilenceFailoverSettings),
    ),
    inputLossSettings: optionalKey(
      optionalRestJsonMember(InputLossFailoverSettings),
    ),
    videoBlackSettings: optionalKey(
      optionalRestJsonMember(VideoBlackFailoverSettings),
    ),
  }).annotate({ identifier: "FailoverConditionSettings" }),
);

export type FailoverConditionSettings = typeof FailoverConditionSettings.Type;

export const HlsInputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bandwidth: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    bufferSegments: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    retries: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    retryInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    scte35Source: optionalKey(optionalRestJsonMember(HlsScte35SourceType)),
  }).annotate({ identifier: "HlsInputSettings" }),
);

export type HlsInputSettings = typeof HlsInputSettings.Type;

export const VideoSelectorColorSpaceSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      hdr10Settings: optionalKey(optionalRestJsonMember(Hdr10Settings)),
    }).annotate({ identifier: "VideoSelectorColorSpaceSettings" }),
);

export type VideoSelectorColorSpaceSettings =
  typeof VideoSelectorColorSpaceSettings.Type;

export const VideoSelectorSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    videoSelectorPid: optionalKey(optionalRestJsonMember(VideoSelectorPid)),
    videoSelectorProgramId: optionalKey(
      optionalRestJsonMember(VideoSelectorProgramId),
    ),
  }).annotate({ identifier: "VideoSelectorSettings" }),
);

export type VideoSelectorSettings = typeof VideoSelectorSettings.Type;

export const PipelinePauseStateSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineId: PipelineId,
  }).annotate({ identifier: "PipelinePauseStateSettings" }),
);

export type PipelinePauseStateSettings = typeof PipelinePauseStateSettings.Type;

export const NielsenCBET = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cbetCheckDigitString: Schema_String,
    cbetStepaside: NielsenWatermarksCbetStepaside,
    csid: Schema_String,
  }).annotate({ identifier: "NielsenCBET" }),
);

export type NielsenCBET = typeof NielsenCBET.Type;

export const NielsenNaesIiNw = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    checkDigitString: Schema_String,
    sid: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    timezone: optionalKey(optionalRestJsonMember(NielsenWatermarkTimezones)),
  }).annotate({ identifier: "NielsenNaesIiNw" }),
);

export type NielsenNaesIiNw = typeof NielsenNaesIiNw.Type;

export const NielsenNwOnly = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    checkDigitString: Schema_String,
    sid: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    timezone: optionalKey(optionalRestJsonMember(NielsenWatermarkTimezones)),
  }).annotate({ identifier: "NielsenNwOnly" }),
);

export type NielsenNwOnly = typeof NielsenNwOnly.Type;

export const MsSmoothOutputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    h265PackagingType: optionalKey(
      optionalRestJsonMember(MsSmoothH265PackagingType),
    ),
    nameModifier: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MsSmoothOutputSettings" }),
);

export type MsSmoothOutputSettings = typeof MsSmoothOutputSettings.Type;

export const RtmpOutputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    certificateMode: optionalKey(
      optionalRestJsonMember(RtmpOutputCertificateMode),
    ),
    connectionRetryInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    destination: OutputLocationRef,
    numRetries: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "RtmpOutputSettings" }),
);

export type RtmpOutputSettings = typeof RtmpOutputSettings.Type;

export const TimecodeBurninSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fontSize: TimecodeBurninFontSize,
    position: TimecodeBurninPosition,
    prefix: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TimecodeBurninSettings" }),
);

export type TimecodeBurninSettings = typeof TimecodeBurninSettings.Type;

export const H264ColorSpaceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    colorSpacePassthroughSettings: optionalKey(
      optionalRestJsonMember(ColorSpacePassthroughSettings),
    ),
    rec601Settings: optionalKey(optionalRestJsonMember(Rec601Settings)),
    rec709Settings: optionalKey(optionalRestJsonMember(Rec709Settings)),
  }).annotate({ identifier: "H264ColorSpaceSettings" }),
);

export type H264ColorSpaceSettings = typeof H264ColorSpaceSettings.Type;

export const Av1ColorSpaceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    colorSpacePassthroughSettings: optionalKey(
      optionalRestJsonMember(ColorSpacePassthroughSettings),
    ),
    hdr10Settings: optionalKey(optionalRestJsonMember(Hdr10Settings)),
    rec601Settings: optionalKey(optionalRestJsonMember(Rec601Settings)),
    rec709Settings: optionalKey(optionalRestJsonMember(Rec709Settings)),
    hlg2020Settings: optionalKey(optionalRestJsonMember(Hlg2020Settings)),
  }).annotate({ identifier: "Av1ColorSpaceSettings" }),
);

export type Av1ColorSpaceSettings = typeof Av1ColorSpaceSettings.Type;

export const H265ColorSpaceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    colorSpacePassthroughSettings: optionalKey(
      optionalRestJsonMember(ColorSpacePassthroughSettings),
    ),
    dolbyVision81Settings: optionalKey(
      optionalRestJsonMember(DolbyVision81Settings),
    ),
    hdr10Settings: optionalKey(optionalRestJsonMember(Hdr10Settings)),
    rec601Settings: optionalKey(optionalRestJsonMember(Rec601Settings)),
    rec709Settings: optionalKey(optionalRestJsonMember(Rec709Settings)),
    hlg2020Settings: optionalKey(optionalRestJsonMember(Hlg2020Settings)),
    dolbyVision84Settings: optionalKey(
      optionalRestJsonMember(DolbyVision84Settings),
    ),
  }).annotate({ identifier: "H265ColorSpaceSettings" }),
);

export type H265ColorSpaceSettings = typeof H265ColorSpaceSettings.Type;

export const AudioLanguageSelection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    languageCode: Schema_String,
    languageSelectionPolicy: optionalKey(
      optionalRestJsonMember(AudioLanguageSelectionPolicy),
    ),
  }).annotate({ identifier: "AudioLanguageSelection" }),
);

export type AudioLanguageSelection = typeof AudioLanguageSelection.Type;

export const DvbSubSourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ocrLanguage: optionalKey(optionalRestJsonMember(DvbSubOcrLanguage)),
    pid: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "DvbSubSourceSettings" }),
);

export type DvbSubSourceSettings = typeof DvbSubSourceSettings.Type;

export const EmbeddedSourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    convert608To708: optionalKey(
      optionalRestJsonMember(EmbeddedConvert608To708),
    ),
    scte20Detection: optionalKey(
      optionalRestJsonMember(EmbeddedScte20Detection),
    ),
    source608ChannelNumber: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    source608TrackNumber: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "EmbeddedSourceSettings" }),
);

export type EmbeddedSourceSettings = typeof EmbeddedSourceSettings.Type;

export const Scte20SourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    convert608To708: optionalKey(optionalRestJsonMember(Scte20Convert608To708)),
    source608ChannelNumber: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Scte20SourceSettings" }),
);

export type Scte20SourceSettings = typeof Scte20SourceSettings.Type;

export const Scte27SourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ocrLanguage: optionalKey(optionalRestJsonMember(Scte27OcrLanguage)),
    pid: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Scte27SourceSettings" }),
);

export type Scte27SourceSettings = typeof Scte27SourceSettings.Type;

export const TeletextSourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    outputRectangle: optionalKey(optionalRestJsonMember(CaptionRectangle)),
    pageNumber: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TeletextSourceSettings" }),
);

export type TeletextSourceSettings = typeof TeletextSourceSettings.Type;

export const SmartSubtitleSourceSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      captionSynchronizationMode: optionalKey(
        optionalRestJsonMember(CaptionSynchronizationMode),
      ),
      inferenceFeedOutput: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SmartSubtitleSourceSettings" }),
);

export type SmartSubtitleSourceSettings =
  typeof SmartSubtitleSourceSettings.Type;

export const StopTimecode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lastFrameClippingBehavior: optionalKey(
      optionalRestJsonMember(LastFrameClippingBehavior),
    ),
    timecode: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "StopTimecode" }),
);

export type StopTimecode = typeof StopTimecode.Type;

export const ArchiveS3Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cannedAcl: optionalKey(optionalRestJsonMember(S3CannedAcl)),
  }).annotate({ identifier: "ArchiveS3Settings" }),
);

export type ArchiveS3Settings = typeof ArchiveS3Settings.Type;

export const FrameCaptureS3Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cannedAcl: optionalKey(optionalRestJsonMember(S3CannedAcl)),
  }).annotate({ identifier: "FrameCaptureS3Settings" }),
);

export type FrameCaptureS3Settings = typeof FrameCaptureS3Settings.Type;

export const HlsS3Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cannedAcl: optionalKey(optionalRestJsonMember(S3CannedAcl)),
  }).annotate({ identifier: "HlsS3Settings" }),
);

export type HlsS3Settings = typeof HlsS3Settings.Type;

export const HlsAkamaiSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectionRetryInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    filecacheDuration: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    httpTransferMode: optionalKey(
      optionalRestJsonMember(HlsAkamaiHttpTransferMode),
    ),
    numRetries: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    restartDelay: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    salt: optionalKey(optionalRestJsonMember(Schema_String)),
    token: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HlsAkamaiSettings" }),
);

export type HlsAkamaiSettings = typeof HlsAkamaiSettings.Type;

export const HlsMediaStoreSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectionRetryInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    filecacheDuration: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    mediaStoreStorageClass: optionalKey(
      optionalRestJsonMember(HlsMediaStoreStorageClass),
    ),
    numRetries: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    restartDelay: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "HlsMediaStoreSettings" }),
);

export type HlsMediaStoreSettings = typeof HlsMediaStoreSettings.Type;

export const HlsWebdavSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectionRetryInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    filecacheDuration: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    httpTransferMode: optionalKey(
      optionalRestJsonMember(HlsWebdavHttpTransferMode),
    ),
    numRetries: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    restartDelay: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "HlsWebdavSettings" }),
);

export type HlsWebdavSettings = typeof HlsWebdavSettings.Type;

export const MediaPackageV2DestinationSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      audioGroupId: optionalKey(optionalRestJsonMember(Schema_String)),
      audioRenditionSets: optionalKey(optionalRestJsonMember(Schema_String)),
      hlsAutoSelect: optionalKey(optionalRestJsonMember(HlsAutoSelect)),
      hlsDefault: optionalKey(optionalRestJsonMember(HlsDefault)),
      outputUsage: optionalKey(
        optionalRestJsonMember(Schema_Array(OutputUsage)),
      ),
    }).annotate({ identifier: "MediaPackageV2DestinationSettings" }),
  );

export type MediaPackageV2DestinationSettings =
  typeof MediaPackageV2DestinationSettings.Type;

export const FecOutputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    columnDepth: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    includeFec: optionalKey(optionalRestJsonMember(FecOutputIncludeFec)),
    rowLength: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FecOutputSettings" }),
);

export type FecOutputSettings = typeof FecOutputSettings.Type;

export const TemporalFilterSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    postFilterSharpening: optionalKey(
      optionalRestJsonMember(TemporalFilterPostFilterSharpening),
    ),
    strength: optionalKey(optionalRestJsonMember(TemporalFilterStrength)),
  }).annotate({ identifier: "TemporalFilterSettings" }),
);

export type TemporalFilterSettings = typeof TemporalFilterSettings.Type;

export const BandwidthReductionFilterSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      postFilterSharpening: optionalKey(
        optionalRestJsonMember(BandwidthReductionPostFilterSharpening),
      ),
      strength: optionalKey(
        optionalRestJsonMember(BandwidthReductionFilterStrength),
      ),
    }).annotate({ identifier: "BandwidthReductionFilterSettings" }),
  );

export type BandwidthReductionFilterSettings =
  typeof BandwidthReductionFilterSettings.Type;

export const PerceptualFilterSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    strength: PerceptualFilterStrength,
  }).annotate({ identifier: "PerceptualFilterSettings" }),
);

export type PerceptualFilterSettings = typeof PerceptualFilterSettings.Type;

export const AudioDolbyEDecode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    programSelection: DolbyEProgramSelection,
  }).annotate({ identifier: "AudioDolbyEDecode" }),
);

export type AudioDolbyEDecode = typeof AudioDolbyEDecode.Type;

export const AbWatermarkingCustomProfile = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      embeddingFrequency: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      sceneCut: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      targetPsnr: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      frequencyMode: optionalKey(
        optionalRestJsonMember(AbWatermarkingFrequencyMode),
      ),
      initialOffset: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "AbWatermarkingCustomProfile" }),
);

export type AbWatermarkingCustomProfile =
  typeof AbWatermarkingCustomProfile.Type;

export const AbWatermarkingVmaskProfile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    embeddingFrequency: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    frequencyMode: optionalKey(
      optionalRestJsonMember(AbWatermarkingFrequencyMode),
    ),
    initialOffset: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    preset: AbWatermarkingVmaskPreset,
    psnrHf: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    psnrLf: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    sceneCut: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    strength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AbWatermarkingVmaskProfile" }),
);

export type AbWatermarkingVmaskProfile = typeof AbWatermarkingVmaskProfile.Type;

export const MultiplexM2tsSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    absentInputAudioBehavior: optionalKey(
      optionalRestJsonMember(M2tsAbsentInputAudioBehavior),
    ),
    arib: optionalKey(optionalRestJsonMember(M2tsArib)),
    audioBufferModel: optionalKey(optionalRestJsonMember(M2tsAudioBufferModel)),
    audioFramesPerPes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    audioStreamType: optionalKey(optionalRestJsonMember(M2tsAudioStreamType)),
    ccDescriptor: optionalKey(optionalRestJsonMember(M2tsCcDescriptor)),
    ebif: optionalKey(optionalRestJsonMember(M2tsEbifControl)),
    esRateInPes: optionalKey(optionalRestJsonMember(M2tsEsRateInPes)),
    klv: optionalKey(optionalRestJsonMember(M2tsKlv)),
    nielsenId3Behavior: optionalKey(
      optionalRestJsonMember(M2tsNielsenId3Behavior),
    ),
    pcrControl: optionalKey(optionalRestJsonMember(M2tsPcrControl)),
    pcrPeriod: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    scte35Control: optionalKey(optionalRestJsonMember(M2tsScte35Control)),
    scte35PrerollPullupMilliseconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "MultiplexM2tsSettings" }),
);

export type MultiplexM2tsSettings = typeof MultiplexM2tsSettings.Type;

export const AudioOnlyHlsSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioGroupId: optionalKey(optionalRestJsonMember(Schema_String)),
    audioOnlyImage: optionalKey(optionalRestJsonMember(InputLocation)),
    audioTrackType: optionalKey(optionalRestJsonMember(AudioOnlyHlsTrackType)),
    segmentType: optionalKey(optionalRestJsonMember(AudioOnlyHlsSegmentType)),
  }).annotate({ identifier: "AudioOnlyHlsSettings" }),
);

export type AudioOnlyHlsSettings = typeof AudioOnlyHlsSettings.Type;

export const Fmp4HlsSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioRenditionSets: optionalKey(optionalRestJsonMember(Schema_String)),
    nielsenId3Behavior: optionalKey(
      optionalRestJsonMember(Fmp4NielsenId3Behavior),
    ),
    timedMetadataBehavior: optionalKey(
      optionalRestJsonMember(Fmp4TimedMetadataBehavior),
    ),
  }).annotate({ identifier: "Fmp4HlsSettings" }),
);

export type Fmp4HlsSettings = typeof Fmp4HlsSettings.Type;

export const Scte35DeliveryRestrictions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    archiveAllowedFlag: Scte35ArchiveAllowedFlag,
    deviceRestrictions: Scte35DeviceRestrictions,
    noRegionalBlackoutFlag: Scte35NoRegionalBlackoutFlag,
    webDeliveryAllowedFlag: Scte35WebDeliveryAllowedFlag,
  }).annotate({ identifier: "Scte35DeliveryRestrictions" }),
);

export type Scte35DeliveryRestrictions = typeof Scte35DeliveryRestrictions.Type;

export const DvbSdtSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    outputSdt: optionalKey(optionalRestJsonMember(DvbSdtOutputSdt)),
    repInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    serviceName: optionalKey(optionalRestJsonMember(Schema_String)),
    serviceProviderName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DvbSdtSettings" }),
);

export type DvbSdtSettings = typeof DvbSdtSettings.Type;

export const M3u8Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioFramesPerPes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    audioPids: optionalKey(optionalRestJsonMember(Schema_String)),
    ecmPid: optionalKey(optionalRestJsonMember(Schema_String)),
    nielsenId3Behavior: optionalKey(
      optionalRestJsonMember(M3u8NielsenId3Behavior),
    ),
    patInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    pcrControl: optionalKey(optionalRestJsonMember(M3u8PcrControl)),
    pcrPeriod: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    pcrPid: optionalKey(optionalRestJsonMember(Schema_String)),
    pmtInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    pmtPid: optionalKey(optionalRestJsonMember(Schema_String)),
    programNum: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    scte35Behavior: optionalKey(optionalRestJsonMember(M3u8Scte35Behavior)),
    scte35Pid: optionalKey(optionalRestJsonMember(Schema_String)),
    timedMetadataBehavior: optionalKey(
      optionalRestJsonMember(M3u8TimedMetadataBehavior),
    ),
    timedMetadataPid: optionalKey(optionalRestJsonMember(Schema_String)),
    transportStreamId: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    videoPid: optionalKey(optionalRestJsonMember(Schema_String)),
    klvBehavior: optionalKey(optionalRestJsonMember(M3u8KlvBehavior)),
    klvDataPids: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "M3u8Settings" }),
);

export type M3u8Settings = typeof M3u8Settings.Type;

export const ListChannelPlacementGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      channelPlacementGroups: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DescribeChannelPlacementGroupSummary),
        ),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListChannelPlacementGroupsResponseContent =
  typeof ListChannelPlacementGroupsResponseContent.Type;

export const ListCloudWatchAlarmTemplateGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cloudWatchAlarmTemplateGroups: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CloudWatchAlarmTemplateGroupSummary),
        ),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCloudWatchAlarmTemplateGroupsResponseContent =
  typeof ListCloudWatchAlarmTemplateGroupsResponseContent.Type;

export const ListEventBridgeRuleTemplateGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      eventBridgeRuleTemplateGroups: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EventBridgeRuleTemplateGroupSummary),
        ),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEventBridgeRuleTemplateGroupsResponseContent =
  typeof ListEventBridgeRuleTemplateGroupsResponseContent.Type;

export const ListCloudWatchAlarmTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cloudWatchAlarmTemplates: optionalKey(
        optionalRestJsonMember(Schema_Array(CloudWatchAlarmTemplateSummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCloudWatchAlarmTemplatesResponseContent =
  typeof ListCloudWatchAlarmTemplatesResponseContent.Type;

export const ListEventBridgeRuleTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      eventBridgeRuleTemplates: optionalKey(
        optionalRestJsonMember(Schema_Array(EventBridgeRuleTemplateSummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEventBridgeRuleTemplatesResponseContent =
  typeof ListEventBridgeRuleTemplatesResponseContent.Type;

export const ListNetworksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      networks: optionalKey(
        optionalRestJsonMember(Schema_Array(DescribeNetworkSummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListNetworksResponseContent =
  typeof ListNetworksResponseContent.Type;

export const UpdateMultiplexRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MultiplexId: Schema_String,
    multiplexSettings: optionalKey(optionalRestJsonMember(MultiplexSettings)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    packetIdentifiersMapping: optionalKey(
      optionalRestJsonMember(MultiplexPacketIdentifiersMapping),
    ),
  }),
);

export type UpdateMultiplexRequest = typeof UpdateMultiplexRequest.Type;

export const CreateInputSecurityGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      securityGroup: optionalKey(optionalRestJsonMember(InputSecurityGroup)),
    }),
  );

export type CreateInputSecurityGroupResponseContent =
  typeof CreateInputSecurityGroupResponseContent.Type;

export const ListInputSecurityGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      inputSecurityGroups: optionalKey(
        optionalRestJsonMember(Schema_Array(InputSecurityGroup)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListInputSecurityGroupsResponseContent =
  typeof ListInputSecurityGroupsResponseContent.Type;

export const UpdateInputSecurityGroupResponseContent =
  CreateInputSecurityGroupResponseContent;

export type UpdateInputSecurityGroupResponseContent =
  typeof UpdateInputSecurityGroupResponseContent.Type;

export const CreateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterType: optionalKey(optionalRestJsonMember(ClusterType)),
    instanceRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    networkSettings: optionalKey(
      optionalRestJsonMember(ClusterNetworkSettingsCreateRequest),
    ),
    requestId: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateClusterRequest = typeof CreateClusterRequest.Type;

export const CreateClusterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      channelIds: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      clusterType: optionalKey(optionalRestJsonMember(ClusterType)),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      instanceRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      networkSettings: optionalKey(
        optionalRestJsonMember(ClusterNetworkSettings),
      ),
      state: optionalKey(optionalRestJsonMember(ClusterState)),
    }),
);

export type CreateClusterResponseContent =
  typeof CreateClusterResponseContent.Type;

export const DeleteClusterResponseContent = CreateClusterResponseContent;

export type DeleteClusterResponseContent =
  typeof DeleteClusterResponseContent.Type;

export const DescribeClusterResponseContent = CreateClusterResponseContent;

export type DescribeClusterResponseContent =
  typeof DescribeClusterResponseContent.Type;

export const UpdateClusterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      channelIds: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      clusterType: optionalKey(optionalRestJsonMember(ClusterType)),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      networkSettings: optionalKey(
        optionalRestJsonMember(ClusterNetworkSettings),
      ),
      state: optionalKey(optionalRestJsonMember(ClusterState)),
    }),
);

export type UpdateClusterResponseContent =
  typeof UpdateClusterResponseContent.Type;

export const DescribeClusterSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    channelIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    clusterType: optionalKey(optionalRestJsonMember(ClusterType)),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    instanceRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    networkSettings: optionalKey(
      optionalRestJsonMember(ClusterNetworkSettings),
    ),
    state: optionalKey(optionalRestJsonMember(ClusterState)),
  }).annotate({ identifier: "DescribeClusterSummary" }),
);

export type DescribeClusterSummary = typeof DescribeClusterSummary.Type;

export const CreateNodeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterId: Schema_String,
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    nodeInterfaceMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(NodeInterfaceMappingCreateRequest)),
    ),
    requestId: optionalKey(optionalRestJsonMember(Schema_String)),
    role: optionalKey(optionalRestJsonMember(NodeRole)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateNodeRequest = typeof CreateNodeRequest.Type;

export const CreateNodeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    channelPlacementGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    clusterId: optionalKey(optionalRestJsonMember(Schema_String)),
    connectionState: optionalKey(optionalRestJsonMember(NodeConnectionState)),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    instanceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    nodeInterfaceMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(NodeInterfaceMapping)),
    ),
    role: optionalKey(optionalRestJsonMember(NodeRole)),
    state: optionalKey(optionalRestJsonMember(NodeState)),
    sdiSourceMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(SdiSourceMapping)),
    ),
  }),
);

export type CreateNodeResponseContent = typeof CreateNodeResponseContent.Type;

export const CreateNodeRegistrationScriptRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterId: Schema_String,
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      nodeInterfaceMappings: optionalKey(
        optionalRestJsonMember(Schema_Array(NodeInterfaceMapping)),
      ),
      requestId: optionalKey(optionalRestJsonMember(Schema_String)),
      role: optionalKey(optionalRestJsonMember(NodeRole)),
    }),
  );

export type CreateNodeRegistrationScriptRequest =
  typeof CreateNodeRegistrationScriptRequest.Type;

export const DeleteNodeResponseContent = CreateNodeResponseContent;

export type DeleteNodeResponseContent = typeof DeleteNodeResponseContent.Type;

export const DescribeNodeResponseContent = CreateNodeResponseContent;

export type DescribeNodeResponseContent =
  typeof DescribeNodeResponseContent.Type;

export const UpdateNodeResponseContent = CreateNodeResponseContent;

export type UpdateNodeResponseContent = typeof UpdateNodeResponseContent.Type;

export const UpdateNodeStateResponseContent = CreateNodeResponseContent;

export type UpdateNodeStateResponseContent =
  typeof UpdateNodeStateResponseContent.Type;

export const DescribeNodeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    channelPlacementGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    clusterId: optionalKey(optionalRestJsonMember(Schema_String)),
    connectionState: optionalKey(optionalRestJsonMember(NodeConnectionState)),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    instanceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    managedInstanceId: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    nodeInterfaceMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(NodeInterfaceMapping)),
    ),
    role: optionalKey(optionalRestJsonMember(NodeRole)),
    state: optionalKey(optionalRestJsonMember(NodeState)),
    sdiSourceMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(SdiSourceMapping)),
    ),
  }).annotate({ identifier: "DescribeNodeSummary" }),
);

export type DescribeNodeSummary = typeof DescribeNodeSummary.Type;

export const CreateSdiSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sdiSource: optionalKey(optionalRestJsonMember(SdiSource)),
    }),
);

export type CreateSdiSourceResponseContent =
  typeof CreateSdiSourceResponseContent.Type;

export const DeleteSdiSourceResponseContent = CreateSdiSourceResponseContent;

export type DeleteSdiSourceResponseContent =
  typeof DeleteSdiSourceResponseContent.Type;

export const DescribeSdiSourceResponseContent = CreateSdiSourceResponseContent;

export type DescribeSdiSourceResponseContent =
  typeof DescribeSdiSourceResponseContent.Type;

export const UpdateSdiSourceResponseContent = CreateSdiSourceResponseContent;

export type UpdateSdiSourceResponseContent =
  typeof UpdateSdiSourceResponseContent.Type;

export const ListSdiSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      sdiSources: optionalKey(
        optionalRestJsonMember(Schema_Array(SdiSourceSummary)),
      ),
    }),
);

export type ListSdiSourcesResponseContent =
  typeof ListSdiSourcesResponseContent.Type;

export const ListSignalMapsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      signalMaps: optionalKey(
        optionalRestJsonMember(Schema_Array(SignalMapSummary)),
      ),
    }),
);

export type ListSignalMapsResponseContent =
  typeof ListSignalMapsResponseContent.Type;

export const DeleteMultiplexResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      availabilityZones: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      destinations: optionalKey(
        optionalRestJsonMember(Schema_Array(MultiplexOutputDestination)),
      ),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      multiplexSettings: optionalKey(optionalRestJsonMember(MultiplexSettings)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      pipelinesRunningCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      programCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      state: optionalKey(optionalRestJsonMember(MultiplexState)),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type DeleteMultiplexResponseContent =
  typeof DeleteMultiplexResponseContent.Type;

export const DescribeMultiplexResponseContent = DeleteMultiplexResponseContent;

export type DescribeMultiplexResponseContent =
  typeof DescribeMultiplexResponseContent.Type;

export const StartMultiplexResponseContent = DeleteMultiplexResponseContent;

export type StartMultiplexResponseContent =
  typeof StartMultiplexResponseContent.Type;

export const StopMultiplexResponseContent = DeleteMultiplexResponseContent;

export type StopMultiplexResponseContent =
  typeof StopMultiplexResponseContent.Type;

export const Multiplex = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    availabilityZones: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    destinations: optionalKey(
      optionalRestJsonMember(Schema_Array(MultiplexOutputDestination)),
    ),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    multiplexSettings: optionalKey(optionalRestJsonMember(MultiplexSettings)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    pipelinesRunningCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    programCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    state: optionalKey(optionalRestJsonMember(MultiplexState)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "Multiplex" }),
);

export type Multiplex = typeof Multiplex.Type;

export const PurchaseOfferingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    count: Schema_Number.check(Schema_isFinite()),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    OfferingId: Schema_String,
    renewalSettings: optionalKey(optionalRestJsonMember(RenewalSettings)),
    requestId: optionalKey(optionalRestJsonMember(Schema_String)),
    start: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type PurchaseOfferingRequest = typeof PurchaseOfferingRequest.Type;

export const UpdateReservationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    renewalSettings: optionalKey(optionalRestJsonMember(RenewalSettings)),
    ReservationId: Schema_String,
  }),
);

export type UpdateReservationRequest = typeof UpdateReservationRequest.Type;

export const DeleteReservationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      count: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      currencyCode: optionalKey(optionalRestJsonMember(Schema_String)),
      duration: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      durationUnits: optionalKey(optionalRestJsonMember(OfferingDurationUnits)),
      end: optionalKey(optionalRestJsonMember(Schema_String)),
      fixedPrice: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      offeringDescription: optionalKey(optionalRestJsonMember(Schema_String)),
      offeringId: optionalKey(optionalRestJsonMember(Schema_String)),
      offeringType: optionalKey(optionalRestJsonMember(OfferingType)),
      region: optionalKey(optionalRestJsonMember(Schema_String)),
      renewalSettings: optionalKey(optionalRestJsonMember(RenewalSettings)),
      reservationId: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceSpecification: optionalKey(
        optionalRestJsonMember(ReservationResourceSpecification),
      ),
      start: optionalKey(optionalRestJsonMember(Schema_String)),
      state: optionalKey(optionalRestJsonMember(ReservationState)),
      tags: optionalKey(optionalRestJsonMember(Tags)),
      usagePrice: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DeleteReservationResponseContent =
  typeof DeleteReservationResponseContent.Type;

export const DescribeOfferingResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      currencyCode: optionalKey(optionalRestJsonMember(Schema_String)),
      duration: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      durationUnits: optionalKey(optionalRestJsonMember(OfferingDurationUnits)),
      fixedPrice: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      offeringDescription: optionalKey(optionalRestJsonMember(Schema_String)),
      offeringId: optionalKey(optionalRestJsonMember(Schema_String)),
      offeringType: optionalKey(optionalRestJsonMember(OfferingType)),
      region: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceSpecification: optionalKey(
        optionalRestJsonMember(ReservationResourceSpecification),
      ),
      usagePrice: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type DescribeOfferingResponseContent =
  typeof DescribeOfferingResponseContent.Type;

export const DescribeReservationResponseContent =
  DeleteReservationResponseContent;

export type DescribeReservationResponseContent =
  typeof DescribeReservationResponseContent.Type;

export const Offering = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    currencyCode: optionalKey(optionalRestJsonMember(Schema_String)),
    duration: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    durationUnits: optionalKey(optionalRestJsonMember(OfferingDurationUnits)),
    fixedPrice: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    offeringDescription: optionalKey(optionalRestJsonMember(Schema_String)),
    offeringId: optionalKey(optionalRestJsonMember(Schema_String)),
    offeringType: optionalKey(optionalRestJsonMember(OfferingType)),
    region: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceSpecification: optionalKey(
      optionalRestJsonMember(ReservationResourceSpecification),
    ),
    usagePrice: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Offering" }),
);

export type Offering = typeof Offering.Type;

export const Reservation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    count: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    currencyCode: optionalKey(optionalRestJsonMember(Schema_String)),
    duration: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    durationUnits: optionalKey(optionalRestJsonMember(OfferingDurationUnits)),
    end: optionalKey(optionalRestJsonMember(Schema_String)),
    fixedPrice: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    offeringDescription: optionalKey(optionalRestJsonMember(Schema_String)),
    offeringId: optionalKey(optionalRestJsonMember(Schema_String)),
    offeringType: optionalKey(optionalRestJsonMember(OfferingType)),
    region: optionalKey(optionalRestJsonMember(Schema_String)),
    renewalSettings: optionalKey(optionalRestJsonMember(RenewalSettings)),
    reservationId: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceSpecification: optionalKey(
      optionalRestJsonMember(ReservationResourceSpecification),
    ),
    start: optionalKey(optionalRestJsonMember(Schema_String)),
    state: optionalKey(optionalRestJsonMember(ReservationState)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    usagePrice: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Reservation" }),
);

export type Reservation = typeof Reservation.Type;

export const ListAlertsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alerts: optionalKey(optionalRestJsonMember(Schema_Array(ChannelAlert))),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAlertsResponseContent = typeof ListAlertsResponseContent.Type;

export const ListClusterAlertsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      alerts: optionalKey(optionalRestJsonMember(Schema_Array(ClusterAlert))),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListClusterAlertsResponseContent =
  typeof ListClusterAlertsResponseContent.Type;

export const ListInputDeviceTransfersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      inputDeviceTransfers: optionalKey(
        optionalRestJsonMember(Schema_Array(TransferringInputDeviceSummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListInputDeviceTransfersResponseContent =
  typeof ListInputDeviceTransfersResponseContent.Type;

export const ListMultiplexAlertsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      alerts: optionalKey(optionalRestJsonMember(Schema_Array(MultiplexAlert))),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListMultiplexAlertsResponseContent =
  typeof ListMultiplexAlertsResponseContent.Type;

export const ListMultiplexesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      multiplexes: optionalKey(
        optionalRestJsonMember(Schema_Array(MultiplexSummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListMultiplexesResponseContent =
  typeof ListMultiplexesResponseContent.Type;

export const UpdateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterId: Schema_String,
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    networkSettings: optionalKey(
      optionalRestJsonMember(ClusterNetworkSettingsUpdateRequest),
    ),
  }),
);

export type UpdateClusterRequest = typeof UpdateClusterRequest.Type;

export const OutputDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    mediaPackageSettings: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MediaPackageOutputDestinationSettings),
      ),
    ),
    multiplexSettings: optionalKey(
      optionalRestJsonMember(MultiplexProgramChannelDestinationSettings),
    ),
    settings: optionalKey(
      optionalRestJsonMember(Schema_Array(OutputDestinationSettings)),
    ),
    srtSettings: optionalKey(
      optionalRestJsonMember(Schema_Array(SrtOutputDestinationSettings)),
    ),
    logicalInterfaceNames: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    mediaConnectRouterSettings: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MediaConnectRouterOutputDestinationSettings),
      ),
    ),
  }).annotate({ identifier: "OutputDestination" }),
);

export type OutputDestination = typeof OutputDestination.Type;

export const KeyProviderSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    staticKeySettings: optionalKey(optionalRestJsonMember(StaticKeySettings)),
  }).annotate({ identifier: "KeyProviderSettings" }),
);

export type KeyProviderSettings = typeof KeyProviderSettings.Type;

export const LinkedChannelSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    followerChannelSettings: optionalKey(
      optionalRestJsonMember(FollowerChannelSettings),
    ),
    primaryChannelSettings: optionalKey(
      optionalRestJsonMember(PrimaryChannelSettings),
    ),
  }).annotate({ identifier: "LinkedChannelSettings" }),
);

export type LinkedChannelSettings = typeof LinkedChannelSettings.Type;

export const DescribeLinkedChannelSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      followerChannelSettings: optionalKey(
        optionalRestJsonMember(DescribeFollowerChannelSettings),
      ),
      primaryChannelSettings: optionalKey(
        optionalRestJsonMember(DescribePrimaryChannelSettings),
      ),
    }).annotate({ identifier: "DescribeLinkedChannelSettings" }),
);

export type DescribeLinkedChannelSettings =
  typeof DescribeLinkedChannelSettings.Type;

export const MultiplexProgramSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    preferredChannelPipeline: optionalKey(
      optionalRestJsonMember(PreferredChannelPipeline),
    ),
    programNumber: Schema_Number.check(Schema_isFinite()),
    serviceDescriptor: optionalKey(
      optionalRestJsonMember(MultiplexProgramServiceDescriptor),
    ),
    videoSettings: optionalKey(optionalRestJsonMember(MultiplexVideoSettings)),
  }).annotate({ identifier: "MultiplexProgramSettings" }),
);

export type MultiplexProgramSettings = typeof MultiplexProgramSettings.Type;

export const FailedMediaResourceMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, MediaResource).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "FailedMediaResourceMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FailedMediaResourceMap = typeof FailedMediaResourceMap.Type;

export const MediaResourceMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, MediaResource).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "MediaResourceMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MediaResourceMap = typeof MediaResourceMap.Type;

export const PipelineDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    activeInputAttachmentName: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    activeInputSwitchActionName: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    activeMotionGraphicsActionName: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    activeMotionGraphicsUri: optionalKey(optionalRestJsonMember(Schema_String)),
    pipelineId: optionalKey(optionalRestJsonMember(Schema_String)),
    channelEngineVersion: optionalKey(
      optionalRestJsonMember(ChannelEngineVersionResponse),
    ),
    mediaConnectRouterOutputConnectionMap: optionalKey(
      optionalRestJsonMember(MediaConnectRouterOutputConnections),
    ),
  }).annotate({ identifier: "PipelineDetail" }),
);

export type PipelineDetail = typeof PipelineDetail.Type;

export const InputDeviceUhdSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    activeInput: optionalKey(optionalRestJsonMember(InputDeviceActiveInput)),
    configuredInput: optionalKey(
      optionalRestJsonMember(InputDeviceConfiguredInput),
    ),
    deviceState: optionalKey(optionalRestJsonMember(InputDeviceState)),
    framerate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    height: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxBitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    scanType: optionalKey(optionalRestJsonMember(InputDeviceScanType)),
    width: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    latencyMs: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    codec: optionalKey(optionalRestJsonMember(InputDeviceCodec)),
    mediaconnectSettings: optionalKey(
      optionalRestJsonMember(InputDeviceMediaConnectSettings),
    ),
    audioChannelPairs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(InputDeviceUhdAudioChannelPairConfig),
      ),
    ),
    inputResolution: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InputDeviceUhdSettings" }),
);

export type InputDeviceUhdSettings = typeof InputDeviceUhdSettings.Type;

export const ThumbnailDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pipelineId: optionalKey(optionalRestJsonMember(Schema_String)),
    thumbnails: optionalKey(optionalRestJsonMember(Schema_Array(Thumbnail))),
  }).annotate({ identifier: "ThumbnailDetail" }),
);

export type ThumbnailDetail = typeof ThumbnailDetail.Type;

export const InputDeviceConfigurableSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      configuredInput: optionalKey(
        optionalRestJsonMember(InputDeviceConfiguredInput),
      ),
      maxBitrate: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      latencyMs: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      codec: optionalKey(optionalRestJsonMember(InputDeviceCodec)),
      mediaconnectSettings: optionalKey(
        optionalRestJsonMember(InputDeviceMediaConnectConfigurableSettings),
      ),
      audioChannelPairs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(InputDeviceConfigurableAudioChannelPairConfig),
        ),
      ),
      inputResolution: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "InputDeviceConfigurableSettings" }),
);

export type InputDeviceConfigurableSettings =
  typeof InputDeviceConfigurableSettings.Type;

export const MotionGraphicsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      motionGraphicsInsertion: optionalKey(
        optionalRestJsonMember(MotionGraphicsInsertion),
      ),
      motionGraphicsSettings: MotionGraphicsSettings,
      motionGraphicsOverlays: optionalKey(
        optionalRestJsonMember(Schema_Array(MotionGraphicsOverlay)),
      ),
    }).annotate({ identifier: "MotionGraphicsConfiguration" }),
);

export type MotionGraphicsConfiguration =
  typeof MotionGraphicsConfiguration.Type;

export const ColorCorrectionSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    globalColorCorrections: Schema_Array(ColorCorrection),
  }).annotate({ identifier: "ColorCorrectionSettings" }),
);

export type ColorCorrectionSettings = typeof ColorCorrectionSettings.Type;

export const SrtCallerSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    decryption: optionalKey(optionalRestJsonMember(SrtCallerDecryptionRequest)),
    minimumLatency: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    srtListenerAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    srtListenerPort: optionalKey(optionalRestJsonMember(Schema_String)),
    streamId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SrtCallerSourceRequest" }),
);

export type SrtCallerSourceRequest = typeof SrtCallerSourceRequest.Type;

export const SrtListenerSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    decryption: SrtListenerDecryptionRequest,
    minimumLatency: Schema_Number.check(Schema_isFinite()),
    streamId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SrtListenerSettingsRequest" }),
);

export type SrtListenerSettingsRequest = typeof SrtListenerSettingsRequest.Type;

export const SrtCallerSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    decryption: optionalKey(optionalRestJsonMember(SrtCallerDecryption)),
    minimumLatency: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    srtListenerAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    srtListenerPort: optionalKey(optionalRestJsonMember(Schema_String)),
    streamId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SrtCallerSource" }),
);

export type SrtCallerSource = typeof SrtCallerSource.Type;

export const SrtListenerSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    decryption: optionalKey(optionalRestJsonMember(SrtListenerDecryption)),
    minimumLatency: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    streamId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SrtListenerSettings" }),
);

export type SrtListenerSettings = typeof SrtListenerSettings.Type;

export const Smpte2110ReceiverGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sdpSettings: optionalKey(
      optionalRestJsonMember(Smpte2110ReceiverGroupSdpSettings),
    ),
  }).annotate({ identifier: "Smpte2110ReceiverGroup" }),
);

export type Smpte2110ReceiverGroup = typeof Smpte2110ReceiverGroup.Type;

export const ScheduleActionStartSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      fixedModeScheduleActionStartSettings: optionalKey(
        optionalRestJsonMember(FixedModeScheduleActionStartSettings),
      ),
      followModeScheduleActionStartSettings: optionalKey(
        optionalRestJsonMember(FollowModeScheduleActionStartSettings),
      ),
      immediateModeScheduleActionStartSettings: optionalKey(
        optionalRestJsonMember(ImmediateModeScheduleActionStartSettings),
      ),
    }).annotate({ identifier: "ScheduleActionStartSettings" }),
);

export type ScheduleActionStartSettings =
  typeof ScheduleActionStartSettings.Type;

export const AudioCodecSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    aacSettings: optionalKey(optionalRestJsonMember(AacSettings)),
    ac3Settings: optionalKey(optionalRestJsonMember(Ac3Settings)),
    eac3AtmosSettings: optionalKey(optionalRestJsonMember(Eac3AtmosSettings)),
    eac3Settings: optionalKey(optionalRestJsonMember(Eac3Settings)),
    mp2Settings: optionalKey(optionalRestJsonMember(Mp2Settings)),
    passThroughSettings: optionalKey(
      optionalRestJsonMember(PassThroughSettings),
    ),
    wavSettings: optionalKey(optionalRestJsonMember(WavSettings)),
  }).annotate({ identifier: "AudioCodecSettings" }),
);

export type AudioCodecSettings = typeof AudioCodecSettings.Type;

export const RemixSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channelMappings: Schema_Array(AudioChannelMapping),
    channelsIn: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    channelsOut: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "RemixSettings" }),
);

export type RemixSettings = typeof RemixSettings.Type;

export const AvailSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    esam: optionalKey(optionalRestJsonMember(Esam)),
    scte35SpliceInsert: optionalKey(optionalRestJsonMember(Scte35SpliceInsert)),
    scte35TimeSignalApos: optionalKey(
      optionalRestJsonMember(Scte35TimeSignalApos),
    ),
  }).annotate({ identifier: "AvailSettings" }),
);

export type AvailSettings = typeof AvailSettings.Type;

export const CaptionDestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    aribDestinationSettings: optionalKey(
      optionalRestJsonMember(AribDestinationSettings),
    ),
    burnInDestinationSettings: optionalKey(
      optionalRestJsonMember(BurnInDestinationSettings),
    ),
    dvbSubDestinationSettings: optionalKey(
      optionalRestJsonMember(DvbSubDestinationSettings),
    ),
    ebuTtDDestinationSettings: optionalKey(
      optionalRestJsonMember(EbuTtDDestinationSettings),
    ),
    embeddedDestinationSettings: optionalKey(
      optionalRestJsonMember(EmbeddedDestinationSettings),
    ),
    embeddedPlusScte20DestinationSettings: optionalKey(
      optionalRestJsonMember(EmbeddedPlusScte20DestinationSettings),
    ),
    rtmpCaptionInfoDestinationSettings: optionalKey(
      optionalRestJsonMember(RtmpCaptionInfoDestinationSettings),
    ),
    scte20PlusEmbeddedDestinationSettings: optionalKey(
      optionalRestJsonMember(Scte20PlusEmbeddedDestinationSettings),
    ),
    scte27DestinationSettings: optionalKey(
      optionalRestJsonMember(Scte27DestinationSettings),
    ),
    smpteTtDestinationSettings: optionalKey(
      optionalRestJsonMember(SmpteTtDestinationSettings),
    ),
    teletextDestinationSettings: optionalKey(
      optionalRestJsonMember(TeletextDestinationSettings),
    ),
    ttmlDestinationSettings: optionalKey(
      optionalRestJsonMember(TtmlDestinationSettings),
    ),
    webvttDestinationSettings: optionalKey(
      optionalRestJsonMember(WebvttDestinationSettings),
    ),
  }).annotate({ identifier: "CaptionDestinationSettings" }),
);

export type CaptionDestinationSettings = typeof CaptionDestinationSettings.Type;

export const OutputLockingSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    epochLockingSettings: optionalKey(
      optionalRestJsonMember(EpochLockingSettings),
    ),
    pipelineLockingSettings: optionalKey(
      optionalRestJsonMember(PipelineLockingSettings),
    ),
    disabledLockingSettings: optionalKey(
      optionalRestJsonMember(DisabledLockingSettings),
    ),
  }).annotate({ identifier: "OutputLockingSettings" }),
);

export type OutputLockingSettings = typeof OutputLockingSettings.Type;

export const FailoverCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    failoverConditionSettings: optionalKey(
      optionalRestJsonMember(FailoverConditionSettings),
    ),
  }).annotate({ identifier: "FailoverCondition" }),
);

export type FailoverCondition = typeof FailoverCondition.Type;

export const NetworkInputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    hlsInputSettings: optionalKey(optionalRestJsonMember(HlsInputSettings)),
    serverValidation: optionalKey(
      optionalRestJsonMember(NetworkInputServerValidation),
    ),
    multicastInputSettings: optionalKey(
      optionalRestJsonMember(MulticastInputSettings),
    ),
  }).annotate({ identifier: "NetworkInputSettings" }),
);

export type NetworkInputSettings = typeof NetworkInputSettings.Type;

export const VideoSelector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    colorSpace: optionalKey(optionalRestJsonMember(VideoSelectorColorSpace)),
    colorSpaceSettings: optionalKey(
      optionalRestJsonMember(VideoSelectorColorSpaceSettings),
    ),
    colorSpaceUsage: optionalKey(
      optionalRestJsonMember(VideoSelectorColorSpaceUsage),
    ),
    selectorSettings: optionalKey(
      optionalRestJsonMember(VideoSelectorSettings),
    ),
  }).annotate({ identifier: "VideoSelector" }),
);

export type VideoSelector = typeof VideoSelector.Type;

export const PauseStateScheduleActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      pipelines: optionalKey(
        optionalRestJsonMember(Schema_Array(PipelinePauseStateSettings)),
      ),
    }).annotate({ identifier: "PauseStateScheduleActionSettings" }),
  );

export type PauseStateScheduleActionSettings =
  typeof PauseStateScheduleActionSettings.Type;

export const NielsenWatermarksSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nielsenCbetSettings: optionalKey(optionalRestJsonMember(NielsenCBET)),
    nielsenDistributionType: optionalKey(
      optionalRestJsonMember(NielsenWatermarksDistributionTypes),
    ),
    nielsenNaesIiNwSettings: optionalKey(
      optionalRestJsonMember(NielsenNaesIiNw),
    ),
    nielsenNwOnlySettings: optionalKey(optionalRestJsonMember(NielsenNwOnly)),
  }).annotate({ identifier: "NielsenWatermarksSettings" }),
);

export type NielsenWatermarksSettings = typeof NielsenWatermarksSettings.Type;

export const FrameCaptureSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    captureInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    captureIntervalUnits: optionalKey(
      optionalRestJsonMember(FrameCaptureIntervalUnit),
    ),
    timecodeBurninSettings: optionalKey(
      optionalRestJsonMember(TimecodeBurninSettings),
    ),
  }).annotate({ identifier: "FrameCaptureSettings" }),
);

export type FrameCaptureSettings = typeof FrameCaptureSettings.Type;

export const CaptionSelectorSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ancillarySourceSettings: optionalKey(
      optionalRestJsonMember(AncillarySourceSettings),
    ),
    aribSourceSettings: optionalKey(optionalRestJsonMember(AribSourceSettings)),
    dvbSubSourceSettings: optionalKey(
      optionalRestJsonMember(DvbSubSourceSettings),
    ),
    embeddedSourceSettings: optionalKey(
      optionalRestJsonMember(EmbeddedSourceSettings),
    ),
    scte20SourceSettings: optionalKey(
      optionalRestJsonMember(Scte20SourceSettings),
    ),
    scte27SourceSettings: optionalKey(
      optionalRestJsonMember(Scte27SourceSettings),
    ),
    teletextSourceSettings: optionalKey(
      optionalRestJsonMember(TeletextSourceSettings),
    ),
    smartSubtitleSourceSettings: optionalKey(
      optionalRestJsonMember(SmartSubtitleSourceSettings),
    ),
    webvttSourceSettings: optionalKey(
      optionalRestJsonMember(WebvttSourceSettings),
    ),
  }).annotate({ identifier: "CaptionSelectorSettings" }),
);

export type CaptionSelectorSettings = typeof CaptionSelectorSettings.Type;

export const InputClippingSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inputTimecodeSource: InputTimecodeSource,
    startTimecode: optionalKey(optionalRestJsonMember(StartTimecode)),
    stopTimecode: optionalKey(optionalRestJsonMember(StopTimecode)),
  }).annotate({ identifier: "InputClippingSettings" }),
);

export type InputClippingSettings = typeof InputClippingSettings.Type;

export const ArchiveCdnSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    archiveS3Settings: optionalKey(optionalRestJsonMember(ArchiveS3Settings)),
  }).annotate({ identifier: "ArchiveCdnSettings" }),
);

export type ArchiveCdnSettings = typeof ArchiveCdnSettings.Type;

export const FrameCaptureCdnSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    frameCaptureS3Settings: optionalKey(
      optionalRestJsonMember(FrameCaptureS3Settings),
    ),
  }).annotate({ identifier: "FrameCaptureCdnSettings" }),
);

export type FrameCaptureCdnSettings = typeof FrameCaptureCdnSettings.Type;

export const HlsCdnSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    hlsAkamaiSettings: optionalKey(optionalRestJsonMember(HlsAkamaiSettings)),
    hlsBasicPutSettings: optionalKey(
      optionalRestJsonMember(HlsBasicPutSettings),
    ),
    hlsMediaStoreSettings: optionalKey(
      optionalRestJsonMember(HlsMediaStoreSettings),
    ),
    hlsS3Settings: optionalKey(optionalRestJsonMember(HlsS3Settings)),
    hlsWebdavSettings: optionalKey(optionalRestJsonMember(HlsWebdavSettings)),
  }).annotate({ identifier: "HlsCdnSettings" }),
);

export type HlsCdnSettings = typeof HlsCdnSettings.Type;

export const MediaPackageOutputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mediaPackageV2DestinationSettings: optionalKey(
      optionalRestJsonMember(MediaPackageV2DestinationSettings),
    ),
  }).annotate({ identifier: "MediaPackageOutputSettings" }),
);

export type MediaPackageOutputSettings = typeof MediaPackageOutputSettings.Type;

export const Mpeg2FilterSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    temporalFilterSettings: optionalKey(
      optionalRestJsonMember(TemporalFilterSettings),
    ),
  }).annotate({ identifier: "Mpeg2FilterSettings" }),
);

export type Mpeg2FilterSettings = typeof Mpeg2FilterSettings.Type;

export const H264FilterSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    temporalFilterSettings: optionalKey(
      optionalRestJsonMember(TemporalFilterSettings),
    ),
    bandwidthReductionFilterSettings: optionalKey(
      optionalRestJsonMember(BandwidthReductionFilterSettings),
    ),
    autoFilterSettings: optionalKey(optionalRestJsonMember(AutoFilterSettings)),
    noneFilterSettings: optionalKey(optionalRestJsonMember(NoneFilterSettings)),
    perceptualFilterSettings: optionalKey(
      optionalRestJsonMember(PerceptualFilterSettings),
    ),
  }).annotate({ identifier: "H264FilterSettings" }),
);

export type H264FilterSettings = typeof H264FilterSettings.Type;

export const H265FilterSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    temporalFilterSettings: optionalKey(
      optionalRestJsonMember(TemporalFilterSettings),
    ),
    bandwidthReductionFilterSettings: optionalKey(
      optionalRestJsonMember(BandwidthReductionFilterSettings),
    ),
    autoFilterSettings: optionalKey(optionalRestJsonMember(AutoFilterSettings)),
    noneFilterSettings: optionalKey(optionalRestJsonMember(NoneFilterSettings)),
    perceptualFilterSettings: optionalKey(
      optionalRestJsonMember(PerceptualFilterSettings),
    ),
  }).annotate({ identifier: "H265FilterSettings" }),
);

export type H265FilterSettings = typeof H265FilterSettings.Type;

export const Av1FilterSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    autoFilterSettings: optionalKey(optionalRestJsonMember(AutoFilterSettings)),
    noneFilterSettings: optionalKey(optionalRestJsonMember(NoneFilterSettings)),
    perceptualFilterSettings: optionalKey(
      optionalRestJsonMember(PerceptualFilterSettings),
    ),
  }).annotate({ identifier: "Av1FilterSettings" }),
);

export type Av1FilterSettings = typeof Av1FilterSettings.Type;

export const CmafIngestAbWatermarkerIrdetoSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      additionalDestinationsAlternateDestinations: optionalKey(
        optionalRestJsonMember(Schema_Array(OutputLocationRef)),
      ),
      alternateDestination: OutputLocationRef,
      customProfile: optionalKey(
        optionalRestJsonMember(AbWatermarkingCustomProfile),
      ),
      license: optionalKey(optionalRestJsonMember(Schema_String)),
      operatorId: Schema_Number.check(Schema_isFinite()),
      polyPeriod: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      profile: AbWatermarkingProfile,
      watermarkIdLength: optionalKey(
        optionalRestJsonMember(AbWatermarkerIdLength),
      ),
      vmaskProfile: optionalKey(
        optionalRestJsonMember(AbWatermarkingVmaskProfile),
      ),
    }).annotate({ identifier: "CmafIngestAbWatermarkerIrdetoSettings" }),
  );

export type CmafIngestAbWatermarkerIrdetoSettings =
  typeof CmafIngestAbWatermarkerIrdetoSettings.Type;

export const MediaPackageV2AbWatermarkerIrdetoSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      additionalDestinationsAlternateDestinations: optionalKey(
        optionalRestJsonMember(Schema_Array(OutputLocationRef)),
      ),
      alternateDestination: OutputLocationRef,
      customProfile: optionalKey(
        optionalRestJsonMember(AbWatermarkingCustomProfile),
      ),
      license: optionalKey(optionalRestJsonMember(Schema_String)),
      operatorId: Schema_Number.check(Schema_isFinite()),
      polyPeriod: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      profile: AbWatermarkingProfile,
      watermarkIdLength: optionalKey(
        optionalRestJsonMember(AbWatermarkerIdLength),
      ),
      vmaskProfile: optionalKey(
        optionalRestJsonMember(AbWatermarkingVmaskProfile),
      ),
    }).annotate({ identifier: "MediaPackageV2AbWatermarkerIrdetoSettings" }),
  );

export type MediaPackageV2AbWatermarkerIrdetoSettings =
  typeof MediaPackageV2AbWatermarkerIrdetoSettings.Type;

export const MultiplexContainerSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    multiplexM2tsSettings: optionalKey(
      optionalRestJsonMember(MultiplexM2tsSettings),
    ),
  }).annotate({ identifier: "MultiplexContainerSettings" }),
);

export type MultiplexContainerSettings = typeof MultiplexContainerSettings.Type;

export const Scte35SegmentationDescriptor = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deliveryRestrictions: optionalKey(
        optionalRestJsonMember(Scte35DeliveryRestrictions),
      ),
      segmentNum: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      segmentationCancelIndicator: Scte35SegmentationCancelIndicator,
      segmentationDuration: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      segmentationEventId: Schema_Number.check(Schema_isFinite()),
      segmentationTypeId: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      segmentationUpid: optionalKey(optionalRestJsonMember(Schema_String)),
      segmentationUpidType: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      segmentsExpected: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      subSegmentNum: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      subSegmentsExpected: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "Scte35SegmentationDescriptor" }),
);

export type Scte35SegmentationDescriptor =
  typeof Scte35SegmentationDescriptor.Type;

export const M2tsSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    absentInputAudioBehavior: optionalKey(
      optionalRestJsonMember(M2tsAbsentInputAudioBehavior),
    ),
    arib: optionalKey(optionalRestJsonMember(M2tsArib)),
    aribCaptionsPid: optionalKey(optionalRestJsonMember(Schema_String)),
    aribCaptionsPidControl: optionalKey(
      optionalRestJsonMember(M2tsAribCaptionsPidControl),
    ),
    audioBufferModel: optionalKey(optionalRestJsonMember(M2tsAudioBufferModel)),
    audioFramesPerPes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    audioPids: optionalKey(optionalRestJsonMember(Schema_String)),
    audioStreamType: optionalKey(optionalRestJsonMember(M2tsAudioStreamType)),
    bitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    bufferModel: optionalKey(optionalRestJsonMember(M2tsBufferModel)),
    ccDescriptor: optionalKey(optionalRestJsonMember(M2tsCcDescriptor)),
    dvbNitSettings: optionalKey(optionalRestJsonMember(DvbNitSettings)),
    dvbSdtSettings: optionalKey(optionalRestJsonMember(DvbSdtSettings)),
    dvbSubPids: optionalKey(optionalRestJsonMember(Schema_String)),
    dvbTdtSettings: optionalKey(optionalRestJsonMember(DvbTdtSettings)),
    dvbTeletextPid: optionalKey(optionalRestJsonMember(Schema_String)),
    ebif: optionalKey(optionalRestJsonMember(M2tsEbifControl)),
    ebpAudioInterval: optionalKey(optionalRestJsonMember(M2tsAudioInterval)),
    ebpLookaheadMs: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ebpPlacement: optionalKey(optionalRestJsonMember(M2tsEbpPlacement)),
    ecmPid: optionalKey(optionalRestJsonMember(Schema_String)),
    esRateInPes: optionalKey(optionalRestJsonMember(M2tsEsRateInPes)),
    etvPlatformPid: optionalKey(optionalRestJsonMember(Schema_String)),
    etvSignalPid: optionalKey(optionalRestJsonMember(Schema_String)),
    fragmentTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    klv: optionalKey(optionalRestJsonMember(M2tsKlv)),
    klvDataPids: optionalKey(optionalRestJsonMember(Schema_String)),
    nielsenId3Behavior: optionalKey(
      optionalRestJsonMember(M2tsNielsenId3Behavior),
    ),
    nullPacketBitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    patInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    pcrControl: optionalKey(optionalRestJsonMember(M2tsPcrControl)),
    pcrPeriod: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    pcrPid: optionalKey(optionalRestJsonMember(Schema_String)),
    pmtInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    pmtPid: optionalKey(optionalRestJsonMember(Schema_String)),
    programNum: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    rateMode: optionalKey(optionalRestJsonMember(M2tsRateMode)),
    scte27Pids: optionalKey(optionalRestJsonMember(Schema_String)),
    scte35Control: optionalKey(optionalRestJsonMember(M2tsScte35Control)),
    scte35Pid: optionalKey(optionalRestJsonMember(Schema_String)),
    segmentationMarkers: optionalKey(
      optionalRestJsonMember(M2tsSegmentationMarkers),
    ),
    segmentationStyle: optionalKey(
      optionalRestJsonMember(M2tsSegmentationStyle),
    ),
    segmentationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    timedMetadataBehavior: optionalKey(
      optionalRestJsonMember(M2tsTimedMetadataBehavior),
    ),
    timedMetadataPid: optionalKey(optionalRestJsonMember(Schema_String)),
    transportStreamId: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    videoPid: optionalKey(optionalRestJsonMember(Schema_String)),
    scte35PrerollPullupMilliseconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "M2tsSettings" }),
);

export type M2tsSettings = typeof M2tsSettings.Type;

export const StandardHlsSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioRenditionSets: optionalKey(optionalRestJsonMember(Schema_String)),
    m3u8Settings: M3u8Settings,
  }).annotate({ identifier: "StandardHlsSettings" }),
);

export type StandardHlsSettings = typeof StandardHlsSettings.Type;

export const ListClustersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusters: optionalKey(
        optionalRestJsonMember(Schema_Array(DescribeClusterSummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListClustersResponseContent =
  typeof ListClustersResponseContent.Type;

export const ListNodesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    nodes: optionalKey(
      optionalRestJsonMember(Schema_Array(DescribeNodeSummary)),
    ),
  }),
);

export type ListNodesResponseContent = typeof ListNodesResponseContent.Type;

export const CreateMultiplexResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      multiplex: optionalKey(optionalRestJsonMember(Multiplex)),
    }),
);

export type CreateMultiplexResponseContent =
  typeof CreateMultiplexResponseContent.Type;

export const UpdateMultiplexResponseContent = CreateMultiplexResponseContent;

export type UpdateMultiplexResponseContent =
  typeof UpdateMultiplexResponseContent.Type;

export const ListOfferingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      offerings: optionalKey(optionalRestJsonMember(Schema_Array(Offering))),
    }),
);

export type ListOfferingsResponseContent =
  typeof ListOfferingsResponseContent.Type;

export const ListReservationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      reservations: optionalKey(
        optionalRestJsonMember(Schema_Array(Reservation)),
      ),
    }),
);

export type ListReservationsResponseContent =
  typeof ListReservationsResponseContent.Type;

export const PurchaseOfferingResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      reservation: optionalKey(optionalRestJsonMember(Reservation)),
    }),
);

export type PurchaseOfferingResponseContent =
  typeof PurchaseOfferingResponseContent.Type;

export const UpdateReservationResponseContent = PurchaseOfferingResponseContent;

export type UpdateReservationResponseContent =
  typeof UpdateReservationResponseContent.Type;

export const UpdateChannelClassRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channelClass: ChannelClass,
    ChannelId: Schema_String,
    destinations: optionalKey(
      optionalRestJsonMember(Schema_Array(OutputDestination)),
    ),
  }),
);

export type UpdateChannelClassRequest = typeof UpdateChannelClassRequest.Type;

export const CreateMultiplexProgramRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MultiplexId: Schema_String,
      multiplexProgramSettings: MultiplexProgramSettings,
      programName: Schema_String,
      requestId: Schema_String,
    }),
);

export type CreateMultiplexProgramRequest =
  typeof CreateMultiplexProgramRequest.Type;

export const DeleteMultiplexProgramResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      channelId: optionalKey(optionalRestJsonMember(Schema_String)),
      multiplexProgramSettings: optionalKey(
        optionalRestJsonMember(MultiplexProgramSettings),
      ),
      packetIdentifiersMap: optionalKey(
        optionalRestJsonMember(MultiplexProgramPacketIdentifiersMap),
      ),
      pipelineDetails: optionalKey(
        optionalRestJsonMember(Schema_Array(MultiplexProgramPipelineDetail)),
      ),
      programName: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DeleteMultiplexProgramResponseContent =
  typeof DeleteMultiplexProgramResponseContent.Type;

export const DescribeMultiplexProgramResponseContent =
  DeleteMultiplexProgramResponseContent;

export type DescribeMultiplexProgramResponseContent =
  typeof DescribeMultiplexProgramResponseContent.Type;

export const UpdateMultiplexProgramRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MultiplexId: Schema_String,
      multiplexProgramSettings: optionalKey(
        optionalRestJsonMember(MultiplexProgramSettings),
      ),
      ProgramName: Schema_String,
    }),
);

export type UpdateMultiplexProgramRequest =
  typeof UpdateMultiplexProgramRequest.Type;

export const MultiplexProgram = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channelId: optionalKey(optionalRestJsonMember(Schema_String)),
    multiplexProgramSettings: optionalKey(
      optionalRestJsonMember(MultiplexProgramSettings),
    ),
    packetIdentifiersMap: optionalKey(
      optionalRestJsonMember(MultiplexProgramPacketIdentifiersMap),
    ),
    pipelineDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(MultiplexProgramPipelineDetail)),
    ),
    programName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MultiplexProgram" }),
);

export type MultiplexProgram = typeof MultiplexProgram.Type;

export const CreateSignalMapResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      cloudWatchAlarmTemplateGroupIds: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      discoveryEntryPointArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      eventBridgeRuleTemplateGroupIds: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      failedMediaResourceMap: optionalKey(
        optionalRestJsonMember(FailedMediaResourceMap),
      ),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      lastDiscoveredAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastSuccessfulMonitorDeployment: optionalKey(
        optionalRestJsonMember(SuccessfulMonitorDeployment),
      ),
      mediaResourceMap: optionalKey(optionalRestJsonMember(MediaResourceMap)),
      modifiedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      monitorChangesPendingDeployment: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      monitorDeployment: optionalKey(optionalRestJsonMember(MonitorDeployment)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      status: optionalKey(optionalRestJsonMember(SignalMapStatus)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateSignalMapResponseContent =
  typeof CreateSignalMapResponseContent.Type;

export const GetSignalMapResponseContent = CreateSignalMapResponseContent;

export type GetSignalMapResponseContent =
  typeof GetSignalMapResponseContent.Type;

export const StartDeleteMonitorDeploymentResponseContent =
  CreateSignalMapResponseContent;

export type StartDeleteMonitorDeploymentResponseContent =
  typeof StartDeleteMonitorDeploymentResponseContent.Type;

export const StartMonitorDeploymentResponseContent =
  CreateSignalMapResponseContent;

export type StartMonitorDeploymentResponseContent =
  typeof StartMonitorDeploymentResponseContent.Type;

export const StartUpdateSignalMapResponseContent =
  CreateSignalMapResponseContent;

export type StartUpdateSignalMapResponseContent =
  typeof StartUpdateSignalMapResponseContent.Type;

export const DescribeInputDeviceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      connectionState: optionalKey(
        optionalRestJsonMember(InputDeviceConnectionState),
      ),
      deviceSettingsSyncState: optionalKey(
        optionalRestJsonMember(DeviceSettingsSyncState),
      ),
      deviceUpdateStatus: optionalKey(
        optionalRestJsonMember(DeviceUpdateStatus),
      ),
      hdDeviceSettings: optionalKey(
        optionalRestJsonMember(InputDeviceHdSettings),
      ),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      macAddress: optionalKey(optionalRestJsonMember(Schema_String)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      networkSettings: optionalKey(
        optionalRestJsonMember(InputDeviceNetworkSettings),
      ),
      serialNumber: optionalKey(optionalRestJsonMember(Schema_String)),
      type: optionalKey(optionalRestJsonMember(InputDeviceType)),
      uhdDeviceSettings: optionalKey(
        optionalRestJsonMember(InputDeviceUhdSettings),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
      availabilityZone: optionalKey(optionalRestJsonMember(Schema_String)),
      medialiveInputArns: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      outputType: optionalKey(optionalRestJsonMember(InputDeviceOutputType)),
    }),
  );

export type DescribeInputDeviceResponseContent =
  typeof DescribeInputDeviceResponseContent.Type;

export const UpdateInputDeviceResponseContent =
  DescribeInputDeviceResponseContent;

export type UpdateInputDeviceResponseContent =
  typeof UpdateInputDeviceResponseContent.Type;

export const InputDeviceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    connectionState: optionalKey(
      optionalRestJsonMember(InputDeviceConnectionState),
    ),
    deviceSettingsSyncState: optionalKey(
      optionalRestJsonMember(DeviceSettingsSyncState),
    ),
    deviceUpdateStatus: optionalKey(optionalRestJsonMember(DeviceUpdateStatus)),
    hdDeviceSettings: optionalKey(
      optionalRestJsonMember(InputDeviceHdSettings),
    ),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    macAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    networkSettings: optionalKey(
      optionalRestJsonMember(InputDeviceNetworkSettings),
    ),
    serialNumber: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(InputDeviceType)),
    uhdDeviceSettings: optionalKey(
      optionalRestJsonMember(InputDeviceUhdSettings),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    availabilityZone: optionalKey(optionalRestJsonMember(Schema_String)),
    medialiveInputArns: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    outputType: optionalKey(optionalRestJsonMember(InputDeviceOutputType)),
  }).annotate({ identifier: "InputDeviceSummary" }),
);

export type InputDeviceSummary = typeof InputDeviceSummary.Type;

export const DescribeThumbnailsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      thumbnailDetails: optionalKey(
        optionalRestJsonMember(Schema_Array(ThumbnailDetail)),
      ),
    }),
  );

export type DescribeThumbnailsResponseContent =
  typeof DescribeThumbnailsResponseContent.Type;

export const UpdateInputDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    hdDeviceSettings: optionalKey(
      optionalRestJsonMember(InputDeviceConfigurableSettings),
    ),
    InputDeviceId: Schema_String,
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    uhdDeviceSettings: optionalKey(
      optionalRestJsonMember(InputDeviceConfigurableSettings),
    ),
    availabilityZone: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateInputDeviceRequest = typeof UpdateInputDeviceRequest.Type;

export const SrtSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    srtCallerSources: optionalKey(
      optionalRestJsonMember(Schema_Array(SrtCallerSourceRequest)),
    ),
    srtListenerSettings: optionalKey(
      optionalRestJsonMember(SrtListenerSettingsRequest),
    ),
  }).annotate({ identifier: "SrtSettingsRequest" }),
);

export type SrtSettingsRequest = typeof SrtSettingsRequest.Type;

export const SrtSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    srtCallerSources: optionalKey(
      optionalRestJsonMember(Schema_Array(SrtCallerSource)),
    ),
    srtListenerSettings: optionalKey(
      optionalRestJsonMember(SrtListenerSettings),
    ),
  }).annotate({ identifier: "SrtSettings" }),
);

export type SrtSettings = typeof SrtSettings.Type;

export const Smpte2110ReceiverGroupSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      smpte2110ReceiverGroups: optionalKey(
        optionalRestJsonMember(Schema_Array(Smpte2110ReceiverGroup)),
      ),
    }).annotate({ identifier: "Smpte2110ReceiverGroupSettings" }),
);

export type Smpte2110ReceiverGroupSettings =
  typeof Smpte2110ReceiverGroupSettings.Type;

export const AudioPreMixerSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioNormalizationSettings: optionalKey(
      optionalRestJsonMember(AudioNormalizationSettings),
    ),
    channels: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    gainDb: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    remixSettings: optionalKey(optionalRestJsonMember(RemixSettings)),
  }).annotate({ identifier: "AudioPreMixerSettings" }),
);

export type AudioPreMixerSettings = typeof AudioPreMixerSettings.Type;

export const AvailConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availSettings: optionalKey(optionalRestJsonMember(AvailSettings)),
    scte35SegmentationScope: optionalKey(
      optionalRestJsonMember(Scte35SegmentationScope),
    ),
  }).annotate({ identifier: "AvailConfiguration" }),
);

export type AvailConfiguration = typeof AvailConfiguration.Type;

export const CaptionDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessibility: optionalKey(optionalRestJsonMember(AccessibilityType)),
    captionSelectorName: Schema_String,
    destinationSettings: optionalKey(
      optionalRestJsonMember(CaptionDestinationSettings),
    ),
    languageCode: optionalKey(optionalRestJsonMember(Schema_String)),
    languageDescription: optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_String,
    captionDashRoles: optionalKey(
      optionalRestJsonMember(Schema_Array(DashRoleCaption)),
    ),
    dvbDashAccessibility: optionalKey(
      optionalRestJsonMember(DvbDashAccessibility),
    ),
  }).annotate({ identifier: "CaptionDescription" }),
);

export type CaptionDescription = typeof CaptionDescription.Type;

export const GlobalConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    initialAudioGain: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    inputEndAction: optionalKey(
      optionalRestJsonMember(GlobalConfigurationInputEndAction),
    ),
    inputLossBehavior: optionalKey(optionalRestJsonMember(InputLossBehavior)),
    outputLockingMode: optionalKey(
      optionalRestJsonMember(GlobalConfigurationOutputLockingMode),
    ),
    outputTimingSource: optionalKey(
      optionalRestJsonMember(GlobalConfigurationOutputTimingSource),
    ),
    supportLowFramerateInputs: optionalKey(
      optionalRestJsonMember(GlobalConfigurationLowFramerateInputs),
    ),
    outputLockingSettings: optionalKey(
      optionalRestJsonMember(OutputLockingSettings),
    ),
  }).annotate({ identifier: "GlobalConfiguration" }),
);

export type GlobalConfiguration = typeof GlobalConfiguration.Type;

export const AutomaticInputFailoverSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      errorClearTimeMsec: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      failoverConditions: optionalKey(
        optionalRestJsonMember(Schema_Array(FailoverCondition)),
      ),
      inputPreference: optionalKey(optionalRestJsonMember(InputPreference)),
      secondaryInputId: Schema_String,
    }).annotate({ identifier: "AutomaticInputFailoverSettings" }),
);

export type AutomaticInputFailoverSettings =
  typeof AutomaticInputFailoverSettings.Type;

export const AudioWatermarkSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nielsenWatermarksSettings: optionalKey(
      optionalRestJsonMember(NielsenWatermarksSettings),
    ),
  }).annotate({ identifier: "AudioWatermarkSettings" }),
);

export type AudioWatermarkSettings = typeof AudioWatermarkSettings.Type;

export const CaptionSelector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    languageCode: optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_String,
    selectorSettings: optionalKey(
      optionalRestJsonMember(CaptionSelectorSettings),
    ),
  }).annotate({ identifier: "CaptionSelector" }),
);

export type CaptionSelector = typeof CaptionSelector.Type;

export const InputPrepareScheduleActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      inputAttachmentNameReference: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      inputClippingSettings: optionalKey(
        optionalRestJsonMember(InputClippingSettings),
      ),
      urlPath: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    }).annotate({ identifier: "InputPrepareScheduleActionSettings" }),
  );

export type InputPrepareScheduleActionSettings =
  typeof InputPrepareScheduleActionSettings.Type;

export const InputSwitchScheduleActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      inputAttachmentNameReference: Schema_String,
      inputClippingSettings: optionalKey(
        optionalRestJsonMember(InputClippingSettings),
      ),
      urlPath: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    }).annotate({ identifier: "InputSwitchScheduleActionSettings" }),
  );

export type InputSwitchScheduleActionSettings =
  typeof InputSwitchScheduleActionSettings.Type;

export const ArchiveGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    archiveCdnSettings: optionalKey(optionalRestJsonMember(ArchiveCdnSettings)),
    destination: OutputLocationRef,
    rolloverInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ArchiveGroupSettings" }),
);

export type ArchiveGroupSettings = typeof ArchiveGroupSettings.Type;

export const FrameCaptureGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destination: OutputLocationRef,
    frameCaptureCdnSettings: optionalKey(
      optionalRestJsonMember(FrameCaptureCdnSettings),
    ),
  }).annotate({ identifier: "FrameCaptureGroupSettings" }),
);

export type FrameCaptureGroupSettings = typeof FrameCaptureGroupSettings.Type;

export const HlsGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adMarkers: optionalKey(optionalRestJsonMember(Schema_Array(HlsAdMarkers))),
    baseUrlContent: optionalKey(optionalRestJsonMember(Schema_String)),
    baseUrlContent1: optionalKey(optionalRestJsonMember(Schema_String)),
    baseUrlManifest: optionalKey(optionalRestJsonMember(Schema_String)),
    baseUrlManifest1: optionalKey(optionalRestJsonMember(Schema_String)),
    captionLanguageMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(CaptionLanguageMapping)),
    ),
    captionLanguageSetting: optionalKey(
      optionalRestJsonMember(HlsCaptionLanguageSetting),
    ),
    clientCache: optionalKey(optionalRestJsonMember(HlsClientCache)),
    codecSpecification: optionalKey(
      optionalRestJsonMember(HlsCodecSpecification),
    ),
    constantIv: optionalKey(optionalRestJsonMember(Schema_String)),
    destination: OutputLocationRef,
    directoryStructure: optionalKey(
      optionalRestJsonMember(HlsDirectoryStructure),
    ),
    discontinuityTags: optionalKey(
      optionalRestJsonMember(HlsDiscontinuityTags),
    ),
    encryptionType: optionalKey(optionalRestJsonMember(HlsEncryptionType)),
    hlsCdnSettings: optionalKey(optionalRestJsonMember(HlsCdnSettings)),
    hlsId3SegmentTagging: optionalKey(
      optionalRestJsonMember(HlsId3SegmentTaggingState),
    ),
    iFrameOnlyPlaylists: optionalKey(
      optionalRestJsonMember(IFrameOnlyPlaylistType),
    ),
    incompleteSegmentBehavior: optionalKey(
      optionalRestJsonMember(HlsIncompleteSegmentBehavior),
    ),
    indexNSegments: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    inputLossAction: optionalKey(
      optionalRestJsonMember(InputLossActionForHlsOut),
    ),
    ivInManifest: optionalKey(optionalRestJsonMember(HlsIvInManifest)),
    ivSource: optionalKey(optionalRestJsonMember(HlsIvSource)),
    keepSegments: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    keyFormat: optionalKey(optionalRestJsonMember(Schema_String)),
    keyFormatVersions: optionalKey(optionalRestJsonMember(Schema_String)),
    keyProviderSettings: optionalKey(
      optionalRestJsonMember(KeyProviderSettings),
    ),
    manifestCompression: optionalKey(
      optionalRestJsonMember(HlsManifestCompression),
    ),
    manifestDurationFormat: optionalKey(
      optionalRestJsonMember(HlsManifestDurationFormat),
    ),
    minSegmentLength: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    mode: optionalKey(optionalRestJsonMember(HlsMode)),
    outputSelection: optionalKey(optionalRestJsonMember(HlsOutputSelection)),
    programDateTime: optionalKey(optionalRestJsonMember(HlsProgramDateTime)),
    programDateTimeClock: optionalKey(
      optionalRestJsonMember(HlsProgramDateTimeClock),
    ),
    programDateTimePeriod: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    redundantManifest: optionalKey(
      optionalRestJsonMember(HlsRedundantManifest),
    ),
    segmentLength: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    segmentationMode: optionalKey(optionalRestJsonMember(HlsSegmentationMode)),
    segmentsPerSubdirectory: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    streamInfResolution: optionalKey(
      optionalRestJsonMember(HlsStreamInfResolution),
    ),
    timedMetadataId3Frame: optionalKey(
      optionalRestJsonMember(HlsTimedMetadataId3Frame),
    ),
    timedMetadataId3Period: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    timestampDeltaMilliseconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    tsFileMode: optionalKey(optionalRestJsonMember(HlsTsFileMode)),
  }).annotate({ identifier: "HlsGroupSettings" }),
);

export type HlsGroupSettings = typeof HlsGroupSettings.Type;

export const Mpeg2Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adaptiveQuantization: optionalKey(
      optionalRestJsonMember(Mpeg2AdaptiveQuantization),
    ),
    afdSignaling: optionalKey(optionalRestJsonMember(AfdSignaling)),
    colorMetadata: optionalKey(optionalRestJsonMember(Mpeg2ColorMetadata)),
    colorSpace: optionalKey(optionalRestJsonMember(Mpeg2ColorSpace)),
    displayAspectRatio: optionalKey(optionalRestJsonMember(Mpeg2DisplayRatio)),
    filterSettings: optionalKey(optionalRestJsonMember(Mpeg2FilterSettings)),
    fixedAfd: optionalKey(optionalRestJsonMember(FixedAfd)),
    framerateDenominator: Schema_Number.check(Schema_isFinite()),
    framerateNumerator: Schema_Number.check(Schema_isFinite()),
    gopClosedCadence: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    gopNumBFrames: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    gopSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    gopSizeUnits: optionalKey(optionalRestJsonMember(Mpeg2GopSizeUnits)),
    scanType: optionalKey(optionalRestJsonMember(Mpeg2ScanType)),
    subgopLength: optionalKey(optionalRestJsonMember(Mpeg2SubGopLength)),
    timecodeInsertion: optionalKey(
      optionalRestJsonMember(Mpeg2TimecodeInsertionBehavior),
    ),
    timecodeBurninSettings: optionalKey(
      optionalRestJsonMember(TimecodeBurninSettings),
    ),
  }).annotate({ identifier: "Mpeg2Settings" }),
);

export type Mpeg2Settings = typeof Mpeg2Settings.Type;

export const H264Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adaptiveQuantization: optionalKey(
      optionalRestJsonMember(H264AdaptiveQuantization),
    ),
    afdSignaling: optionalKey(optionalRestJsonMember(AfdSignaling)),
    bitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    bufFillPct: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    bufSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    colorMetadata: optionalKey(optionalRestJsonMember(H264ColorMetadata)),
    colorSpaceSettings: optionalKey(
      optionalRestJsonMember(H264ColorSpaceSettings),
    ),
    entropyEncoding: optionalKey(optionalRestJsonMember(H264EntropyEncoding)),
    filterSettings: optionalKey(optionalRestJsonMember(H264FilterSettings)),
    fixedAfd: optionalKey(optionalRestJsonMember(FixedAfd)),
    flickerAq: optionalKey(optionalRestJsonMember(H264FlickerAq)),
    forceFieldPictures: optionalKey(
      optionalRestJsonMember(H264ForceFieldPictures),
    ),
    framerateControl: optionalKey(optionalRestJsonMember(H264FramerateControl)),
    framerateDenominator: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    framerateNumerator: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    gopBReference: optionalKey(optionalRestJsonMember(H264GopBReference)),
    gopClosedCadence: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    gopNumBFrames: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    gopSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    gopSizeUnits: optionalKey(optionalRestJsonMember(H264GopSizeUnits)),
    level: optionalKey(optionalRestJsonMember(H264Level)),
    lookAheadRateControl: optionalKey(
      optionalRestJsonMember(H264LookAheadRateControl),
    ),
    maxBitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    minIInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numRefFrames: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    parControl: optionalKey(optionalRestJsonMember(H264ParControl)),
    parDenominator: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    parNumerator: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    profile: optionalKey(optionalRestJsonMember(H264Profile)),
    qualityLevel: optionalKey(optionalRestJsonMember(H264QualityLevel)),
    qvbrQualityLevel: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    rateControlMode: optionalKey(optionalRestJsonMember(H264RateControlMode)),
    scanType: optionalKey(optionalRestJsonMember(H264ScanType)),
    sceneChangeDetect: optionalKey(
      optionalRestJsonMember(H264SceneChangeDetect),
    ),
    slices: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    softness: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    spatialAq: optionalKey(optionalRestJsonMember(H264SpatialAq)),
    subgopLength: optionalKey(optionalRestJsonMember(H264SubGopLength)),
    syntax: optionalKey(optionalRestJsonMember(H264Syntax)),
    temporalAq: optionalKey(optionalRestJsonMember(H264TemporalAq)),
    timecodeInsertion: optionalKey(
      optionalRestJsonMember(H264TimecodeInsertionBehavior),
    ),
    timecodeBurninSettings: optionalKey(
      optionalRestJsonMember(TimecodeBurninSettings),
    ),
    minQp: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    minBitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    allowExplicitWeightedPrediction: optionalKey(
      optionalRestJsonMember(H264AllowExplicitWeightedPrediction),
    ),
  }).annotate({ identifier: "H264Settings" }),
);

export type H264Settings = typeof H264Settings.Type;

export const H265Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adaptiveQuantization: optionalKey(
      optionalRestJsonMember(H265AdaptiveQuantization),
    ),
    afdSignaling: optionalKey(optionalRestJsonMember(AfdSignaling)),
    alternativeTransferFunction: optionalKey(
      optionalRestJsonMember(H265AlternativeTransferFunction),
    ),
    bitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    bufSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    colorMetadata: optionalKey(optionalRestJsonMember(H265ColorMetadata)),
    colorSpaceSettings: optionalKey(
      optionalRestJsonMember(H265ColorSpaceSettings),
    ),
    filterSettings: optionalKey(optionalRestJsonMember(H265FilterSettings)),
    fixedAfd: optionalKey(optionalRestJsonMember(FixedAfd)),
    flickerAq: optionalKey(optionalRestJsonMember(H265FlickerAq)),
    framerateDenominator: Schema_Number.check(Schema_isFinite()),
    framerateNumerator: Schema_Number.check(Schema_isFinite()),
    gopClosedCadence: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    gopSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    gopSizeUnits: optionalKey(optionalRestJsonMember(H265GopSizeUnits)),
    level: optionalKey(optionalRestJsonMember(H265Level)),
    lookAheadRateControl: optionalKey(
      optionalRestJsonMember(H265LookAheadRateControl),
    ),
    maxBitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    minIInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    parDenominator: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    parNumerator: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    profile: optionalKey(optionalRestJsonMember(H265Profile)),
    qvbrQualityLevel: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    rateControlMode: optionalKey(optionalRestJsonMember(H265RateControlMode)),
    scanType: optionalKey(optionalRestJsonMember(H265ScanType)),
    sceneChangeDetect: optionalKey(
      optionalRestJsonMember(H265SceneChangeDetect),
    ),
    slices: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    tier: optionalKey(optionalRestJsonMember(H265Tier)),
    timecodeInsertion: optionalKey(
      optionalRestJsonMember(H265TimecodeInsertionBehavior),
    ),
    timecodeBurninSettings: optionalKey(
      optionalRestJsonMember(TimecodeBurninSettings),
    ),
    mvOverPictureBoundaries: optionalKey(
      optionalRestJsonMember(H265MvOverPictureBoundaries),
    ),
    mvTemporalPredictor: optionalKey(
      optionalRestJsonMember(H265MvTemporalPredictor),
    ),
    tileHeight: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    tilePadding: optionalKey(optionalRestJsonMember(H265TilePadding)),
    tileWidth: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    treeblockSize: optionalKey(optionalRestJsonMember(H265TreeblockSize)),
    minQp: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    deblocking: optionalKey(optionalRestJsonMember(H265Deblocking)),
    gopBReference: optionalKey(optionalRestJsonMember(H265GopBReference)),
    gopNumBFrames: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    minBitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    subgopLength: optionalKey(optionalRestJsonMember(H265SubGopLength)),
  }).annotate({ identifier: "H265Settings" }),
);

export type H265Settings = typeof H265Settings.Type;

export const Av1Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    afdSignaling: optionalKey(optionalRestJsonMember(AfdSignaling)),
    bufSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    colorSpaceSettings: optionalKey(
      optionalRestJsonMember(Av1ColorSpaceSettings),
    ),
    fixedAfd: optionalKey(optionalRestJsonMember(FixedAfd)),
    framerateDenominator: Schema_Number.check(Schema_isFinite()),
    framerateNumerator: Schema_Number.check(Schema_isFinite()),
    gopSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    gopSizeUnits: optionalKey(optionalRestJsonMember(Av1GopSizeUnits)),
    level: optionalKey(optionalRestJsonMember(Av1Level)),
    lookAheadRateControl: optionalKey(
      optionalRestJsonMember(Av1LookAheadRateControl),
    ),
    maxBitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    minIInterval: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    parDenominator: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    parNumerator: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    qvbrQualityLevel: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sceneChangeDetect: optionalKey(
      optionalRestJsonMember(Av1SceneChangeDetect),
    ),
    timecodeBurninSettings: optionalKey(
      optionalRestJsonMember(TimecodeBurninSettings),
    ),
    bitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    rateControlMode: optionalKey(optionalRestJsonMember(Av1RateControlMode)),
    minBitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    spatialAq: optionalKey(optionalRestJsonMember(Av1SpatialAq)),
    temporalAq: optionalKey(optionalRestJsonMember(Av1TemporalAq)),
    timecodeInsertion: optionalKey(
      optionalRestJsonMember(Av1TimecodeInsertionBehavior),
    ),
    bitDepth: optionalKey(optionalRestJsonMember(Av1BitDepth)),
    filterSettings: optionalKey(optionalRestJsonMember(Av1FilterSettings)),
  }).annotate({ identifier: "Av1Settings" }),
);

export type Av1Settings = typeof Av1Settings.Type;

export const CmafIngestWatermarkingSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      cmafIngestAbWatermarkerIrdetoSettings: optionalKey(
        optionalRestJsonMember(CmafIngestAbWatermarkerIrdetoSettings),
      ),
    }).annotate({ identifier: "CmafIngestWatermarkingSettings" }),
);

export type CmafIngestWatermarkingSettings =
  typeof CmafIngestWatermarkingSettings.Type;

export const MediaPackageV2WatermarkingSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      mediaPackageV2AbWatermarkerIrdetoSettings: optionalKey(
        optionalRestJsonMember(MediaPackageV2AbWatermarkerIrdetoSettings),
      ),
    }).annotate({ identifier: "MediaPackageV2WatermarkingSettings" }),
  );

export type MediaPackageV2WatermarkingSettings =
  typeof MediaPackageV2WatermarkingSettings.Type;

export const MultiplexOutputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destination: OutputLocationRef,
    containerSettings: optionalKey(
      optionalRestJsonMember(MultiplexContainerSettings),
    ),
  }).annotate({ identifier: "MultiplexOutputSettings" }),
);

export type MultiplexOutputSettings = typeof MultiplexOutputSettings.Type;

export const Scte35DescriptorSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    segmentationDescriptorScte35DescriptorSettings:
      Scte35SegmentationDescriptor,
  }).annotate({ identifier: "Scte35DescriptorSettings" }),
);

export type Scte35DescriptorSettings = typeof Scte35DescriptorSettings.Type;

export const ArchiveContainerSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    m2tsSettings: optionalKey(optionalRestJsonMember(M2tsSettings)),
    rawSettings: optionalKey(optionalRestJsonMember(RawSettings)),
  }).annotate({ identifier: "ArchiveContainerSettings" }),
);

export type ArchiveContainerSettings = typeof ArchiveContainerSettings.Type;

export const UdpContainerSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    m2tsSettings: optionalKey(optionalRestJsonMember(M2tsSettings)),
  }).annotate({ identifier: "UdpContainerSettings" }),
);

export type UdpContainerSettings = typeof UdpContainerSettings.Type;

export const MediaConnectRouterContainerSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      m2tsSettings: optionalKey(optionalRestJsonMember(M2tsSettings)),
    }).annotate({ identifier: "MediaConnectRouterContainerSettings" }),
  );

export type MediaConnectRouterContainerSettings =
  typeof MediaConnectRouterContainerSettings.Type;

export const HlsSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioOnlyHlsSettings: optionalKey(
      optionalRestJsonMember(AudioOnlyHlsSettings),
    ),
    fmp4HlsSettings: optionalKey(optionalRestJsonMember(Fmp4HlsSettings)),
    frameCaptureHlsSettings: optionalKey(
      optionalRestJsonMember(FrameCaptureHlsSettings),
    ),
    standardHlsSettings: optionalKey(
      optionalRestJsonMember(StandardHlsSettings),
    ),
  }).annotate({ identifier: "HlsSettings" }),
);

export type HlsSettings = typeof HlsSettings.Type;

export const CreateMultiplexProgramResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      multiplexProgram: optionalKey(optionalRestJsonMember(MultiplexProgram)),
    }),
  );

export type CreateMultiplexProgramResponseContent =
  typeof CreateMultiplexProgramResponseContent.Type;

export const UpdateMultiplexProgramResponseContent =
  CreateMultiplexProgramResponseContent;

export type UpdateMultiplexProgramResponseContent =
  typeof UpdateMultiplexProgramResponseContent.Type;

export const ListInputDevicesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      inputDevices: optionalKey(
        optionalRestJsonMember(Schema_Array(InputDeviceSummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListInputDevicesResponseContent =
  typeof ListInputDevicesResponseContent.Type;

export const CreateInputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinations: optionalKey(
      optionalRestJsonMember(Schema_Array(InputDestinationRequest)),
    ),
    inputDevices: optionalKey(
      optionalRestJsonMember(Schema_Array(InputDeviceSettings)),
    ),
    inputSecurityGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    mediaConnectFlows: optionalKey(
      optionalRestJsonMember(Schema_Array(MediaConnectFlowRequest)),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    requestId: optionalKey(optionalRestJsonMember(Schema_String)),
    roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    sources: optionalKey(
      optionalRestJsonMember(Schema_Array(InputSourceRequest)),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    type: optionalKey(optionalRestJsonMember(InputType)),
    vpc: optionalKey(optionalRestJsonMember(InputVpcRequest)),
    srtSettings: optionalKey(optionalRestJsonMember(SrtSettingsRequest)),
    inputNetworkLocation: optionalKey(
      optionalRestJsonMember(InputNetworkLocation),
    ),
    multicastSettings: optionalKey(
      optionalRestJsonMember(MulticastSettingsCreateRequest),
    ),
    smpte2110ReceiverGroupSettings: optionalKey(
      optionalRestJsonMember(Smpte2110ReceiverGroupSettings),
    ),
    sdiSources: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    routerSettings: optionalKey(optionalRestJsonMember(RouterSettings)),
  }),
);

export type CreateInputRequest = typeof CreateInputRequest.Type;

export const DescribeInputResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      attachedChannels: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      destinations: optionalKey(
        optionalRestJsonMember(Schema_Array(InputDestination)),
      ),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      inputClass: optionalKey(optionalRestJsonMember(InputClass)),
      inputDevices: optionalKey(
        optionalRestJsonMember(Schema_Array(InputDeviceSettings)),
      ),
      inputPartnerIds: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      inputSourceType: optionalKey(optionalRestJsonMember(InputSourceType)),
      mediaConnectFlows: optionalKey(
        optionalRestJsonMember(Schema_Array(MediaConnectFlow)),
      ),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
      securityGroups: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      sources: optionalKey(optionalRestJsonMember(Schema_Array(InputSource))),
      state: optionalKey(optionalRestJsonMember(InputState)),
      tags: optionalKey(optionalRestJsonMember(Tags)),
      type: optionalKey(optionalRestJsonMember(InputType)),
      srtSettings: optionalKey(optionalRestJsonMember(SrtSettings)),
      inputNetworkLocation: optionalKey(
        optionalRestJsonMember(InputNetworkLocation),
      ),
      multicastSettings: optionalKey(optionalRestJsonMember(MulticastSettings)),
      smpte2110ReceiverGroupSettings: optionalKey(
        optionalRestJsonMember(Smpte2110ReceiverGroupSettings),
      ),
      sdiSources: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      routerSettings: optionalKey(optionalRestJsonMember(RouterInputSettings)),
    }),
);

export type DescribeInputResponseContent =
  typeof DescribeInputResponseContent.Type;

export const UpdateInputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinations: optionalKey(
      optionalRestJsonMember(Schema_Array(InputDestinationRequest)),
    ),
    inputDevices: optionalKey(
      optionalRestJsonMember(Schema_Array(InputDeviceRequest)),
    ),
    InputId: Schema_String,
    inputSecurityGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    mediaConnectFlows: optionalKey(
      optionalRestJsonMember(Schema_Array(MediaConnectFlowRequest)),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    sources: optionalKey(
      optionalRestJsonMember(Schema_Array(InputSourceRequest)),
    ),
    srtSettings: optionalKey(optionalRestJsonMember(SrtSettingsRequest)),
    multicastSettings: optionalKey(
      optionalRestJsonMember(MulticastSettingsUpdateRequest),
    ),
    smpte2110ReceiverGroupSettings: optionalKey(
      optionalRestJsonMember(Smpte2110ReceiverGroupSettings),
    ),
    sdiSources: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    specialRouterSettings: optionalKey(
      optionalRestJsonMember(SpecialRouterSettings),
    ),
  }),
);

export type UpdateInputRequest = typeof UpdateInputRequest.Type;

export const Input = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    attachedChannels: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    destinations: optionalKey(
      optionalRestJsonMember(Schema_Array(InputDestination)),
    ),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    inputClass: optionalKey(optionalRestJsonMember(InputClass)),
    inputDevices: optionalKey(
      optionalRestJsonMember(Schema_Array(InputDeviceSettings)),
    ),
    inputPartnerIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    inputSourceType: optionalKey(optionalRestJsonMember(InputSourceType)),
    mediaConnectFlows: optionalKey(
      optionalRestJsonMember(Schema_Array(MediaConnectFlow)),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    securityGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    sources: optionalKey(optionalRestJsonMember(Schema_Array(InputSource))),
    state: optionalKey(optionalRestJsonMember(InputState)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    type: optionalKey(optionalRestJsonMember(InputType)),
    srtSettings: optionalKey(optionalRestJsonMember(SrtSettings)),
    inputNetworkLocation: optionalKey(
      optionalRestJsonMember(InputNetworkLocation),
    ),
    multicastSettings: optionalKey(optionalRestJsonMember(MulticastSettings)),
    smpte2110ReceiverGroupSettings: optionalKey(
      optionalRestJsonMember(Smpte2110ReceiverGroupSettings),
    ),
    sdiSources: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    routerSettings: optionalKey(optionalRestJsonMember(RouterInputSettings)),
  }).annotate({ identifier: "Input" }),
);

export type Input = typeof Input.Type;

export const AudioPid = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dolbyEDecode: optionalKey(optionalRestJsonMember(AudioDolbyEDecode)),
    pid: Schema_Number.check(Schema_isFinite()),
    premixSettings: optionalKey(optionalRestJsonMember(AudioPreMixerSettings)),
  }).annotate({ identifier: "AudioPid" }),
);

export type AudioPid = typeof AudioPid.Type;

export const AudioTrack = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    track: Schema_Number.check(Schema_isFinite()),
    premixSettings: optionalKey(optionalRestJsonMember(AudioPreMixerSettings)),
  }).annotate({ identifier: "AudioTrack" }),
);

export type AudioTrack = typeof AudioTrack.Type;

export const AudioDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioNormalizationSettings: optionalKey(
      optionalRestJsonMember(AudioNormalizationSettings),
    ),
    audioSelectorName: Schema_String,
    audioType: optionalKey(optionalRestJsonMember(AudioType)),
    audioTypeControl: optionalKey(
      optionalRestJsonMember(AudioDescriptionAudioTypeControl),
    ),
    audioWatermarkingSettings: optionalKey(
      optionalRestJsonMember(AudioWatermarkSettings),
    ),
    codecSettings: optionalKey(optionalRestJsonMember(AudioCodecSettings)),
    languageCode: optionalKey(optionalRestJsonMember(Schema_String)),
    languageCodeControl: optionalKey(
      optionalRestJsonMember(AudioDescriptionLanguageCodeControl),
    ),
    name: Schema_String,
    remixSettings: optionalKey(optionalRestJsonMember(RemixSettings)),
    streamName: optionalKey(optionalRestJsonMember(Schema_String)),
    audioDashRoles: optionalKey(
      optionalRestJsonMember(Schema_Array(DashRoleAudio)),
    ),
    dvbDashAccessibility: optionalKey(
      optionalRestJsonMember(DvbDashAccessibility),
    ),
    aribDynamicAudioTrack: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AudioDescription" }),
);

export type AudioDescription = typeof AudioDescription.Type;

export const VideoCodecSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    frameCaptureSettings: optionalKey(
      optionalRestJsonMember(FrameCaptureSettings),
    ),
    h264Settings: optionalKey(optionalRestJsonMember(H264Settings)),
    h265Settings: optionalKey(optionalRestJsonMember(H265Settings)),
    mpeg2Settings: optionalKey(optionalRestJsonMember(Mpeg2Settings)),
    av1Settings: optionalKey(optionalRestJsonMember(Av1Settings)),
  }).annotate({ identifier: "VideoCodecSettings" }),
);

export type VideoCodecSettings = typeof VideoCodecSettings.Type;

export const CmafIngestGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destination: OutputLocationRef,
    nielsenId3Behavior: optionalKey(
      optionalRestJsonMember(CmafNielsenId3Behavior),
    ),
    scte35Type: optionalKey(optionalRestJsonMember(Scte35Type)),
    segmentLength: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    segmentLengthUnits: optionalKey(
      optionalRestJsonMember(CmafIngestSegmentLengthUnits),
    ),
    sendDelayMs: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    klvBehavior: optionalKey(optionalRestJsonMember(CmafKLVBehavior)),
    klvNameModifier: optionalKey(optionalRestJsonMember(Schema_String)),
    nielsenId3NameModifier: optionalKey(optionalRestJsonMember(Schema_String)),
    scte35NameModifier: optionalKey(optionalRestJsonMember(Schema_String)),
    id3Behavior: optionalKey(optionalRestJsonMember(CmafId3Behavior)),
    id3NameModifier: optionalKey(optionalRestJsonMember(Schema_String)),
    captionLanguageMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(CmafIngestCaptionLanguageMapping)),
    ),
    timedMetadataId3Frame: optionalKey(
      optionalRestJsonMember(CmafTimedMetadataId3Frame),
    ),
    timedMetadataId3Period: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    timedMetadataPassthrough: optionalKey(
      optionalRestJsonMember(CmafTimedMetadataPassthrough),
    ),
    additionalDestinations: optionalKey(
      optionalRestJsonMember(Schema_Array(AdditionalDestinations)),
    ),
    watermarkingSettings: optionalKey(
      optionalRestJsonMember(CmafIngestWatermarkingSettings),
    ),
  }).annotate({ identifier: "CmafIngestGroupSettings" }),
);

export type CmafIngestGroupSettings = typeof CmafIngestGroupSettings.Type;

export const MediaPackageV2GroupSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      captionLanguageMappings: optionalKey(
        optionalRestJsonMember(Schema_Array(CaptionLanguageMapping)),
      ),
      id3Behavior: optionalKey(optionalRestJsonMember(CmafId3Behavior)),
      klvBehavior: optionalKey(optionalRestJsonMember(CmafKLVBehavior)),
      nielsenId3Behavior: optionalKey(
        optionalRestJsonMember(CmafNielsenId3Behavior),
      ),
      scte35Type: optionalKey(optionalRestJsonMember(Scte35Type)),
      segmentLength: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      segmentLengthUnits: optionalKey(
        optionalRestJsonMember(CmafIngestSegmentLengthUnits),
      ),
      timedMetadataId3Frame: optionalKey(
        optionalRestJsonMember(CmafTimedMetadataId3Frame),
      ),
      timedMetadataId3Period: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      timedMetadataPassthrough: optionalKey(
        optionalRestJsonMember(CmafTimedMetadataPassthrough),
      ),
      additionalDestinations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MediaPackageAdditionalDestinations),
        ),
      ),
      watermarkingSettings: optionalKey(
        optionalRestJsonMember(MediaPackageV2WatermarkingSettings),
      ),
      captionLanguageSetting: optionalKey(
        optionalRestJsonMember(MediaPackageV2CaptionLanguageSetting),
      ),
    }).annotate({ identifier: "MediaPackageV2GroupSettings" }),
);

export type MediaPackageV2GroupSettings =
  typeof MediaPackageV2GroupSettings.Type;

export const Scte35Descriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scte35DescriptorSettings: Scte35DescriptorSettings,
  }).annotate({ identifier: "Scte35Descriptor" }),
);

export type Scte35Descriptor = typeof Scte35Descriptor.Type;

export const ArchiveOutputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerSettings: ArchiveContainerSettings,
    extension: optionalKey(optionalRestJsonMember(Schema_String)),
    nameModifier: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ArchiveOutputSettings" }),
);

export type ArchiveOutputSettings = typeof ArchiveOutputSettings.Type;

export const UdpOutputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bufferMsec: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    containerSettings: UdpContainerSettings,
    destination: OutputLocationRef,
    fecOutputSettings: optionalKey(optionalRestJsonMember(FecOutputSettings)),
  }).annotate({ identifier: "UdpOutputSettings" }),
);

export type UdpOutputSettings = typeof UdpOutputSettings.Type;

export const SrtOutputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bufferMsec: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    containerSettings: UdpContainerSettings,
    destination: OutputLocationRef,
    encryptionType: optionalKey(optionalRestJsonMember(SrtEncryptionType)),
    latency: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SrtOutputSettings" }),
);

export type SrtOutputSettings = typeof SrtOutputSettings.Type;

export const MediaConnectRouterOutputSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectedRouterInputs: optionalKey(
        optionalRestJsonMember(MediaConnectRouterOutputConnectionMap),
      ),
      containerSettings: MediaConnectRouterContainerSettings,
      destination: OutputLocationRef,
    }).annotate({ identifier: "MediaConnectRouterOutputSettings" }),
  );

export type MediaConnectRouterOutputSettings =
  typeof MediaConnectRouterOutputSettings.Type;

export const HlsOutputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    h265PackagingType: optionalKey(
      optionalRestJsonMember(HlsH265PackagingType),
    ),
    hlsSettings: HlsSettings,
    nameModifier: optionalKey(optionalRestJsonMember(Schema_String)),
    segmentModifier: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HlsOutputSettings" }),
);

export type HlsOutputSettings = typeof HlsOutputSettings.Type;

export const CreateInputResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    input: optionalKey(optionalRestJsonMember(Input)),
  }),
);

export type CreateInputResponseContent = typeof CreateInputResponseContent.Type;

export const CreatePartnerInputResponseContent = CreateInputResponseContent;

export type CreatePartnerInputResponseContent =
  typeof CreatePartnerInputResponseContent.Type;

export const ListInputsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inputs: optionalKey(optionalRestJsonMember(Schema_Array(Input))),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListInputsResponseContent = typeof ListInputsResponseContent.Type;

export const UpdateInputResponseContent = CreateInputResponseContent;

export type UpdateInputResponseContent = typeof UpdateInputResponseContent.Type;

export const AudioPidSelection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pid: Schema_Number.check(Schema_isFinite()),
    pids: optionalKey(optionalRestJsonMember(Schema_Array(AudioPid))),
  }).annotate({ identifier: "AudioPidSelection" }),
);

export type AudioPidSelection = typeof AudioPidSelection.Type;

export const AudioTrackSelection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tracks: Schema_Array(AudioTrack),
    dolbyEDecode: optionalKey(optionalRestJsonMember(AudioDolbyEDecode)),
  }).annotate({ identifier: "AudioTrackSelection" }),
);

export type AudioTrackSelection = typeof AudioTrackSelection.Type;

export const VideoDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    codecSettings: optionalKey(optionalRestJsonMember(VideoCodecSettings)),
    height: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    name: Schema_String,
    respondToAfd: optionalKey(
      optionalRestJsonMember(VideoDescriptionRespondToAfd),
    ),
    scalingBehavior: optionalKey(
      optionalRestJsonMember(VideoDescriptionScalingBehavior),
    ),
    sharpness: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    width: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    cropRectangle: optionalKey(optionalRestJsonMember(VideoPositionRectangle)),
    outputPositionRectangle: optionalKey(
      optionalRestJsonMember(VideoPositionRectangle),
    ),
    border: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "VideoDescription" }),
);

export type VideoDescription = typeof VideoDescription.Type;

export const MediaPackageGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destination: OutputLocationRef,
    mediapackageV2GroupSettings: optionalKey(
      optionalRestJsonMember(MediaPackageV2GroupSettings),
    ),
  }).annotate({ identifier: "MediaPackageGroupSettings" }),
);

export type MediaPackageGroupSettings = typeof MediaPackageGroupSettings.Type;

export const Scte35TimeSignalScheduleActionSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scte35Descriptors: Schema_Array(Scte35Descriptor),
    }).annotate({ identifier: "Scte35TimeSignalScheduleActionSettings" }),
  );

export type Scte35TimeSignalScheduleActionSettings =
  typeof Scte35TimeSignalScheduleActionSettings.Type;

export const OutputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    archiveOutputSettings: optionalKey(
      optionalRestJsonMember(ArchiveOutputSettings),
    ),
    frameCaptureOutputSettings: optionalKey(
      optionalRestJsonMember(FrameCaptureOutputSettings),
    ),
    hlsOutputSettings: optionalKey(optionalRestJsonMember(HlsOutputSettings)),
    mediaPackageOutputSettings: optionalKey(
      optionalRestJsonMember(MediaPackageOutputSettings),
    ),
    msSmoothOutputSettings: optionalKey(
      optionalRestJsonMember(MsSmoothOutputSettings),
    ),
    multiplexOutputSettings: optionalKey(
      optionalRestJsonMember(MultiplexOutputSettings),
    ),
    rtmpOutputSettings: optionalKey(optionalRestJsonMember(RtmpOutputSettings)),
    udpOutputSettings: optionalKey(optionalRestJsonMember(UdpOutputSettings)),
    cmafIngestOutputSettings: optionalKey(
      optionalRestJsonMember(CmafIngestOutputSettings),
    ),
    srtOutputSettings: optionalKey(optionalRestJsonMember(SrtOutputSettings)),
    mediaConnectRouterOutputSettings: optionalKey(
      optionalRestJsonMember(MediaConnectRouterOutputSettings),
    ),
  }).annotate({ identifier: "OutputSettings" }),
);

export type OutputSettings = typeof OutputSettings.Type;

export const AudioSelectorSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioHlsRenditionSelection: optionalKey(
      optionalRestJsonMember(AudioHlsRenditionSelection),
    ),
    audioLanguageSelection: optionalKey(
      optionalRestJsonMember(AudioLanguageSelection),
    ),
    audioPidSelection: optionalKey(optionalRestJsonMember(AudioPidSelection)),
    audioTrackSelection: optionalKey(
      optionalRestJsonMember(AudioTrackSelection),
    ),
  }).annotate({ identifier: "AudioSelectorSettings" }),
);

export type AudioSelectorSettings = typeof AudioSelectorSettings.Type;

export const OutputGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    archiveGroupSettings: optionalKey(
      optionalRestJsonMember(ArchiveGroupSettings),
    ),
    frameCaptureGroupSettings: optionalKey(
      optionalRestJsonMember(FrameCaptureGroupSettings),
    ),
    hlsGroupSettings: optionalKey(optionalRestJsonMember(HlsGroupSettings)),
    mediaPackageGroupSettings: optionalKey(
      optionalRestJsonMember(MediaPackageGroupSettings),
    ),
    msSmoothGroupSettings: optionalKey(
      optionalRestJsonMember(MsSmoothGroupSettings),
    ),
    multiplexGroupSettings: optionalKey(
      optionalRestJsonMember(MultiplexGroupSettings),
    ),
    rtmpGroupSettings: optionalKey(optionalRestJsonMember(RtmpGroupSettings)),
    udpGroupSettings: optionalKey(optionalRestJsonMember(UdpGroupSettings)),
    cmafIngestGroupSettings: optionalKey(
      optionalRestJsonMember(CmafIngestGroupSettings),
    ),
    srtGroupSettings: optionalKey(optionalRestJsonMember(SrtGroupSettings)),
    mediaConnectRouterGroupSettings: optionalKey(
      optionalRestJsonMember(MediaConnectRouterGroupSettings),
    ),
  }).annotate({ identifier: "OutputGroupSettings" }),
);

export type OutputGroupSettings = typeof OutputGroupSettings.Type;

export const ScheduleActionSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    hlsId3SegmentTaggingSettings: optionalKey(
      optionalRestJsonMember(HlsId3SegmentTaggingScheduleActionSettings),
    ),
    hlsTimedMetadataSettings: optionalKey(
      optionalRestJsonMember(HlsTimedMetadataScheduleActionSettings),
    ),
    inputPrepareSettings: optionalKey(
      optionalRestJsonMember(InputPrepareScheduleActionSettings),
    ),
    inputSwitchSettings: optionalKey(
      optionalRestJsonMember(InputSwitchScheduleActionSettings),
    ),
    motionGraphicsImageActivateSettings: optionalKey(
      optionalRestJsonMember(MotionGraphicsActivateScheduleActionSettings),
    ),
    motionGraphicsImageDeactivateSettings: optionalKey(
      optionalRestJsonMember(MotionGraphicsDeactivateScheduleActionSettings),
    ),
    pauseStateSettings: optionalKey(
      optionalRestJsonMember(PauseStateScheduleActionSettings),
    ),
    scte35InputSettings: optionalKey(
      optionalRestJsonMember(Scte35InputScheduleActionSettings),
    ),
    scte35ReturnToNetworkSettings: optionalKey(
      optionalRestJsonMember(Scte35ReturnToNetworkScheduleActionSettings),
    ),
    scte35SpliceInsertSettings: optionalKey(
      optionalRestJsonMember(Scte35SpliceInsertScheduleActionSettings),
    ),
    scte35TimeSignalSettings: optionalKey(
      optionalRestJsonMember(Scte35TimeSignalScheduleActionSettings),
    ),
    staticImageActivateSettings: optionalKey(
      optionalRestJsonMember(StaticImageActivateScheduleActionSettings),
    ),
    staticImageDeactivateSettings: optionalKey(
      optionalRestJsonMember(StaticImageDeactivateScheduleActionSettings),
    ),
    staticImageOutputActivateSettings: optionalKey(
      optionalRestJsonMember(StaticImageOutputActivateScheduleActionSettings),
    ),
    staticImageOutputDeactivateSettings: optionalKey(
      optionalRestJsonMember(StaticImageOutputDeactivateScheduleActionSettings),
    ),
    id3SegmentTaggingSettings: optionalKey(
      optionalRestJsonMember(Id3SegmentTaggingScheduleActionSettings),
    ),
    timedMetadataSettings: optionalKey(
      optionalRestJsonMember(TimedMetadataScheduleActionSettings),
    ),
  }).annotate({ identifier: "ScheduleActionSettings" }),
);

export type ScheduleActionSettings = typeof ScheduleActionSettings.Type;

export const Output = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioDescriptionNames: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    captionDescriptionNames: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    outputName: optionalKey(optionalRestJsonMember(Schema_String)),
    outputSettings: OutputSettings,
    videoDescriptionName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Output" }),
);

export type Output = typeof Output.Type;

export const AudioSelector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    selectorSettings: optionalKey(
      optionalRestJsonMember(AudioSelectorSettings),
    ),
  }).annotate({ identifier: "AudioSelector" }),
);

export type AudioSelector = typeof AudioSelector.Type;

export const ScheduleAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionName: Schema_String,
    scheduleActionSettings: ScheduleActionSettings,
    scheduleActionStartSettings: ScheduleActionStartSettings,
  }).annotate({ identifier: "ScheduleAction" }),
);

export type ScheduleAction = typeof ScheduleAction.Type;

export const OutputGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    outputGroupSettings: OutputGroupSettings,
    outputs: Schema_Array(Output),
  }).annotate({ identifier: "OutputGroup" }),
);

export type OutputGroup = typeof OutputGroup.Type;

export const InputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioSelectors: optionalKey(
      optionalRestJsonMember(Schema_Array(AudioSelector)),
    ),
    captionSelectors: optionalKey(
      optionalRestJsonMember(Schema_Array(CaptionSelector)),
    ),
    deblockFilter: optionalKey(optionalRestJsonMember(InputDeblockFilter)),
    denoiseFilter: optionalKey(optionalRestJsonMember(InputDenoiseFilter)),
    filterStrength: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    inputFilter: optionalKey(optionalRestJsonMember(InputFilter)),
    networkInputSettings: optionalKey(
      optionalRestJsonMember(NetworkInputSettings),
    ),
    scte35Pid: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    smpte2038DataPreference: optionalKey(
      optionalRestJsonMember(Smpte2038DataPreference),
    ),
    sourceEndBehavior: optionalKey(
      optionalRestJsonMember(InputSourceEndBehavior),
    ),
    videoSelector: optionalKey(optionalRestJsonMember(VideoSelector)),
  }).annotate({ identifier: "InputSettings" }),
);

export type InputSettings = typeof InputSettings.Type;

export const DescribeScheduleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      scheduleActions: optionalKey(
        optionalRestJsonMember(Schema_Array(ScheduleAction)),
      ),
    }),
);

export type DescribeScheduleResponseContent =
  typeof DescribeScheduleResponseContent.Type;

export const BatchScheduleActionCreateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scheduleActions: Schema_Array(ScheduleAction),
    }).annotate({ identifier: "BatchScheduleActionCreateRequest" }),
  );

export type BatchScheduleActionCreateRequest =
  typeof BatchScheduleActionCreateRequest.Type;

export const BatchScheduleActionCreateResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scheduleActions: Schema_Array(ScheduleAction),
    }).annotate({ identifier: "BatchScheduleActionCreateResult" }),
);

export type BatchScheduleActionCreateResult =
  typeof BatchScheduleActionCreateResult.Type;

export const BatchScheduleActionDeleteResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scheduleActions: Schema_Array(ScheduleAction),
    }).annotate({ identifier: "BatchScheduleActionDeleteResult" }),
);

export type BatchScheduleActionDeleteResult =
  typeof BatchScheduleActionDeleteResult.Type;

export const EncoderSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioDescriptions: Schema_Array(AudioDescription),
    availBlanking: optionalKey(optionalRestJsonMember(AvailBlanking)),
    availConfiguration: optionalKey(optionalRestJsonMember(AvailConfiguration)),
    blackoutSlate: optionalKey(optionalRestJsonMember(BlackoutSlate)),
    captionDescriptions: optionalKey(
      optionalRestJsonMember(Schema_Array(CaptionDescription)),
    ),
    featureActivations: optionalKey(optionalRestJsonMember(FeatureActivations)),
    globalConfiguration: optionalKey(
      optionalRestJsonMember(GlobalConfiguration),
    ),
    motionGraphicsConfiguration: optionalKey(
      optionalRestJsonMember(MotionGraphicsConfiguration),
    ),
    nielsenConfiguration: optionalKey(
      optionalRestJsonMember(NielsenConfiguration),
    ),
    outputGroups: Schema_Array(OutputGroup),
    timecodeConfig: TimecodeConfig,
    videoDescriptions: Schema_Array(VideoDescription),
    thumbnailConfiguration: optionalKey(
      optionalRestJsonMember(ThumbnailConfiguration),
    ),
    colorCorrectionSettings: optionalKey(
      optionalRestJsonMember(ColorCorrectionSettings),
    ),
  }).annotate({ identifier: "EncoderSettings" }),
);

export type EncoderSettings = typeof EncoderSettings.Type;

export const InputAttachment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    automaticInputFailoverSettings: optionalKey(
      optionalRestJsonMember(AutomaticInputFailoverSettings),
    ),
    inputAttachmentName: optionalKey(optionalRestJsonMember(Schema_String)),
    inputId: optionalKey(optionalRestJsonMember(Schema_String)),
    inputSettings: optionalKey(optionalRestJsonMember(InputSettings)),
    logicalInterfaceNames: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "InputAttachment" }),
);

export type InputAttachment = typeof InputAttachment.Type;

export const BatchUpdateScheduleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelId: Schema_String,
    creates: optionalKey(
      optionalRestJsonMember(BatchScheduleActionCreateRequest),
    ),
    deletes: optionalKey(
      optionalRestJsonMember(BatchScheduleActionDeleteRequest),
    ),
  }),
);

export type BatchUpdateScheduleRequest = typeof BatchUpdateScheduleRequest.Type;

export const BatchUpdateScheduleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      creates: optionalKey(
        optionalRestJsonMember(BatchScheduleActionCreateResult),
      ),
      deletes: optionalKey(
        optionalRestJsonMember(BatchScheduleActionDeleteResult),
      ),
    }),
  );

export type BatchUpdateScheduleResponseContent =
  typeof BatchUpdateScheduleResponseContent.Type;

export const CreateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cdiInputSpecification: optionalKey(
      optionalRestJsonMember(CdiInputSpecification),
    ),
    channelClass: optionalKey(optionalRestJsonMember(ChannelClass)),
    destinations: optionalKey(
      optionalRestJsonMember(Schema_Array(OutputDestination)),
    ),
    encoderSettings: optionalKey(optionalRestJsonMember(EncoderSettings)),
    inputAttachments: optionalKey(
      optionalRestJsonMember(Schema_Array(InputAttachment)),
    ),
    inputSpecification: optionalKey(optionalRestJsonMember(InputSpecification)),
    logLevel: optionalKey(optionalRestJsonMember(LogLevel)),
    maintenance: optionalKey(optionalRestJsonMember(MaintenanceCreateSettings)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    requestId: optionalKey(optionalRestJsonMember(Schema_String)),
    reserved: optionalKey(optionalRestJsonMember(Schema_String)),
    roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    vpc: optionalKey(optionalRestJsonMember(VpcOutputSettings)),
    anywhereSettings: optionalKey(optionalRestJsonMember(AnywhereSettings)),
    channelEngineVersion: optionalKey(
      optionalRestJsonMember(ChannelEngineVersionRequest),
    ),
    dryRun: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    linkedChannelSettings: optionalKey(
      optionalRestJsonMember(LinkedChannelSettings),
    ),
    channelSecurityGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    inferenceSettings: optionalKey(optionalRestJsonMember(InferenceSettings)),
    jpegXsInputSpecification: optionalKey(
      optionalRestJsonMember(JpegXsInputSpecification),
    ),
  }),
);

export type CreateChannelRequest = typeof CreateChannelRequest.Type;

export const DeleteChannelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      cdiInputSpecification: optionalKey(
        optionalRestJsonMember(CdiInputSpecification),
      ),
      channelClass: optionalKey(optionalRestJsonMember(ChannelClass)),
      destinations: optionalKey(
        optionalRestJsonMember(Schema_Array(OutputDestination)),
      ),
      egressEndpoints: optionalKey(
        optionalRestJsonMember(Schema_Array(ChannelEgressEndpoint)),
      ),
      encoderSettings: optionalKey(optionalRestJsonMember(EncoderSettings)),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      inputAttachments: optionalKey(
        optionalRestJsonMember(Schema_Array(InputAttachment)),
      ),
      inputSpecification: optionalKey(
        optionalRestJsonMember(InputSpecification),
      ),
      logLevel: optionalKey(optionalRestJsonMember(LogLevel)),
      maintenance: optionalKey(optionalRestJsonMember(MaintenanceStatus)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      pipelineDetails: optionalKey(
        optionalRestJsonMember(Schema_Array(PipelineDetail)),
      ),
      pipelinesRunningCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
      state: optionalKey(optionalRestJsonMember(ChannelState)),
      tags: optionalKey(optionalRestJsonMember(Tags)),
      vpc: optionalKey(optionalRestJsonMember(VpcOutputSettingsDescription)),
      anywhereSettings: optionalKey(
        optionalRestJsonMember(DescribeAnywhereSettings),
      ),
      channelEngineVersion: optionalKey(
        optionalRestJsonMember(ChannelEngineVersionResponse),
      ),
      linkedChannelSettings: optionalKey(
        optionalRestJsonMember(DescribeLinkedChannelSettings),
      ),
      channelSecurityGroups: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      inferenceSettings: optionalKey(
        optionalRestJsonMember(DescribeInferenceSettings),
      ),
      jpegXsInputSpecification: optionalKey(
        optionalRestJsonMember(JpegXsInputSpecification),
      ),
    }),
);

export type DeleteChannelResponseContent =
  typeof DeleteChannelResponseContent.Type;

export const DescribeChannelResponseContent = DeleteChannelResponseContent;

export type DescribeChannelResponseContent =
  typeof DescribeChannelResponseContent.Type;

export const RestartChannelPipelinesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      cdiInputSpecification: optionalKey(
        optionalRestJsonMember(CdiInputSpecification),
      ),
      channelClass: optionalKey(optionalRestJsonMember(ChannelClass)),
      destinations: optionalKey(
        optionalRestJsonMember(Schema_Array(OutputDestination)),
      ),
      egressEndpoints: optionalKey(
        optionalRestJsonMember(Schema_Array(ChannelEgressEndpoint)),
      ),
      encoderSettings: optionalKey(optionalRestJsonMember(EncoderSettings)),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      inputAttachments: optionalKey(
        optionalRestJsonMember(Schema_Array(InputAttachment)),
      ),
      inputSpecification: optionalKey(
        optionalRestJsonMember(InputSpecification),
      ),
      logLevel: optionalKey(optionalRestJsonMember(LogLevel)),
      maintenance: optionalKey(optionalRestJsonMember(MaintenanceStatus)),
      maintenanceStatus: optionalKey(optionalRestJsonMember(Schema_String)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      pipelineDetails: optionalKey(
        optionalRestJsonMember(Schema_Array(PipelineDetail)),
      ),
      pipelinesRunningCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
      state: optionalKey(optionalRestJsonMember(ChannelState)),
      tags: optionalKey(optionalRestJsonMember(Tags)),
      vpc: optionalKey(optionalRestJsonMember(VpcOutputSettingsDescription)),
      anywhereSettings: optionalKey(
        optionalRestJsonMember(DescribeAnywhereSettings),
      ),
      channelEngineVersion: optionalKey(
        optionalRestJsonMember(ChannelEngineVersionResponse),
      ),
      linkedChannelSettings: optionalKey(
        optionalRestJsonMember(DescribeLinkedChannelSettings),
      ),
      channelSecurityGroups: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      inferenceSettings: optionalKey(
        optionalRestJsonMember(DescribeInferenceSettings),
      ),
      jpegXsInputSpecification: optionalKey(
        optionalRestJsonMember(JpegXsInputSpecification),
      ),
    }),
  );

export type RestartChannelPipelinesResponseContent =
  typeof RestartChannelPipelinesResponseContent.Type;

export const StartChannelResponseContent = DeleteChannelResponseContent;

export type StartChannelResponseContent =
  typeof StartChannelResponseContent.Type;

export const StopChannelResponseContent = DeleteChannelResponseContent;

export type StopChannelResponseContent = typeof StopChannelResponseContent.Type;

export const UpdateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cdiInputSpecification: optionalKey(
      optionalRestJsonMember(CdiInputSpecification),
    ),
    ChannelId: Schema_String,
    destinations: optionalKey(
      optionalRestJsonMember(Schema_Array(OutputDestination)),
    ),
    encoderSettings: optionalKey(optionalRestJsonMember(EncoderSettings)),
    inputAttachments: optionalKey(
      optionalRestJsonMember(Schema_Array(InputAttachment)),
    ),
    inputSpecification: optionalKey(optionalRestJsonMember(InputSpecification)),
    logLevel: optionalKey(optionalRestJsonMember(LogLevel)),
    maintenance: optionalKey(optionalRestJsonMember(MaintenanceUpdateSettings)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    channelEngineVersion: optionalKey(
      optionalRestJsonMember(ChannelEngineVersionRequest),
    ),
    dryRun: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    anywhereSettings: optionalKey(optionalRestJsonMember(AnywhereSettings)),
    linkedChannelSettings: optionalKey(
      optionalRestJsonMember(LinkedChannelSettings),
    ),
    channelSecurityGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    inferenceSettings: optionalKey(optionalRestJsonMember(InferenceSettings)),
    specialRouterSettings: optionalKey(
      optionalRestJsonMember(SpecialRouterSettings),
    ),
    jpegXsInputSpecification: optionalKey(
      optionalRestJsonMember(JpegXsInputSpecification),
    ),
  }),
);

export type UpdateChannelRequest = typeof UpdateChannelRequest.Type;

export const Channel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    cdiInputSpecification: optionalKey(
      optionalRestJsonMember(CdiInputSpecification),
    ),
    channelClass: optionalKey(optionalRestJsonMember(ChannelClass)),
    destinations: optionalKey(
      optionalRestJsonMember(Schema_Array(OutputDestination)),
    ),
    egressEndpoints: optionalKey(
      optionalRestJsonMember(Schema_Array(ChannelEgressEndpoint)),
    ),
    encoderSettings: optionalKey(optionalRestJsonMember(EncoderSettings)),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    inputAttachments: optionalKey(
      optionalRestJsonMember(Schema_Array(InputAttachment)),
    ),
    inputSpecification: optionalKey(optionalRestJsonMember(InputSpecification)),
    logLevel: optionalKey(optionalRestJsonMember(LogLevel)),
    maintenance: optionalKey(optionalRestJsonMember(MaintenanceStatus)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    pipelineDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(PipelineDetail)),
    ),
    pipelinesRunningCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    state: optionalKey(optionalRestJsonMember(ChannelState)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    vpc: optionalKey(optionalRestJsonMember(VpcOutputSettingsDescription)),
    anywhereSettings: optionalKey(
      optionalRestJsonMember(DescribeAnywhereSettings),
    ),
    channelEngineVersion: optionalKey(
      optionalRestJsonMember(ChannelEngineVersionResponse),
    ),
    linkedChannelSettings: optionalKey(
      optionalRestJsonMember(DescribeLinkedChannelSettings),
    ),
    channelSecurityGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    inferenceSettings: optionalKey(
      optionalRestJsonMember(DescribeInferenceSettings),
    ),
    jpegXsInputSpecification: optionalKey(
      optionalRestJsonMember(JpegXsInputSpecification),
    ),
  }).annotate({ identifier: "Channel" }),
);

export type Channel = typeof Channel.Type;

export const ChannelSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    cdiInputSpecification: optionalKey(
      optionalRestJsonMember(CdiInputSpecification),
    ),
    channelClass: optionalKey(optionalRestJsonMember(ChannelClass)),
    destinations: optionalKey(
      optionalRestJsonMember(Schema_Array(OutputDestination)),
    ),
    egressEndpoints: optionalKey(
      optionalRestJsonMember(Schema_Array(ChannelEgressEndpoint)),
    ),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    inputAttachments: optionalKey(
      optionalRestJsonMember(Schema_Array(InputAttachment)),
    ),
    inputSpecification: optionalKey(optionalRestJsonMember(InputSpecification)),
    logLevel: optionalKey(optionalRestJsonMember(LogLevel)),
    maintenance: optionalKey(optionalRestJsonMember(MaintenanceStatus)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    pipelinesRunningCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    state: optionalKey(optionalRestJsonMember(ChannelState)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    vpc: optionalKey(optionalRestJsonMember(VpcOutputSettingsDescription)),
    anywhereSettings: optionalKey(
      optionalRestJsonMember(DescribeAnywhereSettings),
    ),
    channelEngineVersion: optionalKey(
      optionalRestJsonMember(ChannelEngineVersionResponse),
    ),
    usedChannelEngineVersions: optionalKey(
      optionalRestJsonMember(Schema_Array(ChannelEngineVersionResponse)),
    ),
    linkedChannelSettings: optionalKey(
      optionalRestJsonMember(DescribeLinkedChannelSettings),
    ),
    channelSecurityGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    inferenceSettings: optionalKey(
      optionalRestJsonMember(DescribeInferenceSettings),
    ),
    jpegXsInputSpecification: optionalKey(
      optionalRestJsonMember(JpegXsInputSpecification),
    ),
  }).annotate({ identifier: "ChannelSummary" }),
);

export type ChannelSummary = typeof ChannelSummary.Type;

export const CreateChannelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      channel: optionalKey(optionalRestJsonMember(Channel)),
    }),
);

export type CreateChannelResponseContent =
  typeof CreateChannelResponseContent.Type;

export const UpdateChannelResponseContent = CreateChannelResponseContent;

export type UpdateChannelResponseContent =
  typeof UpdateChannelResponseContent.Type;

export const UpdateChannelClassResponseContent = CreateChannelResponseContent;

export type UpdateChannelClassResponseContent =
  typeof UpdateChannelClassResponseContent.Type;

export const ListChannelsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      channels: optionalKey(
        optionalRestJsonMember(Schema_Array(ChannelSummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListChannelsResponseContent =
  typeof ListChannelsResponseContent.Type;
