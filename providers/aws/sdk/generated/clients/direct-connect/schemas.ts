// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  Literal,
  Never,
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
  isPattern(new globalThis.RegExp("^(dxrg|DXRG)-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):directconnect::[0-9]{12}:dx-resiliency-group\\/dxrg-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^core-network-([0-9a-f]{1,17})$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^attachment-([0-9a-f]{1,17})$", "u")),
);

export const DirectConnectClientException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(Schema_String),
    }),
);

export type DirectConnectClientException =
  typeof DirectConnectClientException.Type;

export const DirectConnectServerException = DirectConnectClientException;

export type DirectConnectServerException =
  typeof DirectConnectServerException.Type;

export const AllocateConnectionOnInterconnectRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      bandwidth: Schema_String,
      connectionName: Schema_String,
      ownerAccount: Schema_String,
      interconnectId: Schema_String,
      vlan: Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
      ),
    }),
  );

export type AllocateConnectionOnInterconnectRequest =
  typeof AllocateConnectionOnInterconnectRequest.Type;

export const DuplicateTagKeysException = DirectConnectClientException;

export type DuplicateTagKeysException = typeof DuplicateTagKeysException.Type;

export const TooManyTagsException = DirectConnectClientException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const LimitExceededException = DirectConnectClientException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const AssociateConnectionWithLagRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectionId: Schema_String,
      lagId: Schema_String,
    }),
  );

export type AssociateConnectionWithLagRequest =
  typeof AssociateConnectionWithLagRequest.Type;

export const AssociateHostedConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectionId: Schema_String,
      parentConnectionId: Schema_String,
    }),
  );

export type AssociateHostedConnectionRequest =
  typeof AssociateHostedConnectionRequest.Type;

export const AssociateMacSecKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectionId: Schema_String,
    secretARN: optionalKey(Schema_String),
    ckn: optionalKey(Schema_String),
    cak: optionalKey(Schema_String),
  }),
);

export type AssociateMacSecKeyRequest = typeof AssociateMacSecKeyRequest.Type;

export const AssociateVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      virtualInterfaceId: Schema_String,
      connectionId: Schema_String,
    }),
  );

export type AssociateVirtualInterfaceRequest =
  typeof AssociateVirtualInterfaceRequest.Type;

export const ConfirmConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectionId: Schema_String,
  }),
);

export type ConfirmConnectionRequest = typeof ConfirmConnectionRequest.Type;

export const ConfirmPrivateVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      virtualInterfaceId: Schema_String,
      virtualGatewayId: optionalKey(Schema_String),
      directConnectGatewayId: optionalKey(Schema_String),
    }),
  );

export type ConfirmPrivateVirtualInterfaceRequest =
  typeof ConfirmPrivateVirtualInterfaceRequest.Type;

export const ConfirmPublicVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      virtualInterfaceId: Schema_String,
    }),
  );

export type ConfirmPublicVirtualInterfaceRequest =
  typeof ConfirmPublicVirtualInterfaceRequest.Type;

export const ConfirmTransitVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      virtualInterfaceId: Schema_String,
      directConnectGatewayId: Schema_String,
    }),
  );

export type ConfirmTransitVirtualInterfaceRequest =
  typeof ConfirmTransitVirtualInterfaceRequest.Type;

export const DeleteBGPPeerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    virtualInterfaceId: optionalKey(Schema_String),
    asn: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    asnLong: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    customerAddress: optionalKey(Schema_String),
    bgpPeerId: optionalKey(Schema_String),
  }),
);

export type DeleteBGPPeerRequest = typeof DeleteBGPPeerRequest.Type;

export const DeleteConnectionRequest = ConfirmConnectionRequest;

export type DeleteConnectionRequest = typeof DeleteConnectionRequest.Type;

export const DeleteDirectConnectGatewayRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      directConnectGatewayId: Schema_String,
    }),
  );

export type DeleteDirectConnectGatewayRequest =
  typeof DeleteDirectConnectGatewayRequest.Type;

export const DeleteDirectConnectGatewayAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      associationId: optionalKey(Schema_String),
      directConnectGatewayId: optionalKey(Schema_String),
      virtualGatewayId: optionalKey(Schema_String),
    }),
  );

export type DeleteDirectConnectGatewayAssociationRequest =
  typeof DeleteDirectConnectGatewayAssociationRequest.Type;

export const DeleteDirectConnectGatewayAssociationProposalRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      proposalId: Schema_String,
    }),
  );

export type DeleteDirectConnectGatewayAssociationProposalRequest =
  typeof DeleteDirectConnectGatewayAssociationProposalRequest.Type;

export const DeleteInterconnectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    interconnectId: Schema_String,
  }),
);

export type DeleteInterconnectRequest = typeof DeleteInterconnectRequest.Type;

export const DeleteLagRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lagId: Schema_String,
  }),
);

export type DeleteLagRequest = typeof DeleteLagRequest.Type;

export const DeleteVirtualInterfaceRequest =
  ConfirmPublicVirtualInterfaceRequest;

export type DeleteVirtualInterfaceRequest =
  typeof DeleteVirtualInterfaceRequest.Type;

export const DescribeConnectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectionId: optionalKey(Schema_String),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    nextToken: optionalKey(Schema_String),
  }),
);

export type DescribeConnectionsRequest = typeof DescribeConnectionsRequest.Type;

export const DescribeConnectionsOnInterconnectRequest =
  DeleteInterconnectRequest;

export type DescribeConnectionsOnInterconnectRequest =
  typeof DescribeConnectionsOnInterconnectRequest.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type Unit = typeof Unit.Type;

export const DescribeDirectConnectGatewayAssociationProposalsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      directConnectGatewayId: optionalKey(Schema_String),
      proposalId: optionalKey(Schema_String),
      associatedGatewayId: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeDirectConnectGatewayAssociationProposalsRequest =
  typeof DescribeDirectConnectGatewayAssociationProposalsRequest.Type;

export const DescribeDirectConnectGatewayAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      associationId: optionalKey(Schema_String),
      associatedGatewayId: optionalKey(Schema_String),
      directConnectGatewayId: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      nextToken: optionalKey(Schema_String),
      virtualGatewayId: optionalKey(Schema_String),
    }),
  );

export type DescribeDirectConnectGatewayAssociationsRequest =
  typeof DescribeDirectConnectGatewayAssociationsRequest.Type;

export const DescribeDirectConnectGatewayAttachmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      directConnectGatewayId: optionalKey(Schema_String),
      virtualInterfaceId: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeDirectConnectGatewayAttachmentsRequest =
  typeof DescribeDirectConnectGatewayAttachmentsRequest.Type;

export const DescribeDirectConnectGatewaysRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      directConnectGatewayId: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeDirectConnectGatewaysRequest =
  typeof DescribeDirectConnectGatewaysRequest.Type;

export const DescribeHostedConnectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectionId: Schema_String,
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeHostedConnectionsRequest =
  typeof DescribeHostedConnectionsRequest.Type;

export const DescribeInterconnectsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      interconnectId: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      nextToken: optionalKey(Schema_String),
    }),
);

export type DescribeInterconnectsRequest =
  typeof DescribeInterconnectsRequest.Type;

export const DescribeLagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lagId: optionalKey(Schema_String),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    nextToken: optionalKey(Schema_String),
  }),
);

export type DescribeLagsRequest = typeof DescribeLagsRequest.Type;

export const DescribeRouterConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      virtualInterfaceId: Schema_String,
      routerTypeIdentifier: optionalKey(Schema_String),
    }),
  );

export type DescribeRouterConfigurationRequest =
  typeof DescribeRouterConfigurationRequest.Type;

export const DescribeTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArns: Schema_Array(Schema_String),
  }),
);

export type DescribeTagsRequest = typeof DescribeTagsRequest.Type;

export const DescribeVirtualInterfacesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectionId: optionalKey(Schema_String),
      virtualInterfaceId: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeVirtualInterfacesRequest =
  typeof DescribeVirtualInterfacesRequest.Type;

export const DisassociateConnectionFromLagRequest =
  AssociateConnectionWithLagRequest;

export type DisassociateConnectionFromLagRequest =
  typeof DisassociateConnectionFromLagRequest.Type;

export const DisassociateMacSecKeyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      connectionId: Schema_String,
      secretARN: Schema_String,
    }),
);

export type DisassociateMacSecKeyRequest =
  typeof DisassociateMacSecKeyRequest.Type;

export const ListResiliencyGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      nextToken: optionalKey(Schema_String),
    }),
);

export type ListResiliencyGroupsRequest =
  typeof ListResiliencyGroupsRequest.Type;

export const ListVirtualInterfaceTestHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      testId: optionalKey(Schema_String),
      virtualInterfaceId: optionalKey(Schema_String),
      bgpPeers: optionalKey(Schema_Array(Schema_String)),
      status: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type ListVirtualInterfaceTestHistoryRequest =
  typeof ListVirtualInterfaceTestHistoryRequest.Type;

export const StartBgpFailoverTestRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      virtualInterfaceId: Schema_String,
      bgpPeers: optionalKey(Schema_Array(Schema_String)),
      testDurationInMinutes: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
);

export type StartBgpFailoverTestRequest =
  typeof StartBgpFailoverTestRequest.Type;

export const StopBgpFailoverTestRequest = ConfirmPublicVirtualInterfaceRequest;

export type StopBgpFailoverTestRequest = typeof StopBgpFailoverTestRequest.Type;

export const UpdateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectionId: Schema_String,
    connectionName: optionalKey(Schema_String),
    encryptionMode: optionalKey(Schema_String),
  }),
);

export type UpdateConnectionRequest = typeof UpdateConnectionRequest.Type;

export const UpdateDirectConnectGatewayRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      directConnectGatewayId: Schema_String,
      newDirectConnectGatewayName: Schema_String,
    }),
  );

export type UpdateDirectConnectGatewayRequest =
  typeof UpdateDirectConnectGatewayRequest.Type;

export const UpdateLagRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lagId: Schema_String,
    lagName: optionalKey(Schema_String),
    minimumLinks: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    encryptionMode: optionalKey(Schema_String),
  }),
);

export type UpdateLagRequest = typeof UpdateLagRequest.Type;

export const UpdateVirtualInterfaceAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      virtualInterfaceId: Schema_String,
      mtu: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      enableSiteLink: optionalKey(Schema_Boolean),
      virtualInterfaceName: optionalKey(Schema_String),
      prefixPoolAllocatedCountIpv4: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      prefixPoolAllocatedCountIpv6: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      rateLimit: optionalKey(Schema_String),
    }),
  );

export type UpdateVirtualInterfaceAttributesRequest =
  typeof UpdateVirtualInterfaceAttributesRequest.Type;

export const RouteFilterPrefix = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidr: optionalKey(Schema_String),
  }).annotate({ identifier: "RouteFilterPrefix" }),
);

export type RouteFilterPrefix = typeof RouteFilterPrefix.Type;

export const ConnectionState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ordering"),
    Literal("requested"),
    Literal("pending"),
    Literal("available"),
    Literal("down"),
    Literal("deleting"),
    Literal("deleted"),
    Literal("rejected"),
    Literal("unknown"),
  ]).annotate({ identifier: "ConnectionState" }),
);

export type ConnectionState = typeof ConnectionState.Type;

export const HasLogicalRedundancy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("unknown"), Literal("yes"), Literal("no")]).annotate({
    identifier: "HasLogicalRedundancy",
  }),
);

export type HasLogicalRedundancy = typeof HasLogicalRedundancy.Type;

export const MacSecKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    secretARN: optionalKey(Schema_String),
    ckn: optionalKey(Schema_String),
    state: optionalKey(Schema_String),
    startOn: optionalKey(Schema_String),
  }).annotate({ identifier: "MacSecKey" }),
);

export type MacSecKey = typeof MacSecKey.Type;

export const RateLimiterStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxAllowed: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    inUse: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    remaining: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    totalBandwidth: optionalKey(Schema_String),
  }).annotate({ identifier: "RateLimiterStatus" }),
);

export type RateLimiterStatus = typeof RateLimiterStatus.Type;

export const BillingMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PayAsYouGo"),
    Literal("FlatRateTier1"),
    Literal("FlatRateTier2"),
    Literal("FlatRateTier3"),
    Literal("FlatRateTier4"),
    Literal("FlatRateTier5"),
    Literal("PortPairFlatRateTier1"),
    Literal("PortPairFlatRateTier2"),
    Literal("PortPairFlatRateTier3"),
    Literal("PortPairFlatRateTier4"),
    Literal("PortPairFlatRateTier5"),
  ]).annotate({ identifier: "BillingMode" }),
);

export type BillingMode = typeof BillingMode.Type;

export const AddressFamily = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("ipv6")]).annotate({
    identifier: "AddressFamily",
  }),
);

export type AddressFamily = typeof AddressFamily.Type;

export const VirtualInterfaceState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("confirming"),
    Literal("verifying"),
    Literal("pending"),
    Literal("available"),
    Literal("down"),
    Literal("testing"),
    Literal("deleting"),
    Literal("deleted"),
    Literal("rejected"),
    Literal("unknown"),
  ]).annotate({ identifier: "VirtualInterfaceState" }),
);

export type VirtualInterfaceState = typeof VirtualInterfaceState.Type;

export const ConnectionIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "ConnectionIdentifier" }),
  ),
);

export type ConnectionIdentifier = typeof ConnectionIdentifier.Type;

export const ResiliencyGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(22),
    isMaxCodePoints(22),
    schemaPattern.annotate({ identifier: "ResiliencyGroupId" }),
  ),
);

export type ResiliencyGroupId = typeof ResiliencyGroupId.Type;

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof IdempotencyToken.Type;

export const AgreementName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100).annotate({ identifier: "AgreementName" }),
  ),
);

export type AgreementName = typeof AgreementName.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(30).annotate({ identifier: "Status" }),
  ),
);

export type Status = typeof Status.Type;

export const RequestBillingMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PayAsYouGo"),
    Literal("FlatRateTier1"),
    Literal("FlatRateTier2"),
    Literal("FlatRateTier3"),
    Literal("FlatRateTier4"),
    Literal("FlatRateTier5"),
  ]).annotate({ identifier: "RequestBillingMode" }),
);

export type RequestBillingMode = typeof RequestBillingMode.Type;

export const InterconnectState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("requested"),
    Literal("pending"),
    Literal("available"),
    Literal("down"),
    Literal("deleting"),
    Literal("deleted"),
    Literal("unknown"),
  ]).annotate({ identifier: "InterconnectState" }),
);

export type InterconnectState = typeof InterconnectState.Type;

export const LagState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("requested"),
    Literal("pending"),
    Literal("available"),
    Literal("down"),
    Literal("deleting"),
    Literal("deleted"),
    Literal("unknown"),
  ]).annotate({ identifier: "LagState" }),
);

export type LagState = typeof LagState.Type;

export const ResiliencyGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_2.annotate({ identifier: "ResiliencyGroupName" }),
  ),
);

export type ResiliencyGroupName = typeof ResiliencyGroupName.Type;

export const ResiliencyModel = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("maximum-resiliency"),
    Literal("high-resiliency"),
    Literal("basic-resiliency"),
  ]).annotate({ identifier: "ResiliencyModel" }),
);

export type ResiliencyModel = typeof ResiliencyModel.Type;

export const LoaContentType = /* @__PURE__ */ initializeSchema(() =>
  Literal("application/pdf").annotate({ identifier: "LoaContentType" }),
);

export type LoaContentType = typeof LoaContentType.Type;

export const NniPartnerType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("v1"), Literal("v2"), Literal("nonPartner")]).annotate({
    identifier: "NniPartnerType",
  }),
);

export type NniPartnerType = typeof NniPartnerType.Type;

export const RouterType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vendor: optionalKey(Schema_String),
    platform: optionalKey(Schema_String),
    software: optionalKey(Schema_String),
    xsltTemplateName: optionalKey(Schema_String),
    xsltTemplateNameForMacSec: optionalKey(Schema_String),
    routerTypeIdentifier: optionalKey(Schema_String),
  }).annotate({ identifier: "RouterType" }),
);

export type RouterType = typeof RouterType.Type;

export const VirtualGateway = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    virtualGatewayId: optionalKey(Schema_String),
    virtualGatewayState: optionalKey(Schema_String),
  }).annotate({ identifier: "VirtualGateway" }),
);

export type VirtualGateway = typeof VirtualGateway.Type;

export const VirtualInterfaceTestHistory = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      testId: optionalKey(Schema_String),
      virtualInterfaceId: optionalKey(Schema_String),
      bgpPeers: optionalKey(Schema_Array(Schema_String)),
      status: optionalKey(Schema_String),
      ownerAccount: optionalKey(Schema_String),
      testDurationInMinutes: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      startTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "VirtualInterfaceTestHistory" }),
);

export type VirtualInterfaceTestHistory =
  typeof VirtualInterfaceTestHistory.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const DirectConnectGatewayAssociationState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("associating"),
      Literal("associated"),
      Literal("disassociating"),
      Literal("disassociated"),
      Literal("updating"),
    ]).annotate({ identifier: "DirectConnectGatewayAssociationState" }),
  );

export type DirectConnectGatewayAssociationState =
  typeof DirectConnectGatewayAssociationState.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const BGPPeerState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("verifying"),
    Literal("pending"),
    Literal("available"),
    Literal("deleting"),
    Literal("deleted"),
  ]).annotate({ identifier: "BGPPeerState" }),
);

export type BGPPeerState = typeof BGPPeerState.Type;

export const BGPStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("up"), Literal("down"), Literal("unknown")]).annotate({
    identifier: "BGPStatus",
  }),
);

export type BGPStatus = typeof BGPStatus.Type;

export const ConnectionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "ConnectionArn" }),
  ),
);

export type ConnectionArn = typeof ConnectionArn.Type;

export const ResiliencyGroupAssociationState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("associating"),
      Literal("associated"),
      Literal("disassociating"),
      Literal("disassociated"),
    ]).annotate({ identifier: "ResiliencyGroupAssociationState" }),
);

export type ResiliencyGroupAssociationState =
  typeof ResiliencyGroupAssociationState.Type;

export const DirectConnectGatewayState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("available"),
    Literal("deleting"),
    Literal("deleted"),
  ]).annotate({ identifier: "DirectConnectGatewayState" }),
);

export type DirectConnectGatewayState = typeof DirectConnectGatewayState.Type;

export const DirectConnectGatewayAssociationProposalState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("requested"),
      Literal("accepted"),
      Literal("deleted"),
    ]).annotate({ identifier: "DirectConnectGatewayAssociationProposalState" }),
  );

export type DirectConnectGatewayAssociationProposalState =
  typeof DirectConnectGatewayAssociationProposalState.Type;

export const ResiliencyGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "ResiliencyGroupArn" }),
  ),
);

export type ResiliencyGroupArn = typeof ResiliencyGroupArn.Type;

export const ResiliencyGroupType = /* @__PURE__ */ initializeSchema(() =>
  Literal("Managed").annotate({ identifier: "ResiliencyGroupType" }),
);

export type ResiliencyGroupType = typeof ResiliencyGroupType.Type;

export const ResiliencyGroupState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("pending"),
    Literal("available"),
    Literal("deleting"),
    Literal("deleted"),
  ]).annotate({ identifier: "ResiliencyGroupState" }),
);

export type ResiliencyGroupState = typeof ResiliencyGroupState.Type;

export const DirectConnectGatewayAttachmentState =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("attaching"),
      Literal("attached"),
      Literal("detaching"),
      Literal("detached"),
    ]).annotate({ identifier: "DirectConnectGatewayAttachmentState" }),
  );

export type DirectConnectGatewayAttachmentState =
  typeof DirectConnectGatewayAttachmentState.Type;

export const DirectConnectGatewayAttachmentType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("TransitVirtualInterface"),
      Literal("PrivateVirtualInterface"),
    ]).annotate({ identifier: "DirectConnectGatewayAttachmentType" }),
  );

export type DirectConnectGatewayAttachmentType =
  typeof DirectConnectGatewayAttachmentType.Type;

export const RouteDirection = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("accepted"), Literal("advertised")]).annotate({
    identifier: "RouteDirection",
  }),
);

export type RouteDirection = typeof RouteDirection.Type;

export const GatewayType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("virtualPrivateGateway"), Literal("transitGateway")]).annotate(
    { identifier: "GatewayType" },
  ),
);

export type GatewayType = typeof GatewayType.Type;

export const CoreNetworkIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(14),
    isMaxCodePoints(30),
    schemaPattern_5.annotate({ identifier: "CoreNetworkIdentifier" }),
  ),
);

export type CoreNetworkIdentifier = typeof CoreNetworkIdentifier.Type;

export const CoreNetworkAttachmentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(28),
    schemaPattern_6.annotate({ identifier: "CoreNetworkAttachmentId" }),
  ),
);

export type CoreNetworkAttachmentId = typeof CoreNetworkAttachmentId.Type;

export const AsPathType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("seq"), Literal("set")]).annotate({
    identifier: "AsPathType",
  }),
);

export type AsPathType = typeof AsPathType.Type;

export const AcceptDirectConnectGatewayAssociationProposalRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      directConnectGatewayId: Schema_String,
      proposalId: Schema_String,
      associatedGatewayOwnerAccount: Schema_String,
      overrideAllowedPrefixesToDirectConnectGateway: optionalKey(
        Schema_Array(RouteFilterPrefix),
      ),
    }),
  );

export type AcceptDirectConnectGatewayAssociationProposalRequest =
  typeof AcceptDirectConnectGatewayAssociationProposalRequest.Type;

export const CreateDirectConnectGatewayAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      directConnectGatewayId: Schema_String,
      gatewayId: optionalKey(Schema_String),
      addAllowedPrefixesToDirectConnectGateway: optionalKey(
        Schema_Array(RouteFilterPrefix),
      ),
      virtualGatewayId: optionalKey(Schema_String),
    }),
  );

export type CreateDirectConnectGatewayAssociationRequest =
  typeof CreateDirectConnectGatewayAssociationRequest.Type;

export const CreateDirectConnectGatewayAssociationProposalRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      directConnectGatewayId: Schema_String,
      directConnectGatewayOwnerAccount: Schema_String,
      gatewayId: Schema_String,
      addAllowedPrefixesToDirectConnectGateway: optionalKey(
        Schema_Array(RouteFilterPrefix),
      ),
      removeAllowedPrefixesToDirectConnectGateway: optionalKey(
        Schema_Array(RouteFilterPrefix),
      ),
    }),
  );

export type CreateDirectConnectGatewayAssociationProposalRequest =
  typeof CreateDirectConnectGatewayAssociationProposalRequest.Type;

export const UpdateDirectConnectGatewayAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      associationId: optionalKey(Schema_String),
      addAllowedPrefixesToDirectConnectGateway: optionalKey(
        Schema_Array(RouteFilterPrefix),
      ),
      removeAllowedPrefixesToDirectConnectGateway: optionalKey(
        Schema_Array(RouteFilterPrefix),
      ),
    }),
  );

export type UpdateDirectConnectGatewayAssociationRequest =
  typeof UpdateDirectConnectGatewayAssociationRequest.Type;

export const ConfirmConnectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectionState: optionalKey(ConnectionState),
  }),
);

export type ConfirmConnectionResponse = typeof ConfirmConnectionResponse.Type;

export const AssociateMacSecKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectionId: optionalKey(Schema_String),
    macSecKeys: optionalKey(Schema_Array(MacSecKey)),
  }),
);

export type AssociateMacSecKeyResponse = typeof AssociateMacSecKeyResponse.Type;

export const DisassociateMacSecKeyResponse = AssociateMacSecKeyResponse;

export type DisassociateMacSecKeyResponse =
  typeof DisassociateMacSecKeyResponse.Type;

export const AvailableBillingMode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    billingMode: optionalKey(BillingMode),
    availablePortSpeeds: optionalKey(Schema_Array(Schema_String)),
    includedRegions: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "AvailableBillingMode" }),
);

export type AvailableBillingMode = typeof AvailableBillingMode.Type;

export const NewBGPPeer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    asn: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    asnLong: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    authKey: optionalKey(Schema_String),
    addressFamily: optionalKey(AddressFamily),
    amazonAddress: optionalKey(Schema_String),
    customerAddress: optionalKey(Schema_String),
  }).annotate({ identifier: "NewBGPPeer" }),
);

export type NewBGPPeer = typeof NewBGPPeer.Type;

export const ConfirmPrivateVirtualInterfaceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      virtualInterfaceState: optionalKey(VirtualInterfaceState),
    }),
  );

export type ConfirmPrivateVirtualInterfaceResponse =
  typeof ConfirmPrivateVirtualInterfaceResponse.Type;

export const ConfirmPublicVirtualInterfaceResponse =
  ConfirmPrivateVirtualInterfaceResponse;

export type ConfirmPublicVirtualInterfaceResponse =
  typeof ConfirmPublicVirtualInterfaceResponse.Type;

export const ConfirmTransitVirtualInterfaceResponse =
  ConfirmPrivateVirtualInterfaceResponse;

export type ConfirmTransitVirtualInterfaceResponse =
  typeof ConfirmTransitVirtualInterfaceResponse.Type;

export const DeleteVirtualInterfaceResponse =
  ConfirmPrivateVirtualInterfaceResponse;

export type DeleteVirtualInterfaceResponse =
  typeof DeleteVirtualInterfaceResponse.Type;

export const DeleteResiliencyGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resiliencyGroupId: ResiliencyGroupId,
    }),
);

export type DeleteResiliencyGroupRequest =
  typeof DeleteResiliencyGroupRequest.Type;

export const GetResiliencyGroupRequest = DeleteResiliencyGroupRequest;

export type GetResiliencyGroupRequest = typeof GetResiliencyGroupRequest.Type;

export const ListResiliencyGroupAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resiliencyGroupId: ResiliencyGroupId,
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type ListResiliencyGroupAssociationsRequest =
  typeof ListResiliencyGroupAssociationsRequest.Type;

export const AssociateConnectionsToResiliencyGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectionIdentifiers: Schema_Array(ConnectionIdentifier).check(
        isMinLength(1),
        isMaxLength(50),
      ),
      resiliencyGroupId: ResiliencyGroupId,
      clientToken: optionalKey(IdempotencyToken),
    }),
  );

export type AssociateConnectionsToResiliencyGroupRequest =
  typeof AssociateConnectionsToResiliencyGroupRequest.Type;

export const DisassociateConnectionsFromResiliencyGroupRequest =
  AssociateConnectionsToResiliencyGroupRequest;

export type DisassociateConnectionsFromResiliencyGroupRequest =
  typeof DisassociateConnectionsFromResiliencyGroupRequest.Type;

export const ConfirmCustomerAgreementRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agreementName: optionalKey(AgreementName),
    }),
);

export type ConfirmCustomerAgreementRequest =
  typeof ConfirmCustomerAgreementRequest.Type;

export const ConfirmCustomerAgreementResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(Status),
    }),
  );

export type ConfirmCustomerAgreementResponse =
  typeof ConfirmCustomerAgreementResponse.Type;

export const CustomerAgreement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agreementName: optionalKey(AgreementName),
    status: optionalKey(Status),
  }).annotate({ identifier: "CustomerAgreement" }),
);

export type CustomerAgreement = typeof CustomerAgreement.Type;

export const UpdateConnectionsBillingModeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectionIds: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(200),
      ),
      billingMode: RequestBillingMode,
    }),
  );

export type UpdateConnectionsBillingModeRequest =
  typeof UpdateConnectionsBillingModeRequest.Type;

export const DeleteInterconnectResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    interconnectState: optionalKey(InterconnectState),
  }),
);

export type DeleteInterconnectResponse = typeof DeleteInterconnectResponse.Type;

export const UpdateResiliencyGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resiliencyGroupId: ResiliencyGroupId,
      resiliencyGroupName: ResiliencyGroupName,
      clientToken: optionalKey(IdempotencyToken),
    }),
);

export type UpdateResiliencyGroupRequest =
  typeof UpdateResiliencyGroupRequest.Type;

export const DescribeConnectionLoaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      connectionId: Schema_String,
      providerName: optionalKey(Schema_String),
      loaContentType: optionalKey(LoaContentType),
    }),
);

export type DescribeConnectionLoaRequest =
  typeof DescribeConnectionLoaRequest.Type;

export const DescribeInterconnectLoaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      interconnectId: Schema_String,
      providerName: optionalKey(Schema_String),
      loaContentType: optionalKey(LoaContentType),
    }),
);

export type DescribeInterconnectLoaRequest =
  typeof DescribeInterconnectLoaRequest.Type;

export const DescribeLoaRequest = DescribeConnectionLoaRequest;

export type DescribeLoaRequest = typeof DescribeLoaRequest.Type;

export const Loa1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    loaContent: optionalKey(Schema_String),
    loaContentType: optionalKey(LoaContentType),
  }),
);

export type Loa1 = typeof Loa1.Type;

export const Loa = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    loaContent: optionalKey(Schema_String),
    loaContentType: optionalKey(LoaContentType),
  }).annotate({ identifier: "Loa" }),
);

export type Loa = typeof Loa.Type;

export const DescribeRouterConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      customerRouterConfig: optionalKey(Schema_String),
      router: optionalKey(RouterType),
      virtualInterfaceId: optionalKey(Schema_String),
      virtualInterfaceName: optionalKey(Schema_String),
    }),
  );

export type DescribeRouterConfigurationResponse =
  typeof DescribeRouterConfigurationResponse.Type;

export const VirtualGateways = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    virtualGateways: optionalKey(Schema_Array(VirtualGateway)),
  }),
);

export type VirtualGateways = typeof VirtualGateways.Type;

export const ListVirtualInterfaceTestHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      virtualInterfaceTestHistory: optionalKey(
        Schema_Array(VirtualInterfaceTestHistory),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type ListVirtualInterfaceTestHistoryResponse =
  typeof ListVirtualInterfaceTestHistoryResponse.Type;

export const StartBgpFailoverTestResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      virtualInterfaceTest: optionalKey(VirtualInterfaceTestHistory),
    }),
);

export type StartBgpFailoverTestResponse =
  typeof StartBgpFailoverTestResponse.Type;

export const StopBgpFailoverTestResponse = StartBgpFailoverTestResponse;

export type StopBgpFailoverTestResponse =
  typeof StopBgpFailoverTestResponse.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(TagKey),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: TagKey,
    value: optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const BGPPeer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bgpPeerId: optionalKey(Schema_String),
    asn: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    asnLong: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    authKey: optionalKey(Schema_String),
    addressFamily: optionalKey(AddressFamily),
    amazonAddress: optionalKey(Schema_String),
    customerAddress: optionalKey(Schema_String),
    bgpPeerState: optionalKey(BGPPeerState),
    bgpStatus: optionalKey(BGPStatus),
    awsDeviceV2: optionalKey(Schema_String),
    awsLogicalDeviceId: optionalKey(Schema_String),
  }).annotate({ identifier: "BGPPeer" }),
);

export type BGPPeer = typeof BGPPeer.Type;

export const ResiliencyGroupAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resiliencyGroupId: optionalKey(ResiliencyGroupId),
    connectionArn: optionalKey(ConnectionArn),
    state: optionalKey(ResiliencyGroupAssociationState),
  }).annotate({ identifier: "ResiliencyGroupAssociation" }),
);

export type ResiliencyGroupAssociation = typeof ResiliencyGroupAssociation.Type;

export const ResiliencyGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resiliencyGroupId: optionalKey(ResiliencyGroupId),
    resiliencyGroupArn: optionalKey(ResiliencyGroupArn),
    resiliencyGroupName: optionalKey(ResiliencyGroupName),
    resiliencyGroupType: optionalKey(ResiliencyGroupType),
    ownerAccount: optionalKey(Schema_String),
    state: optionalKey(ResiliencyGroupState),
  }).annotate({ identifier: "ResiliencyGroupSummary" }),
);

export type ResiliencyGroupSummary = typeof ResiliencyGroupSummary.Type;

export const DirectConnectGatewayAttachment = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      directConnectGatewayId: optionalKey(Schema_String),
      virtualInterfaceId: optionalKey(Schema_String),
      virtualInterfaceRegion: optionalKey(Schema_String),
      virtualInterfaceOwnerAccount: optionalKey(Schema_String),
      attachmentState: optionalKey(DirectConnectGatewayAttachmentState),
      attachmentType: optionalKey(DirectConnectGatewayAttachmentType),
      stateChangeError: optionalKey(Schema_String),
    }).annotate({ identifier: "DirectConnectGatewayAttachment" }),
);

export type DirectConnectGatewayAttachment =
  typeof DirectConnectGatewayAttachment.Type;

export const RouteFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    routeDirection: optionalKey(RouteDirection),
    addressFamily: optionalKey(AddressFamily),
    cidrs: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(10)),
    ),
    asPath: optionalKey(
      Schema_Array(Schema_Number.annotate({ format: "int64" }).check(isInt())),
    ),
    communities: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "RouteFilters" }),
);

export type RouteFilters = typeof RouteFilters.Type;

export const AssociatedGateway = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(Schema_String),
    type: optionalKey(GatewayType),
    ownerAccount: optionalKey(Schema_String),
    region: optionalKey(Schema_String),
  }).annotate({ identifier: "AssociatedGateway" }),
);

export type AssociatedGateway = typeof AssociatedGateway.Type;

export const AssociatedCoreNetwork = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(CoreNetworkIdentifier),
    ownerAccount: optionalKey(Schema_String),
    attachmentId: optionalKey(CoreNetworkAttachmentId),
  }).annotate({ identifier: "AssociatedCoreNetwork" }),
);

export type AssociatedCoreNetwork = typeof AssociatedCoreNetwork.Type;

export const AsPathSegment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pathType: optionalKey(AsPathType),
    path: optionalKey(
      Schema_Array(Schema_Number.annotate({ format: "int64" }).check(isInt())),
    ),
  }).annotate({ identifier: "AsPathSegment" }),
);

export type AsPathSegment = typeof AsPathSegment.Type;

export const Location = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    locationCode: optionalKey(Schema_String),
    locationName: optionalKey(Schema_String),
    region: optionalKey(Schema_String),
    availablePortSpeeds: optionalKey(Schema_Array(Schema_String)),
    availableProviders: optionalKey(Schema_Array(Schema_String)),
    availableMacSecPortSpeeds: optionalKey(Schema_Array(Schema_String)),
    availableBillingModes: optionalKey(Schema_Array(AvailableBillingMode)),
  }).annotate({ identifier: "Location" }),
);

export type Location = typeof Location.Type;

export const CreateBGPPeerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    virtualInterfaceId: optionalKey(Schema_String),
    newBGPPeer: optionalKey(NewBGPPeer),
  }),
);

export type CreateBGPPeerRequest = typeof CreateBGPPeerRequest.Type;

export const DescribeCustomerMetadataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agreements: optionalKey(Schema_Array(CustomerAgreement)),
      nniPartnerType: optionalKey(NniPartnerType),
    }),
  );

export type DescribeCustomerMetadataResponse =
  typeof DescribeCustomerMetadataResponse.Type;

export const DescribeConnectionLoaResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      loa: optionalKey(Loa),
    }),
);

export type DescribeConnectionLoaResponse =
  typeof DescribeConnectionLoaResponse.Type;

export const DescribeInterconnectLoaResponse = DescribeConnectionLoaResponse;

export type DescribeInterconnectLoaResponse =
  typeof DescribeInterconnectLoaResponse.Type;

export const Connection1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ownerAccount: optionalKey(Schema_String),
    connectionId: optionalKey(Schema_String),
    connectionName: optionalKey(Schema_String),
    connectionState: optionalKey(ConnectionState),
    region: optionalKey(Schema_String),
    location: optionalKey(Schema_String),
    bandwidth: optionalKey(Schema_String),
    vlan: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    partnerName: optionalKey(Schema_String),
    loaIssueTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lagId: optionalKey(Schema_String),
    awsDevice: optionalKey(Schema_String),
    jumboFrameCapable: optionalKey(Schema_Boolean),
    awsDeviceV2: optionalKey(Schema_String),
    awsLogicalDeviceId: optionalKey(Schema_String),
    hasLogicalRedundancy: optionalKey(HasLogicalRedundancy),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    providerName: optionalKey(Schema_String),
    macSecCapable: optionalKey(Schema_Boolean),
    portEncryptionStatus: optionalKey(Schema_String),
    encryptionMode: optionalKey(Schema_String),
    macSecKeys: optionalKey(Schema_Array(MacSecKey)),
    rateLimiterStatus: optionalKey(RateLimiterStatus),
    partnerInterconnectMacSecCapable: optionalKey(Schema_Boolean),
    prefixPoolSizeIpv4: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolSizeIpv6: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolUnallocatedCountIpv4: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolUnallocatedCountIpv6: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    billingMode: optionalKey(BillingMode),
  }),
);

export type Connection1 = typeof Connection1.Type;

export const AllocateHostedConnectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      connectionId: Schema_String,
      ownerAccount: Schema_String,
      bandwidth: Schema_String,
      connectionName: Schema_String,
      vlan: Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
      ),
      tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    }),
);

export type AllocateHostedConnectionRequest =
  typeof AllocateHostedConnectionRequest.Type;

export const CreateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    location: Schema_String,
    bandwidth: Schema_String,
    connectionName: Schema_String,
    lagId: optionalKey(Schema_String),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    providerName: optionalKey(Schema_String),
    requestMACSec: optionalKey(Schema_Boolean),
    billingMode: optionalKey(RequestBillingMode),
  }),
);

export type CreateConnectionRequest = typeof CreateConnectionRequest.Type;

export const CreateDirectConnectGatewayRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      directConnectGatewayName: Schema_String,
      tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
      amazonSideAsn: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
    }),
  );

export type CreateDirectConnectGatewayRequest =
  typeof CreateDirectConnectGatewayRequest.Type;

export const CreateInterconnectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    interconnectName: Schema_String,
    bandwidth: Schema_String,
    location: Schema_String,
    lagId: optionalKey(Schema_String),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    providerName: optionalKey(Schema_String),
    requestMACSec: optionalKey(Schema_Boolean),
  }),
);

export type CreateInterconnectRequest = typeof CreateInterconnectRequest.Type;

export const Interconnect1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    interconnectId: optionalKey(Schema_String),
    interconnectName: optionalKey(Schema_String),
    interconnectState: optionalKey(InterconnectState),
    region: optionalKey(Schema_String),
    location: optionalKey(Schema_String),
    bandwidth: optionalKey(Schema_String),
    loaIssueTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lagId: optionalKey(Schema_String),
    awsDevice: optionalKey(Schema_String),
    jumboFrameCapable: optionalKey(Schema_Boolean),
    awsDeviceV2: optionalKey(Schema_String),
    awsLogicalDeviceId: optionalKey(Schema_String),
    hasLogicalRedundancy: optionalKey(HasLogicalRedundancy),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    providerName: optionalKey(Schema_String),
    macSecCapable: optionalKey(Schema_Boolean),
    portEncryptionStatus: optionalKey(Schema_String),
    encryptionMode: optionalKey(Schema_String),
    macSecKeys: optionalKey(Schema_Array(MacSecKey)),
  }),
);

export type Interconnect1 = typeof Interconnect1.Type;

export const CreateLagRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    numberOfConnections: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(isInt()),
    location: Schema_String,
    connectionsBandwidth: Schema_String,
    lagName: Schema_String,
    connectionId: optionalKey(Schema_String),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    childConnectionTags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    providerName: optionalKey(Schema_String),
    requestMACSec: optionalKey(Schema_Boolean),
    billingMode: optionalKey(RequestBillingMode),
  }),
);

export type CreateLagRequest = typeof CreateLagRequest.Type;

export const CreateResiliencyGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resiliencyGroupName: ResiliencyGroupName,
      intendedResiliencyModel: ResiliencyModel,
      clientToken: optionalKey(IdempotencyToken),
      tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    }),
);

export type CreateResiliencyGroupRequest =
  typeof CreateResiliencyGroupRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tags: Schema_Array(Tag).check(isMinLength(1)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const NewPrivateVirtualInterfaceAllocation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      virtualInterfaceName: Schema_String,
      vlan: Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
      ),
      asn: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      asnLong: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      mtu: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      authKey: optionalKey(Schema_String),
      amazonAddress: optionalKey(Schema_String),
      addressFamily: optionalKey(AddressFamily),
      customerAddress: optionalKey(Schema_String),
      tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
      rateLimit: optionalKey(Schema_String),
    }).annotate({ identifier: "NewPrivateVirtualInterfaceAllocation" }),
  );

export type NewPrivateVirtualInterfaceAllocation =
  typeof NewPrivateVirtualInterfaceAllocation.Type;

export const NewPublicVirtualInterfaceAllocation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      virtualInterfaceName: Schema_String,
      vlan: Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
      ),
      asn: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      asnLong: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      authKey: optionalKey(Schema_String),
      amazonAddress: optionalKey(Schema_String),
      customerAddress: optionalKey(Schema_String),
      addressFamily: optionalKey(AddressFamily),
      routeFilterPrefixes: optionalKey(Schema_Array(RouteFilterPrefix)),
      tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
      rateLimit: optionalKey(Schema_String),
    }).annotate({ identifier: "NewPublicVirtualInterfaceAllocation" }),
  );

export type NewPublicVirtualInterfaceAllocation =
  typeof NewPublicVirtualInterfaceAllocation.Type;

export const NewTransitVirtualInterfaceAllocation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      virtualInterfaceName: optionalKey(Schema_String),
      vlan: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      asn: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      asnLong: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      mtu: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      authKey: optionalKey(Schema_String),
      amazonAddress: optionalKey(Schema_String),
      customerAddress: optionalKey(Schema_String),
      addressFamily: optionalKey(AddressFamily),
      tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
      rateLimit: optionalKey(Schema_String),
    }).annotate({ identifier: "NewTransitVirtualInterfaceAllocation" }),
  );

export type NewTransitVirtualInterfaceAllocation =
  typeof NewTransitVirtualInterfaceAllocation.Type;

export const DirectConnectGateway = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    directConnectGatewayId: optionalKey(Schema_String),
    directConnectGatewayName: optionalKey(Schema_String),
    amazonSideAsn: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    ownerAccount: optionalKey(Schema_String),
    directConnectGatewayState: optionalKey(DirectConnectGatewayState),
    stateChangeError: optionalKey(Schema_String),
    totalPrefixPoolAllocations: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
  }).annotate({ identifier: "DirectConnectGateway" }),
);

export type DirectConnectGateway = typeof DirectConnectGateway.Type;

export const Connection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ownerAccount: optionalKey(Schema_String),
    connectionId: optionalKey(Schema_String),
    connectionName: optionalKey(Schema_String),
    connectionState: optionalKey(ConnectionState),
    region: optionalKey(Schema_String),
    location: optionalKey(Schema_String),
    bandwidth: optionalKey(Schema_String),
    vlan: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    partnerName: optionalKey(Schema_String),
    loaIssueTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lagId: optionalKey(Schema_String),
    awsDevice: optionalKey(Schema_String),
    jumboFrameCapable: optionalKey(Schema_Boolean),
    awsDeviceV2: optionalKey(Schema_String),
    awsLogicalDeviceId: optionalKey(Schema_String),
    hasLogicalRedundancy: optionalKey(HasLogicalRedundancy),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    providerName: optionalKey(Schema_String),
    macSecCapable: optionalKey(Schema_Boolean),
    portEncryptionStatus: optionalKey(Schema_String),
    encryptionMode: optionalKey(Schema_String),
    macSecKeys: optionalKey(Schema_Array(MacSecKey)),
    rateLimiterStatus: optionalKey(RateLimiterStatus),
    partnerInterconnectMacSecCapable: optionalKey(Schema_Boolean),
    prefixPoolSizeIpv4: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolSizeIpv6: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolUnallocatedCountIpv4: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolUnallocatedCountIpv6: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    billingMode: optionalKey(BillingMode),
  }).annotate({ identifier: "Connection" }),
);

export type Connection = typeof Connection.Type;

export const NewPrivateVirtualInterface = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    virtualInterfaceName: Schema_String,
    vlan: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
    ),
    asn: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    asnLong: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    mtu: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    authKey: optionalKey(Schema_String),
    amazonAddress: optionalKey(Schema_String),
    customerAddress: optionalKey(Schema_String),
    addressFamily: optionalKey(AddressFamily),
    virtualGatewayId: optionalKey(Schema_String),
    directConnectGatewayId: optionalKey(Schema_String),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    enableSiteLink: optionalKey(Schema_Boolean),
    prefixPoolAllocatedCountIpv4: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolAllocatedCountIpv6: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    rateLimit: optionalKey(Schema_String),
  }).annotate({ identifier: "NewPrivateVirtualInterface" }),
);

export type NewPrivateVirtualInterface = typeof NewPrivateVirtualInterface.Type;

export const NewPublicVirtualInterface = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    virtualInterfaceName: Schema_String,
    vlan: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
    ),
    asn: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    asnLong: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    authKey: optionalKey(Schema_String),
    amazonAddress: optionalKey(Schema_String),
    customerAddress: optionalKey(Schema_String),
    addressFamily: optionalKey(AddressFamily),
    routeFilterPrefixes: optionalKey(Schema_Array(RouteFilterPrefix)),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    rateLimit: optionalKey(Schema_String),
  }).annotate({ identifier: "NewPublicVirtualInterface" }),
);

export type NewPublicVirtualInterface = typeof NewPublicVirtualInterface.Type;

export const ResiliencyGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resiliencyGroupId: optionalKey(ResiliencyGroupId),
    resiliencyGroupArn: optionalKey(ResiliencyGroupArn),
    resiliencyGroupName: optionalKey(ResiliencyGroupName),
    resiliencyGroupType: optionalKey(ResiliencyGroupType),
    ownerAccount: optionalKey(Schema_String),
    state: optionalKey(ResiliencyGroupState),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
  }).annotate({ identifier: "ResiliencyGroup" }),
);

export type ResiliencyGroup = typeof ResiliencyGroup.Type;

export const NewTransitVirtualInterface = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    virtualInterfaceName: optionalKey(Schema_String),
    vlan: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    asn: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    asnLong: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    mtu: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    authKey: optionalKey(Schema_String),
    amazonAddress: optionalKey(Schema_String),
    customerAddress: optionalKey(Schema_String),
    addressFamily: optionalKey(AddressFamily),
    directConnectGatewayId: optionalKey(Schema_String),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    enableSiteLink: optionalKey(Schema_Boolean),
    prefixPoolAllocatedCountIpv4: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolAllocatedCountIpv6: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    rateLimit: optionalKey(Schema_String),
  }).annotate({ identifier: "NewTransitVirtualInterface" }),
);

export type NewTransitVirtualInterface = typeof NewTransitVirtualInterface.Type;

export const Interconnect = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    interconnectId: optionalKey(Schema_String),
    interconnectName: optionalKey(Schema_String),
    interconnectState: optionalKey(InterconnectState),
    region: optionalKey(Schema_String),
    location: optionalKey(Schema_String),
    bandwidth: optionalKey(Schema_String),
    loaIssueTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lagId: optionalKey(Schema_String),
    awsDevice: optionalKey(Schema_String),
    jumboFrameCapable: optionalKey(Schema_Boolean),
    awsDeviceV2: optionalKey(Schema_String),
    awsLogicalDeviceId: optionalKey(Schema_String),
    hasLogicalRedundancy: optionalKey(HasLogicalRedundancy),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    providerName: optionalKey(Schema_String),
    macSecCapable: optionalKey(Schema_Boolean),
    portEncryptionStatus: optionalKey(Schema_String),
    encryptionMode: optionalKey(Schema_String),
    macSecKeys: optionalKey(Schema_Array(MacSecKey)),
  }).annotate({ identifier: "Interconnect" }),
);

export type Interconnect = typeof Interconnect.Type;

export const ResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: optionalKey(Schema_String),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
  }).annotate({ identifier: "ResourceTag" }),
);

export type ResourceTag = typeof ResourceTag.Type;

export const VirtualInterface1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ownerAccount: optionalKey(Schema_String),
    virtualInterfaceId: optionalKey(Schema_String),
    location: optionalKey(Schema_String),
    connectionId: optionalKey(Schema_String),
    virtualInterfaceType: optionalKey(Schema_String),
    virtualInterfaceName: optionalKey(Schema_String),
    vlan: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    asn: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    asnLong: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    amazonSideAsn: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    authKey: optionalKey(Schema_String),
    amazonAddress: optionalKey(Schema_String),
    customerAddress: optionalKey(Schema_String),
    addressFamily: optionalKey(AddressFamily),
    virtualInterfaceState: optionalKey(VirtualInterfaceState),
    customerRouterConfig: optionalKey(Schema_String),
    mtu: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    jumboFrameCapable: optionalKey(Schema_Boolean),
    virtualGatewayId: optionalKey(Schema_String),
    directConnectGatewayId: optionalKey(Schema_String),
    routeFilterPrefixes: optionalKey(Schema_Array(RouteFilterPrefix)),
    bgpPeers: optionalKey(Schema_Array(BGPPeer)),
    region: optionalKey(Schema_String),
    awsDeviceV2: optionalKey(Schema_String),
    awsLogicalDeviceId: optionalKey(Schema_String),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    siteLinkEnabled: optionalKey(Schema_Boolean),
    prefixPoolAllocatedCountIpv4: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolAllocatedCountIpv6: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    rateLimit: optionalKey(Schema_String),
  }),
);

export type VirtualInterface1 = typeof VirtualInterface1.Type;

export const VirtualInterface = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ownerAccount: optionalKey(Schema_String),
    virtualInterfaceId: optionalKey(Schema_String),
    location: optionalKey(Schema_String),
    connectionId: optionalKey(Schema_String),
    virtualInterfaceType: optionalKey(Schema_String),
    virtualInterfaceName: optionalKey(Schema_String),
    vlan: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    asn: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    asnLong: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    amazonSideAsn: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    authKey: optionalKey(Schema_String),
    amazonAddress: optionalKey(Schema_String),
    customerAddress: optionalKey(Schema_String),
    addressFamily: optionalKey(AddressFamily),
    virtualInterfaceState: optionalKey(VirtualInterfaceState),
    customerRouterConfig: optionalKey(Schema_String),
    mtu: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    jumboFrameCapable: optionalKey(Schema_Boolean),
    virtualGatewayId: optionalKey(Schema_String),
    directConnectGatewayId: optionalKey(Schema_String),
    routeFilterPrefixes: optionalKey(Schema_Array(RouteFilterPrefix)),
    bgpPeers: optionalKey(Schema_Array(BGPPeer)),
    region: optionalKey(Schema_String),
    awsDeviceV2: optionalKey(Schema_String),
    awsLogicalDeviceId: optionalKey(Schema_String),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    siteLinkEnabled: optionalKey(Schema_Boolean),
    prefixPoolAllocatedCountIpv4: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolAllocatedCountIpv6: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    rateLimit: optionalKey(Schema_String),
  }).annotate({ identifier: "VirtualInterface" }),
);

export type VirtualInterface = typeof VirtualInterface.Type;

export const AssociateConnectionsToResiliencyGroupResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resiliencyGroupAssociations: optionalKey(
        Schema_Array(ResiliencyGroupAssociation),
      ),
    }),
  );

export type AssociateConnectionsToResiliencyGroupResult =
  typeof AssociateConnectionsToResiliencyGroupResult.Type;

export const DisassociateConnectionsFromResiliencyGroupResult =
  AssociateConnectionsToResiliencyGroupResult;

export type DisassociateConnectionsFromResiliencyGroupResult =
  typeof DisassociateConnectionsFromResiliencyGroupResult.Type;

export const ListResiliencyGroupAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(Schema_Array(ResiliencyGroupAssociation)),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type ListResiliencyGroupAssociationsResult =
  typeof ListResiliencyGroupAssociationsResult.Type;

export const ListResiliencyGroupsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: optionalKey(Schema_Array(ResiliencyGroupSummary)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListResiliencyGroupsResult = typeof ListResiliencyGroupsResult.Type;

export const DescribeDirectConnectGatewayAttachmentsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      directConnectGatewayAttachments: optionalKey(
        Schema_Array(DirectConnectGatewayAttachment),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeDirectConnectGatewayAttachmentsResult =
  typeof DescribeDirectConnectGatewayAttachmentsResult.Type;

export const ListVirtualInterfaceRoutesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      virtualInterfaceId: optionalKey(Schema_String),
      filters: optionalKey(RouteFilters),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type ListVirtualInterfaceRoutesRequest =
  typeof ListVirtualInterfaceRoutesRequest.Type;

export const DirectConnectGatewayAssociationProposal =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      proposalId: optionalKey(Schema_String),
      directConnectGatewayId: optionalKey(Schema_String),
      directConnectGatewayOwnerAccount: optionalKey(Schema_String),
      proposalState: optionalKey(DirectConnectGatewayAssociationProposalState),
      associatedGateway: optionalKey(AssociatedGateway),
      existingAllowedPrefixesToDirectConnectGateway: optionalKey(
        Schema_Array(RouteFilterPrefix),
      ),
      requestedAllowedPrefixesToDirectConnectGateway: optionalKey(
        Schema_Array(RouteFilterPrefix),
      ),
    }).annotate({ identifier: "DirectConnectGatewayAssociationProposal" }),
  );

export type DirectConnectGatewayAssociationProposal =
  typeof DirectConnectGatewayAssociationProposal.Type;

export const DirectConnectGatewayAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      directConnectGatewayId: optionalKey(Schema_String),
      directConnectGatewayOwnerAccount: optionalKey(Schema_String),
      associationState: optionalKey(DirectConnectGatewayAssociationState),
      stateChangeError: optionalKey(Schema_String),
      associatedGateway: optionalKey(AssociatedGateway),
      associationId: optionalKey(Schema_String),
      allowedPrefixesToDirectConnectGateway: optionalKey(
        Schema_Array(RouteFilterPrefix),
      ),
      associatedCoreNetwork: optionalKey(AssociatedCoreNetwork),
      virtualGatewayId: optionalKey(Schema_String),
      virtualGatewayRegion: optionalKey(Schema_String),
      virtualGatewayOwnerAccount: optionalKey(Schema_String),
    }).annotate({ identifier: "DirectConnectGatewayAssociation" }),
);

export type DirectConnectGatewayAssociation =
  typeof DirectConnectGatewayAssociation.Type;

export const Route = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidr: optionalKey(Schema_String),
    routeDirection: optionalKey(RouteDirection),
    addressFamily: optionalKey(AddressFamily),
    asPath: optionalKey(Schema_Array(AsPathSegment)),
    communities: optionalKey(Schema_Array(Schema_String)),
    awsLogicalDeviceId: optionalKey(Schema_String),
    routeInstalledAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Route" }),
);

export type Route = typeof Route.Type;

export const Locations = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    locations: optionalKey(Schema_Array(Location)),
  }),
);

export type Locations = typeof Locations.Type;

export const AllocatePrivateVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectionId: Schema_String,
      ownerAccount: Schema_String,
      newPrivateVirtualInterfaceAllocation:
        NewPrivateVirtualInterfaceAllocation,
    }),
  );

export type AllocatePrivateVirtualInterfaceRequest =
  typeof AllocatePrivateVirtualInterfaceRequest.Type;

export const AllocatePublicVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectionId: Schema_String,
      ownerAccount: Schema_String,
      newPublicVirtualInterfaceAllocation: NewPublicVirtualInterfaceAllocation,
    }),
  );

export type AllocatePublicVirtualInterfaceRequest =
  typeof AllocatePublicVirtualInterfaceRequest.Type;

export const AllocateTransitVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectionId: Schema_String,
      ownerAccount: Schema_String,
      newTransitVirtualInterfaceAllocation:
        NewTransitVirtualInterfaceAllocation,
    }),
  );

export type AllocateTransitVirtualInterfaceRequest =
  typeof AllocateTransitVirtualInterfaceRequest.Type;

export const CreateDirectConnectGatewayResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      directConnectGateway: optionalKey(DirectConnectGateway),
    }),
  );

export type CreateDirectConnectGatewayResult =
  typeof CreateDirectConnectGatewayResult.Type;

export const DeleteDirectConnectGatewayResult =
  CreateDirectConnectGatewayResult;

export type DeleteDirectConnectGatewayResult =
  typeof DeleteDirectConnectGatewayResult.Type;

export const DescribeDirectConnectGatewaysResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      directConnectGateways: optionalKey(Schema_Array(DirectConnectGateway)),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeDirectConnectGatewaysResult =
  typeof DescribeDirectConnectGatewaysResult.Type;

export const UpdateDirectConnectGatewayResponse =
  CreateDirectConnectGatewayResult;

export type UpdateDirectConnectGatewayResponse =
  typeof UpdateDirectConnectGatewayResponse.Type;

export const Lag1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectionsBandwidth: optionalKey(Schema_String),
    numberOfConnections: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    lagId: optionalKey(Schema_String),
    ownerAccount: optionalKey(Schema_String),
    lagName: optionalKey(Schema_String),
    lagState: optionalKey(LagState),
    location: optionalKey(Schema_String),
    region: optionalKey(Schema_String),
    minimumLinks: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    awsDevice: optionalKey(Schema_String),
    awsDeviceV2: optionalKey(Schema_String),
    awsLogicalDeviceId: optionalKey(Schema_String),
    connections: optionalKey(Schema_Array(Connection)),
    allowsHostedConnections: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    jumboFrameCapable: optionalKey(Schema_Boolean),
    hasLogicalRedundancy: optionalKey(HasLogicalRedundancy),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    providerName: optionalKey(Schema_String),
    macSecCapable: optionalKey(Schema_Boolean),
    encryptionMode: optionalKey(Schema_String),
    macSecKeys: optionalKey(Schema_Array(MacSecKey)),
    prefixPoolSizeIpv4: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolSizeIpv6: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolUnallocatedCountIpv4: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolUnallocatedCountIpv6: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    rateLimiterStatus: optionalKey(RateLimiterStatus),
    billingMode: optionalKey(BillingMode),
  }),
);

export type Lag1 = typeof Lag1.Type;

export const Connections = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connections: optionalKey(Schema_Array(Connection)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type Connections = typeof Connections.Type;

export const UpdateConnectionsBillingModeResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      billingMode: optionalKey(BillingMode),
      connections: optionalKey(Schema_Array(Connection)),
    }),
  );

export type UpdateConnectionsBillingModeResponse =
  typeof UpdateConnectionsBillingModeResponse.Type;

export const Lag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectionsBandwidth: optionalKey(Schema_String),
    numberOfConnections: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    lagId: optionalKey(Schema_String),
    ownerAccount: optionalKey(Schema_String),
    lagName: optionalKey(Schema_String),
    lagState: optionalKey(LagState),
    location: optionalKey(Schema_String),
    region: optionalKey(Schema_String),
    minimumLinks: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    awsDevice: optionalKey(Schema_String),
    awsDeviceV2: optionalKey(Schema_String),
    awsLogicalDeviceId: optionalKey(Schema_String),
    connections: optionalKey(Schema_Array(Connection)),
    allowsHostedConnections: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    jumboFrameCapable: optionalKey(Schema_Boolean),
    hasLogicalRedundancy: optionalKey(HasLogicalRedundancy),
    tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    providerName: optionalKey(Schema_String),
    macSecCapable: optionalKey(Schema_Boolean),
    encryptionMode: optionalKey(Schema_String),
    macSecKeys: optionalKey(Schema_Array(MacSecKey)),
    prefixPoolSizeIpv4: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolSizeIpv6: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolUnallocatedCountIpv4: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolUnallocatedCountIpv6: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    rateLimiterStatus: optionalKey(RateLimiterStatus),
    billingMode: optionalKey(BillingMode),
  }).annotate({ identifier: "Lag" }),
);

export type Lag = typeof Lag.Type;

export const CreatePrivateVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectionId: Schema_String,
      newPrivateVirtualInterface: NewPrivateVirtualInterface,
    }),
  );

export type CreatePrivateVirtualInterfaceRequest =
  typeof CreatePrivateVirtualInterfaceRequest.Type;

export const CreatePublicVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectionId: Schema_String,
      newPublicVirtualInterface: NewPublicVirtualInterface,
    }),
  );

export type CreatePublicVirtualInterfaceRequest =
  typeof CreatePublicVirtualInterfaceRequest.Type;

export const CreateResiliencyGroupResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resiliencyGroup: optionalKey(ResiliencyGroup),
    }),
);

export type CreateResiliencyGroupResult =
  typeof CreateResiliencyGroupResult.Type;

export const DeleteResiliencyGroupResult = CreateResiliencyGroupResult;

export type DeleteResiliencyGroupResult =
  typeof DeleteResiliencyGroupResult.Type;

export const GetResiliencyGroupResult = CreateResiliencyGroupResult;

export type GetResiliencyGroupResult = typeof GetResiliencyGroupResult.Type;

export const UpdateResiliencyGroupResult = CreateResiliencyGroupResult;

export type UpdateResiliencyGroupResult =
  typeof UpdateResiliencyGroupResult.Type;

export const CreateTransitVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      connectionId: Schema_String,
      newTransitVirtualInterface: NewTransitVirtualInterface,
    }),
  );

export type CreateTransitVirtualInterfaceRequest =
  typeof CreateTransitVirtualInterfaceRequest.Type;

export const Interconnects = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    interconnects: optionalKey(Schema_Array(Interconnect)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type Interconnects = typeof Interconnects.Type;

export const DescribeTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceTags: optionalKey(Schema_Array(ResourceTag)),
  }),
);

export type DescribeTagsResponse = typeof DescribeTagsResponse.Type;

export const AllocateTransitVirtualInterfaceResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      virtualInterface: optionalKey(VirtualInterface),
    }),
  );

export type AllocateTransitVirtualInterfaceResult =
  typeof AllocateTransitVirtualInterfaceResult.Type;

export const CreateBGPPeerResponse = AllocateTransitVirtualInterfaceResult;

export type CreateBGPPeerResponse = typeof CreateBGPPeerResponse.Type;

export const CreateTransitVirtualInterfaceResult =
  AllocateTransitVirtualInterfaceResult;

export type CreateTransitVirtualInterfaceResult =
  typeof CreateTransitVirtualInterfaceResult.Type;

export const DeleteBGPPeerResponse = AllocateTransitVirtualInterfaceResult;

export type DeleteBGPPeerResponse = typeof DeleteBGPPeerResponse.Type;

export const VirtualInterfaces = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    virtualInterfaces: optionalKey(Schema_Array(VirtualInterface)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type VirtualInterfaces = typeof VirtualInterfaces.Type;

export const CreateDirectConnectGatewayAssociationProposalResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      directConnectGatewayAssociationProposal: optionalKey(
        DirectConnectGatewayAssociationProposal,
      ),
    }),
  );

export type CreateDirectConnectGatewayAssociationProposalResult =
  typeof CreateDirectConnectGatewayAssociationProposalResult.Type;

export const DeleteDirectConnectGatewayAssociationProposalResult =
  CreateDirectConnectGatewayAssociationProposalResult;

export type DeleteDirectConnectGatewayAssociationProposalResult =
  typeof DeleteDirectConnectGatewayAssociationProposalResult.Type;

export const DescribeDirectConnectGatewayAssociationProposalsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      directConnectGatewayAssociationProposals: optionalKey(
        Schema_Array(DirectConnectGatewayAssociationProposal),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeDirectConnectGatewayAssociationProposalsResult =
  typeof DescribeDirectConnectGatewayAssociationProposalsResult.Type;

export const AcceptDirectConnectGatewayAssociationProposalResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      directConnectGatewayAssociation: optionalKey(
        DirectConnectGatewayAssociation,
      ),
    }),
  );

export type AcceptDirectConnectGatewayAssociationProposalResult =
  typeof AcceptDirectConnectGatewayAssociationProposalResult.Type;

export const CreateDirectConnectGatewayAssociationResult =
  AcceptDirectConnectGatewayAssociationProposalResult;

export type CreateDirectConnectGatewayAssociationResult =
  typeof CreateDirectConnectGatewayAssociationResult.Type;

export const DeleteDirectConnectGatewayAssociationResult =
  AcceptDirectConnectGatewayAssociationProposalResult;

export type DeleteDirectConnectGatewayAssociationResult =
  typeof DeleteDirectConnectGatewayAssociationResult.Type;

export const DescribeDirectConnectGatewayAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      directConnectGatewayAssociations: optionalKey(
        Schema_Array(DirectConnectGatewayAssociation),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeDirectConnectGatewayAssociationsResult =
  typeof DescribeDirectConnectGatewayAssociationsResult.Type;

export const UpdateDirectConnectGatewayAssociationResult =
  AcceptDirectConnectGatewayAssociationProposalResult;

export type UpdateDirectConnectGatewayAssociationResult =
  typeof UpdateDirectConnectGatewayAssociationResult.Type;

export const ListVirtualInterfaceRoutesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      virtualInterfaceId: optionalKey(Schema_String),
      routes: optionalKey(Schema_Array(Route)),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type ListVirtualInterfaceRoutesResponse =
  typeof ListVirtualInterfaceRoutesResponse.Type;

export const Lags = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lags: optionalKey(Schema_Array(Lag)),
    nextToken: optionalKey(Schema_String),
  }),
);

export type Lags = typeof Lags.Type;
