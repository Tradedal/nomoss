// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Json,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.+:mediaconnect.+:bridge:.+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.+:mediaconnect.+:flow:.+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:destinationEndpoint:[a-z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:routerInput:[a-z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:routerNetworkInterface:[a-z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:routerOutput:[a-z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:sourceEndpoint:[a-z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]([a-zA-Z0-9\\-_]*[a-zA-Z0-9])?$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.+:mediaconnect.+:gateway:.+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:.+:mediaconnect.+:gateway:.+:instance:.+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:flow:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[ a-zA-Z_0-9\\-.',@:;\\(\\)]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.+:mediaconnect.+:output:.+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.+:mediaconnect.+:source:.+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:.+:mediaconnect.+:entitlement:.+$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):medialive:[a-z0-9-]+:[0-9]{12}:channel:[a-zA-Z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:output:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:source:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):medialive:[a-z0-9-]+:[0-9]{12}:input:[a-zA-Z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*):iam::[0-9]{12}:role\\/[a-zA-Z0-9_+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:[0-9]{1,3}\\.){3}[0-9]{1,3}\\/([0-9]|[12][0-9]|3[0-2])$",
      "u",
    ),
  ),
);

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const ForbiddenException = BadRequestException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const InternalServerErrorException = BadRequestException;

export type InternalServerErrorException =
  typeof InternalServerErrorException.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const ServiceUnavailableException = BadRequestException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const TooManyRequestsException = BadRequestException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const AddFlowOutputs420Exception = BadRequestException;

export type AddFlowOutputs420Exception = typeof AddFlowOutputs420Exception.Type;

export const BatchGetDestinationEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arns: Schema_Array(
        Schema_String.check(
          isMinCodePoints(64),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ).check(isMinLength(1), isMaxLength(20)),
    }),
  );

export type BatchGetDestinationEndpointRequest =
  typeof BatchGetDestinationEndpointRequest.Type;

export const BatchGetRouterInputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arns: Schema_Array(Schema_String.check(schemaPattern_4)).check(
      isMinLength(1),
      isMaxLength(20),
    ),
  }),
);

export type BatchGetRouterInputRequest = typeof BatchGetRouterInputRequest.Type;

export const BatchGetRouterNetworkInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arns: Schema_Array(Schema_String.check(schemaPattern_5)).check(
        isMinLength(1),
        isMaxLength(20),
      ),
    }),
  );

export type BatchGetRouterNetworkInterfaceRequest =
  typeof BatchGetRouterNetworkInterfaceRequest.Type;

export const BatchGetRouterOutputRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arns: Schema_Array(Schema_String.check(schemaPattern_6)).check(
        isMinLength(1),
        isMaxLength(20),
      ),
    }),
);

export type BatchGetRouterOutputRequest =
  typeof BatchGetRouterOutputRequest.Type;

export const BatchGetSourceEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arns: Schema_Array(
        Schema_String.check(
          isMinCodePoints(64),
          isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ).check(isMinLength(1), isMaxLength(20)),
    }),
);

export type BatchGetSourceEndpointRequest =
  typeof BatchGetSourceEndpointRequest.Type;

export const ConnectEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DestinationEndpointArn: Schema_String.check(
      isMinCodePoints(64),
      isMaxCodePoints(128),
      schemaPattern_3,
    ),
    sourceEndpointArn: Schema_String.check(
      isMinCodePoints(64),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
  }),
);

export type ConnectEndpointsRequest = typeof ConnectEndpointsRequest.Type;

export const ConnectEndpointsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      destinationEndpointArn: Schema_String.check(
        isMinCodePoints(64),
        isMaxCodePoints(128),
        schemaPattern_3,
      ),
      destinationEndpointName: Schema_String,
      sourceEndpointArn: Schema_String.check(
        isMinCodePoints(64),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
      sourceEndpointName: Schema_String,
    }),
);

export type ConnectEndpointsResponseContent =
  typeof ConnectEndpointsResponseContent.Type;

export const CreateBridge420Exception = BadRequestException;

export type CreateBridge420Exception = typeof CreateBridge420Exception.Type;

export const CreateFlow420Exception = BadRequestException;

export type CreateFlow420Exception = typeof CreateFlow420Exception.Type;

export const CreateGateway420Exception = BadRequestException;

export type CreateGateway420Exception = typeof CreateGateway420Exception.Type;

export const RouterInputServiceQuotaExceededException = BadRequestException;

export type RouterInputServiceQuotaExceededException =
  typeof RouterInputServiceQuotaExceededException.Type;

export const RouterNetworkInterfaceServiceQuotaExceededException =
  BadRequestException;

export type RouterNetworkInterfaceServiceQuotaExceededException =
  typeof RouterNetworkInterfaceServiceQuotaExceededException.Type;

export const RouterOutputServiceQuotaExceededException = BadRequestException;

export type RouterOutputServiceQuotaExceededException =
  typeof RouterOutputServiceQuotaExceededException.Type;

export const DeleteBridgeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BridgeArn: Schema_String.check(schemaPattern),
  }),
);

export type DeleteBridgeRequest = typeof DeleteBridgeRequest.Type;

export const DeleteBridgeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      bridgeArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DeleteBridgeResponseContent =
  typeof DeleteBridgeResponseContent.Type;

export const DeleteFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlowArn: Schema_String.check(schemaPattern_2),
  }),
);

export type DeleteFlowRequest = typeof DeleteFlowRequest.Type;

export const DeleteGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GatewayArn: Schema_String.check(schemaPattern_10),
  }),
);

export type DeleteGatewayRequest = typeof DeleteGatewayRequest.Type;

export const DeleteGatewayResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      gatewayArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DeleteGatewayResponseContent =
  typeof DeleteGatewayResponseContent.Type;

export const DeleteRouterInputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(schemaPattern_4),
  }),
);

export type DeleteRouterInputRequest = typeof DeleteRouterInputRequest.Type;

export const DeleteRouterNetworkInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String.check(schemaPattern_5),
    }),
  );

export type DeleteRouterNetworkInterfaceRequest =
  typeof DeleteRouterNetworkInterfaceRequest.Type;

export const DeleteRouterOutputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(schemaPattern_6),
  }),
);

export type DeleteRouterOutputRequest = typeof DeleteRouterOutputRequest.Type;

export const DeregisterDestinationEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String.check(
        isMinCodePoints(64),
        isMaxCodePoints(128),
        schemaPattern_3,
      ),
    }),
  );

export type DeregisterDestinationEndpointRequest =
  typeof DeregisterDestinationEndpointRequest.Type;

export const DeregisterDestinationEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String.check(
        isMinCodePoints(64),
        isMaxCodePoints(128),
        schemaPattern_3,
      ),
      name: Schema_String,
    }),
  );

export type DeregisterDestinationEndpointResponseContent =
  typeof DeregisterDestinationEndpointResponseContent.Type;

export const DeregisterGatewayInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Force: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      GatewayInstanceArn: Schema_String.check(schemaPattern_11),
    }),
  );

export type DeregisterGatewayInstanceRequest =
  typeof DeregisterGatewayInstanceRequest.Type;

export const DeregisterSourceEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: Schema_String.check(
        isMinCodePoints(64),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
    }),
);

export type DeregisterSourceEndpointRequest =
  typeof DeregisterSourceEndpointRequest.Type;

export const DeregisterSourceEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String.check(
        isMinCodePoints(64),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
      name: Schema_String,
    }),
  );

export type DeregisterSourceEndpointResponseContent =
  typeof DeregisterSourceEndpointResponseContent.Type;

export const DescribeBridgeRequest = DeleteBridgeRequest;

export type DescribeBridgeRequest = typeof DescribeBridgeRequest.Type;

export const DescribeFlowRequest = DeleteFlowRequest;

export type DescribeFlowRequest = typeof DescribeFlowRequest.Type;

export const DescribeFlowSourceMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FlowArn: Schema_String.check(schemaPattern_12),
    }),
  );

export type DescribeFlowSourceMetadataRequest =
  typeof DescribeFlowSourceMetadataRequest.Type;

export const DescribeFlowSourceThumbnailRequest =
  DescribeFlowSourceMetadataRequest;

export type DescribeFlowSourceThumbnailRequest =
  typeof DescribeFlowSourceThumbnailRequest.Type;

export const DescribeGatewayRequest = DeleteGatewayRequest;

export type DescribeGatewayRequest = typeof DescribeGatewayRequest.Type;

export const DescribeGatewayInstanceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GatewayInstanceArn: Schema_String.check(schemaPattern_11),
    }),
);

export type DescribeGatewayInstanceRequest =
  typeof DescribeGatewayInstanceRequest.Type;

export const DescribeOfferingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OfferingArn: Schema_String,
  }),
);

export type DescribeOfferingRequest = typeof DescribeOfferingRequest.Type;

export const DescribeReservationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReservationArn: Schema_String,
  }),
);

export type DescribeReservationRequest = typeof DescribeReservationRequest.Type;

export const DisconnectEndpointsRequest = ConnectEndpointsRequest;

export type DisconnectEndpointsRequest = typeof DisconnectEndpointsRequest.Type;

export const DisconnectEndpointsResponseContent =
  ConnectEndpointsResponseContent;

export type DisconnectEndpointsResponseContent =
  typeof DisconnectEndpointsResponseContent.Type;

export const GetDestinationEndpointRequest =
  DeregisterDestinationEndpointRequest;

export type GetDestinationEndpointRequest =
  typeof GetDestinationEndpointRequest.Type;

export const GetRouterInputRequest = DeleteRouterInputRequest;

export type GetRouterInputRequest = typeof GetRouterInputRequest.Type;

export const GetRouterInputSourceMetadataRequest = DeleteRouterInputRequest;

export type GetRouterInputSourceMetadataRequest =
  typeof GetRouterInputSourceMetadataRequest.Type;

export const GetRouterInputThumbnailRequest = DeleteRouterInputRequest;

export type GetRouterInputThumbnailRequest =
  typeof GetRouterInputThumbnailRequest.Type;

export const GetRouterNetworkInterfaceRequest =
  DeleteRouterNetworkInterfaceRequest;

export type GetRouterNetworkInterfaceRequest =
  typeof GetRouterNetworkInterfaceRequest.Type;

export const GetRouterOutputRequest = DeleteRouterOutputRequest;

export type GetRouterOutputRequest = typeof GetRouterOutputRequest.Type;

export const GetSourceEndpointRequest = DeregisterSourceEndpointRequest;

export type GetSourceEndpointRequest = typeof GetSourceEndpointRequest.Type;

export const GrantFlowEntitlements420Exception = BadRequestException;

export type GrantFlowEntitlements420Exception =
  typeof GrantFlowEntitlements420Exception.Type;

export const ListBridgesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FilterArn: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListBridgesRequest = typeof ListBridgesRequest.Type;

export const ListEntitlementsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListEntitlementsRequest = typeof ListEntitlementsRequest.Type;

export const ListFlowsRequest = ListEntitlementsRequest;

export type ListFlowsRequest = typeof ListFlowsRequest.Type;

export const ListGatewayInstancesRequest = ListBridgesRequest;

export type ListGatewayInstancesRequest =
  typeof ListGatewayInstancesRequest.Type;

export const ListGatewaysRequest = ListEntitlementsRequest;

export type ListGatewaysRequest = typeof ListGatewaysRequest.Type;

export const ListOfferingsRequest = ListEntitlementsRequest;

export type ListOfferingsRequest = typeof ListOfferingsRequest.Type;

export const ListReservationsRequest = ListEntitlementsRequest;

export type ListReservationsRequest = typeof ListReservationsRequest.Type;

export const ListTagsForGlobalResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: Schema_String,
    }),
  );

export type ListTagsForGlobalResourceRequest =
  typeof ListTagsForGlobalResourceRequest.Type;

export const ListTagsForResourceRequest = ListTagsForGlobalResourceRequest;

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PurchaseOfferingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OfferingArn: Schema_String,
    reservationName: Schema_String,
    start: Schema_String,
  }),
);

export type PurchaseOfferingRequest = typeof PurchaseOfferingRequest.Type;

export const DestinationEndpointServiceQuotaExceededException =
  BadRequestException;

export type DestinationEndpointServiceQuotaExceededException =
  typeof DestinationEndpointServiceQuotaExceededException.Type;

export const SourceEndpointServiceQuotaExceededException = BadRequestException;

export type SourceEndpointServiceQuotaExceededException =
  typeof SourceEndpointServiceQuotaExceededException.Type;

export const RemoveBridgeOutputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BridgeArn: Schema_String.check(schemaPattern),
    OutputName: Schema_String,
  }),
);

export type RemoveBridgeOutputRequest = typeof RemoveBridgeOutputRequest.Type;

export const RemoveBridgeOutputResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      bridgeArn: optionalKey(optionalRestJsonMember(Schema_String)),
      outputName: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type RemoveBridgeOutputResponseContent =
  typeof RemoveBridgeOutputResponseContent.Type;

export const RemoveBridgeSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BridgeArn: Schema_String.check(schemaPattern),
    SourceName: Schema_String,
  }),
);

export type RemoveBridgeSourceRequest = typeof RemoveBridgeSourceRequest.Type;

export const RemoveBridgeSourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      bridgeArn: optionalKey(optionalRestJsonMember(Schema_String)),
      sourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type RemoveBridgeSourceResponseContent =
  typeof RemoveBridgeSourceResponseContent.Type;

export const RemoveFlowMediaStreamRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FlowArn: Schema_String.check(schemaPattern_2),
      MediaStreamName: Schema_String,
    }),
);

export type RemoveFlowMediaStreamRequest =
  typeof RemoveFlowMediaStreamRequest.Type;

export const RemoveFlowMediaStreamResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
      mediaStreamName: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type RemoveFlowMediaStreamResponseContent =
  typeof RemoveFlowMediaStreamResponseContent.Type;

export const RemoveFlowOutputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlowArn: Schema_String.check(schemaPattern_2),
    OutputArn: Schema_String.check(schemaPattern_14),
  }),
);

export type RemoveFlowOutputRequest = typeof RemoveFlowOutputRequest.Type;

export const RemoveFlowOutputResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
      outputArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type RemoveFlowOutputResponseContent =
  typeof RemoveFlowOutputResponseContent.Type;

export const RemoveFlowSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlowArn: Schema_String.check(schemaPattern_2),
    SourceArn: Schema_String.check(schemaPattern_15),
  }),
);

export type RemoveFlowSourceRequest = typeof RemoveFlowSourceRequest.Type;

export const RemoveFlowSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
      sourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type RemoveFlowSourceResponseContent =
  typeof RemoveFlowSourceResponseContent.Type;

export const RemoveFlowVpcInterfaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FlowArn: Schema_String.check(schemaPattern_2),
      VpcInterfaceName: Schema_String,
    }),
);

export type RemoveFlowVpcInterfaceRequest =
  typeof RemoveFlowVpcInterfaceRequest.Type;

export const RemoveFlowVpcInterfaceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
      nonDeletedNetworkInterfaceIds: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      vpcInterfaceName: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type RemoveFlowVpcInterfaceResponseContent =
  typeof RemoveFlowVpcInterfaceResponseContent.Type;

export const RestartRouterInputRequest = DeleteRouterInputRequest;

export type RestartRouterInputRequest = typeof RestartRouterInputRequest.Type;

export const RestartRouterOutputRequest = DeleteRouterOutputRequest;

export type RestartRouterOutputRequest = typeof RestartRouterOutputRequest.Type;

export const RevokeFlowEntitlementRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EntitlementArn: Schema_String.check(schemaPattern_16),
      FlowArn: Schema_String.check(schemaPattern_2),
    }),
);

export type RevokeFlowEntitlementRequest =
  typeof RevokeFlowEntitlementRequest.Type;

export const RevokeFlowEntitlementResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      entitlementArn: optionalKey(optionalRestJsonMember(Schema_String)),
      flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type RevokeFlowEntitlementResponseContent =
  typeof RevokeFlowEntitlementResponseContent.Type;

export const StartFlowRequest = DeleteFlowRequest;

export type StartFlowRequest = typeof StartFlowRequest.Type;

export const StartRouterInputRequest = DeleteRouterInputRequest;

export type StartRouterInputRequest = typeof StartRouterInputRequest.Type;

export const StartRouterOutputRequest = DeleteRouterOutputRequest;

export type StartRouterOutputRequest = typeof StartRouterOutputRequest.Type;

export const StopFlowRequest = DeleteFlowRequest;

export type StopFlowRequest = typeof StopFlowRequest.Type;

export const StopRouterInputRequest = DeleteRouterInputRequest;

export type StopRouterInputRequest = typeof StopRouterInputRequest.Type;

export const StopRouterOutputRequest = DeleteRouterOutputRequest;

export type StopRouterOutputRequest = typeof StopRouterOutputRequest.Type;

export const TakeRouterInputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RouterOutputArn: Schema_String.check(schemaPattern_6),
    routerInputArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
  }),
);

export type TakeRouterInputRequest = typeof TakeRouterInputRequest.Type;

export const UntagGlobalResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagGlobalResourceRequest = typeof UntagGlobalResourceRequest.Type;

export const UntagResourceRequest = UntagGlobalResourceRequest;

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const BatchGetDestinationEndpointError =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String.check(
        isMinCodePoints(64),
        isMaxCodePoints(128),
        schemaPattern_3,
      ),
      code: Schema_String,
      message: Schema_String,
    }).annotate({ identifier: "BatchGetDestinationEndpointError" }),
  );

export type BatchGetDestinationEndpointError =
  typeof BatchGetDestinationEndpointError.Type;

export const BatchGetRouterInputError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(schemaPattern_4),
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "BatchGetRouterInputError" }),
);

export type BatchGetRouterInputError = typeof BatchGetRouterInputError.Type;

export const BatchGetRouterNetworkInterfaceError =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String.check(schemaPattern_5),
      code: Schema_String,
      message: Schema_String,
    }).annotate({ identifier: "BatchGetRouterNetworkInterfaceError" }),
  );

export type BatchGetRouterNetworkInterfaceError =
  typeof BatchGetRouterNetworkInterfaceError.Type;

export const BatchGetRouterOutputError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(schemaPattern_6),
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "BatchGetRouterOutputError" }),
);

export type BatchGetRouterOutputError = typeof BatchGetRouterOutputError.Type;

export const BatchGetSourceEndpointError = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String.check(
        isMinCodePoints(64),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
      code: Schema_String,
      message: Schema_String,
    }).annotate({ identifier: "BatchGetSourceEndpointError" }),
);

export type BatchGetSourceEndpointError =
  typeof BatchGetSourceEndpointError.Type;

export const AddEgressGatewayBridgeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxBitrate: Schema_Number.check(Schema_isFinite()),
    }).annotate({ identifier: "AddEgressGatewayBridgeRequest" }),
);

export type AddEgressGatewayBridgeRequest =
  typeof AddEgressGatewayBridgeRequest.Type;

export const AddIngressGatewayBridgeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxBitrate: Schema_Number.check(Schema_isFinite()),
      maxOutputs: Schema_Number.check(Schema_isFinite()),
    }).annotate({ identifier: "AddIngressGatewayBridgeRequest" }),
);

export type AddIngressGatewayBridgeRequest =
  typeof AddIngressGatewayBridgeRequest.Type;

export const FlowSize = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowSize" }),
);

export type FlowSize = typeof FlowSize.Type;

export const __mapOfString = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "__mapOfString",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type __mapOfString = typeof __mapOfString.Type;

export const GatewayNetwork = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidrBlock: Schema_String,
    name: Schema_String,
  }).annotate({ identifier: "GatewayNetwork" }),
);

export type GatewayNetwork = typeof GatewayNetwork.Type;

export const RoutingScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RoutingScope" }),
);

export type RoutingScope = typeof RoutingScope.Type;

export const RouterInputTier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouterInputTier" }),
);

export type RouterInputTier = typeof RouterInputTier.Type;

export const RouterOutputTier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouterOutputTier" }),
);

export type RouterOutputTier = typeof RouterOutputTier.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const RouterInputState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouterInputState" }),
);

export type RouterInputState = typeof RouterInputState.Type;

export const RouterNetworkInterfaceState = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RouterNetworkInterfaceState" }),
);

export type RouterNetworkInterfaceState =
  typeof RouterNetworkInterfaceState.Type;

export const RouterOutputState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouterOutputState" }),
);

export type RouterOutputState = typeof RouterOutputState.Type;

export const InstanceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InstanceState" }),
);

export type InstanceState = typeof InstanceState.Type;

export const Messages = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    errors: Schema_Array(Schema_String),
  }).annotate({ identifier: "Messages" }),
);

export type Messages = typeof Messages.Type;

export const MessageDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: Schema_String,
    message: Schema_String,
    resourceName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MessageDetail" }),
);

export type MessageDetail = typeof MessageDetail.Type;

export const ListedEntitlement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataTransferSubscriberFeePercent: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    entitlementArn: Schema_String,
    entitlementName: Schema_String,
  }).annotate({ identifier: "ListedEntitlement" }),
);

export type ListedEntitlement = typeof ListedEntitlement.Type;

export const MaintenanceScheduleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MaintenanceScheduleType" }),
);

export type MaintenanceScheduleType = typeof MaintenanceScheduleType.Type;

export const RouterOutputRoutedState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouterOutputRoutedState" }),
);

export type RouterOutputRoutedState = typeof RouterOutputRoutedState.Type;

export const UpdateEgressGatewayBridgeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxBitrate: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "UpdateEgressGatewayBridgeRequest" }),
  );

export type UpdateEgressGatewayBridgeRequest =
  typeof UpdateEgressGatewayBridgeRequest.Type;

export const UpdateIngressGatewayBridgeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxBitrate: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      maxOutputs: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "UpdateIngressGatewayBridgeRequest" }),
  );

export type UpdateIngressGatewayBridgeRequest =
  typeof UpdateIngressGatewayBridgeRequest.Type;

export const DesiredState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DesiredState" }),
);

export type DesiredState = typeof DesiredState.Type;

export const EntitlementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EntitlementStatus" }),
);

export type EntitlementStatus = typeof EntitlementStatus.Type;

export const MediaStreamType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MediaStreamType" }),
);

export type MediaStreamType = typeof MediaStreamType.Type;

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Protocol" }),
);

export type Protocol = typeof Protocol.Type;

export const VpcInterfaceAttachment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcInterfaceName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VpcInterfaceAttachment" }),
);

export type VpcInterfaceAttachment = typeof VpcInterfaceAttachment.Type;

export const OutputStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutputStatus" }),
);

export type OutputStatus = typeof OutputStatus.Type;

export const State = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "State" }),
);

export type State = typeof State.Type;

export const NdiOutputTimecodeSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NdiOutputTimecodeSource" }),
);

export type NdiOutputTimecodeSource = typeof NdiOutputTimecodeSource.Type;

export const NdiSourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    audioReferenceLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-40).annotate({
            expected: "a value greater than or equal to -40",
          }),
          isLessThanOrEqualTo(0).annotate({
            expected: "a value less than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "NdiSourceSettings" }),
);

export type NdiSourceSettings = typeof NdiSourceSettings.Type;

export const BridgePlacement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BridgePlacement" }),
);

export type BridgePlacement = typeof BridgePlacement.Type;

export const BridgeFlowOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowArn: Schema_String,
    flowSourceArn: Schema_String,
    name: Schema_String,
  }).annotate({ identifier: "BridgeFlowOutput" }),
);

export type BridgeFlowOutput = typeof BridgeFlowOutput.Type;

export const NetworkInterfaceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkInterfaceType" }),
);

export type NetworkInterfaceType = typeof NetworkInterfaceType.Type;

export const EndpointLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointLifecycle" }),
);

export type EndpointLifecycle = typeof EndpointLifecycle.Type;

export const DestinationEndpointMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "DestinationEndpointMessage" }),
);

export type DestinationEndpointMessage = typeof DestinationEndpointMessage.Type;

export const DestinationEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DestinationEndpointType" }),
);

export type DestinationEndpointType = typeof DestinationEndpointType.Type;

export const ResourceShareOwnership = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceShareOwnership" }),
);

export type ResourceShareOwnership = typeof ResourceShareOwnership.Type;

export const DestinationEndpointRegistrationState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DestinationEndpointRegistrationState",
    }),
  );

export type DestinationEndpointRegistrationState =
  typeof DestinationEndpointRegistrationState.Type;

export const DestinationEndpointConnectionState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DestinationEndpointConnectionState",
    }),
  );

export type DestinationEndpointConnectionState =
  typeof DestinationEndpointConnectionState.Type;

export const EndpointEncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointEncryptionType" }),
);

export type EndpointEncryptionType = typeof EndpointEncryptionType.Type;

export const RouterInputType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouterInputType" }),
);

export type RouterInputType = typeof RouterInputType.Type;

export const RouterInputMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "RouterInputMessage" }),
);

export type RouterInputMessage = typeof RouterInputMessage.Type;

export const MaintenanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MaintenanceType" }),
);

export type MaintenanceType = typeof MaintenanceType.Type;

export const RouterContentQualityAnalysisType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "RouterContentQualityAnalysisType" }),
  );

export type RouterContentQualityAnalysisType =
  typeof RouterContentQualityAnalysisType.Type;

export const RouterNetworkInterfaceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouterNetworkInterfaceType" }),
);

export type RouterNetworkInterfaceType = typeof RouterNetworkInterfaceType.Type;

export const RouterOutputType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouterOutputType" }),
);

export type RouterOutputType = typeof RouterOutputType.Type;

export const RouterOutputMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "RouterOutputMessage" }),
);

export type RouterOutputMessage = typeof RouterOutputMessage.Type;

export const SourceEndpointMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "SourceEndpointMessage" }),
);

export type SourceEndpointMessage = typeof SourceEndpointMessage.Type;

export const SourceEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceEndpointType" }),
);

export type SourceEndpointType = typeof SourceEndpointType.Type;

export const SourceEndpointRegistrationState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "SourceEndpointRegistrationState" }),
);

export type SourceEndpointRegistrationState =
  typeof SourceEndpointRegistrationState.Type;

export const SourceEndpointConnectionState = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SourceEndpointConnectionState" }),
);

export type SourceEndpointConnectionState =
  typeof SourceEndpointConnectionState.Type;

export const FailoverMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FailoverMode" }),
);

export type FailoverMode = typeof FailoverMode.Type;

export const SourcePriority = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    primarySource: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SourcePriority" }),
);

export type SourcePriority = typeof SourcePriority.Type;

export const BridgeState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BridgeState" }),
);

export type BridgeState = typeof BridgeState.Type;

export const EgressGatewayBridge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceId: optionalKey(optionalRestJsonMember(Schema_String)),
    maxBitrate: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "EgressGatewayBridge" }),
);

export type EgressGatewayBridge = typeof EgressGatewayBridge.Type;

export const IngressGatewayBridge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceId: optionalKey(optionalRestJsonMember(Schema_String)),
    maxBitrate: Schema_Number.check(Schema_isFinite()),
    maxOutputs: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "IngressGatewayBridge" }),
);

export type IngressGatewayBridge = typeof IngressGatewayBridge.Type;

export const MaintenanceDay = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MaintenanceDay" }),
);

export type MaintenanceDay = typeof MaintenanceDay.Type;

export const ThumbnailState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThumbnailState" }),
);

export type ThumbnailState = typeof ThumbnailState.Type;

export const ContentQualityAnalysisState = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ContentQualityAnalysisState" }),
);

export type ContentQualityAnalysisState =
  typeof ContentQualityAnalysisState.Type;

export const NdiState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NdiState" }),
);

export type NdiState = typeof NdiState.Type;

export const NdiDiscoveryServerConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    discoveryServerAddress: Schema_String,
    discoveryServerPort: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    vpcInterfaceAdapter: Schema_String,
  }).annotate({ identifier: "NdiDiscoveryServerConfig" }),
);

export type NdiDiscoveryServerConfig = typeof NdiDiscoveryServerConfig.Type;

export const EncodingProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncodingProfile" }),
);

export type EncodingProfile = typeof EncodingProfile.Type;

export const GatewayState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GatewayState" }),
);

export type GatewayState = typeof GatewayState.Type;

export const RouterInputTransitEncryptionKeyType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RouterInputTransitEncryptionKeyType",
    }),
  );

export type RouterInputTransitEncryptionKeyType =
  typeof RouterInputTransitEncryptionKeyType.Type;

export const DefaultMaintenanceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "DefaultMaintenanceConfiguration" }),
);

export type DefaultMaintenanceConfiguration =
  typeof DefaultMaintenanceConfiguration.Type;

export const VpcRouterNetworkInterfaceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      securityGroupIds: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(5),
      ),
      subnetId: Schema_String,
    }).annotate({ identifier: "VpcRouterNetworkInterfaceConfiguration" }),
  );

export type VpcRouterNetworkInterfaceConfiguration =
  typeof VpcRouterNetworkInterfaceConfiguration.Type;

export const FabricLatencyMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FabricLatencyMode" }),
);

export type FabricLatencyMode = typeof FabricLatencyMode.Type;

export const FabricSwitchingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FabricSwitchingMode" }),
);

export type FabricSwitchingMode = typeof FabricSwitchingMode.Type;

export const NdiSourceInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceName: Schema_String,
  }).annotate({ identifier: "NdiSourceInfo" }),
);

export type NdiSourceInfo = typeof NdiSourceInfo.Type;

export const ConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionStatus" }),
);

export type ConnectionStatus = typeof ConnectionStatus.Type;

export const DurationUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DurationUnits" }),
);

export type DurationUnits = typeof DurationUnits.Type;

export const PriceUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PriceUnits" }),
);

export type PriceUnits = typeof PriceUnits.Type;

export const ReservationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReservationState" }),
);

export type ReservationState = typeof ReservationState.Type;

export const ResourceShareState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceShareState" }),
);

export type ResourceShareState = typeof ResourceShareState.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const RouterInputDestinationEndpointConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      routerInputArn: Schema_String.check(schemaPattern_4),
    }).annotate({ identifier: "RouterInputDestinationEndpointConfiguration" }),
  );

export type RouterInputDestinationEndpointConfiguration =
  typeof RouterInputDestinationEndpointConfiguration.Type;

export const RouterOutputSourceEndpointConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      routerOutputArn: Schema_String.check(schemaPattern_6),
    }).annotate({ identifier: "RouterOutputSourceEndpointConfiguration" }),
  );

export type RouterOutputSourceEndpointConfiguration =
  typeof RouterOutputSourceEndpointConfiguration.Type;

export const WindowMaintenanceSchedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    start: Schema_String.annotate({ format: "date-time" }),
    end: Schema_String.annotate({ format: "date-time" }),
    scheduledTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "WindowMaintenanceSchedule" }),
);

export type WindowMaintenanceSchedule = typeof WindowMaintenanceSchedule.Type;

export const MulticastSourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    multicastSourceIp: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MulticastSourceSettings" }),
);

export type MulticastSourceSettings = typeof MulticastSourceSettings.Type;

export const Algorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Algorithm" }),
);

export type Algorithm = typeof Algorithm.Type;

export const KeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KeyType" }),
);

export type KeyType = typeof KeyType.Type;

export const EncodingName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncodingName" }),
);

export type EncodingName = typeof EncodingName.Type;

export const FlowTransitEncryptionKeyType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "FlowTransitEncryptionKeyType" }),
);

export type FlowTransitEncryptionKeyType =
  typeof FlowTransitEncryptionKeyType.Type;

export const ConsumedResourceShareDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ownerAccountId: Schema_String,
    }).annotate({ identifier: "ConsumedResourceShareDetails" }),
);

export type ConsumedResourceShareDetails =
  typeof ConsumedResourceShareDetails.Type;

export const AutomaticEndpointEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "AutomaticEndpointEncryptionConfiguration" }),
  );

export type AutomaticEndpointEncryptionConfiguration =
  typeof AutomaticEndpointEncryptionConfiguration.Type;

export const StandardDestinationEndpointAssociatedResourceDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "StandardDestinationEndpointAssociatedResourceDetails",
    }),
  );

export type StandardDestinationEndpointAssociatedResourceDetails =
  typeof StandardDestinationEndpointAssociatedResourceDetails.Type;

export const DestinationEndpointRouterInputStreamDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "DestinationEndpointRouterInputStreamDetails" }),
  );

export type DestinationEndpointRouterInputStreamDetails =
  typeof DestinationEndpointRouterInputStreamDetails.Type;

export const MediaLiveChannelRouterInputStreamDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "MediaLiveChannelRouterInputStreamDetails" }),
  );

export type MediaLiveChannelRouterInputStreamDetails =
  typeof MediaLiveChannelRouterInputStreamDetails.Type;

export const MediaConnectFlowRouterInputStreamDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "MediaConnectFlowRouterInputStreamDetails" }),
  );

export type MediaConnectFlowRouterInputStreamDetails =
  typeof MediaConnectFlowRouterInputStreamDetails.Type;

export const StandardRouterOutputStreamDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "StandardRouterOutputStreamDetails" }),
  );

export type StandardRouterOutputStreamDetails =
  typeof StandardRouterOutputStreamDetails.Type;

export const MediaConnectFlowRouterOutputStreamDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "MediaConnectFlowRouterOutputStreamDetails" }),
  );

export type MediaConnectFlowRouterOutputStreamDetails =
  typeof MediaConnectFlowRouterOutputStreamDetails.Type;

export const MediaLiveInputRouterOutputStreamDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "MediaLiveInputRouterOutputStreamDetails" }),
  );

export type MediaLiveInputRouterOutputStreamDetails =
  typeof MediaLiveInputRouterOutputStreamDetails.Type;

export const SourceEndpointRouterOutputStreamDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "SourceEndpointRouterOutputStreamDetails" }),
  );

export type SourceEndpointRouterOutputStreamDetails =
  typeof SourceEndpointRouterOutputStreamDetails.Type;

export const StandardSourceEndpointAssociatedResourceDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "StandardSourceEndpointAssociatedResourceDetails",
    }),
  );

export type StandardSourceEndpointAssociatedResourceDetails =
  typeof StandardSourceEndpointAssociatedResourceDetails.Type;

export const RouterInputProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouterInputProtocol" }),
);

export type RouterInputProtocol = typeof RouterInputProtocol.Type;

export const MediaLiveChannelPipelineId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MediaLiveChannelPipelineId" }),
);

export type MediaLiveChannelPipelineId = typeof MediaLiveChannelPipelineId.Type;

export const FailoverInputSourcePriorityMode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "FailoverInputSourcePriorityMode" }),
);

export type FailoverInputSourcePriorityMode =
  typeof FailoverInputSourcePriorityMode.Type;

export const SecretsManagerEncryptionKeyConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      secretArn: Schema_String.check(schemaPattern_21),
      roleArn: Schema_String.check(schemaPattern_22),
    }).annotate({ identifier: "SecretsManagerEncryptionKeyConfiguration" }),
  );

export type SecretsManagerEncryptionKeyConfiguration =
  typeof SecretsManagerEncryptionKeyConfiguration.Type;

export const AutomaticEncryptionKeyConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "AutomaticEncryptionKeyConfiguration" }),
  );

export type AutomaticEncryptionKeyConfiguration =
  typeof AutomaticEncryptionKeyConfiguration.Type;

export const Day = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Day" }),
);

export type Day = typeof Day.Type;

export const PublicRouterNetworkInterfaceRule =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cidr: Schema_String.check(schemaPattern_23),
    }).annotate({ identifier: "PublicRouterNetworkInterfaceRule" }),
  );

export type PublicRouterNetworkInterfaceRule =
  typeof PublicRouterNetworkInterfaceRule.Type;

export const RouterOutputProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouterOutputProtocol" }),
);

export type RouterOutputProtocol = typeof RouterOutputProtocol.Type;

export const MediaLiveInputPipelineId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MediaLiveInputPipelineId" }),
);

export type MediaLiveInputPipelineId = typeof MediaLiveInputPipelineId.Type;

export const ImmediateFabricSwitchingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "ImmediateFabricSwitchingConfiguration" }),
  );

export type ImmediateFabricSwitchingConfiguration =
  typeof ImmediateFabricSwitchingConfiguration.Type;

export const KeyFrameFabricSwitchingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      keyFrameWaitMilliseconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "KeyFrameFabricSwitchingConfiguration" }),
  );

export type KeyFrameFabricSwitchingConfiguration =
  typeof KeyFrameFabricSwitchingConfiguration.Type;

export const PidMapRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    matchExpression: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    action: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "PidMapRule" }),
);

export type PidMapRule = typeof PidMapRule.Type;

export const AutoPidMapConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startPid: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(32).annotate({
        expected: "a value greater than or equal to 32",
      }),
      isLessThanOrEqualTo(8190).annotate({
        expected: "a value less than or equal to 8190",
      }),
    ),
    pidsPerProgram: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(8158).annotate({
        expected: "a value less than or equal to 8158",
      }),
    ),
  }).annotate({ identifier: "AutoPidMapConfiguration" }),
);

export type AutoPidMapConfiguration = typeof AutoPidMapConfiguration.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const DestinationEndpointNetworkingType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DestinationEndpointNetworkingType" }),
  );

export type DestinationEndpointNetworkingType =
  typeof DestinationEndpointNetworkingType.Type;

export const DestinationEndpointProtocol = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DestinationEndpointProtocol" }),
);

export type DestinationEndpointProtocol =
  typeof DestinationEndpointProtocol.Type;

export const SourceEndpointNetworkingType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SourceEndpointNetworkingType" }),
);

export type SourceEndpointNetworkingType =
  typeof SourceEndpointNetworkingType.Type;

export const SourceEndpointProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceEndpointProtocol" }),
);

export type SourceEndpointProtocol = typeof SourceEndpointProtocol.Type;

export const Colorimetry = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Colorimetry" }),
);

export type Colorimetry = typeof Colorimetry.Type;

export const Range = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Range" }),
);

export type Range = typeof Range.Type;

export const ScanMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanMode" }),
);

export type ScanMode = typeof ScanMode.Type;

export const Tcs = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Tcs" }),
);

export type Tcs = typeof Tcs.Type;

export const InterfaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
  }).annotate({ identifier: "InterfaceRequest" }),
);

export type InterfaceRequest = typeof InterfaceRequest.Type;

export const EncoderProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncoderProfile" }),
);

export type EncoderProfile = typeof EncoderProfile.Type;

export const TlsEncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TlsEncryptionType" }),
);

export type TlsEncryptionType = typeof TlsEncryptionType.Type;

export const ManualRtmpPushNamingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      applicationName: Schema_String,
      streamName: Schema_String,
    }).annotate({ identifier: "ManualRtmpPushNamingConfiguration" }),
  );

export type ManualRtmpPushNamingConfiguration =
  typeof ManualRtmpPushNamingConfiguration.Type;

export const AutomaticRtmpPushNamingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "AutomaticRtmpPushNamingConfiguration" }),
  );

export type AutomaticRtmpPushNamingConfiguration =
  typeof AutomaticRtmpPushNamingConfiguration.Type;

export const Interface = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
  }).annotate({ identifier: "Interface" }),
);

export type Interface = typeof Interface.Type;

export const RtmpPushNamingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RtmpPushNamingType" }),
);

export type RtmpPushNamingType = typeof RtmpPushNamingType.Type;

export const EndpointEncryptionSecretType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EndpointEncryptionSecretType" }),
);

export type EndpointEncryptionSecretType =
  typeof EndpointEncryptionSecretType.Type;

export const EndpointEncryptionSecretConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      secretArn: Schema_String.check(schemaPattern_21),
    }).annotate({ identifier: "EndpointEncryptionSecretConfiguration" }),
  );

export type EndpointEncryptionSecretConfiguration =
  typeof EndpointEncryptionSecretConfiguration.Type;

export const RtmpPushStreamDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: Schema_String,
    streamName: Schema_String,
  }).annotate({ identifier: "RtmpPushStreamDetails" }),
);

export type RtmpPushStreamDetails = typeof RtmpPushStreamDetails.Type;

export const MergeRouterInputIndexedStreamDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceIndex: Schema_Number.check(Schema_isFinite()),
      sourceIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "MergeRouterInputIndexedStreamDetails" }),
  );

export type MergeRouterInputIndexedStreamDetails =
  typeof MergeRouterInputIndexedStreamDetails.Type;

export const RistRouterInputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      port: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(3000).annotate({
          expected: "a value greater than or equal to 3000",
        }),
        isLessThanOrEqualTo(30000).annotate({
          expected: "a value less than or equal to 30000",
        }),
      ),
      recoveryLatencyMilliseconds: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    }).annotate({ identifier: "RistRouterInputConfiguration" }),
);

export type RistRouterInputConfiguration =
  typeof RistRouterInputConfiguration.Type;

export const MediaLiveTransitEncryptionKeyType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "MediaLiveTransitEncryptionKeyType" }),
  );

export type MediaLiveTransitEncryptionKeyType =
  typeof MediaLiveTransitEncryptionKeyType.Type;

export const RistRouterOutputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      destinationAddress: Schema_String,
      destinationPort: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    }).annotate({ identifier: "RistRouterOutputConfiguration" }),
);

export type RistRouterOutputConfiguration =
  typeof RistRouterOutputConfiguration.Type;

export const Passthrough = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Passthrough" }),
);

export type Passthrough = typeof Passthrough.Type;

export const FrameResolution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    frameHeight: Schema_Number.check(Schema_isFinite()),
    frameWidth: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "FrameResolution" }),
);

export type FrameResolution = typeof FrameResolution.Type;

export const SourceMediaStreamType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceMediaStreamType" }),
);

export type SourceMediaStreamType = typeof SourceMediaStreamType.Type;

export const VpcDestinationEndpointNetworkingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      securityGroupIds: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(5),
      ),
      subnetId: Schema_String,
    }).annotate({
      identifier: "VpcDestinationEndpointNetworkingConfiguration",
    }),
  );

export type VpcDestinationEndpointNetworkingConfiguration =
  typeof VpcDestinationEndpointNetworkingConfiguration.Type;

export const RistStandardDestinationEndpointConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationAddress: Schema_String,
      destinationIngestPort: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        isLessThanOrEqualTo(65531).annotate({
          expected: "a value less than or equal to 65531",
        }),
      ),
    }).annotate({ identifier: "RistStandardDestinationEndpointConfiguration" }),
  );

export type RistStandardDestinationEndpointConfiguration =
  typeof RistStandardDestinationEndpointConfiguration.Type;

export const VpcSourceEndpointNetworkingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      securityGroupIds: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(5),
      ),
      subnetId: Schema_String,
    }).annotate({ identifier: "VpcSourceEndpointNetworkingConfiguration" }),
  );

export type VpcSourceEndpointNetworkingConfiguration =
  typeof VpcSourceEndpointNetworkingConfiguration.Type;

export const RistStandardSourceEndpointConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationIngestPort: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(3000).annotate({
          expected: "a value greater than or equal to 3000",
        }),
        isLessThanOrEqualTo(30000).annotate({
          expected: "a value less than or equal to 30000",
        }),
      ),
      recoveryLatencyMilliseconds: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    }).annotate({ identifier: "RistStandardSourceEndpointConfiguration" }),
  );

export type RistStandardSourceEndpointConfiguration =
  typeof RistStandardSourceEndpointConfiguration.Type;

export const PublicTlsEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "PublicTlsEncryptionConfiguration" }),
  );

export type PublicTlsEncryptionConfiguration =
  typeof PublicTlsEncryptionConfiguration.Type;

export const ForwardErrorCorrectionState = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ForwardErrorCorrectionState" }),
);

export type ForwardErrorCorrectionState =
  typeof ForwardErrorCorrectionState.Type;

export const VideoColorimetry = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoColorimetry" }),
);

export type VideoColorimetry = typeof VideoColorimetry.Type;

export const VideoTransferCharacteristics = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "VideoTransferCharacteristics" }),
);

export type VideoTransferCharacteristics =
  typeof VideoTransferCharacteristics.Type;

export const VideoMatrixCoefficients = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoMatrixCoefficients" }),
);

export type VideoMatrixCoefficients = typeof VideoMatrixCoefficients.Type;

export const PublicDestinationEndpointNetworkingConfigurationAllowRule =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cidr: Schema_String.check(schemaPattern_23),
    }).annotate({
      identifier: "PublicDestinationEndpointNetworkingConfigurationAllowRule",
    }),
  );

export type PublicDestinationEndpointNetworkingConfigurationAllowRule =
  typeof PublicDestinationEndpointNetworkingConfigurationAllowRule.Type;

export const PublicSourceEndpointNetworkingConfigurationAllowRule =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      cidr: Schema_String.check(schemaPattern_23),
    }).annotate({
      identifier: "PublicSourceEndpointNetworkingConfigurationAllowRule",
    }),
  );

export type PublicSourceEndpointNetworkingConfigurationAllowRule =
  typeof PublicSourceEndpointNetworkingConfigurationAllowRule.Type;

export const ListTagsForGlobalResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(__mapOfString)),
    }),
  );

export type ListTagsForGlobalResourceResponseContent =
  typeof ListTagsForGlobalResourceResponseContent.Type;

export const ListTagsForResourceResponseContent =
  ListTagsForGlobalResourceResponseContent;

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagGlobalResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    tags: __mapOfString,
  }),
);

export type TagGlobalResourceRequest = typeof TagGlobalResourceRequest.Type;

export const TagResourceRequest = TagGlobalResourceRequest;

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    egressCidrBlocks: Schema_Array(Schema_String),
    name: Schema_String,
    networks: Schema_Array(GatewayNetwork),
  }),
);

export type CreateGatewayRequest = typeof CreateGatewayRequest.Type;

export const DeleteFlowResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(Status)),
  }),
);

export type DeleteFlowResponseContent = typeof DeleteFlowResponseContent.Type;

export const StartFlowResponseContent = DeleteFlowResponseContent;

export type StartFlowResponseContent = typeof StartFlowResponseContent.Type;

export const StopFlowResponseContent = DeleteFlowResponseContent;

export type StopFlowResponseContent = typeof StopFlowResponseContent.Type;

export const DeleteRouterInputResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String.check(schemaPattern_4),
      name: Schema_String,
      state: RouterInputState,
    }),
  );

export type DeleteRouterInputResponseContent =
  typeof DeleteRouterInputResponseContent.Type;

export const RestartRouterInputResponseContent =
  DeleteRouterInputResponseContent;

export type RestartRouterInputResponseContent =
  typeof RestartRouterInputResponseContent.Type;

export const StopRouterInputResponseContent = DeleteRouterInputResponseContent;

export type StopRouterInputResponseContent =
  typeof StopRouterInputResponseContent.Type;

export const DeleteRouterNetworkInterfaceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String.check(schemaPattern_5),
      name: Schema_String,
      state: RouterNetworkInterfaceState,
    }),
  );

export type DeleteRouterNetworkInterfaceResponseContent =
  typeof DeleteRouterNetworkInterfaceResponseContent.Type;

export const DeleteRouterOutputResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String.check(schemaPattern_6),
      name: Schema_String,
      state: RouterOutputState,
    }),
  );

export type DeleteRouterOutputResponseContent =
  typeof DeleteRouterOutputResponseContent.Type;

export const RestartRouterOutputResponseContent =
  DeleteRouterOutputResponseContent;

export type RestartRouterOutputResponseContent =
  typeof RestartRouterOutputResponseContent.Type;

export const StopRouterOutputResponseContent =
  DeleteRouterOutputResponseContent;

export type StopRouterOutputResponseContent =
  typeof StopRouterOutputResponseContent.Type;

export const DeregisterGatewayInstanceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayInstanceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      instanceState: optionalKey(optionalRestJsonMember(InstanceState)),
    }),
  );

export type DeregisterGatewayInstanceResponseContent =
  typeof DeregisterGatewayInstanceResponseContent.Type;

export const ListedGatewayInstance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayArn: Schema_String,
    gatewayInstanceArn: Schema_String,
    instanceId: Schema_String,
    instanceState: optionalKey(optionalRestJsonMember(InstanceState)),
  }).annotate({ identifier: "ListedGatewayInstance" }),
);

export type ListedGatewayInstance = typeof ListedGatewayInstance.Type;

export const ThumbnailDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowArn: Schema_String,
    thumbnail: optionalKey(optionalRestJsonMember(Schema_String)),
    thumbnailMessages: Schema_Array(MessageDetail),
    timecode: optionalKey(optionalRestJsonMember(Schema_String)),
    timestamp: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ThumbnailDetails" }),
);

export type ThumbnailDetails = typeof ThumbnailDetails.Type;

export const ListEntitlementsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      entitlements: optionalKey(
        optionalRestJsonMember(Schema_Array(ListedEntitlement)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListEntitlementsResponseContent =
  typeof ListEntitlementsResponseContent.Type;

export const TakeRouterInputResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      routedState: RouterOutputRoutedState,
      routerOutputArn: Schema_String.check(schemaPattern_6),
      routerOutputName: Schema_String,
      routerInputArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      routerInputName: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type TakeRouterInputResponseContent =
  typeof TakeRouterInputResponseContent.Type;

export const UpdateBridgeStateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BridgeArn: Schema_String.check(schemaPattern),
    desiredState: DesiredState,
  }),
);

export type UpdateBridgeStateRequest = typeof UpdateBridgeStateRequest.Type;

export const UpdateBridgeStateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      bridgeArn: optionalKey(optionalRestJsonMember(Schema_String)),
      desiredState: optionalKey(optionalRestJsonMember(DesiredState)),
    }),
  );

export type UpdateBridgeStateResponseContent =
  typeof UpdateBridgeStateResponseContent.Type;

export const UpdateBridgeNetworkOutputRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ipAddress: optionalKey(optionalRestJsonMember(Schema_String)),
      networkName: optionalKey(optionalRestJsonMember(Schema_String)),
      port: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      protocol: optionalKey(optionalRestJsonMember(Protocol)),
      ttl: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "UpdateBridgeNetworkOutputRequest" }),
  );

export type UpdateBridgeNetworkOutputRequest =
  typeof UpdateBridgeNetworkOutputRequest.Type;

export const AddBridgeNetworkOutputRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ipAddress: Schema_String,
      name: Schema_String,
      networkName: Schema_String,
      port: Schema_Number.check(Schema_isFinite()),
      protocol: Protocol,
      ttl: Schema_Number.check(Schema_isFinite()),
    }).annotate({ identifier: "AddBridgeNetworkOutputRequest" }),
);

export type AddBridgeNetworkOutputRequest =
  typeof AddBridgeNetworkOutputRequest.Type;

export const BridgeNetworkOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ipAddress: Schema_String,
    name: Schema_String,
    networkName: Schema_String,
    port: Schema_Number.check(Schema_isFinite()),
    protocol: Protocol,
    ttl: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "BridgeNetworkOutput" }),
);

export type BridgeNetworkOutput = typeof BridgeNetworkOutput.Type;

export const UpdateBridgeFlowSourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      flowArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      flowVpcInterfaceAttachment: optionalKey(
        optionalRestJsonMember(VpcInterfaceAttachment),
      ),
    }).annotate({ identifier: "UpdateBridgeFlowSourceRequest" }),
);

export type UpdateBridgeFlowSourceRequest =
  typeof UpdateBridgeFlowSourceRequest.Type;

export const UpdateGatewayBridgeSourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      bridgeArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      vpcInterfaceAttachment: optionalKey(
        optionalRestJsonMember(VpcInterfaceAttachment),
      ),
    }).annotate({ identifier: "UpdateGatewayBridgeSourceRequest" }),
  );

export type UpdateGatewayBridgeSourceRequest =
  typeof UpdateGatewayBridgeSourceRequest.Type;

export const AddBridgeFlowSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowArn: Schema_String.check(schemaPattern_2),
    flowVpcInterfaceAttachment: optionalKey(
      optionalRestJsonMember(VpcInterfaceAttachment),
    ),
    name: Schema_String,
  }).annotate({ identifier: "AddBridgeFlowSourceRequest" }),
);

export type AddBridgeFlowSourceRequest = typeof AddBridgeFlowSourceRequest.Type;

export const BridgeFlowSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowArn: Schema_String,
    flowVpcInterfaceAttachment: optionalKey(
      optionalRestJsonMember(VpcInterfaceAttachment),
    ),
    name: Schema_String,
    outputArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BridgeFlowSource" }),
);

export type BridgeFlowSource = typeof BridgeFlowSource.Type;

export const SetGatewayBridgeSourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      bridgeArn: Schema_String.check(schemaPattern),
      vpcInterfaceAttachment: optionalKey(
        optionalRestJsonMember(VpcInterfaceAttachment),
      ),
    }).annotate({ identifier: "SetGatewayBridgeSourceRequest" }),
);

export type SetGatewayBridgeSourceRequest =
  typeof SetGatewayBridgeSourceRequest.Type;

export const GatewayBridgeSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bridgeArn: Schema_String,
    vpcInterfaceAttachment: optionalKey(
      optionalRestJsonMember(VpcInterfaceAttachment),
    ),
  }).annotate({ identifier: "GatewayBridgeSource" }),
);

export type GatewayBridgeSource = typeof GatewayBridgeSource.Type;

export const SilentAudio = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    state: optionalKey(optionalRestJsonMember(State)),
    thresholdSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SilentAudio" }),
);

export type SilentAudio = typeof SilentAudio.Type;

export const BlackFrames = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    state: optionalKey(optionalRestJsonMember(State)),
    thresholdSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "BlackFrames" }),
);

export type BlackFrames = typeof BlackFrames.Type;

export const FrozenFrames = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    state: optionalKey(optionalRestJsonMember(State)),
    thresholdSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FrozenFrames" }),
);

export type FrozenFrames = typeof FrozenFrames.Type;

export const UpdateGatewayInstanceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      bridgePlacement: optionalKey(optionalRestJsonMember(BridgePlacement)),
      GatewayInstanceArn: Schema_String.check(schemaPattern_11),
    }),
);

export type UpdateGatewayInstanceRequest =
  typeof UpdateGatewayInstanceRequest.Type;

export const UpdateGatewayInstanceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      bridgePlacement: optionalKey(optionalRestJsonMember(BridgePlacement)),
      gatewayInstanceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateGatewayInstanceResponseContent =
  typeof UpdateGatewayInstanceResponseContent.Type;

export const VpcInterfaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    networkInterfaceType: optionalKey(
      optionalRestJsonMember(NetworkInterfaceType),
    ),
    roleArn: Schema_String,
    securityGroupIds: Schema_Array(Schema_String),
    subnetId: Schema_String,
    vpcInterfaceTags: optionalKey(optionalRestJsonMember(__mapOfString)),
  }).annotate({ identifier: "VpcInterfaceRequest" }),
);

export type VpcInterfaceRequest = typeof VpcInterfaceRequest.Type;

export const VpcInterface = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    networkInterfaceIds: Schema_Array(Schema_String),
    networkInterfaceType: NetworkInterfaceType,
    roleArn: Schema_String,
    securityGroupIds: Schema_Array(Schema_String),
    subnetId: Schema_String,
  }).annotate({ identifier: "VpcInterface" }),
);

export type VpcInterface = typeof VpcInterface.Type;

export const DestinationEndpointFilter = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        regionNames: Schema_Array(Schema_String),
      }).annotate({ title: "regionNames" }),
      Struct({
        destinationTypes: Schema_Array(DestinationEndpointType),
      }).annotate({ title: "destinationTypes" }),
      Struct({
        nameContains: Schema_Array(Schema_String),
      }).annotate({ title: "nameContains" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DestinationEndpointFilter" }),
);

export type DestinationEndpointFilter = typeof DestinationEndpointFilter.Type;

export const RouterInputFilter = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        nameContains: Schema_Array(Schema_String),
      }).annotate({ title: "nameContains" }),
      Struct({
        regionNames: Schema_Array(Schema_String),
      }).annotate({ title: "regionNames" }),
      Struct({
        networkInterfaceArns: Schema_Array(
          Schema_String.check(schemaPattern_5),
        ),
      }).annotate({ title: "networkInterfaceArns" }),
      Struct({
        routingScopes: Schema_Array(RoutingScope),
      }).annotate({ title: "routingScopes" }),
      Struct({
        inputTypes: Schema_Array(RouterInputType),
      }).annotate({ title: "inputTypes" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RouterInputFilter" }),
);

export type RouterInputFilter = typeof RouterInputFilter.Type;

export const RouterInputThumbnailDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      thumbnailMessages: Schema_Array(RouterInputMessage),
      thumbnail: optionalKey(optionalRestJsonMember(Schema_String)),
      timecode: optionalKey(optionalRestJsonMember(Schema_String)),
      timestamp: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "RouterInputThumbnailDetails" }),
);

export type RouterInputThumbnailDetails =
  typeof RouterInputThumbnailDetails.Type;

export const RouterInputDestinationEndpointAssociatedResourceDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String,
      maximumBitrate: Schema_Number.check(Schema_isFinite()),
      state: RouterInputState,
      messages: Schema_Array(RouterInputMessage),
    }).annotate({
      identifier: "RouterInputDestinationEndpointAssociatedResourceDetails",
    }),
  );

export type RouterInputDestinationEndpointAssociatedResourceDetails =
  typeof RouterInputDestinationEndpointAssociatedResourceDetails.Type;

export const RouterNetworkInterfaceFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          regionNames: Schema_Array(Schema_String),
        }).annotate({ title: "regionNames" }),
        Struct({
          networkInterfaceTypes: Schema_Array(RouterNetworkInterfaceType),
        }).annotate({ title: "networkInterfaceTypes" }),
        Struct({
          nameContains: Schema_Array(Schema_String),
        }).annotate({ title: "nameContains" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RouterNetworkInterfaceFilter" }),
);

export type RouterNetworkInterfaceFilter =
  typeof RouterNetworkInterfaceFilter.Type;

export const ListedRouterNetworkInterface = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String,
      arn: Schema_String.check(schemaPattern_5),
      id: Schema_String,
      networkInterfaceType: RouterNetworkInterfaceType,
      associatedOutputCount: Schema_Number.check(Schema_isFinite()),
      associatedInputCount: Schema_Number.check(Schema_isFinite()),
      state: RouterNetworkInterfaceState,
      regionName: Schema_String,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "ListedRouterNetworkInterface" }),
);

export type ListedRouterNetworkInterface =
  typeof ListedRouterNetworkInterface.Type;

export const RouterOutputFilter = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        regionNames: Schema_Array(Schema_String),
      }).annotate({ title: "regionNames" }),
      Struct({
        networkInterfaceArns: Schema_Array(
          Schema_String.check(schemaPattern_5),
        ),
      }).annotate({ title: "networkInterfaceArns" }),
      Struct({
        routingScopes: Schema_Array(RoutingScope),
      }).annotate({ title: "routingScopes" }),
      Struct({
        outputTypes: Schema_Array(RouterOutputType),
      }).annotate({ title: "outputTypes" }),
      Struct({
        routedInputArns: Schema_Array(Schema_String.check(schemaPattern_4)),
      }).annotate({ title: "routedInputArns" }),
      Struct({
        nameContains: Schema_Array(Schema_String),
      }).annotate({ title: "nameContains" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RouterOutputFilter" }),
);

export type RouterOutputFilter = typeof RouterOutputFilter.Type;

export const RouterOutputSourceEndpointAssociatedResourceDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String,
      maximumBitrate: Schema_Number.check(Schema_isFinite()),
      state: RouterOutputState,
      messages: Schema_Array(RouterOutputMessage),
    }).annotate({
      identifier: "RouterOutputSourceEndpointAssociatedResourceDetails",
    }),
  );

export type RouterOutputSourceEndpointAssociatedResourceDetails =
  typeof RouterOutputSourceEndpointAssociatedResourceDetails.Type;

export const SourceEndpointFilter = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        regionNames: Schema_Array(Schema_String),
      }).annotate({ title: "regionNames" }),
      Struct({
        sourceTypes: Schema_Array(SourceEndpointType),
      }).annotate({ title: "sourceTypes" }),
      Struct({
        nameContains: Schema_Array(Schema_String),
      }).annotate({ title: "nameContains" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SourceEndpointFilter" }),
);

export type SourceEndpointFilter = typeof SourceEndpointFilter.Type;

export const FailoverConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    failoverMode: optionalKey(optionalRestJsonMember(FailoverMode)),
    recoveryWindow: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sourcePriority: optionalKey(optionalRestJsonMember(SourcePriority)),
    state: optionalKey(optionalRestJsonMember(State)),
  }).annotate({ identifier: "FailoverConfig" }),
);

export type FailoverConfig = typeof FailoverConfig.Type;

export const UpdateFailoverConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    failoverMode: optionalKey(optionalRestJsonMember(FailoverMode)),
    recoveryWindow: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sourcePriority: optionalKey(optionalRestJsonMember(SourcePriority)),
    state: optionalKey(optionalRestJsonMember(State)),
  }).annotate({ identifier: "UpdateFailoverConfig" }),
);

export type UpdateFailoverConfig = typeof UpdateFailoverConfig.Type;

export const ListedBridge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bridgeArn: Schema_String,
    bridgeState: BridgeState,
    bridgeType: Schema_String,
    name: Schema_String,
    placementArn: Schema_String,
  }).annotate({ identifier: "ListedBridge" }),
);

export type ListedBridge = typeof ListedBridge.Type;

export const AddMaintenance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maintenanceDay: MaintenanceDay,
    maintenanceStartHour: Schema_String,
  }).annotate({ identifier: "AddMaintenance" }),
);

export type AddMaintenance = typeof AddMaintenance.Type;

export const UpdateMaintenance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maintenanceDay: optionalKey(optionalRestJsonMember(MaintenanceDay)),
    maintenanceScheduledDate: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    maintenanceStartHour: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UpdateMaintenance" }),
);

export type UpdateMaintenance = typeof UpdateMaintenance.Type;

export const Maintenance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maintenanceDay: optionalKey(optionalRestJsonMember(MaintenanceDay)),
    maintenanceDeadline: optionalKey(optionalRestJsonMember(Schema_String)),
    maintenanceScheduledDate: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    maintenanceStartHour: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Maintenance" }),
);

export type Maintenance = typeof Maintenance.Type;

export const BlackFramesConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    state: ContentQualityAnalysisState,
    thresholdSeconds: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(10).annotate({
        expected: "a value greater than or equal to 10",
      }),
      isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
    ),
  }).annotate({ identifier: "BlackFramesConfiguration" }),
);

export type BlackFramesConfiguration = typeof BlackFramesConfiguration.Type;

export const FrozenFramesConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    state: ContentQualityAnalysisState,
    thresholdSeconds: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(10).annotate({
        expected: "a value greater than or equal to 10",
      }),
      isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
    ),
  }).annotate({ identifier: "FrozenFramesConfiguration" }),
);

export type FrozenFramesConfiguration = typeof FrozenFramesConfiguration.Type;

export const SilentAudioConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    state: ContentQualityAnalysisState,
    thresholdSeconds: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(10).annotate({
        expected: "a value greater than or equal to 10",
      }),
      isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
    ),
  }).annotate({ identifier: "SilentAudioConfiguration" }),
);

export type SilentAudioConfiguration = typeof SilentAudioConfiguration.Type;

export const NdiConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ndiState: optionalKey(optionalRestJsonMember(NdiState)),
    machineName: optionalKey(optionalRestJsonMember(Schema_String)),
    ndiDiscoveryServers: optionalKey(
      optionalRestJsonMember(Schema_Array(NdiDiscoveryServerConfig)),
    ),
  }).annotate({ identifier: "NdiConfig" }),
);

export type NdiConfig = typeof NdiConfig.Type;

export const EncodingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    encodingProfile: optionalKey(optionalRestJsonMember(EncodingProfile)),
    videoMaxBitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "EncodingConfig" }),
);

export type EncodingConfig = typeof EncodingConfig.Type;

export const Gateway = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    egressCidrBlocks: Schema_Array(Schema_String),
    gatewayArn: Schema_String,
    gatewayMessages: optionalKey(
      optionalRestJsonMember(Schema_Array(MessageDetail)),
    ),
    gatewayState: optionalKey(optionalRestJsonMember(GatewayState)),
    name: Schema_String,
    networks: Schema_Array(GatewayNetwork),
  }).annotate({ identifier: "Gateway" }),
);

export type Gateway = typeof Gateway.Type;

export const ListedGateway = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayArn: Schema_String,
    gatewayState: GatewayState,
    name: Schema_String,
  }).annotate({ identifier: "ListedGateway" }),
);

export type ListedGateway = typeof ListedGateway.Type;

export const GatewayInstance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bridgePlacement: BridgePlacement,
    connectionStatus: ConnectionStatus,
    gatewayArn: Schema_String,
    gatewayInstanceArn: Schema_String,
    instanceId: Schema_String,
    instanceMessages: optionalKey(
      optionalRestJsonMember(Schema_Array(MessageDetail)),
    ),
    instanceState: InstanceState,
    runningBridgeCount: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "GatewayInstance" }),
);

export type GatewayInstance = typeof GatewayInstance.Type;

export const ListedDestinationEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    arn: Schema_String.check(
      isMinCodePoints(64),
      isMaxCodePoints(128),
      schemaPattern_3,
    ),
    id: Schema_String,
    destinationType: DestinationEndpointType,
    regionName: Schema_String,
    availabilityZone: optionalKey(optionalRestJsonMember(Schema_String)),
    availabilityZoneId: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    lifecycleManagement: EndpointLifecycle,
    messageCount: Schema_Number.check(Schema_isFinite()),
    resourceShareOwnership: ResourceShareOwnership,
    resourceShareState: ResourceShareState,
    registrationState: DestinationEndpointRegistrationState,
    connectionState: DestinationEndpointConnectionState,
    decryptionType: optionalKey(optionalRestJsonMember(EndpointEncryptionType)),
    connectedSource: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(64),
          isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
    associatedResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ListedDestinationEndpoint" }),
);

export type ListedDestinationEndpoint = typeof ListedDestinationEndpoint.Type;

export const ListedSourceEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    arn: Schema_String.check(
      isMinCodePoints(64),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    id: Schema_String,
    sourceType: SourceEndpointType,
    regionName: Schema_String,
    availabilityZone: optionalKey(optionalRestJsonMember(Schema_String)),
    availabilityZoneId: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    lifecycleManagement: EndpointLifecycle,
    messageCount: Schema_Number.check(Schema_isFinite()),
    resourceShareOwnership: ResourceShareOwnership,
    resourceShareState: ResourceShareState,
    registrationState: SourceEndpointRegistrationState,
    connectionState: SourceEndpointConnectionState,
    encryptionType: optionalKey(optionalRestJsonMember(EndpointEncryptionType)),
    connectedDestinationCount: Schema_Number.check(Schema_isFinite()),
    associatedResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ListedSourceEndpoint" }),
);

export type ListedSourceEndpoint = typeof ListedSourceEndpoint.Type;

export const OwnedResourceShareDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    shareState: ResourceShareState,
  }).annotate({ identifier: "OwnedResourceShareDetails" }),
);

export type OwnedResourceShareDetails = typeof OwnedResourceShareDetails.Type;

export const MaintenanceSchedule = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        window: WindowMaintenanceSchedule,
      }).annotate({ title: "window" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MaintenanceSchedule" }),
);

export type MaintenanceSchedule = typeof MaintenanceSchedule.Type;

export const UpdateBridgeNetworkSourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      multicastIp: optionalKey(optionalRestJsonMember(Schema_String)),
      multicastSourceSettings: optionalKey(
        optionalRestJsonMember(MulticastSourceSettings),
      ),
      networkName: optionalKey(optionalRestJsonMember(Schema_String)),
      port: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      protocol: optionalKey(optionalRestJsonMember(Protocol)),
    }).annotate({ identifier: "UpdateBridgeNetworkSourceRequest" }),
  );

export type UpdateBridgeNetworkSourceRequest =
  typeof UpdateBridgeNetworkSourceRequest.Type;

export const AddBridgeNetworkSourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      multicastIp: Schema_String,
      multicastSourceSettings: optionalKey(
        optionalRestJsonMember(MulticastSourceSettings),
      ),
      name: Schema_String,
      networkName: Schema_String,
      port: Schema_Number.check(Schema_isFinite()),
      protocol: Protocol,
    }).annotate({ identifier: "AddBridgeNetworkSourceRequest" }),
);

export type AddBridgeNetworkSourceRequest =
  typeof AddBridgeNetworkSourceRequest.Type;

export const BridgeNetworkSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    multicastIp: Schema_String,
    multicastSourceSettings: optionalKey(
      optionalRestJsonMember(MulticastSourceSettings),
    ),
    name: Schema_String,
    networkName: Schema_String,
    port: Schema_Number.check(Schema_isFinite()),
    protocol: Protocol,
  }).annotate({ identifier: "BridgeNetworkSource" }),
);

export type BridgeNetworkSource = typeof BridgeNetworkSource.Type;

export const UpdateEncryption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    algorithm: optionalKey(optionalRestJsonMember(Algorithm)),
    constantInitializationVector: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    deviceId: optionalKey(optionalRestJsonMember(Schema_String)),
    keyType: optionalKey(optionalRestJsonMember(KeyType)),
    region: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    secretArn: optionalKey(optionalRestJsonMember(Schema_String)),
    url: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UpdateEncryption" }),
);

export type UpdateEncryption = typeof UpdateEncryption.Type;

export const Encryption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    algorithm: optionalKey(optionalRestJsonMember(Algorithm)),
    constantInitializationVector: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    deviceId: optionalKey(optionalRestJsonMember(Schema_String)),
    keyType: optionalKey(optionalRestJsonMember(KeyType)),
    region: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    roleArn: Schema_String,
    secretArn: optionalKey(optionalRestJsonMember(Schema_String)),
    url: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Encryption" }),
);

export type Encryption = typeof Encryption.Type;

export const RouterOutputStreamDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        standard: StandardRouterOutputStreamDetails,
      }).annotate({ title: "standard" }),
      Struct({
        mediaConnectFlow: MediaConnectFlowRouterOutputStreamDetails,
      }).annotate({ title: "mediaConnectFlow" }),
      Struct({
        mediaLiveInput: MediaLiveInputRouterOutputStreamDetails,
      }).annotate({ title: "mediaLiveInput" }),
      Struct({
        sourceEndpoint: SourceEndpointRouterOutputStreamDetails,
      }).annotate({ title: "sourceEndpoint" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RouterOutputStreamDetails" }),
);

export type RouterOutputStreamDetails = typeof RouterOutputStreamDetails.Type;

export const SrtDecryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    encryptionKey: SecretsManagerEncryptionKeyConfiguration,
  }).annotate({ identifier: "SrtDecryptionConfiguration" }),
);

export type SrtDecryptionConfiguration = typeof SrtDecryptionConfiguration.Type;

export const SrtEncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    encryptionKey: SecretsManagerEncryptionKeyConfiguration,
  }).annotate({ identifier: "SrtEncryptionConfiguration" }),
);

export type SrtEncryptionConfiguration = typeof SrtEncryptionConfiguration.Type;

export const RouterInputTransitEncryptionKeyConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          secretsManager: SecretsManagerEncryptionKeyConfiguration,
        }).annotate({ title: "secretsManager" }),
        Struct({
          automatic: AutomaticEncryptionKeyConfiguration,
        }).annotate({ title: "automatic" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RouterInputTransitEncryptionKeyConfiguration" }),
  );

export type RouterInputTransitEncryptionKeyConfiguration =
  typeof RouterInputTransitEncryptionKeyConfiguration.Type;

export const FlowTransitEncryptionKeyConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          secretsManager: SecretsManagerEncryptionKeyConfiguration,
        }).annotate({ title: "secretsManager" }),
        Struct({
          automatic: AutomaticEncryptionKeyConfiguration,
        }).annotate({ title: "automatic" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "FlowTransitEncryptionKeyConfiguration" }),
  );

export type FlowTransitEncryptionKeyConfiguration =
  typeof FlowTransitEncryptionKeyConfiguration.Type;

export const MediaLiveTransitEncryptionKeyConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          secretsManager: SecretsManagerEncryptionKeyConfiguration,
        }).annotate({ title: "secretsManager" }),
        Struct({
          automatic: AutomaticEncryptionKeyConfiguration,
        }).annotate({ title: "automatic" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "MediaLiveTransitEncryptionKeyConfiguration" }),
  );

export type MediaLiveTransitEncryptionKeyConfiguration =
  typeof MediaLiveTransitEncryptionKeyConfiguration.Type;

export const PreferredDayTimeMaintenanceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      day: Day,
      time: Schema_String,
    }).annotate({ identifier: "PreferredDayTimeMaintenanceConfiguration" }),
  );

export type PreferredDayTimeMaintenanceConfiguration =
  typeof PreferredDayTimeMaintenanceConfiguration.Type;

export const PublicRouterNetworkInterfaceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      allowRules: Schema_Array(PublicRouterNetworkInterfaceRule).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    }).annotate({ identifier: "PublicRouterNetworkInterfaceConfiguration" }),
  );

export type PublicRouterNetworkInterfaceConfiguration =
  typeof PublicRouterNetworkInterfaceConfiguration.Type;

export const FabricSwitchingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          immediate: ImmediateFabricSwitchingConfiguration,
        }).annotate({ title: "immediate" }),
        Struct({
          keyFrame: KeyFrameFabricSwitchingConfiguration,
        }).annotate({ title: "keyFrame" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "FabricSwitchingConfiguration" }),
);

export type FabricSwitchingConfiguration =
  typeof FabricSwitchingConfiguration.Type;

export const ResourceSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reservedBitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    resourceType: ResourceType,
  }).annotate({ identifier: "ResourceSpecification" }),
);

export type ResourceSpecification = typeof ResourceSpecification.Type;

export const FmtpRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channelOrder: optionalKey(optionalRestJsonMember(Schema_String)),
    colorimetry: optionalKey(optionalRestJsonMember(Colorimetry)),
    exactFramerate: optionalKey(optionalRestJsonMember(Schema_String)),
    par: optionalKey(optionalRestJsonMember(Schema_String)),
    range: optionalKey(optionalRestJsonMember(Range)),
    scanMode: optionalKey(optionalRestJsonMember(ScanMode)),
    tcs: optionalKey(optionalRestJsonMember(Tcs)),
  }).annotate({ identifier: "FmtpRequest" }),
);

export type FmtpRequest = typeof FmtpRequest.Type;

export const Fmtp = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channelOrder: optionalKey(optionalRestJsonMember(Schema_String)),
    colorimetry: optionalKey(optionalRestJsonMember(Colorimetry)),
    exactFramerate: optionalKey(optionalRestJsonMember(Schema_String)),
    par: optionalKey(optionalRestJsonMember(Schema_String)),
    range: optionalKey(optionalRestJsonMember(Range)),
    scanMode: optionalKey(optionalRestJsonMember(ScanMode)),
    tcs: optionalKey(optionalRestJsonMember(Tcs)),
  }).annotate({ identifier: "Fmtp" }),
);

export type Fmtp = typeof Fmtp.Type;

export const DestinationConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      destinationIp: Schema_String,
      destinationPort: Schema_Number.check(Schema_isFinite()),
      interface: InterfaceRequest,
    }).annotate({ identifier: "DestinationConfigurationRequest" }),
);

export type DestinationConfigurationRequest =
  typeof DestinationConfigurationRequest.Type;

export const InputConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inputPort: Schema_Number.check(Schema_isFinite()),
    interface: InterfaceRequest,
  }).annotate({ identifier: "InputConfigurationRequest" }),
);

export type InputConfigurationRequest = typeof InputConfigurationRequest.Type;

export const EncodingParametersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    compressionFactor: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    encoderProfile: EncoderProfile,
  }).annotate({ identifier: "EncodingParametersRequest" }),
);

export type EncodingParametersRequest = typeof EncodingParametersRequest.Type;

export const EncodingParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    compressionFactor: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    encoderProfile: EncoderProfile,
  }).annotate({ identifier: "EncodingParameters" }),
);

export type EncodingParameters = typeof EncodingParameters.Type;

export const RtmpPushNamingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          manual: ManualRtmpPushNamingConfiguration,
        }).annotate({ title: "manual" }),
        Struct({
          automatic: AutomaticRtmpPushNamingConfiguration,
        }).annotate({ title: "automatic" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RtmpPushNamingConfiguration" }),
);

export type RtmpPushNamingConfiguration =
  typeof RtmpPushNamingConfiguration.Type;

export const DestinationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinationIp: Schema_String,
    destinationPort: Schema_Number.check(Schema_isFinite()),
    interface: Interface,
    outboundIp: Schema_String,
  }).annotate({ identifier: "DestinationConfiguration" }),
);

export type DestinationConfiguration = typeof DestinationConfiguration.Type;

export const InputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inputIp: Schema_String,
    inputPort: Schema_Number.check(Schema_isFinite()),
    interface: Interface,
  }).annotate({ identifier: "InputConfiguration" }),
);

export type InputConfiguration = typeof InputConfiguration.Type;

export const RtmpPushSourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: Schema_String,
    streamName: Schema_String,
    namingType: RtmpPushNamingType,
  }).annotate({ identifier: "RtmpPushSourceSettings" }),
);

export type RtmpPushSourceSettings = typeof RtmpPushSourceSettings.Type;

export const SecretsManagerEndpointEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      encryptionSecretType: optionalKey(
        optionalRestJsonMember(EndpointEncryptionSecretType),
      ),
      encryptionSecret: EndpointEncryptionSecretConfiguration,
    }).annotate({
      identifier: "SecretsManagerEndpointEncryptionConfiguration",
    }),
  );

export type SecretsManagerEndpointEncryptionConfiguration =
  typeof SecretsManagerEndpointEncryptionConfiguration.Type;

export const SrtListenerStandardDestinationEndpointConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationAddress: Schema_String,
      destinationIngestPort: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(65531).annotate({
          expected: "a value less than or equal to 65531",
        }),
      ),
      minimumLatencyMilliseconds: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
      streamId: optionalKey(optionalRestJsonMember(Schema_String)),
      encryptionPassphrase: optionalKey(
        optionalRestJsonMember(EndpointEncryptionSecretConfiguration),
      ),
    }).annotate({
      identifier: "SrtListenerStandardDestinationEndpointConfiguration",
    }),
  );

export type SrtListenerStandardDestinationEndpointConfiguration =
  typeof SrtListenerStandardDestinationEndpointConfiguration.Type;

export const SrtCallerStandardDestinationEndpointConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceListenerPort: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(3000).annotate({
          expected: "a value greater than or equal to 3000",
        }),
        isLessThanOrEqualTo(30000).annotate({
          expected: "a value less than or equal to 30000",
        }),
      ),
      minimumLatencyMilliseconds: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
      encryptionPassphrase: optionalKey(
        optionalRestJsonMember(EndpointEncryptionSecretConfiguration),
      ),
    }).annotate({
      identifier: "SrtCallerStandardDestinationEndpointConfiguration",
    }),
  );

export type SrtCallerStandardDestinationEndpointConfiguration =
  typeof SrtCallerStandardDestinationEndpointConfiguration.Type;

export const SrtListenerStandardSourceEndpointConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceListenerPort: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      sourceAddress: Schema_String,
      minimumLatencyMilliseconds: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
      streamId: optionalKey(optionalRestJsonMember(Schema_String)),
      encryptionPassphrase: optionalKey(
        optionalRestJsonMember(EndpointEncryptionSecretConfiguration),
      ),
    }).annotate({
      identifier: "SrtListenerStandardSourceEndpointConfiguration",
    }),
  );

export type SrtListenerStandardSourceEndpointConfiguration =
  typeof SrtListenerStandardSourceEndpointConfiguration.Type;

export const SrtCallerStandardSourceEndpointConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationIngestPort: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(3000).annotate({
          expected: "a value greater than or equal to 3000",
        }),
        isLessThanOrEqualTo(30000).annotate({
          expected: "a value less than or equal to 30000",
        }),
      ),
      minimumLatencyMilliseconds: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
      encryptionPassphrase: optionalKey(
        optionalRestJsonMember(EndpointEncryptionSecretConfiguration),
      ),
    }).annotate({ identifier: "SrtCallerStandardSourceEndpointConfiguration" }),
  );

export type SrtCallerStandardSourceEndpointConfiguration =
  typeof SrtCallerStandardSourceEndpointConfiguration.Type;

export const StandardRouterInputStreamDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
      rtmpPush: optionalKey(optionalRestJsonMember(RtmpPushStreamDetails)),
    }).annotate({ identifier: "StandardRouterInputStreamDetails" }),
  );

export type StandardRouterInputStreamDetails =
  typeof StandardRouterInputStreamDetails.Type;

export const FailoverRouterInputIndexedStreamDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceIndex: Schema_Number.check(Schema_isFinite()),
      sourceIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
      rtmpPush: optionalKey(optionalRestJsonMember(RtmpPushStreamDetails)),
    }).annotate({ identifier: "FailoverRouterInputIndexedStreamDetails" }),
  );

export type FailoverRouterInputIndexedStreamDetails =
  typeof FailoverRouterInputIndexedStreamDetails.Type;

export const MergeRouterInputStreamDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sourceIndexZeroStreamDetails: MergeRouterInputIndexedStreamDetails,
      sourceIndexOneStreamDetails: MergeRouterInputIndexedStreamDetails,
    }).annotate({ identifier: "MergeRouterInputStreamDetails" }),
);

export type MergeRouterInputStreamDetails =
  typeof MergeRouterInputStreamDetails.Type;

export const TransportStreamIdConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          passthrough: Passthrough,
        }).annotate({ title: "passthrough" }),
        Struct({
          set: Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(65535).annotate({
              expected: "a value less than or equal to 65535",
            }),
          ),
        }).annotate({ title: "set" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "TransportStreamIdConfiguration" }),
);

export type TransportStreamIdConfiguration =
  typeof TransportStreamIdConfiguration.Type;

export const ProgramNumberConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        passthrough: Passthrough,
      }).annotate({ title: "passthrough" }),
      Struct({
        set: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      }).annotate({ title: "set" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ProgramNumberConfiguration" }),
);

export type ProgramNumberConfiguration = typeof ProgramNumberConfiguration.Type;

export const ProgramMapTablePidConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          passthrough: Passthrough,
        }).annotate({ title: "passthrough" }),
        Struct({
          set: Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(32).annotate({
              expected: "a value greater than or equal to 32",
            }),
            isLessThanOrEqualTo(8190).annotate({
              expected: "a value less than or equal to 8190",
            }),
          ),
        }).annotate({ title: "set" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ProgramMapTablePidConfiguration" }),
);

export type ProgramMapTablePidConfiguration =
  typeof ProgramMapTablePidConfiguration.Type;

export const ProgramClockReferencePidConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          passthrough: Passthrough,
        }).annotate({ title: "passthrough" }),
        Struct({
          set: Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(32).annotate({
              expected: "a value greater than or equal to 32",
            }),
            isLessThanOrEqualTo(8190).annotate({
              expected: "a value less than or equal to 8190",
            }),
          ),
        }).annotate({ title: "set" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ProgramClockReferencePidConfiguration" }),
  );

export type ProgramClockReferencePidConfiguration =
  typeof ProgramClockReferencePidConfiguration.Type;

export const TlsEncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        public: PublicTlsEncryptionConfiguration,
      }).annotate({ title: "public" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TlsEncryptionConfiguration" }),
);

export type TlsEncryptionConfiguration = typeof TlsEncryptionConfiguration.Type;

export const RtpRouterInputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      port: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(3000).annotate({
          expected: "a value greater than or equal to 3000",
        }),
        isLessThanOrEqualTo(30000).annotate({
          expected: "a value less than or equal to 30000",
        }),
      ),
      forwardErrorCorrection: optionalKey(
        optionalRestJsonMember(ForwardErrorCorrectionState),
      ),
    }).annotate({ identifier: "RtpRouterInputConfiguration" }),
);

export type RtpRouterInputConfiguration =
  typeof RtpRouterInputConfiguration.Type;

export const RtpRouterOutputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      destinationAddress: Schema_String,
      destinationPort: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        isLessThanOrEqualTo(65531).annotate({
          expected: "a value less than or equal to 65531",
        }),
      ),
      forwardErrorCorrection: optionalKey(
        optionalRestJsonMember(ForwardErrorCorrectionState),
      ),
    }).annotate({ identifier: "RtpRouterOutputConfiguration" }),
);

export type RtpRouterOutputConfiguration =
  typeof RtpRouterOutputConfiguration.Type;

export const RtpStandardDestinationEndpointConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationAddress: Schema_String,
      destinationIngestPort: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        isLessThanOrEqualTo(65531).annotate({
          expected: "a value less than or equal to 65531",
        }),
      ),
      forwardErrorCorrectionState: ForwardErrorCorrectionState,
    }).annotate({ identifier: "RtpStandardDestinationEndpointConfiguration" }),
  );

export type RtpStandardDestinationEndpointConfiguration =
  typeof RtpStandardDestinationEndpointConfiguration.Type;

export const RtpStandardSourceEndpointConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationIngestPort: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(3000).annotate({
          expected: "a value greater than or equal to 3000",
        }),
        isLessThanOrEqualTo(30000).annotate({
          expected: "a value less than or equal to 30000",
        }),
      ),
      forwardErrorCorrectionState: ForwardErrorCorrectionState,
    }).annotate({ identifier: "RtpStandardSourceEndpointConfiguration" }),
  );

export type RtpStandardSourceEndpointConfiguration =
  typeof RtpStandardSourceEndpointConfiguration.Type;

export const ColorInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    colorimetry: optionalKey(optionalRestJsonMember(VideoColorimetry)),
    transferCharacteristics: optionalKey(
      optionalRestJsonMember(VideoTransferCharacteristics),
    ),
    matrixCoefficients: optionalKey(
      optionalRestJsonMember(VideoMatrixCoefficients),
    ),
  }).annotate({ identifier: "ColorInformation" }),
);

export type ColorInformation = typeof ColorInformation.Type;

export const PublicDestinationEndpointNetworkingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationAllowRules: Schema_Array(
        PublicDestinationEndpointNetworkingConfigurationAllowRule,
      ).check(isMinLength(0), isMaxLength(10)),
    }).annotate({
      identifier: "PublicDestinationEndpointNetworkingConfiguration",
    }),
  );

export type PublicDestinationEndpointNetworkingConfiguration =
  typeof PublicDestinationEndpointNetworkingConfiguration.Type;

export const PublicSourceEndpointNetworkingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceAllowRules: Schema_Array(
        PublicSourceEndpointNetworkingConfigurationAllowRule,
      ).check(isMinLength(0), isMaxLength(10)),
    }).annotate({ identifier: "PublicSourceEndpointNetworkingConfiguration" }),
  );

export type PublicSourceEndpointNetworkingConfiguration =
  typeof PublicSourceEndpointNetworkingConfiguration.Type;

export const ListGatewayInstancesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      instances: optionalKey(
        optionalRestJsonMember(Schema_Array(ListedGatewayInstance)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListGatewayInstancesResponseContent =
  typeof ListGatewayInstancesResponseContent.Type;

export const DescribeFlowSourceThumbnailResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      thumbnailDetails: optionalKey(optionalRestJsonMember(ThumbnailDetails)),
    }),
  );

export type DescribeFlowSourceThumbnailResponseContent =
  typeof DescribeFlowSourceThumbnailResponseContent.Type;

export const UpdateBridgeOutputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BridgeArn: Schema_String.check(schemaPattern),
    networkOutput: optionalKey(
      optionalRestJsonMember(UpdateBridgeNetworkOutputRequest),
    ),
    OutputName: Schema_String,
  }),
);

export type UpdateBridgeOutputRequest = typeof UpdateBridgeOutputRequest.Type;

export const AddBridgeOutputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkOutput: optionalKey(
      optionalRestJsonMember(AddBridgeNetworkOutputRequest),
    ),
  }).annotate({ identifier: "AddBridgeOutputRequest" }),
);

export type AddBridgeOutputRequest = typeof AddBridgeOutputRequest.Type;

export const BridgeOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowOutput: optionalKey(optionalRestJsonMember(BridgeFlowOutput)),
    networkOutput: optionalKey(optionalRestJsonMember(BridgeNetworkOutput)),
  }).annotate({ identifier: "BridgeOutput" }),
);

export type BridgeOutput = typeof BridgeOutput.Type;

export const AudioMonitoringSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    silentAudio: optionalKey(optionalRestJsonMember(SilentAudio)),
  }).annotate({ identifier: "AudioMonitoringSetting" }),
);

export type AudioMonitoringSetting = typeof AudioMonitoringSetting.Type;

export const VideoMonitoringSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    blackFrames: optionalKey(optionalRestJsonMember(BlackFrames)),
    frozenFrames: optionalKey(optionalRestJsonMember(FrozenFrames)),
  }).annotate({ identifier: "VideoMonitoringSetting" }),
);

export type VideoMonitoringSetting = typeof VideoMonitoringSetting.Type;

export const AddFlowVpcInterfacesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FlowArn: Schema_String.check(schemaPattern_2),
      vpcInterfaces: Schema_Array(VpcInterfaceRequest),
    }),
);

export type AddFlowVpcInterfacesRequest =
  typeof AddFlowVpcInterfacesRequest.Type;

export const AddFlowVpcInterfacesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
      vpcInterfaces: optionalKey(
        optionalRestJsonMember(Schema_Array(VpcInterface)),
      ),
    }),
  );

export type AddFlowVpcInterfacesResponseContent =
  typeof AddFlowVpcInterfacesResponseContent.Type;

export const ListDestinationEndpointsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      filters: optionalKey(
        optionalRestJsonMember(Schema_Array(DestinationEndpointFilter)),
      ),
    }),
);

export type ListDestinationEndpointsRequest =
  typeof ListDestinationEndpointsRequest.Type;

export const ListRouterInputsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    filters: optionalKey(
      optionalRestJsonMember(Schema_Array(RouterInputFilter)),
    ),
  }),
);

export type ListRouterInputsRequest = typeof ListRouterInputsRequest.Type;

export const GetRouterInputThumbnailResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String.check(schemaPattern_4),
      name: Schema_String,
      thumbnailDetails: RouterInputThumbnailDetails,
    }),
  );

export type GetRouterInputThumbnailResponseContent =
  typeof GetRouterInputThumbnailResponseContent.Type;

export const DestinationEndpointAssociatedResourceDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          standard: StandardDestinationEndpointAssociatedResourceDetails,
        }).annotate({ title: "standard" }),
        Struct({
          routerInput: RouterInputDestinationEndpointAssociatedResourceDetails,
        }).annotate({ title: "routerInput" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DestinationEndpointAssociatedResourceDetails" }),
  );

export type DestinationEndpointAssociatedResourceDetails =
  typeof DestinationEndpointAssociatedResourceDetails.Type;

export const ListRouterNetworkInterfacesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      filters: optionalKey(
        optionalRestJsonMember(Schema_Array(RouterNetworkInterfaceFilter)),
      ),
    }),
  );

export type ListRouterNetworkInterfacesRequest =
  typeof ListRouterNetworkInterfacesRequest.Type;

export const ListRouterNetworkInterfacesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      routerNetworkInterfaces: Schema_Array(ListedRouterNetworkInterface),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRouterNetworkInterfacesResponseContent =
  typeof ListRouterNetworkInterfacesResponseContent.Type;

export const ListRouterOutputsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    filters: optionalKey(
      optionalRestJsonMember(Schema_Array(RouterOutputFilter)),
    ),
  }),
);

export type ListRouterOutputsRequest = typeof ListRouterOutputsRequest.Type;

export const SourceEndpointAssociatedResourceDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          standard: StandardSourceEndpointAssociatedResourceDetails,
        }).annotate({ title: "standard" }),
        Struct({
          routerOutput: RouterOutputSourceEndpointAssociatedResourceDetails,
        }).annotate({ title: "routerOutput" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "SourceEndpointAssociatedResourceDetails" }),
  );

export type SourceEndpointAssociatedResourceDetails =
  typeof SourceEndpointAssociatedResourceDetails.Type;

export const ListSourceEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    filters: optionalKey(
      optionalRestJsonMember(Schema_Array(SourceEndpointFilter)),
    ),
  }),
);

export type ListSourceEndpointsRequest = typeof ListSourceEndpointsRequest.Type;

export const UpdateBridgeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BridgeArn: Schema_String.check(schemaPattern),
    egressGatewayBridge: optionalKey(
      optionalRestJsonMember(UpdateEgressGatewayBridgeRequest),
    ),
    ingressGatewayBridge: optionalKey(
      optionalRestJsonMember(UpdateIngressGatewayBridgeRequest),
    ),
    sourceFailoverConfig: optionalKey(
      optionalRestJsonMember(UpdateFailoverConfig),
    ),
  }),
);

export type UpdateBridgeRequest = typeof UpdateBridgeRequest.Type;

export const ListBridgesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bridges: optionalKey(optionalRestJsonMember(Schema_Array(ListedBridge))),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListBridgesResponseContent = typeof ListBridgesResponseContent.Type;

export const ListedFlow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availabilityZone: Schema_String,
    description: Schema_String,
    flowArn: Schema_String,
    name: Schema_String,
    sourceType: SourceType,
    status: Status,
    maintenance: optionalKey(optionalRestJsonMember(Maintenance)),
  }).annotate({ identifier: "ListedFlow" }),
);

export type ListedFlow = typeof ListedFlow.Type;

export const ContentQualityAnalysisFeatureConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      blackFrames: optionalKey(
        optionalRestJsonMember(BlackFramesConfiguration),
      ),
      frozenFrames: optionalKey(
        optionalRestJsonMember(FrozenFramesConfiguration),
      ),
      silentAudio: optionalKey(
        optionalRestJsonMember(SilentAudioConfiguration),
      ),
    }).annotate({ identifier: "ContentQualityAnalysisFeatureConfiguration" }),
  );

export type ContentQualityAnalysisFeatureConfiguration =
  typeof ContentQualityAnalysisFeatureConfiguration.Type;

export const CreateGatewayResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      gateway: optionalKey(optionalRestJsonMember(Gateway)),
    }),
);

export type CreateGatewayResponseContent =
  typeof CreateGatewayResponseContent.Type;

export const DescribeGatewayResponseContent = CreateGatewayResponseContent;

export type DescribeGatewayResponseContent =
  typeof DescribeGatewayResponseContent.Type;

export const ListGatewaysResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      gateways: optionalKey(
        optionalRestJsonMember(Schema_Array(ListedGateway)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListGatewaysResponseContent =
  typeof ListGatewaysResponseContent.Type;

export const DescribeGatewayInstanceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayInstance: optionalKey(optionalRestJsonMember(GatewayInstance)),
    }),
  );

export type DescribeGatewayInstanceResponseContent =
  typeof DescribeGatewayInstanceResponseContent.Type;

export const ListDestinationEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationEndpoints: Schema_Array(ListedDestinationEndpoint),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDestinationEndpointsResponseContent =
  typeof ListDestinationEndpointsResponseContent.Type;

export const ListSourceEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceEndpoints: Schema_Array(ListedSourceEndpoint),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSourceEndpointsResponseContent =
  typeof ListSourceEndpointsResponseContent.Type;

export const ResourceShareDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        owned: OwnedResourceShareDetails,
      }).annotate({ title: "owned" }),
      Struct({
        consumed: ConsumedResourceShareDetails,
      }).annotate({ title: "consumed" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResourceShareDetails" }),
);

export type ResourceShareDetails = typeof ResourceShareDetails.Type;

export const StartRouterInputResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String.check(schemaPattern_4),
      name: Schema_String,
      state: RouterInputState,
      maintenanceScheduleType: MaintenanceScheduleType,
      maintenanceSchedule: MaintenanceSchedule,
    }),
);

export type StartRouterInputResponseContent =
  typeof StartRouterInputResponseContent.Type;

export const StartRouterOutputResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String.check(schemaPattern_6),
      name: Schema_String,
      state: RouterOutputState,
      maintenanceScheduleType: MaintenanceScheduleType,
      maintenanceSchedule: MaintenanceSchedule,
    }),
  );

export type StartRouterOutputResponseContent =
  typeof StartRouterOutputResponseContent.Type;

export const ListedRouterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    arn: Schema_String.check(schemaPattern_4),
    id: Schema_String,
    inputType: RouterInputType,
    state: RouterInputState,
    routedOutputs: Schema_Number.check(Schema_isFinite()),
    regionName: Schema_String,
    availabilityZone: Schema_String,
    maximumBitrate: Schema_Number.check(Schema_isFinite()),
    routingScope: RoutingScope,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    messageCount: Schema_Number.check(Schema_isFinite()),
    networkInterfaceArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    maintenanceScheduleType: optionalKey(
      optionalRestJsonMember(MaintenanceScheduleType),
    ),
    maintenanceSchedule: optionalKey(
      optionalRestJsonMember(MaintenanceSchedule),
    ),
  }).annotate({ identifier: "ListedRouterInput" }),
);

export type ListedRouterInput = typeof ListedRouterInput.Type;

export const ListedRouterOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    arn: Schema_String.check(schemaPattern_6),
    id: Schema_String,
    outputType: RouterOutputType,
    state: RouterOutputState,
    routedState: RouterOutputRoutedState,
    regionName: Schema_String,
    availabilityZone: Schema_String,
    maximumBitrate: Schema_Number.check(Schema_isFinite()),
    routingScope: RoutingScope,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    messageCount: Schema_Number.check(Schema_isFinite()),
    routedInputArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    networkInterfaceArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    maintenanceScheduleType: optionalKey(
      optionalRestJsonMember(MaintenanceScheduleType),
    ),
    maintenanceSchedule: optionalKey(
      optionalRestJsonMember(MaintenanceSchedule),
    ),
  }).annotate({ identifier: "ListedRouterOutput" }),
);

export type ListedRouterOutput = typeof ListedRouterOutput.Type;

export const UpdateBridgeSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BridgeArn: Schema_String.check(schemaPattern),
    flowSource: optionalKey(
      optionalRestJsonMember(UpdateBridgeFlowSourceRequest),
    ),
    networkSource: optionalKey(
      optionalRestJsonMember(UpdateBridgeNetworkSourceRequest),
    ),
    SourceName: Schema_String,
  }),
);

export type UpdateBridgeSourceRequest = typeof UpdateBridgeSourceRequest.Type;

export const AddBridgeSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowSource: optionalKey(optionalRestJsonMember(AddBridgeFlowSourceRequest)),
    networkSource: optionalKey(
      optionalRestJsonMember(AddBridgeNetworkSourceRequest),
    ),
  }).annotate({ identifier: "AddBridgeSourceRequest" }),
);

export type AddBridgeSourceRequest = typeof AddBridgeSourceRequest.Type;

export const BridgeSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flowSource: optionalKey(optionalRestJsonMember(BridgeFlowSource)),
    networkSource: optionalKey(optionalRestJsonMember(BridgeNetworkSource)),
  }).annotate({ identifier: "BridgeSource" }),
);

export type BridgeSource = typeof BridgeSource.Type;

export const UpdateFlowEntitlementRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      encryption: optionalKey(optionalRestJsonMember(UpdateEncryption)),
      EntitlementArn: Schema_String.check(schemaPattern_16),
      entitlementStatus: optionalKey(optionalRestJsonMember(EntitlementStatus)),
      FlowArn: Schema_String.check(schemaPattern_2),
      subscribers: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
);

export type UpdateFlowEntitlementRequest =
  typeof UpdateFlowEntitlementRequest.Type;

export const GrantEntitlementRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataTransferSubscriberFeePercent: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    encryption: optionalKey(optionalRestJsonMember(Encryption)),
    entitlementStatus: optionalKey(optionalRestJsonMember(EntitlementStatus)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    subscribers: Schema_Array(Schema_String),
    entitlementTags: optionalKey(optionalRestJsonMember(__mapOfString)),
  }).annotate({ identifier: "GrantEntitlementRequest" }),
);

export type GrantEntitlementRequest = typeof GrantEntitlementRequest.Type;

export const Entitlement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataTransferSubscriberFeePercent: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    encryption: optionalKey(optionalRestJsonMember(Encryption)),
    entitlementArn: Schema_String,
    entitlementStatus: optionalKey(optionalRestJsonMember(EntitlementStatus)),
    name: Schema_String,
    subscribers: Schema_Array(Schema_String),
  }).annotate({ identifier: "Entitlement" }),
);

export type Entitlement = typeof Entitlement.Type;

export const SrtListenerRouterInputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      port: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(3000).annotate({
          expected: "a value greater than or equal to 3000",
        }),
        isLessThanOrEqualTo(30000).annotate({
          expected: "a value less than or equal to 30000",
        }),
      ),
      minimumLatencyMilliseconds: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
      decryptionConfiguration: optionalKey(
        optionalRestJsonMember(SrtDecryptionConfiguration),
      ),
    }).annotate({ identifier: "SrtListenerRouterInputConfiguration" }),
  );

export type SrtListenerRouterInputConfiguration =
  typeof SrtListenerRouterInputConfiguration.Type;

export const SrtCallerRouterInputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceAddress: Schema_String,
      sourcePort: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      minimumLatencyMilliseconds: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
      streamId: optionalKey(optionalRestJsonMember(Schema_String)),
      decryptionConfiguration: optionalKey(
        optionalRestJsonMember(SrtDecryptionConfiguration),
      ),
    }).annotate({ identifier: "SrtCallerRouterInputConfiguration" }),
  );

export type SrtCallerRouterInputConfiguration =
  typeof SrtCallerRouterInputConfiguration.Type;

export const SrtListenerRouterOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      port: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(3000).annotate({
          expected: "a value greater than or equal to 3000",
        }),
        isLessThanOrEqualTo(30000).annotate({
          expected: "a value less than or equal to 30000",
        }),
      ),
      minimumLatencyMilliseconds: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
      encryptionConfiguration: optionalKey(
        optionalRestJsonMember(SrtEncryptionConfiguration),
      ),
    }).annotate({ identifier: "SrtListenerRouterOutputConfiguration" }),
  );

export type SrtListenerRouterOutputConfiguration =
  typeof SrtListenerRouterOutputConfiguration.Type;

export const SrtCallerRouterOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationAddress: Schema_String,
      destinationPort: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      minimumLatencyMilliseconds: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
      streamId: optionalKey(optionalRestJsonMember(Schema_String)),
      encryptionConfiguration: optionalKey(
        optionalRestJsonMember(SrtEncryptionConfiguration),
      ),
    }).annotate({ identifier: "SrtCallerRouterOutputConfiguration" }),
  );

export type SrtCallerRouterOutputConfiguration =
  typeof SrtCallerRouterOutputConfiguration.Type;

export const RouterInputTransitEncryption = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      encryptionKeyType: optionalKey(
        optionalRestJsonMember(RouterInputTransitEncryptionKeyType),
      ),
      encryptionKeyConfiguration: RouterInputTransitEncryptionKeyConfiguration,
    }).annotate({ identifier: "RouterInputTransitEncryption" }),
);

export type RouterInputTransitEncryption =
  typeof RouterInputTransitEncryption.Type;

export const FlowTransitEncryption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    encryptionKeyType: optionalKey(
      optionalRestJsonMember(FlowTransitEncryptionKeyType),
    ),
    encryptionKeyConfiguration: FlowTransitEncryptionKeyConfiguration,
  }).annotate({ identifier: "FlowTransitEncryption" }),
);

export type FlowTransitEncryption = typeof FlowTransitEncryption.Type;

export const MediaLiveTransitEncryption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    encryptionKeyType: optionalKey(
      optionalRestJsonMember(MediaLiveTransitEncryptionKeyType),
    ),
    encryptionKeyConfiguration: MediaLiveTransitEncryptionKeyConfiguration,
  }).annotate({ identifier: "MediaLiveTransitEncryption" }),
);

export type MediaLiveTransitEncryption = typeof MediaLiveTransitEncryption.Type;

export const MaintenanceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        preferredDayTime: PreferredDayTimeMaintenanceConfiguration,
      }).annotate({ title: "preferredDayTime" }),
      Struct({
        default: DefaultMaintenanceConfiguration,
      }).annotate({ title: "default" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MaintenanceConfiguration" }),
);

export type MaintenanceConfiguration = typeof MaintenanceConfiguration.Type;

export const RouterNetworkInterfaceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          public: PublicRouterNetworkInterfaceConfiguration,
        }).annotate({ title: "public" }),
        Struct({
          vpc: VpcRouterNetworkInterfaceConfiguration,
        }).annotate({ title: "vpc" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RouterNetworkInterfaceConfiguration" }),
  );

export type RouterNetworkInterfaceConfiguration =
  typeof RouterNetworkInterfaceConfiguration.Type;

export const FabricConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recoveryLatencyMode: FabricLatencyMode,
    switchingMode: optionalKey(optionalRestJsonMember(FabricSwitchingMode)),
    switchingConfiguration: optionalKey(
      optionalRestJsonMember(FabricSwitchingConfiguration),
    ),
  }).annotate({ identifier: "FabricConfiguration" }),
);

export type FabricConfiguration = typeof FabricConfiguration.Type;

export const Offering = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    currencyCode: Schema_String,
    duration: Schema_Number.check(Schema_isFinite()),
    durationUnits: DurationUnits,
    offeringArn: Schema_String,
    offeringDescription: Schema_String,
    pricePerUnit: Schema_String,
    priceUnits: PriceUnits,
    resourceSpecification: ResourceSpecification,
  }).annotate({ identifier: "Offering" }),
);

export type Offering = typeof Offering.Type;

export const Reservation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    currencyCode: Schema_String,
    duration: Schema_Number.check(Schema_isFinite()),
    durationUnits: DurationUnits,
    end: Schema_String,
    offeringArn: Schema_String,
    offeringDescription: Schema_String,
    pricePerUnit: Schema_String,
    priceUnits: PriceUnits,
    reservationArn: Schema_String,
    reservationName: Schema_String,
    reservationState: ReservationState,
    resourceSpecification: ResourceSpecification,
    start: Schema_String,
  }).annotate({ identifier: "Reservation" }),
);

export type Reservation = typeof Reservation.Type;

export const MediaStreamAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      fmtp: optionalKey(optionalRestJsonMember(FmtpRequest)),
      lang: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "MediaStreamAttributesRequest" }),
);

export type MediaStreamAttributesRequest =
  typeof MediaStreamAttributesRequest.Type;

export const MediaStreamAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fmtp: Fmtp,
    lang: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MediaStreamAttributes" }),
);

export type MediaStreamAttributes = typeof MediaStreamAttributes.Type;

export const MediaStreamSourceConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      encodingName: EncodingName,
      inputConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(InputConfigurationRequest)),
      ),
      mediaStreamName: Schema_String,
    }).annotate({ identifier: "MediaStreamSourceConfigurationRequest" }),
  );

export type MediaStreamSourceConfigurationRequest =
  typeof MediaStreamSourceConfigurationRequest.Type;

export const MediaStreamOutputConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(DestinationConfigurationRequest)),
      ),
      encodingName: EncodingName,
      encodingParameters: optionalKey(
        optionalRestJsonMember(EncodingParametersRequest),
      ),
      mediaStreamName: Schema_String,
    }).annotate({ identifier: "MediaStreamOutputConfigurationRequest" }),
  );

export type MediaStreamOutputConfigurationRequest =
  typeof MediaStreamOutputConfigurationRequest.Type;

export const SetRtmpPushSourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namingConfiguration: RtmpPushNamingConfiguration,
  }).annotate({ identifier: "SetRtmpPushSourceSettings" }),
);

export type SetRtmpPushSourceSettings = typeof SetRtmpPushSourceSettings.Type;

export const RtmpPushRouterInputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      port: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1935).annotate({
          expected: "a value greater than or equal to 1935",
        }),
        isLessThanOrEqualTo(1935).annotate({
          expected: "a value less than or equal to 1935",
        }),
      ),
      namingType: optionalKey(optionalRestJsonMember(RtmpPushNamingType)),
      namingConfiguration: RtmpPushNamingConfiguration,
    }).annotate({ identifier: "RtmpPushRouterInputConfiguration" }),
  );

export type RtmpPushRouterInputConfiguration =
  typeof RtmpPushRouterInputConfiguration.Type;

export const MediaStreamOutputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      destinationConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(DestinationConfiguration)),
      ),
      encodingName: EncodingName,
      encodingParameters: optionalKey(
        optionalRestJsonMember(EncodingParameters),
      ),
      mediaStreamName: Schema_String,
    }).annotate({ identifier: "MediaStreamOutputConfiguration" }),
);

export type MediaStreamOutputConfiguration =
  typeof MediaStreamOutputConfiguration.Type;

export const MediaStreamSourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      encodingName: EncodingName,
      inputConfigurations: optionalKey(
        optionalRestJsonMember(Schema_Array(InputConfiguration)),
      ),
      mediaStreamName: Schema_String,
    }).annotate({ identifier: "MediaStreamSourceConfiguration" }),
);

export type MediaStreamSourceConfiguration =
  typeof MediaStreamSourceConfiguration.Type;

export const EndpointEncryptionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          secretsManager: SecretsManagerEndpointEncryptionConfiguration,
        }).annotate({ title: "secretsManager" }),
        Struct({
          automatic: AutomaticEndpointEncryptionConfiguration,
        }).annotate({ title: "automatic" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "EndpointEncryptionConfiguration" }),
);

export type EndpointEncryptionConfiguration =
  typeof EndpointEncryptionConfiguration.Type;

export const FailoverRouterInputStreamDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceIndexZeroStreamDetails: FailoverRouterInputIndexedStreamDetails,
      sourceIndexOneStreamDetails: FailoverRouterInputIndexedStreamDetails,
    }).annotate({ identifier: "FailoverRouterInputStreamDetails" }),
  );

export type FailoverRouterInputStreamDetails =
  typeof FailoverRouterInputStreamDetails.Type;

export const SingleProgramTransportStreamPidMapConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      rules: Schema_Array(PidMapRule).check(isMaxLength(32)),
      defaultAction: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      transportStreamId: optionalKey(
        optionalRestJsonMember(TransportStreamIdConfiguration),
      ),
      programNumber: optionalKey(
        optionalRestJsonMember(ProgramNumberConfiguration),
      ),
      programMapTablePid: optionalKey(
        optionalRestJsonMember(ProgramMapTablePidConfiguration),
      ),
      programClockReferencePid: optionalKey(
        optionalRestJsonMember(ProgramClockReferencePidConfiguration),
      ),
      auto: optionalKey(optionalRestJsonMember(AutoPidMapConfiguration)),
    }).annotate({
      identifier: "SingleProgramTransportStreamPidMapConfiguration",
    }),
  );

export type SingleProgramTransportStreamPidMapConfiguration =
  typeof SingleProgramTransportStreamPidMapConfiguration.Type;

export const TlsEncryption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    encryptionType: optionalKey(optionalRestJsonMember(TlsEncryptionType)),
    encryptionConfiguration: TlsEncryptionConfiguration,
  }).annotate({ identifier: "TlsEncryption" }),
);

export type TlsEncryption = typeof TlsEncryption.Type;

export const StandardDestinationEndpointProtocolConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          rist: RistStandardDestinationEndpointConfiguration,
        }).annotate({ title: "rist" }),
        Struct({
          srtListener: SrtListenerStandardDestinationEndpointConfiguration,
        }).annotate({ title: "srtListener" }),
        Struct({
          srtCaller: SrtCallerStandardDestinationEndpointConfiguration,
        }).annotate({ title: "srtCaller" }),
        Struct({
          rtp: RtpStandardDestinationEndpointConfiguration,
        }).annotate({ title: "rtp" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({
      identifier: "StandardDestinationEndpointProtocolConfiguration",
    }),
  );

export type StandardDestinationEndpointProtocolConfiguration =
  typeof StandardDestinationEndpointProtocolConfiguration.Type;

export const StandardSourceEndpointProtocolConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          rist: RistStandardSourceEndpointConfiguration,
        }).annotate({ title: "rist" }),
        Struct({
          srtListener: SrtListenerStandardSourceEndpointConfiguration,
        }).annotate({ title: "srtListener" }),
        Struct({
          srtCaller: SrtCallerStandardSourceEndpointConfiguration,
        }).annotate({ title: "srtCaller" }),
        Struct({
          rtp: RtpStandardSourceEndpointConfiguration,
        }).annotate({ title: "rtp" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "StandardSourceEndpointProtocolConfiguration" }),
  );

export type StandardSourceEndpointProtocolConfiguration =
  typeof StandardSourceEndpointProtocolConfiguration.Type;

export const TransportStream = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channels: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    codec: optionalKey(optionalRestJsonMember(Schema_String)),
    color: optionalKey(optionalRestJsonMember(ColorInformation)),
    frameRate: optionalKey(optionalRestJsonMember(Schema_String)),
    frameResolution: optionalKey(optionalRestJsonMember(FrameResolution)),
    pid: Schema_Number.check(Schema_isFinite()),
    sampleRate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sampleSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    scanMode: optionalKey(optionalRestJsonMember(ScanMode)),
    streamType: Schema_String,
    language: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TransportStream" }),
);

export type TransportStream = typeof TransportStream.Type;

export const NdiMediaStreamInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    streamType: Schema_String,
    codec: Schema_String,
    streamId: Schema_Number.check(Schema_isFinite()),
    scanMode: optionalKey(optionalRestJsonMember(ScanMode)),
    color: optionalKey(optionalRestJsonMember(ColorInformation)),
    frameResolution: optionalKey(optionalRestJsonMember(FrameResolution)),
    frameRate: optionalKey(optionalRestJsonMember(Schema_String)),
    channels: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sampleRate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "NdiMediaStreamInfo" }),
);

export type NdiMediaStreamInfo = typeof NdiMediaStreamInfo.Type;

export const RtmpMediaStreamInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    streamId: Schema_Number.check(Schema_isFinite()),
    streamType: SourceMediaStreamType,
    codec: Schema_String,
    frameRate: optionalKey(optionalRestJsonMember(Schema_String)),
    frameResolution: optionalKey(optionalRestJsonMember(FrameResolution)),
    scanMode: optionalKey(optionalRestJsonMember(ScanMode)),
    color: optionalKey(optionalRestJsonMember(ColorInformation)),
    channels: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sampleRate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sampleSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    language: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RtmpMediaStreamInfo" }),
);

export type RtmpMediaStreamInfo = typeof RtmpMediaStreamInfo.Type;

export const StandardDestinationEndpointNetworkingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          public: PublicDestinationEndpointNetworkingConfiguration,
        }).annotate({ title: "public" }),
        Struct({
          vpc: VpcDestinationEndpointNetworkingConfiguration,
        }).annotate({ title: "vpc" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({
      identifier: "StandardDestinationEndpointNetworkingConfiguration",
    }),
  );

export type StandardDestinationEndpointNetworkingConfiguration =
  typeof StandardDestinationEndpointNetworkingConfiguration.Type;

export const StandardSourceEndpointNetworkingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          public: PublicSourceEndpointNetworkingConfiguration,
        }).annotate({ title: "public" }),
        Struct({
          vpc: VpcSourceEndpointNetworkingConfiguration,
        }).annotate({ title: "vpc" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "StandardSourceEndpointNetworkingConfiguration" }),
  );

export type StandardSourceEndpointNetworkingConfiguration =
  typeof StandardSourceEndpointNetworkingConfiguration.Type;

export const AddBridgeOutputsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BridgeArn: Schema_String.check(schemaPattern),
    outputs: Schema_Array(AddBridgeOutputRequest),
  }),
);

export type AddBridgeOutputsRequest = typeof AddBridgeOutputsRequest.Type;

export const AddBridgeOutputsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      bridgeArn: optionalKey(optionalRestJsonMember(Schema_String)),
      outputs: optionalKey(optionalRestJsonMember(Schema_Array(BridgeOutput))),
    }),
);

export type AddBridgeOutputsResponseContent =
  typeof AddBridgeOutputsResponseContent.Type;

export const UpdateBridgeOutputResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      bridgeArn: optionalKey(optionalRestJsonMember(Schema_String)),
      output: optionalKey(optionalRestJsonMember(BridgeOutput)),
    }),
  );

export type UpdateBridgeOutputResponseContent =
  typeof UpdateBridgeOutputResponseContent.Type;

export const MonitoringConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    thumbnailState: optionalKey(optionalRestJsonMember(ThumbnailState)),
    audioMonitoringSettings: optionalKey(
      optionalRestJsonMember(Schema_Array(AudioMonitoringSetting)),
    ),
    contentQualityAnalysisState: optionalKey(
      optionalRestJsonMember(ContentQualityAnalysisState),
    ),
    videoMonitoringSettings: optionalKey(
      optionalRestJsonMember(Schema_Array(VideoMonitoringSetting)),
    ),
  }).annotate({ identifier: "MonitoringConfig" }),
);

export type MonitoringConfig = typeof MonitoringConfig.Type;

export const ListFlowsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flows: optionalKey(optionalRestJsonMember(Schema_Array(ListedFlow))),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListFlowsResponseContent = typeof ListFlowsResponseContent.Type;

export const RouterContentQualityAnalysisConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          contentLevel: ContentQualityAnalysisFeatureConfiguration,
        }).annotate({ title: "contentLevel" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RouterContentQualityAnalysisConfiguration" }),
  );

export type RouterContentQualityAnalysisConfiguration =
  typeof RouterContentQualityAnalysisConfiguration.Type;

export const ListRouterInputsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      routerInputs: Schema_Array(ListedRouterInput),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListRouterInputsResponseContent =
  typeof ListRouterInputsResponseContent.Type;

export const ListRouterOutputsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      routerOutputs: Schema_Array(ListedRouterOutput),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRouterOutputsResponseContent =
  typeof ListRouterOutputsResponseContent.Type;

export const AddBridgeSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BridgeArn: Schema_String,
    sources: Schema_Array(AddBridgeSourceRequest),
  }),
);

export type AddBridgeSourcesRequest = typeof AddBridgeSourcesRequest.Type;

export const CreateBridgeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    egressGatewayBridge: optionalKey(
      optionalRestJsonMember(AddEgressGatewayBridgeRequest),
    ),
    ingressGatewayBridge: optionalKey(
      optionalRestJsonMember(AddIngressGatewayBridgeRequest),
    ),
    name: Schema_String,
    outputs: optionalKey(
      optionalRestJsonMember(Schema_Array(AddBridgeOutputRequest)),
    ),
    placementArn: Schema_String,
    sourceFailoverConfig: optionalKey(optionalRestJsonMember(FailoverConfig)),
    sources: Schema_Array(AddBridgeSourceRequest),
  }),
);

export type CreateBridgeRequest = typeof CreateBridgeRequest.Type;

export const AddBridgeSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      bridgeArn: optionalKey(optionalRestJsonMember(Schema_String)),
      sources: optionalKey(optionalRestJsonMember(Schema_Array(BridgeSource))),
    }),
);

export type AddBridgeSourcesResponseContent =
  typeof AddBridgeSourcesResponseContent.Type;

export const UpdateBridgeSourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      bridgeArn: optionalKey(optionalRestJsonMember(Schema_String)),
      source: optionalKey(optionalRestJsonMember(BridgeSource)),
    }),
  );

export type UpdateBridgeSourceResponseContent =
  typeof UpdateBridgeSourceResponseContent.Type;

export const Bridge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bridgeArn: Schema_String,
    bridgeMessages: optionalKey(
      optionalRestJsonMember(Schema_Array(MessageDetail)),
    ),
    bridgeState: BridgeState,
    egressGatewayBridge: optionalKey(
      optionalRestJsonMember(EgressGatewayBridge),
    ),
    ingressGatewayBridge: optionalKey(
      optionalRestJsonMember(IngressGatewayBridge),
    ),
    name: Schema_String,
    outputs: optionalKey(optionalRestJsonMember(Schema_Array(BridgeOutput))),
    placementArn: Schema_String,
    sourceFailoverConfig: optionalKey(optionalRestJsonMember(FailoverConfig)),
    sources: optionalKey(optionalRestJsonMember(Schema_Array(BridgeSource))),
  }).annotate({ identifier: "Bridge" }),
);

export type Bridge = typeof Bridge.Type;

export const GrantFlowEntitlementsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      entitlements: Schema_Array(GrantEntitlementRequest),
      FlowArn: Schema_String.check(schemaPattern_2),
    }),
);

export type GrantFlowEntitlementsRequest =
  typeof GrantFlowEntitlementsRequest.Type;

export const GrantFlowEntitlementsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      entitlements: optionalKey(
        optionalRestJsonMember(Schema_Array(Entitlement)),
      ),
      flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GrantFlowEntitlementsResponseContent =
  typeof GrantFlowEntitlementsResponseContent.Type;

export const UpdateFlowEntitlementResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      entitlement: optionalKey(optionalRestJsonMember(Entitlement)),
      flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateFlowEntitlementResponseContent =
  typeof UpdateFlowEntitlementResponseContent.Type;

export const MergeRouterInputProtocolConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          rtp: RtpRouterInputConfiguration,
        }).annotate({ title: "rtp" }),
        Struct({
          rist: RistRouterInputConfiguration,
        }).annotate({ title: "rist" }),
        Struct({
          srtListener: SrtListenerRouterInputConfiguration,
        }).annotate({ title: "srtListener" }),
        Struct({
          srtCaller: SrtCallerRouterInputConfiguration,
        }).annotate({ title: "srtCaller" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "MergeRouterInputProtocolConfiguration" }),
  );

export type MergeRouterInputProtocolConfiguration =
  typeof MergeRouterInputProtocolConfiguration.Type;

export const MediaConnectFlowRouterInputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      flowArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      flowOutputArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
      sourceTransitDecryption: FlowTransitEncryption,
    }).annotate({ identifier: "MediaConnectFlowRouterInputConfiguration" }),
  );

export type MediaConnectFlowRouterInputConfiguration =
  typeof MediaConnectFlowRouterInputConfiguration.Type;

export const MediaConnectFlowRouterOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      flowArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      flowSourceArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
      ),
      destinationTransitEncryption: FlowTransitEncryption,
    }).annotate({ identifier: "MediaConnectFlowRouterOutputConfiguration" }),
  );

export type MediaConnectFlowRouterOutputConfiguration =
  typeof MediaConnectFlowRouterOutputConfiguration.Type;

export const MediaLiveChannelRouterInputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      mediaLiveChannelArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
      ),
      mediaLivePipelineId: optionalKey(
        optionalRestJsonMember(MediaLiveChannelPipelineId),
      ),
      mediaLiveChannelOutputName: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      sourceTransitDecryption: MediaLiveTransitEncryption,
    }).annotate({ identifier: "MediaLiveChannelRouterInputConfiguration" }),
  );

export type MediaLiveChannelRouterInputConfiguration =
  typeof MediaLiveChannelRouterInputConfiguration.Type;

export const MediaLiveInputRouterOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      mediaLiveInputArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
      mediaLivePipelineId: optionalKey(
        optionalRestJsonMember(MediaLiveInputPipelineId),
      ),
      destinationTransitEncryption: MediaLiveTransitEncryption,
    }).annotate({ identifier: "MediaLiveInputRouterOutputConfiguration" }),
  );

export type MediaLiveInputRouterOutputConfiguration =
  typeof MediaLiveInputRouterOutputConfiguration.Type;

export const CreateRouterNetworkInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_9,
      ),
      configuration: RouterNetworkInterfaceConfiguration,
      regionName: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(__mapOfString)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(256), schemaPattern_8),
        ),
      ),
    }),
  );

export type CreateRouterNetworkInterfaceRequest =
  typeof CreateRouterNetworkInterfaceRequest.Type;

export const UpdateRouterNetworkInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String.check(schemaPattern_5),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_9,
          ),
        ),
      ),
      configuration: optionalKey(
        optionalRestJsonMember(RouterNetworkInterfaceConfiguration),
      ),
    }),
  );

export type UpdateRouterNetworkInterfaceRequest =
  typeof UpdateRouterNetworkInterfaceRequest.Type;

export const RouterNetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    arn: Schema_String.check(schemaPattern_5),
    id: Schema_String,
    state: RouterNetworkInterfaceState,
    networkInterfaceType: RouterNetworkInterfaceType,
    configuration: RouterNetworkInterfaceConfiguration,
    associatedOutputCount: Schema_Number.check(Schema_isFinite()),
    associatedInputCount: Schema_Number.check(Schema_isFinite()),
    regionName: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    tags: __mapOfString,
  }).annotate({ identifier: "RouterNetworkInterface" }),
);

export type RouterNetworkInterface = typeof RouterNetworkInterface.Type;

export const DescribeOfferingResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      offering: optionalKey(optionalRestJsonMember(Offering)),
    }),
);

export type DescribeOfferingResponseContent =
  typeof DescribeOfferingResponseContent.Type;

export const ListOfferingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      offerings: optionalKey(optionalRestJsonMember(Schema_Array(Offering))),
    }),
);

export type ListOfferingsResponseContent =
  typeof ListOfferingsResponseContent.Type;

export const DescribeReservationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      reservation: optionalKey(optionalRestJsonMember(Reservation)),
    }),
  );

export type DescribeReservationResponseContent =
  typeof DescribeReservationResponseContent.Type;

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

export const PurchaseOfferingResponseContent =
  DescribeReservationResponseContent;

export type PurchaseOfferingResponseContent =
  typeof PurchaseOfferingResponseContent.Type;

export const UpdateFlowMediaStreamRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      attributes: optionalKey(
        optionalRestJsonMember(MediaStreamAttributesRequest),
      ),
      clockRate: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      FlowArn: Schema_String.check(schemaPattern_2),
      MediaStreamName: Schema_String,
      mediaStreamType: optionalKey(optionalRestJsonMember(MediaStreamType)),
      videoFormat: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateFlowMediaStreamRequest =
  typeof UpdateFlowMediaStreamRequest.Type;

export const AddMediaStreamRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attributes: optionalKey(
      optionalRestJsonMember(MediaStreamAttributesRequest),
    ),
    clockRate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    mediaStreamId: Schema_Number.check(Schema_isFinite()),
    mediaStreamName: Schema_String,
    mediaStreamType: MediaStreamType,
    videoFormat: optionalKey(optionalRestJsonMember(Schema_String)),
    mediaStreamTags: optionalKey(optionalRestJsonMember(__mapOfString)),
  }).annotate({ identifier: "AddMediaStreamRequest" }),
);

export type AddMediaStreamRequest = typeof AddMediaStreamRequest.Type;

export const MediaStream = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attributes: optionalKey(optionalRestJsonMember(MediaStreamAttributes)),
    clockRate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    fmt: Schema_Number.check(Schema_isFinite()),
    mediaStreamId: Schema_Number.check(Schema_isFinite()),
    mediaStreamName: Schema_String,
    mediaStreamType: MediaStreamType,
    videoFormat: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MediaStream" }),
);

export type MediaStream = typeof MediaStream.Type;

export const UpdateFlowSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    decryption: optionalKey(optionalRestJsonMember(UpdateEncryption)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    entitlementArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
    FlowArn: Schema_String.check(schemaPattern_2),
    ingestPort: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxBitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxLatency: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxSyncBuffer: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    mediaStreamSourceConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MediaStreamSourceConfigurationRequest),
      ),
    ),
    minLatency: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    protocol: optionalKey(optionalRestJsonMember(Protocol)),
    senderControlPort: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    senderIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    SourceArn: Schema_String.check(schemaPattern_15),
    sourceListenerAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    sourceListenerPort: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    streamId: optionalKey(optionalRestJsonMember(Schema_String)),
    vpcInterfaceName: optionalKey(optionalRestJsonMember(Schema_String)),
    whitelistCidr: optionalKey(optionalRestJsonMember(Schema_String)),
    gatewayBridgeSource: optionalKey(
      optionalRestJsonMember(UpdateGatewayBridgeSourceRequest),
    ),
    ndiSourceSettings: optionalKey(optionalRestJsonMember(NdiSourceSettings)),
    routerIntegrationState: optionalKey(optionalRestJsonMember(State)),
    routerIntegrationTransitDecryption: optionalKey(
      optionalRestJsonMember(FlowTransitEncryption),
    ),
    rtmpPushSettings: optionalKey(
      optionalRestJsonMember(SetRtmpPushSourceSettings),
    ),
  }),
);

export type UpdateFlowSourceRequest = typeof UpdateFlowSourceRequest.Type;

export const SetSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    decryption: optionalKey(optionalRestJsonMember(Encryption)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    entitlementArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
    ingestPort: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxBitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxLatency: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxSyncBuffer: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    mediaStreamSourceConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MediaStreamSourceConfigurationRequest),
      ),
    ),
    minLatency: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    protocol: optionalKey(optionalRestJsonMember(Protocol)),
    senderControlPort: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    senderIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    sourceListenerAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    sourceListenerPort: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    streamId: optionalKey(optionalRestJsonMember(Schema_String)),
    vpcInterfaceName: optionalKey(optionalRestJsonMember(Schema_String)),
    whitelistCidr: optionalKey(optionalRestJsonMember(Schema_String)),
    gatewayBridgeSource: optionalKey(
      optionalRestJsonMember(SetGatewayBridgeSourceRequest),
    ),
    ndiSourceSettings: optionalKey(optionalRestJsonMember(NdiSourceSettings)),
    sourceTags: optionalKey(optionalRestJsonMember(__mapOfString)),
    routerIntegrationState: optionalKey(optionalRestJsonMember(State)),
    routerIntegrationTransitDecryption: optionalKey(
      optionalRestJsonMember(FlowTransitEncryption),
    ),
    rtmpPushSettings: optionalKey(
      optionalRestJsonMember(SetRtmpPushSourceSettings),
    ),
  }).annotate({ identifier: "SetSourceRequest" }),
);

export type SetSourceRequest = typeof SetSourceRequest.Type;

export const RouterInputProtocolConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          rist: RistRouterInputConfiguration,
        }).annotate({ title: "rist" }),
        Struct({
          srtListener: SrtListenerRouterInputConfiguration,
        }).annotate({ title: "srtListener" }),
        Struct({
          rtmpPush: RtmpPushRouterInputConfiguration,
        }).annotate({ title: "rtmpPush" }),
        Struct({
          srtCaller: SrtCallerRouterInputConfiguration,
        }).annotate({ title: "srtCaller" }),
        Struct({
          rtp: RtpRouterInputConfiguration,
        }).annotate({ title: "rtp" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RouterInputProtocolConfiguration" }),
  );

export type RouterInputProtocolConfiguration =
  typeof RouterInputProtocolConfiguration.Type;

export const FailoverRouterInputProtocolConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          rist: RistRouterInputConfiguration,
        }).annotate({ title: "rist" }),
        Struct({
          srtListener: SrtListenerRouterInputConfiguration,
        }).annotate({ title: "srtListener" }),
        Struct({
          rtmpPush: RtmpPushRouterInputConfiguration,
        }).annotate({ title: "rtmpPush" }),
        Struct({
          srtCaller: SrtCallerRouterInputConfiguration,
        }).annotate({ title: "srtCaller" }),
        Struct({
          rtp: RtpRouterInputConfiguration,
        }).annotate({ title: "rtp" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "FailoverRouterInputProtocolConfiguration" }),
  );

export type FailoverRouterInputProtocolConfiguration =
  typeof FailoverRouterInputProtocolConfiguration.Type;

export const DestinationEndpointRouterInputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      endpointLifecycleManagement: EndpointLifecycle,
      sourceTransitDecryptionType: optionalKey(
        optionalRestJsonMember(EndpointEncryptionType),
      ),
      sourceTransitDecryption: EndpointEncryptionConfiguration,
    }).annotate({ identifier: "DestinationEndpointRouterInputConfiguration" }),
  );

export type DestinationEndpointRouterInputConfiguration =
  typeof DestinationEndpointRouterInputConfiguration.Type;

export const SourceEndpointRouterOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      endpointLifecycleManagement: EndpointLifecycle,
      destinationTransitEncryptionType: optionalKey(
        optionalRestJsonMember(EndpointEncryptionType),
      ),
      destinationTransitEncryption: EndpointEncryptionConfiguration,
    }).annotate({ identifier: "SourceEndpointRouterOutputConfiguration" }),
  );

export type SourceEndpointRouterOutputConfiguration =
  typeof SourceEndpointRouterOutputConfiguration.Type;

export const StandardDestinationEndpointConnectionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
      sourceListenerPort: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      sourceEncryptionType: optionalKey(
        optionalRestJsonMember(EndpointEncryptionType),
      ),
      sourceEncryptionConfiguration: optionalKey(
        optionalRestJsonMember(EndpointEncryptionConfiguration),
      ),
      sourceEndpointType: optionalKey(
        optionalRestJsonMember(SourceEndpointType),
      ),
    }).annotate({ identifier: "StandardDestinationEndpointConnectionDetails" }),
  );

export type StandardDestinationEndpointConnectionDetails =
  typeof StandardDestinationEndpointConnectionDetails.Type;

export const RouterInputDestinationEndpointConnectionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceEncryptionType: optionalKey(
        optionalRestJsonMember(EndpointEncryptionType),
      ),
      sourceEncryptionConfiguration: optionalKey(
        optionalRestJsonMember(EndpointEncryptionConfiguration),
      ),
      sourceEndpointType: optionalKey(
        optionalRestJsonMember(SourceEndpointType),
      ),
    }).annotate({
      identifier: "RouterInputDestinationEndpointConnectionDetails",
    }),
  );

export type RouterInputDestinationEndpointConnectionDetails =
  typeof RouterInputDestinationEndpointConnectionDetails.Type;

export const StandardSourceEndpointConnectionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
      destinationIngestPort: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      destinationDecryptionType: optionalKey(
        optionalRestJsonMember(EndpointEncryptionType),
      ),
      destinationDecryptionConfiguration: optionalKey(
        optionalRestJsonMember(EndpointEncryptionConfiguration),
      ),
      destinationEndpointType: optionalKey(
        optionalRestJsonMember(DestinationEndpointType),
      ),
    }).annotate({ identifier: "StandardSourceEndpointConnectionDetails" }),
  );

export type StandardSourceEndpointConnectionDetails =
  typeof StandardSourceEndpointConnectionDetails.Type;

export const RouterOutputSourceEndpointConnectionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationDecryptionType: optionalKey(
        optionalRestJsonMember(EndpointEncryptionType),
      ),
      destinationDecryptionConfiguration: optionalKey(
        optionalRestJsonMember(EndpointEncryptionConfiguration),
      ),
      destinationEndpointType: optionalKey(
        optionalRestJsonMember(DestinationEndpointType),
      ),
    }).annotate({ identifier: "RouterOutputSourceEndpointConnectionDetails" }),
  );

export type RouterOutputSourceEndpointConnectionDetails =
  typeof RouterOutputSourceEndpointConnectionDetails.Type;

export const RouterInputStreamDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        destinationEndpoint: DestinationEndpointRouterInputStreamDetails,
      }).annotate({ title: "destinationEndpoint" }),
      Struct({
        standard: StandardRouterInputStreamDetails,
      }).annotate({ title: "standard" }),
      Struct({
        mediaLiveChannel: MediaLiveChannelRouterInputStreamDetails,
      }).annotate({ title: "mediaLiveChannel" }),
      Struct({
        failover: FailoverRouterInputStreamDetails,
      }).annotate({ title: "failover" }),
      Struct({
        mediaConnectFlow: MediaConnectFlowRouterInputStreamDetails,
      }).annotate({ title: "mediaConnectFlow" }),
      Struct({
        merge: MergeRouterInputStreamDetails,
      }).annotate({ title: "merge" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RouterInputStreamDetails" }),
);

export type RouterInputStreamDetails = typeof RouterInputStreamDetails.Type;

export const RouterOutputProcessors = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    singleProgramTransportStreamPidMap: optionalKey(
      optionalRestJsonMember(SingleProgramTransportStreamPidMapConfiguration),
    ),
  }).annotate({ identifier: "RouterOutputProcessors" }),
);

export type RouterOutputProcessors = typeof RouterOutputProcessors.Type;

export const RtmpPushOutputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: Schema_String,
    streamName: Schema_String,
    tlsEncryption: optionalKey(optionalRestJsonMember(TlsEncryption)),
  }).annotate({ identifier: "RtmpPushOutputSettings" }),
);

export type RtmpPushOutputSettings = typeof RtmpPushOutputSettings.Type;

export const RtmpPushRouterOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationAddress: Schema_String,
      destinationPort: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(443).annotate({
          expected: "a value greater than or equal to 443",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      applicationName: Schema_String,
      streamName: Schema_String,
      tlsEncryption: optionalKey(optionalRestJsonMember(TlsEncryption)),
    }).annotate({ identifier: "RtmpPushRouterOutputConfiguration" }),
  );

export type RtmpPushRouterOutputConfiguration =
  typeof RtmpPushRouterOutputConfiguration.Type;

export const TransportStreamProgram = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pcrPid: Schema_Number.check(Schema_isFinite()),
    programName: optionalKey(optionalRestJsonMember(Schema_String)),
    programNumber: Schema_Number.check(Schema_isFinite()),
    programPid: Schema_Number.check(Schema_isFinite()),
    streams: Schema_Array(TransportStream),
  }).annotate({ identifier: "TransportStreamProgram" }),
);

export type TransportStreamProgram = typeof TransportStreamProgram.Type;

export const NdiMediaInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    streams: Schema_Array(NdiMediaStreamInfo),
  }).annotate({ identifier: "NdiMediaInfo" }),
);

export type NdiMediaInfo = typeof NdiMediaInfo.Type;

export const RtmpMediaInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    streams: Schema_Array(RtmpMediaStreamInfo),
  }).annotate({ identifier: "RtmpMediaInfo" }),
);

export type RtmpMediaInfo = typeof RtmpMediaInfo.Type;

export const StandardDestinationEndpointConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(164),
        schemaPattern_9,
      ),
      destinationNetworkingConfiguration:
        StandardDestinationEndpointNetworkingConfiguration,
      protocolConfiguration: StandardDestinationEndpointProtocolConfiguration,
      destinationNetworkingType: optionalKey(
        optionalRestJsonMember(DestinationEndpointNetworkingType),
      ),
      protocol: optionalKey(
        optionalRestJsonMember(DestinationEndpointProtocol),
      ),
    }).annotate({ identifier: "StandardDestinationEndpointConfiguration" }),
  );

export type StandardDestinationEndpointConfiguration =
  typeof StandardDestinationEndpointConfiguration.Type;

export const StandardSourceEndpointConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(164),
        schemaPattern_9,
      ),
      sourceNetworkingConfiguration:
        StandardSourceEndpointNetworkingConfiguration,
      protocolConfiguration: StandardSourceEndpointProtocolConfiguration,
      sourceNetworkingType: optionalKey(
        optionalRestJsonMember(SourceEndpointNetworkingType),
      ),
      protocol: optionalKey(optionalRestJsonMember(SourceEndpointProtocol)),
    }).annotate({ identifier: "StandardSourceEndpointConfiguration" }),
  );

export type StandardSourceEndpointConfiguration =
  typeof StandardSourceEndpointConfiguration.Type;

export const UpdateFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlowArn: Schema_String.check(schemaPattern_2),
    sourceFailoverConfig: optionalKey(
      optionalRestJsonMember(UpdateFailoverConfig),
    ),
    maintenance: optionalKey(optionalRestJsonMember(UpdateMaintenance)),
    sourceMonitoringConfig: optionalKey(
      optionalRestJsonMember(MonitoringConfig),
    ),
    ndiConfig: optionalKey(optionalRestJsonMember(NdiConfig)),
    flowSize: optionalKey(optionalRestJsonMember(FlowSize)),
    encodingConfig: optionalKey(optionalRestJsonMember(EncodingConfig)),
  }),
);

export type UpdateFlowRequest = typeof UpdateFlowRequest.Type;

export const CreateBridgeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      bridge: optionalKey(optionalRestJsonMember(Bridge)),
    }),
);

export type CreateBridgeResponseContent =
  typeof CreateBridgeResponseContent.Type;

export const DescribeBridgeResponseContent = CreateBridgeResponseContent;

export type DescribeBridgeResponseContent =
  typeof DescribeBridgeResponseContent.Type;

export const UpdateBridgeResponseContent = CreateBridgeResponseContent;

export type UpdateBridgeResponseContent =
  typeof UpdateBridgeResponseContent.Type;

export const MergeRouterInputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      networkInterfaceArn: Schema_String.check(schemaPattern_5),
      protocolConfigurations: Schema_Array(
        MergeRouterInputProtocolConfiguration,
      ),
      mergeRecoveryWindowMilliseconds: Schema_Number.check(Schema_isFinite()),
    }).annotate({ identifier: "MergeRouterInputConfiguration" }),
);

export type MergeRouterInputConfiguration =
  typeof MergeRouterInputConfiguration.Type;

export const BatchGetRouterNetworkInterfaceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      routerNetworkInterfaces: Schema_Array(RouterNetworkInterface),
      errors: Schema_Array(BatchGetRouterNetworkInterfaceError),
    }),
  );

export type BatchGetRouterNetworkInterfaceResponseContent =
  typeof BatchGetRouterNetworkInterfaceResponseContent.Type;

export const CreateRouterNetworkInterfaceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      routerNetworkInterface: RouterNetworkInterface,
    }),
  );

export type CreateRouterNetworkInterfaceResponseContent =
  typeof CreateRouterNetworkInterfaceResponseContent.Type;

export const GetRouterNetworkInterfaceResponseContent =
  CreateRouterNetworkInterfaceResponseContent;

export type GetRouterNetworkInterfaceResponseContent =
  typeof GetRouterNetworkInterfaceResponseContent.Type;

export const UpdateRouterNetworkInterfaceResponseContent =
  CreateRouterNetworkInterfaceResponseContent;

export type UpdateRouterNetworkInterfaceResponseContent =
  typeof UpdateRouterNetworkInterfaceResponseContent.Type;

export const AddFlowMediaStreamsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlowArn: Schema_String.check(schemaPattern_2),
    mediaStreams: Schema_Array(AddMediaStreamRequest),
  }),
);

export type AddFlowMediaStreamsRequest = typeof AddFlowMediaStreamsRequest.Type;

export const AddFlowMediaStreamsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
      mediaStreams: optionalKey(
        optionalRestJsonMember(Schema_Array(MediaStream)),
      ),
    }),
  );

export type AddFlowMediaStreamsResponseContent =
  typeof AddFlowMediaStreamsResponseContent.Type;

export const UpdateFlowMediaStreamResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
      mediaStream: optionalKey(optionalRestJsonMember(MediaStream)),
    }),
  );

export type UpdateFlowMediaStreamResponseContent =
  typeof UpdateFlowMediaStreamResponseContent.Type;

export const AddFlowSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlowArn: Schema_String.check(schemaPattern_2),
    sources: Schema_Array(SetSourceRequest),
  }),
);

export type AddFlowSourcesRequest = typeof AddFlowSourcesRequest.Type;

export const StandardRouterInputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkInterfaceArn: Schema_String.check(schemaPattern_5),
      protocolConfiguration: RouterInputProtocolConfiguration,
      protocol: optionalKey(optionalRestJsonMember(RouterInputProtocol)),
    }).annotate({ identifier: "StandardRouterInputConfiguration" }),
  );

export type StandardRouterInputConfiguration =
  typeof StandardRouterInputConfiguration.Type;

export const FailoverRouterInputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkInterfaceArn: Schema_String.check(schemaPattern_5),
      protocolConfigurations: Schema_Array(
        FailoverRouterInputProtocolConfiguration,
      ),
      sourcePriorityMode: FailoverInputSourcePriorityMode,
      primarySourceIndex: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "FailoverRouterInputConfiguration" }),
  );

export type FailoverRouterInputConfiguration =
  typeof FailoverRouterInputConfiguration.Type;

export const DestinationEndpointConnectionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          standard: StandardDestinationEndpointConnectionDetails,
        }).annotate({ title: "standard" }),
        Struct({
          routerInput: RouterInputDestinationEndpointConnectionDetails,
        }).annotate({ title: "routerInput" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DestinationEndpointConnectionDetails" }),
  );

export type DestinationEndpointConnectionDetails =
  typeof DestinationEndpointConnectionDetails.Type;

export const SourceEndpointConnectionDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          standard: StandardSourceEndpointConnectionDetails,
        }).annotate({ title: "standard" }),
        Struct({
          routerOutput: RouterOutputSourceEndpointConnectionDetails,
        }).annotate({ title: "routerOutput" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "SourceEndpointConnectionDetails" }),
);

export type SourceEndpointConnectionDetails =
  typeof SourceEndpointConnectionDetails.Type;

export const UpdateFlowOutputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidrAllowList: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    destination: optionalKey(optionalRestJsonMember(Schema_String)),
    encryption: optionalKey(optionalRestJsonMember(UpdateEncryption)),
    FlowArn: Schema_String.check(schemaPattern_2),
    maxLatency: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    mediaStreamOutputConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MediaStreamOutputConfigurationRequest),
      ),
    ),
    minLatency: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    OutputArn: Schema_String.check(schemaPattern_14),
    port: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    protocol: optionalKey(optionalRestJsonMember(Protocol)),
    remoteId: optionalKey(optionalRestJsonMember(Schema_String)),
    senderControlPort: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    senderIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    smoothingLatency: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    streamId: optionalKey(optionalRestJsonMember(Schema_String)),
    vpcInterfaceAttachment: optionalKey(
      optionalRestJsonMember(VpcInterfaceAttachment),
    ),
    outputStatus: optionalKey(optionalRestJsonMember(OutputStatus)),
    ndiProgramName: optionalKey(optionalRestJsonMember(Schema_String)),
    ndiSpeedHqQuality: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    routerIntegrationState: optionalKey(optionalRestJsonMember(State)),
    routerIntegrationTransitEncryption: optionalKey(
      optionalRestJsonMember(FlowTransitEncryption),
    ),
    ndiOutputTimecodeSource: optionalKey(
      optionalRestJsonMember(NdiOutputTimecodeSource),
    ),
    ndiAudioReferenceLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-40).annotate({
            expected: "a value greater than or equal to -40",
          }),
          isLessThanOrEqualTo(0).annotate({
            expected: "a value less than or equal to 0",
          }),
        ),
      ),
    ),
    rtmpPushSettings: optionalKey(
      optionalRestJsonMember(RtmpPushOutputSettings),
    ),
  }),
);

export type UpdateFlowOutputRequest = typeof UpdateFlowOutputRequest.Type;

export const AddOutputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidrAllowList: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    destination: optionalKey(optionalRestJsonMember(Schema_String)),
    encryption: optionalKey(optionalRestJsonMember(Encryption)),
    maxLatency: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    mediaStreamOutputConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MediaStreamOutputConfigurationRequest),
      ),
    ),
    minLatency: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    port: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    protocol: optionalKey(optionalRestJsonMember(Protocol)),
    remoteId: optionalKey(optionalRestJsonMember(Schema_String)),
    senderControlPort: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    smoothingLatency: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    streamId: optionalKey(optionalRestJsonMember(Schema_String)),
    vpcInterfaceAttachment: optionalKey(
      optionalRestJsonMember(VpcInterfaceAttachment),
    ),
    outputStatus: optionalKey(optionalRestJsonMember(OutputStatus)),
    ndiSpeedHqQuality: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ndiProgramName: optionalKey(optionalRestJsonMember(Schema_String)),
    outputTags: optionalKey(optionalRestJsonMember(__mapOfString)),
    routerIntegrationState: optionalKey(optionalRestJsonMember(State)),
    routerIntegrationTransitEncryption: optionalKey(
      optionalRestJsonMember(FlowTransitEncryption),
    ),
    ndiOutputTimecodeSource: optionalKey(
      optionalRestJsonMember(NdiOutputTimecodeSource),
    ),
    ndiAudioReferenceLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-40).annotate({
            expected: "a value greater than or equal to -40",
          }),
          isLessThanOrEqualTo(0).annotate({
            expected: "a value less than or equal to 0",
          }),
        ),
      ),
    ),
    rtmpPushSettings: optionalKey(
      optionalRestJsonMember(RtmpPushOutputSettings),
    ),
  }).annotate({ identifier: "AddOutputRequest" }),
);

export type AddOutputRequest = typeof AddOutputRequest.Type;

export const Transport = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidrAllowList: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    maxBitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxLatency: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxSyncBuffer: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    minLatency: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    protocol: Protocol,
    remoteId: optionalKey(optionalRestJsonMember(Schema_String)),
    senderControlPort: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    senderIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    smoothingLatency: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sourceListenerAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    sourceListenerPort: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    streamId: optionalKey(optionalRestJsonMember(Schema_String)),
    ndiSpeedHqQuality: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ndiProgramName: optionalKey(optionalRestJsonMember(Schema_String)),
    ndiSourceSettings: optionalKey(optionalRestJsonMember(NdiSourceSettings)),
    ndiOutputTimecodeSource: optionalKey(
      optionalRestJsonMember(NdiOutputTimecodeSource),
    ),
    ndiAudioReferenceLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-40).annotate({
            expected: "a value greater than or equal to -40",
          }),
          isLessThanOrEqualTo(0).annotate({
            expected: "a value less than or equal to 0",
          }),
        ),
      ),
    ),
    rtmpPushSourceSettings: optionalKey(
      optionalRestJsonMember(RtmpPushSourceSettings),
    ),
    rtmpPushOutputSettings: optionalKey(
      optionalRestJsonMember(RtmpPushOutputSettings),
    ),
  }).annotate({ identifier: "Transport" }),
);

export type Transport = typeof Transport.Type;

export const RouterOutputProtocolConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          rist: RistRouterOutputConfiguration,
        }).annotate({ title: "rist" }),
        Struct({
          srtListener: SrtListenerRouterOutputConfiguration,
        }).annotate({ title: "srtListener" }),
        Struct({
          rtmpPush: RtmpPushRouterOutputConfiguration,
        }).annotate({ title: "rtmpPush" }),
        Struct({
          srtCaller: SrtCallerRouterOutputConfiguration,
        }).annotate({ title: "srtCaller" }),
        Struct({
          rtp: RtpRouterOutputConfiguration,
        }).annotate({ title: "rtp" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RouterOutputProtocolConfiguration" }),
  );

export type RouterOutputProtocolConfiguration =
  typeof RouterOutputProtocolConfiguration.Type;

export const TransportMediaInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    programs: Schema_Array(TransportStreamProgram),
    tsId: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TransportMediaInfo" }),
);

export type TransportMediaInfo = typeof TransportMediaInfo.Type;

export const NdiSourceMetadataInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    activeSource: optionalKey(optionalRestJsonMember(NdiSourceInfo)),
    discoveredSources: Schema_Array(NdiSourceInfo),
    mediaInfo: NdiMediaInfo,
    messages: Schema_Array(MessageDetail),
  }).annotate({ identifier: "NdiSourceMetadataInfo" }),
);

export type NdiSourceMetadataInfo = typeof NdiSourceMetadataInfo.Type;

export const RtmpSourceMetadataInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: optionalKey(optionalRestJsonMember(Schema_String)),
    streamName: optionalKey(optionalRestJsonMember(Schema_String)),
    mediaInfo: RtmpMediaInfo,
  }).annotate({ identifier: "RtmpSourceMetadataInfo" }),
);

export type RtmpSourceMetadataInfo = typeof RtmpSourceMetadataInfo.Type;

export const DestinationEndpointConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          standard: StandardDestinationEndpointConfiguration,
        }).annotate({ title: "standard" }),
        Struct({
          routerInput: RouterInputDestinationEndpointConfiguration,
        }).annotate({ title: "routerInput" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DestinationEndpointConfiguration" }),
  );

export type DestinationEndpointConfiguration =
  typeof DestinationEndpointConfiguration.Type;

export const SourceEndpointConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          standard: StandardSourceEndpointConfiguration,
        }).annotate({ title: "standard" }),
        Struct({
          routerOutput: RouterOutputSourceEndpointConfiguration,
        }).annotate({ title: "routerOutput" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "SourceEndpointConfiguration" }),
);

export type SourceEndpointConfiguration =
  typeof SourceEndpointConfiguration.Type;

export const RouterInputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        destinationEndpoint: DestinationEndpointRouterInputConfiguration,
      }).annotate({ title: "destinationEndpoint" }),
      Struct({
        standard: StandardRouterInputConfiguration,
      }).annotate({ title: "standard" }),
      Struct({
        mediaLiveChannel: MediaLiveChannelRouterInputConfiguration,
      }).annotate({ title: "mediaLiveChannel" }),
      Struct({
        failover: FailoverRouterInputConfiguration,
      }).annotate({ title: "failover" }),
      Struct({
        mediaConnectFlow: MediaConnectFlowRouterInputConfiguration,
      }).annotate({ title: "mediaConnectFlow" }),
      Struct({
        merge: MergeRouterInputConfiguration,
      }).annotate({ title: "merge" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RouterInputConfiguration" }),
);

export type RouterInputConfiguration = typeof RouterInputConfiguration.Type;

export const AddFlowOutputsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlowArn: Schema_String.check(schemaPattern_2),
    outputs: Schema_Array(AddOutputRequest),
  }),
);

export type AddFlowOutputsRequest = typeof AddFlowOutputsRequest.Type;

export const CreateFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availabilityZone: optionalKey(optionalRestJsonMember(Schema_String)),
    entitlements: optionalKey(
      optionalRestJsonMember(Schema_Array(GrantEntitlementRequest)),
    ),
    mediaStreams: optionalKey(
      optionalRestJsonMember(Schema_Array(AddMediaStreamRequest)),
    ),
    name: Schema_String,
    outputs: optionalKey(
      optionalRestJsonMember(Schema_Array(AddOutputRequest)),
    ),
    source: optionalKey(optionalRestJsonMember(SetSourceRequest)),
    sourceFailoverConfig: optionalKey(optionalRestJsonMember(FailoverConfig)),
    sources: optionalKey(
      optionalRestJsonMember(Schema_Array(SetSourceRequest)),
    ),
    vpcInterfaces: optionalKey(
      optionalRestJsonMember(Schema_Array(VpcInterfaceRequest)),
    ),
    maintenance: optionalKey(optionalRestJsonMember(AddMaintenance)),
    sourceMonitoringConfig: optionalKey(
      optionalRestJsonMember(MonitoringConfig),
    ),
    flowSize: optionalKey(optionalRestJsonMember(FlowSize)),
    ndiConfig: optionalKey(optionalRestJsonMember(NdiConfig)),
    encodingConfig: optionalKey(optionalRestJsonMember(EncodingConfig)),
    flowTags: optionalKey(optionalRestJsonMember(__mapOfString)),
  }),
);

export type CreateFlowRequest = typeof CreateFlowRequest.Type;

export const Output = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataTransferSubscriberFeePercent: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    destination: optionalKey(optionalRestJsonMember(Schema_String)),
    encryption: optionalKey(optionalRestJsonMember(Encryption)),
    entitlementArn: optionalKey(optionalRestJsonMember(Schema_String)),
    listenerAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    mediaLiveInputArn: optionalKey(optionalRestJsonMember(Schema_String)),
    mediaStreamOutputConfigurations: optionalKey(
      optionalRestJsonMember(Schema_Array(MediaStreamOutputConfiguration)),
    ),
    name: Schema_String,
    outputArn: Schema_String,
    port: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    transport: optionalKey(optionalRestJsonMember(Transport)),
    vpcInterfaceAttachment: optionalKey(
      optionalRestJsonMember(VpcInterfaceAttachment),
    ),
    bridgeArn: optionalKey(optionalRestJsonMember(Schema_String)),
    bridgePorts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
    outputStatus: optionalKey(optionalRestJsonMember(OutputStatus)),
    peerIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    routerIntegrationState: optionalKey(optionalRestJsonMember(State)),
    routerIntegrationTransitEncryption: optionalKey(
      optionalRestJsonMember(FlowTransitEncryption),
    ),
    connectedRouterInputArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Output" }),
);

export type Output = typeof Output.Type;

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataTransferSubscriberFeePercent: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    decryption: optionalKey(optionalRestJsonMember(Encryption)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    entitlementArn: optionalKey(optionalRestJsonMember(Schema_String)),
    ingestIp: optionalKey(optionalRestJsonMember(Schema_String)),
    ingestPort: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    mediaStreamSourceConfigurations: optionalKey(
      optionalRestJsonMember(Schema_Array(MediaStreamSourceConfiguration)),
    ),
    name: Schema_String,
    senderControlPort: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    senderIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    sourceArn: Schema_String,
    transport: optionalKey(optionalRestJsonMember(Transport)),
    vpcInterfaceName: optionalKey(optionalRestJsonMember(Schema_String)),
    whitelistCidr: optionalKey(optionalRestJsonMember(Schema_String)),
    gatewayBridgeSource: optionalKey(
      optionalRestJsonMember(GatewayBridgeSource),
    ),
    peerIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    routerIntegrationState: optionalKey(optionalRestJsonMember(State)),
    routerIntegrationTransitDecryption: optionalKey(
      optionalRestJsonMember(FlowTransitEncryption),
    ),
    connectedRouterOutputArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "Source" }),
);

export type Source = typeof Source.Type;

export const StandardRouterOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkInterfaceArn: Schema_String.check(schemaPattern_5),
      protocolConfiguration: RouterOutputProtocolConfiguration,
      protocol: optionalKey(optionalRestJsonMember(RouterOutputProtocol)),
    }).annotate({ identifier: "StandardRouterOutputConfiguration" }),
  );

export type StandardRouterOutputConfiguration =
  typeof StandardRouterOutputConfiguration.Type;

export const DescribeFlowSourceMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
      messages: optionalKey(
        optionalRestJsonMember(Schema_Array(MessageDetail)),
      ),
      timestamp: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      transportMediaInfo: optionalKey(
        optionalRestJsonMember(TransportMediaInfo),
      ),
      ndiInfo: optionalKey(optionalRestJsonMember(NdiSourceMetadataInfo)),
      rtmpInfo: optionalKey(optionalRestJsonMember(RtmpSourceMetadataInfo)),
    }),
  );

export type DescribeFlowSourceMetadataResponseContent =
  typeof DescribeFlowSourceMetadataResponseContent.Type;

export const RouterInputMetadata = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        transportStreamMediaInfo: TransportMediaInfo,
      }).annotate({ title: "transportStreamMediaInfo" }),
      Struct({
        rtmpInfo: RtmpSourceMetadataInfo,
      }).annotate({ title: "rtmpInfo" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RouterInputMetadata" }),
);

export type RouterInputMetadata = typeof RouterInputMetadata.Type;

export const RegisterDestinationEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_13,
          ),
        ),
      ),
      configuration: DestinationEndpointConfiguration,
      regionName: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(__mapOfString)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(256), schemaPattern_8),
        ),
      ),
    }),
  );

export type RegisterDestinationEndpointRequest =
  typeof RegisterDestinationEndpointRequest.Type;

export const UpdateDestinationEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String.check(
        isMinCodePoints(64),
        isMaxCodePoints(128),
        schemaPattern_3,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_13,
          ),
        ),
      ),
      configuration: optionalKey(
        optionalRestJsonMember(DestinationEndpointConfiguration),
      ),
    }),
  );

export type UpdateDestinationEndpointRequest =
  typeof UpdateDestinationEndpointRequest.Type;

export const DestinationEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    arn: Schema_String.check(
      isMinCodePoints(64),
      isMaxCodePoints(128),
      schemaPattern_3,
    ),
    id: Schema_String,
    description: Schema_String,
    regionName: Schema_String,
    availabilityZone: optionalKey(optionalRestJsonMember(Schema_String)),
    availabilityZoneId: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    lifecycleManagement: EndpointLifecycle,
    messages: Schema_Array(DestinationEndpointMessage),
    destinationType: DestinationEndpointType,
    configuration: DestinationEndpointConfiguration,
    resourceShareOwnership: ResourceShareOwnership,
    resourceShareDetails: ResourceShareDetails,
    registrationState: DestinationEndpointRegistrationState,
    connectionDetails: optionalKey(
      optionalRestJsonMember(DestinationEndpointConnectionDetails),
    ),
    connectionState: DestinationEndpointConnectionState,
    connectedSource: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(64),
          isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
    decryptionType: optionalKey(optionalRestJsonMember(EndpointEncryptionType)),
    decryptionConfiguration: optionalKey(
      optionalRestJsonMember(EndpointEncryptionConfiguration),
    ),
    associatedResourceDetails: DestinationEndpointAssociatedResourceDetails,
    tags: __mapOfString,
  }).annotate({ identifier: "DestinationEndpoint" }),
);

export type DestinationEndpoint = typeof DestinationEndpoint.Type;

export const RegisterSourceEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      regionName: optionalKey(optionalRestJsonMember(Schema_String)),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_13,
          ),
        ),
      ),
      configuration: SourceEndpointConfiguration,
      tags: optionalKey(optionalRestJsonMember(__mapOfString)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(256), schemaPattern_8),
        ),
      ),
    }),
);

export type RegisterSourceEndpointRequest =
  typeof RegisterSourceEndpointRequest.Type;

export const UpdateSourceEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: Schema_String.check(
        isMinCodePoints(64),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_13,
          ),
        ),
      ),
      configuration: optionalKey(
        optionalRestJsonMember(SourceEndpointConfiguration),
      ),
    }),
);

export type UpdateSourceEndpointRequest =
  typeof UpdateSourceEndpointRequest.Type;

export const SourceEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    arn: Schema_String.check(
      isMinCodePoints(64),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    id: Schema_String,
    description: Schema_String,
    regionName: Schema_String,
    availabilityZone: optionalKey(optionalRestJsonMember(Schema_String)),
    availabilityZoneId: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    lifecycleManagement: EndpointLifecycle,
    messages: Schema_Array(SourceEndpointMessage),
    sourceType: SourceEndpointType,
    configuration: SourceEndpointConfiguration,
    resourceShareOwnership: ResourceShareOwnership,
    resourceShareDetails: ResourceShareDetails,
    registrationState: SourceEndpointRegistrationState,
    connectionState: SourceEndpointConnectionState,
    connectionDetails: optionalKey(
      optionalRestJsonMember(SourceEndpointConnectionDetails),
    ),
    connectedDestinations: Schema_Array(
      Schema_String.check(
        isMinCodePoints(64),
        isMaxCodePoints(128),
        schemaPattern_3,
      ),
    ),
    encryptionType: optionalKey(optionalRestJsonMember(EndpointEncryptionType)),
    encryptionConfiguration: optionalKey(
      optionalRestJsonMember(EndpointEncryptionConfiguration),
    ),
    associatedResourceDetails: SourceEndpointAssociatedResourceDetails,
    tags: __mapOfString,
  }).annotate({ identifier: "SourceEndpoint" }),
);

export type SourceEndpoint = typeof SourceEndpoint.Type;

export const CreateRouterInputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    configuration: RouterInputConfiguration,
    maximumBitrate: Schema_Number.check(Schema_isFinite()),
    routingScope: RoutingScope,
    tier: RouterInputTier,
    regionName: optionalKey(optionalRestJsonMember(Schema_String)),
    availabilityZone: optionalKey(optionalRestJsonMember(Schema_String)),
    transitEncryption: optionalKey(
      optionalRestJsonMember(RouterInputTransitEncryption),
    ),
    maintenanceConfiguration: optionalKey(
      optionalRestJsonMember(MaintenanceConfiguration),
    ),
    tags: optionalKey(optionalRestJsonMember(__mapOfString)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_8),
      ),
    ),
    contentQualityAnalysisConfiguration: optionalKey(
      optionalRestJsonMember(RouterContentQualityAnalysisConfiguration),
    ),
  }),
);

export type CreateRouterInputRequest = typeof CreateRouterInputRequest.Type;

export const UpdateRouterInputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(schemaPattern_4),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    configuration: optionalKey(
      optionalRestJsonMember(RouterInputConfiguration),
    ),
    maximumBitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    routingScope: optionalKey(optionalRestJsonMember(RoutingScope)),
    tier: optionalKey(optionalRestJsonMember(RouterInputTier)),
    transitEncryption: optionalKey(
      optionalRestJsonMember(RouterInputTransitEncryption),
    ),
    maintenanceConfiguration: optionalKey(
      optionalRestJsonMember(MaintenanceConfiguration),
    ),
    contentQualityAnalysisConfiguration: optionalKey(
      optionalRestJsonMember(RouterContentQualityAnalysisConfiguration),
    ),
  }),
);

export type UpdateRouterInputRequest = typeof UpdateRouterInputRequest.Type;

export const RouterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    arn: Schema_String.check(schemaPattern_4),
    id: Schema_String,
    state: RouterInputState,
    inputType: RouterInputType,
    configuration: RouterInputConfiguration,
    routedOutputs: Schema_Number.check(Schema_isFinite()),
    maximumRoutedOutputs: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    regionName: Schema_String,
    availabilityZone: Schema_String,
    maximumBitrate: Schema_Number.check(Schema_isFinite()),
    tier: RouterInputTier,
    routingScope: RoutingScope,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    messages: Schema_Array(RouterInputMessage),
    transitEncryption: RouterInputTransitEncryption,
    tags: __mapOfString,
    streamDetails: RouterInputStreamDetails,
    ipAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    maintenanceType: MaintenanceType,
    maintenanceConfiguration: MaintenanceConfiguration,
    maintenanceScheduleType: optionalKey(
      optionalRestJsonMember(MaintenanceScheduleType),
    ),
    maintenanceSchedule: optionalKey(
      optionalRestJsonMember(MaintenanceSchedule),
    ),
    contentQualityAnalysisType: RouterContentQualityAnalysisType,
    contentQualityAnalysisConfiguration:
      RouterContentQualityAnalysisConfiguration,
    associatedDestinationEndpointArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(64),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "RouterInput" }),
);

export type RouterInput = typeof RouterInput.Type;

export const AddFlowOutputsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
      outputs: optionalKey(optionalRestJsonMember(Schema_Array(Output))),
    }),
);

export type AddFlowOutputsResponseContent =
  typeof AddFlowOutputsResponseContent.Type;

export const UpdateFlowOutputResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
      output: optionalKey(optionalRestJsonMember(Output)),
    }),
);

export type UpdateFlowOutputResponseContent =
  typeof UpdateFlowOutputResponseContent.Type;

export const AddFlowSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
      sources: optionalKey(optionalRestJsonMember(Schema_Array(Source))),
    }),
);

export type AddFlowSourcesResponseContent =
  typeof AddFlowSourcesResponseContent.Type;

export const UpdateFlowSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      flowArn: optionalKey(optionalRestJsonMember(Schema_String)),
      source: optionalKey(optionalRestJsonMember(Source)),
    }),
);

export type UpdateFlowSourceResponseContent =
  typeof UpdateFlowSourceResponseContent.Type;

export const Flow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availabilityZone: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    egressIp: optionalKey(optionalRestJsonMember(Schema_String)),
    entitlements: Schema_Array(Entitlement),
    flowArn: Schema_String,
    mediaStreams: optionalKey(
      optionalRestJsonMember(Schema_Array(MediaStream)),
    ),
    name: Schema_String,
    outputs: Schema_Array(Output),
    source: Source,
    sourceFailoverConfig: optionalKey(optionalRestJsonMember(FailoverConfig)),
    sources: optionalKey(optionalRestJsonMember(Schema_Array(Source))),
    status: Status,
    vpcInterfaces: optionalKey(
      optionalRestJsonMember(Schema_Array(VpcInterface)),
    ),
    maintenance: optionalKey(optionalRestJsonMember(Maintenance)),
    sourceMonitoringConfig: optionalKey(
      optionalRestJsonMember(MonitoringConfig),
    ),
    flowSize: optionalKey(optionalRestJsonMember(FlowSize)),
    ndiConfig: optionalKey(optionalRestJsonMember(NdiConfig)),
    encodingConfig: optionalKey(optionalRestJsonMember(EncodingConfig)),
  }).annotate({ identifier: "Flow" }),
);

export type Flow = typeof Flow.Type;

export const RouterOutputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        standard: StandardRouterOutputConfiguration,
      }).annotate({ title: "standard" }),
      Struct({
        mediaConnectFlow: MediaConnectFlowRouterOutputConfiguration,
      }).annotate({ title: "mediaConnectFlow" }),
      Struct({
        mediaLiveInput: MediaLiveInputRouterOutputConfiguration,
      }).annotate({ title: "mediaLiveInput" }),
      Struct({
        sourceEndpoint: SourceEndpointRouterOutputConfiguration,
      }).annotate({ title: "sourceEndpoint" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RouterOutputConfiguration" }),
);

export type RouterOutputConfiguration = typeof RouterOutputConfiguration.Type;

export const RouterInputSourceMetadataDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceMetadataMessages: Schema_Array(RouterInputMessage),
      timestamp: Schema_String.annotate({ format: "date-time" }),
      routerInputMetadata: optionalKey(
        optionalRestJsonMember(RouterInputMetadata),
      ),
    }).annotate({ identifier: "RouterInputSourceMetadataDetails" }),
  );

export type RouterInputSourceMetadataDetails =
  typeof RouterInputSourceMetadataDetails.Type;

export const BatchGetDestinationEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationEndpoints: Schema_Array(DestinationEndpoint),
      errors: Schema_Array(BatchGetDestinationEndpointError),
    }),
  );

export type BatchGetDestinationEndpointResponseContent =
  typeof BatchGetDestinationEndpointResponseContent.Type;

export const GetDestinationEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationEndpoint: DestinationEndpoint,
    }),
  );

export type GetDestinationEndpointResponseContent =
  typeof GetDestinationEndpointResponseContent.Type;

export const RegisterDestinationEndpointResponseContent =
  GetDestinationEndpointResponseContent;

export type RegisterDestinationEndpointResponseContent =
  typeof RegisterDestinationEndpointResponseContent.Type;

export const UpdateDestinationEndpointResponseContent =
  GetDestinationEndpointResponseContent;

export type UpdateDestinationEndpointResponseContent =
  typeof UpdateDestinationEndpointResponseContent.Type;

export const BatchGetSourceEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceEndpoints: Schema_Array(SourceEndpoint),
      errors: Schema_Array(BatchGetSourceEndpointError),
    }),
  );

export type BatchGetSourceEndpointResponseContent =
  typeof BatchGetSourceEndpointResponseContent.Type;

export const GetSourceEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceEndpoint: SourceEndpoint,
    }),
  );

export type GetSourceEndpointResponseContent =
  typeof GetSourceEndpointResponseContent.Type;

export const RegisterSourceEndpointResponseContent =
  GetSourceEndpointResponseContent;

export type RegisterSourceEndpointResponseContent =
  typeof RegisterSourceEndpointResponseContent.Type;

export const UpdateSourceEndpointResponseContent =
  GetSourceEndpointResponseContent;

export type UpdateSourceEndpointResponseContent =
  typeof UpdateSourceEndpointResponseContent.Type;

export const BatchGetRouterInputResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      routerInputs: Schema_Array(RouterInput),
      errors: Schema_Array(BatchGetRouterInputError),
    }),
  );

export type BatchGetRouterInputResponseContent =
  typeof BatchGetRouterInputResponseContent.Type;

export const CreateRouterInputResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      routerInput: RouterInput,
    }),
  );

export type CreateRouterInputResponseContent =
  typeof CreateRouterInputResponseContent.Type;

export const GetRouterInputResponseContent = CreateRouterInputResponseContent;

export type GetRouterInputResponseContent =
  typeof GetRouterInputResponseContent.Type;

export const UpdateRouterInputResponseContent =
  CreateRouterInputResponseContent;

export type UpdateRouterInputResponseContent =
  typeof UpdateRouterInputResponseContent.Type;

export const CreateFlowResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    flow: optionalKey(optionalRestJsonMember(Flow)),
  }),
);

export type CreateFlowResponseContent = typeof CreateFlowResponseContent.Type;

export const DescribeFlowResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      flow: optionalKey(optionalRestJsonMember(Flow)),
      messages: optionalKey(optionalRestJsonMember(Messages)),
    }),
);

export type DescribeFlowResponseContent =
  typeof DescribeFlowResponseContent.Type;

export const UpdateFlowResponseContent = CreateFlowResponseContent;

export type UpdateFlowResponseContent = typeof UpdateFlowResponseContent.Type;

export const CreateRouterOutputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    configuration: RouterOutputConfiguration,
    maximumBitrate: Schema_Number.check(Schema_isFinite()),
    routingScope: RoutingScope,
    tier: RouterOutputTier,
    regionName: optionalKey(optionalRestJsonMember(Schema_String)),
    availabilityZone: optionalKey(optionalRestJsonMember(Schema_String)),
    maintenanceConfiguration: optionalKey(
      optionalRestJsonMember(MaintenanceConfiguration),
    ),
    tags: optionalKey(optionalRestJsonMember(__mapOfString)),
    fabricConfiguration: optionalKey(
      optionalRestJsonMember(FabricConfiguration),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_8),
      ),
    ),
    processors: optionalKey(optionalRestJsonMember(RouterOutputProcessors)),
  }),
);

export type CreateRouterOutputRequest = typeof CreateRouterOutputRequest.Type;

export const UpdateRouterOutputRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(schemaPattern_6),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    configuration: optionalKey(
      optionalRestJsonMember(RouterOutputConfiguration),
    ),
    maximumBitrate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    routingScope: optionalKey(optionalRestJsonMember(RoutingScope)),
    tier: optionalKey(optionalRestJsonMember(RouterOutputTier)),
    maintenanceConfiguration: optionalKey(
      optionalRestJsonMember(MaintenanceConfiguration),
    ),
    fabricConfiguration: optionalKey(
      optionalRestJsonMember(FabricConfiguration),
    ),
    processors: optionalKey(optionalRestJsonMember(RouterOutputProcessors)),
  }),
);

export type UpdateRouterOutputRequest = typeof UpdateRouterOutputRequest.Type;

export const RouterOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    arn: Schema_String.check(schemaPattern_6),
    id: Schema_String,
    state: RouterOutputState,
    outputType: RouterOutputType,
    configuration: RouterOutputConfiguration,
    routedState: RouterOutputRoutedState,
    regionName: Schema_String,
    availabilityZone: Schema_String,
    maximumBitrate: Schema_Number.check(Schema_isFinite()),
    routingScope: RoutingScope,
    tier: RouterOutputTier,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    messages: Schema_Array(RouterOutputMessage),
    tags: __mapOfString,
    streamDetails: RouterOutputStreamDetails,
    ipAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    routedInputArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    maintenanceType: MaintenanceType,
    maintenanceConfiguration: MaintenanceConfiguration,
    maintenanceScheduleType: optionalKey(
      optionalRestJsonMember(MaintenanceScheduleType),
    ),
    maintenanceSchedule: optionalKey(
      optionalRestJsonMember(MaintenanceSchedule),
    ),
    fabricConfiguration: FabricConfiguration,
    processors: optionalKey(optionalRestJsonMember(RouterOutputProcessors)),
    associatedSourceEndpointArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(64),
            isMaxCodePoints(128),
            schemaPattern_7,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "RouterOutput" }),
);

export type RouterOutput = typeof RouterOutput.Type;

export const GetRouterInputSourceMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String.check(schemaPattern_4),
      name: Schema_String,
      sourceMetadataDetails: RouterInputSourceMetadataDetails,
    }),
  );

export type GetRouterInputSourceMetadataResponseContent =
  typeof GetRouterInputSourceMetadataResponseContent.Type;

export const BatchGetRouterOutputResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      routerOutputs: Schema_Array(RouterOutput),
      errors: Schema_Array(BatchGetRouterOutputError),
    }),
  );

export type BatchGetRouterOutputResponseContent =
  typeof BatchGetRouterOutputResponseContent.Type;

export const CreateRouterOutputResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      routerOutput: RouterOutput,
    }),
  );

export type CreateRouterOutputResponseContent =
  typeof CreateRouterOutputResponseContent.Type;

export const GetRouterOutputResponseContent = CreateRouterOutputResponseContent;

export type GetRouterOutputResponseContent =
  typeof GetRouterOutputResponseContent.Type;

export const UpdateRouterOutputResponseContent =
  CreateRouterOutputResponseContent;

export type UpdateRouterOutputResponseContent =
  typeof UpdateRouterOutputResponseContent.Type;
