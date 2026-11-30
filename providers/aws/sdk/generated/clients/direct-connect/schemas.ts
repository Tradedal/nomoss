// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type RouteFilterPrefix = { readonly cidr?: string };

export const RouteFilterPrefix = Schema.Struct({
  cidr: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RouteFilterPrefix" });

export type DirectConnectGatewayAssociationState =
  | "associating"
  | "associated"
  | "disassociating"
  | "disassociated"
  | "updating";

export const DirectConnectGatewayAssociationState = Schema.Literals([
  "associating",
  "associated",
  "disassociating",
  "disassociated",
  "updating",
]).annotate({ identifier: "DirectConnectGatewayAssociationState" });

export type GatewayType = "virtualPrivateGateway" | "transitGateway";

export const GatewayType = Schema.Literals([
  "virtualPrivateGateway",
  "transitGateway",
]).annotate({ identifier: "GatewayType" });

export type AssociatedGateway = {
  readonly id?: string;
  readonly type?: GatewayType;
  readonly ownerAccount?: string;
  readonly region?: string;
};

export const AssociatedGateway = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(GatewayType),
  ownerAccount: Schema.optionalKey(Schema.String),
  region: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AssociatedGateway" });

export type AssociatedCoreNetwork = {
  readonly id?: string;
  readonly ownerAccount?: string;
  readonly attachmentId?: string;
};

export const AssociatedCoreNetwork = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(14).annotate({
        expected: "a string with at least 14 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(30).annotate({
          expected: "a string with at most 30 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^core-network-([0-9a-f]{1,17})$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^core-network-([0-9a-f]{1,17})$",
        }),
      ),
  ),
  ownerAccount: Schema.optionalKey(Schema.String),
  attachmentId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(28).annotate({
          expected: "a string with at most 28 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^attachment-([0-9a-f]{1,17})$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^attachment-([0-9a-f]{1,17})$",
        }),
      ),
  ),
}).annotate({ identifier: "AssociatedCoreNetwork" });

export type DirectConnectGatewayAssociation = {
  readonly directConnectGatewayId?: string;
  readonly directConnectGatewayOwnerAccount?: string;
  readonly associationState?: DirectConnectGatewayAssociationState;
  readonly stateChangeError?: string;
  readonly associatedGateway?: AssociatedGateway;
  readonly associationId?: string;
  readonly allowedPrefixesToDirectConnectGateway?: globalThis.ReadonlyArray<RouteFilterPrefix>;
  readonly associatedCoreNetwork?: AssociatedCoreNetwork;
  readonly virtualGatewayId?: string;
  readonly virtualGatewayRegion?: string;
  readonly virtualGatewayOwnerAccount?: string;
};

export const DirectConnectGatewayAssociation = Schema.Struct({
  directConnectGatewayId: Schema.optionalKey(Schema.String),
  directConnectGatewayOwnerAccount: Schema.optionalKey(Schema.String),
  associationState: Schema.optionalKey(DirectConnectGatewayAssociationState),
  stateChangeError: Schema.optionalKey(Schema.String),
  associatedGateway: Schema.optionalKey(AssociatedGateway),
  associationId: Schema.optionalKey(Schema.String),
  allowedPrefixesToDirectConnectGateway: Schema.optionalKey(
    Schema.Array(RouteFilterPrefix),
  ),
  associatedCoreNetwork: Schema.optionalKey(AssociatedCoreNetwork),
  virtualGatewayId: Schema.optionalKey(Schema.String),
  virtualGatewayRegion: Schema.optionalKey(Schema.String),
  virtualGatewayOwnerAccount: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DirectConnectGatewayAssociation" });

export type ConnectionState =
  | "ordering"
  | "requested"
  | "pending"
  | "available"
  | "down"
  | "deleting"
  | "deleted"
  | "rejected"
  | "unknown";

export const ConnectionState = Schema.Literals([
  "ordering",
  "requested",
  "pending",
  "available",
  "down",
  "deleting",
  "deleted",
  "rejected",
  "unknown",
]).annotate({ identifier: "ConnectionState" });

export type HasLogicalRedundancy = "unknown" | "yes" | "no";

export const HasLogicalRedundancy = Schema.Literals([
  "unknown",
  "yes",
  "no",
]).annotate({ identifier: "HasLogicalRedundancy" });

export type Tag = { readonly key: string; readonly value?: string };

export const Tag = Schema.Struct({
  key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  ),
}).annotate({ identifier: "Tag" });

export type MacSecKey = {
  readonly secretARN?: string;
  readonly ckn?: string;
  readonly state?: string;
  readonly startOn?: string;
};

export const MacSecKey = Schema.Struct({
  secretARN: Schema.optionalKey(Schema.String),
  ckn: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  startOn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MacSecKey" });

export type RateLimiterStatus = {
  readonly maxAllowed?: number;
  readonly inUse?: number;
  readonly remaining?: number;
  readonly totalBandwidth?: string;
};

export const RateLimiterStatus = Schema.Struct({
  maxAllowed: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  inUse: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  remaining: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  totalBandwidth: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RateLimiterStatus" });

export type BillingMode =
  | "PayAsYouGo"
  | "FlatRateTier1"
  | "FlatRateTier2"
  | "FlatRateTier3"
  | "FlatRateTier4"
  | "FlatRateTier5"
  | "PortPairFlatRateTier1"
  | "PortPairFlatRateTier2"
  | "PortPairFlatRateTier3"
  | "PortPairFlatRateTier4"
  | "PortPairFlatRateTier5";

export const BillingMode = Schema.Literals([
  "PayAsYouGo",
  "FlatRateTier1",
  "FlatRateTier2",
  "FlatRateTier3",
  "FlatRateTier4",
  "FlatRateTier5",
  "PortPairFlatRateTier1",
  "PortPairFlatRateTier2",
  "PortPairFlatRateTier3",
  "PortPairFlatRateTier4",
  "PortPairFlatRateTier5",
]).annotate({ identifier: "BillingMode" });

export type AddressFamily = "ipv4" | "ipv6";

export const AddressFamily = Schema.Literals(["ipv4", "ipv6"]).annotate({
  identifier: "AddressFamily",
});

export type NewPrivateVirtualInterfaceAllocation = {
  readonly virtualInterfaceName: string;
  readonly vlan: number;
  readonly asn?: number;
  readonly asnLong?: number;
  readonly mtu?: number;
  readonly authKey?: string;
  readonly amazonAddress?: string;
  readonly addressFamily?: AddressFamily;
  readonly customerAddress?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly rateLimit?: string;
};

export const NewPrivateVirtualInterfaceAllocation = Schema.Struct({
  virtualInterfaceName: Schema.String,
  vlan: Schema.Number.annotate({ default: 0, format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  asn: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  asnLong: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  mtu: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  authKey: Schema.optionalKey(Schema.String),
  amazonAddress: Schema.optionalKey(Schema.String),
  addressFamily: Schema.optionalKey(AddressFamily),
  customerAddress: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  rateLimit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NewPrivateVirtualInterfaceAllocation" });

export type VirtualInterfaceState =
  | "confirming"
  | "verifying"
  | "pending"
  | "available"
  | "down"
  | "testing"
  | "deleting"
  | "deleted"
  | "rejected"
  | "unknown";

export const VirtualInterfaceState = Schema.Literals([
  "confirming",
  "verifying",
  "pending",
  "available",
  "down",
  "testing",
  "deleting",
  "deleted",
  "rejected",
  "unknown",
]).annotate({ identifier: "VirtualInterfaceState" });

export type BGPPeerState =
  | "verifying"
  | "pending"
  | "available"
  | "deleting"
  | "deleted";

export const BGPPeerState = Schema.Literals([
  "verifying",
  "pending",
  "available",
  "deleting",
  "deleted",
]).annotate({ identifier: "BGPPeerState" });

export type BGPStatus = "up" | "down" | "unknown";

export const BGPStatus = Schema.Literals(["up", "down", "unknown"]).annotate({
  identifier: "BGPStatus",
});

export type BGPPeer = {
  readonly bgpPeerId?: string;
  readonly asn?: number;
  readonly asnLong?: number;
  readonly authKey?: string;
  readonly addressFamily?: AddressFamily;
  readonly amazonAddress?: string;
  readonly customerAddress?: string;
  readonly bgpPeerState?: BGPPeerState;
  readonly bgpStatus?: BGPStatus;
  readonly awsDeviceV2?: string;
  readonly awsLogicalDeviceId?: string;
};

export const BGPPeer = Schema.Struct({
  bgpPeerId: Schema.optionalKey(Schema.String),
  asn: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  asnLong: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  authKey: Schema.optionalKey(Schema.String),
  addressFamily: Schema.optionalKey(AddressFamily),
  amazonAddress: Schema.optionalKey(Schema.String),
  customerAddress: Schema.optionalKey(Schema.String),
  bgpPeerState: Schema.optionalKey(BGPPeerState),
  bgpStatus: Schema.optionalKey(BGPStatus),
  awsDeviceV2: Schema.optionalKey(Schema.String),
  awsLogicalDeviceId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BGPPeer" });

export type NewPublicVirtualInterfaceAllocation = {
  readonly virtualInterfaceName: string;
  readonly vlan: number;
  readonly asn?: number;
  readonly asnLong?: number;
  readonly authKey?: string;
  readonly amazonAddress?: string;
  readonly customerAddress?: string;
  readonly addressFamily?: AddressFamily;
  readonly routeFilterPrefixes?: globalThis.ReadonlyArray<RouteFilterPrefix>;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly rateLimit?: string;
};

export const NewPublicVirtualInterfaceAllocation = Schema.Struct({
  virtualInterfaceName: Schema.String,
  vlan: Schema.Number.annotate({ default: 0, format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  asn: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  asnLong: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  authKey: Schema.optionalKey(Schema.String),
  amazonAddress: Schema.optionalKey(Schema.String),
  customerAddress: Schema.optionalKey(Schema.String),
  addressFamily: Schema.optionalKey(AddressFamily),
  routeFilterPrefixes: Schema.optionalKey(Schema.Array(RouteFilterPrefix)),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  rateLimit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NewPublicVirtualInterfaceAllocation" });

export type NewTransitVirtualInterfaceAllocation = {
  readonly virtualInterfaceName?: string;
  readonly vlan?: number;
  readonly asn?: number;
  readonly asnLong?: number;
  readonly mtu?: number;
  readonly authKey?: string;
  readonly amazonAddress?: string;
  readonly customerAddress?: string;
  readonly addressFamily?: AddressFamily;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly rateLimit?: string;
};

export const NewTransitVirtualInterfaceAllocation = Schema.Struct({
  virtualInterfaceName: Schema.optionalKey(Schema.String),
  vlan: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  asn: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  asnLong: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  mtu: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  authKey: Schema.optionalKey(Schema.String),
  amazonAddress: Schema.optionalKey(Schema.String),
  customerAddress: Schema.optionalKey(Schema.String),
  addressFamily: Schema.optionalKey(AddressFamily),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  rateLimit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NewTransitVirtualInterfaceAllocation" });

export type VirtualInterface = {
  readonly ownerAccount?: string;
  readonly virtualInterfaceId?: string;
  readonly location?: string;
  readonly connectionId?: string;
  readonly virtualInterfaceType?: string;
  readonly virtualInterfaceName?: string;
  readonly vlan?: number;
  readonly asn?: number;
  readonly asnLong?: number;
  readonly amazonSideAsn?: number;
  readonly authKey?: string;
  readonly amazonAddress?: string;
  readonly customerAddress?: string;
  readonly addressFamily?: AddressFamily;
  readonly virtualInterfaceState?: VirtualInterfaceState;
  readonly customerRouterConfig?: string;
  readonly mtu?: number;
  readonly jumboFrameCapable?: boolean;
  readonly virtualGatewayId?: string;
  readonly directConnectGatewayId?: string;
  readonly routeFilterPrefixes?: globalThis.ReadonlyArray<RouteFilterPrefix>;
  readonly bgpPeers?: globalThis.ReadonlyArray<BGPPeer>;
  readonly region?: string;
  readonly awsDeviceV2?: string;
  readonly awsLogicalDeviceId?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly siteLinkEnabled?: boolean;
  readonly prefixPoolAllocatedCountIpv4?: number;
  readonly prefixPoolAllocatedCountIpv6?: number;
  readonly rateLimit?: string;
};

export const VirtualInterface = Schema.Struct({
  ownerAccount: Schema.optionalKey(Schema.String),
  virtualInterfaceId: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.String),
  connectionId: Schema.optionalKey(Schema.String),
  virtualInterfaceType: Schema.optionalKey(Schema.String),
  virtualInterfaceName: Schema.optionalKey(Schema.String),
  vlan: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  asn: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  asnLong: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  amazonSideAsn: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  authKey: Schema.optionalKey(Schema.String),
  amazonAddress: Schema.optionalKey(Schema.String),
  customerAddress: Schema.optionalKey(Schema.String),
  addressFamily: Schema.optionalKey(AddressFamily),
  virtualInterfaceState: Schema.optionalKey(VirtualInterfaceState),
  customerRouterConfig: Schema.optionalKey(Schema.String),
  mtu: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  jumboFrameCapable: Schema.optionalKey(Schema.Boolean),
  virtualGatewayId: Schema.optionalKey(Schema.String),
  directConnectGatewayId: Schema.optionalKey(Schema.String),
  routeFilterPrefixes: Schema.optionalKey(Schema.Array(RouteFilterPrefix)),
  bgpPeers: Schema.optionalKey(Schema.Array(BGPPeer)),
  region: Schema.optionalKey(Schema.String),
  awsDeviceV2: Schema.optionalKey(Schema.String),
  awsLogicalDeviceId: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  siteLinkEnabled: Schema.optionalKey(Schema.Boolean),
  prefixPoolAllocatedCountIpv4: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  prefixPoolAllocatedCountIpv6: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  rateLimit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "VirtualInterface" });

export type ResiliencyGroupAssociationState =
  | "associating"
  | "associated"
  | "disassociating"
  | "disassociated";

export const ResiliencyGroupAssociationState = Schema.Literals([
  "associating",
  "associated",
  "disassociating",
  "disassociated",
]).annotate({ identifier: "ResiliencyGroupAssociationState" });

export type ResiliencyGroupAssociation = {
  readonly resiliencyGroupId?: string;
  readonly connectionArn?: string;
  readonly state?: ResiliencyGroupAssociationState;
};

export const ResiliencyGroupAssociation = Schema.Struct({
  resiliencyGroupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(22).annotate({
        expected: "a string with at least 22 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(22).annotate({
          expected: "a string with at most 22 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(dxrg|DXRG)-[0-9a-zA-Z]{17}$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(dxrg|DXRG)-[0-9a-zA-Z]{17}$",
        }),
      ),
  ),
  connectionArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  state: Schema.optionalKey(ResiliencyGroupAssociationState),
}).annotate({ identifier: "ResiliencyGroupAssociation" });

export type NewBGPPeer = {
  readonly asn?: number;
  readonly asnLong?: number;
  readonly authKey?: string;
  readonly addressFamily?: AddressFamily;
  readonly amazonAddress?: string;
  readonly customerAddress?: string;
};

export const NewBGPPeer = Schema.Struct({
  asn: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  asnLong: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  authKey: Schema.optionalKey(Schema.String),
  addressFamily: Schema.optionalKey(AddressFamily),
  amazonAddress: Schema.optionalKey(Schema.String),
  customerAddress: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NewBGPPeer" });

export type RequestBillingMode =
  | "PayAsYouGo"
  | "FlatRateTier1"
  | "FlatRateTier2"
  | "FlatRateTier3"
  | "FlatRateTier4"
  | "FlatRateTier5";

export const RequestBillingMode = Schema.Literals([
  "PayAsYouGo",
  "FlatRateTier1",
  "FlatRateTier2",
  "FlatRateTier3",
  "FlatRateTier4",
  "FlatRateTier5",
]).annotate({ identifier: "RequestBillingMode" });

export type DirectConnectGatewayState =
  | "pending"
  | "available"
  | "deleting"
  | "deleted";

export const DirectConnectGatewayState = Schema.Literals([
  "pending",
  "available",
  "deleting",
  "deleted",
]).annotate({ identifier: "DirectConnectGatewayState" });

export type DirectConnectGateway = {
  readonly directConnectGatewayId?: string;
  readonly directConnectGatewayName?: string;
  readonly amazonSideAsn?: number;
  readonly ownerAccount?: string;
  readonly directConnectGatewayState?: DirectConnectGatewayState;
  readonly stateChangeError?: string;
  readonly totalPrefixPoolAllocations?: number;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const DirectConnectGateway = Schema.Struct({
  directConnectGatewayId: Schema.optionalKey(Schema.String),
  directConnectGatewayName: Schema.optionalKey(Schema.String),
  amazonSideAsn: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ownerAccount: Schema.optionalKey(Schema.String),
  directConnectGatewayState: Schema.optionalKey(DirectConnectGatewayState),
  stateChangeError: Schema.optionalKey(Schema.String),
  totalPrefixPoolAllocations: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "DirectConnectGateway" });

export type DirectConnectGatewayAssociationProposalState =
  | "requested"
  | "accepted"
  | "deleted";

export const DirectConnectGatewayAssociationProposalState = Schema.Literals([
  "requested",
  "accepted",
  "deleted",
]).annotate({ identifier: "DirectConnectGatewayAssociationProposalState" });

export type DirectConnectGatewayAssociationProposal = {
  readonly proposalId?: string;
  readonly directConnectGatewayId?: string;
  readonly directConnectGatewayOwnerAccount?: string;
  readonly proposalState?: DirectConnectGatewayAssociationProposalState;
  readonly associatedGateway?: AssociatedGateway;
  readonly existingAllowedPrefixesToDirectConnectGateway?: globalThis.ReadonlyArray<RouteFilterPrefix>;
  readonly requestedAllowedPrefixesToDirectConnectGateway?: globalThis.ReadonlyArray<RouteFilterPrefix>;
};

export const DirectConnectGatewayAssociationProposal = Schema.Struct({
  proposalId: Schema.optionalKey(Schema.String),
  directConnectGatewayId: Schema.optionalKey(Schema.String),
  directConnectGatewayOwnerAccount: Schema.optionalKey(Schema.String),
  proposalState: Schema.optionalKey(
    DirectConnectGatewayAssociationProposalState,
  ),
  associatedGateway: Schema.optionalKey(AssociatedGateway),
  existingAllowedPrefixesToDirectConnectGateway: Schema.optionalKey(
    Schema.Array(RouteFilterPrefix),
  ),
  requestedAllowedPrefixesToDirectConnectGateway: Schema.optionalKey(
    Schema.Array(RouteFilterPrefix),
  ),
}).annotate({ identifier: "DirectConnectGatewayAssociationProposal" });

export type InterconnectState =
  | "requested"
  | "pending"
  | "available"
  | "down"
  | "deleting"
  | "deleted"
  | "unknown";

export const InterconnectState = Schema.Literals([
  "requested",
  "pending",
  "available",
  "down",
  "deleting",
  "deleted",
  "unknown",
]).annotate({ identifier: "InterconnectState" });

export type LagState =
  | "requested"
  | "pending"
  | "available"
  | "down"
  | "deleting"
  | "deleted"
  | "unknown";

export const LagState = Schema.Literals([
  "requested",
  "pending",
  "available",
  "down",
  "deleting",
  "deleted",
  "unknown",
]).annotate({ identifier: "LagState" });

export type Connection = {
  readonly ownerAccount?: string;
  readonly connectionId?: string;
  readonly connectionName?: string;
  readonly connectionState?: ConnectionState;
  readonly region?: string;
  readonly location?: string;
  readonly bandwidth?: string;
  readonly vlan?: number;
  readonly partnerName?: string;
  readonly loaIssueTime?: number;
  readonly lagId?: string;
  readonly awsDevice?: string;
  readonly jumboFrameCapable?: boolean;
  readonly awsDeviceV2?: string;
  readonly awsLogicalDeviceId?: string;
  readonly hasLogicalRedundancy?: HasLogicalRedundancy;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly providerName?: string;
  readonly macSecCapable?: boolean;
  readonly portEncryptionStatus?: string;
  readonly encryptionMode?: string;
  readonly macSecKeys?: globalThis.ReadonlyArray<MacSecKey>;
  readonly rateLimiterStatus?: RateLimiterStatus;
  readonly partnerInterconnectMacSecCapable?: boolean;
  readonly prefixPoolSizeIpv4?: number;
  readonly prefixPoolSizeIpv6?: number;
  readonly prefixPoolUnallocatedCountIpv4?: number;
  readonly prefixPoolUnallocatedCountIpv6?: number;
  readonly billingMode?: BillingMode;
};

export const Connection = Schema.Struct({
  ownerAccount: Schema.optionalKey(Schema.String),
  connectionId: Schema.optionalKey(Schema.String),
  connectionName: Schema.optionalKey(Schema.String),
  connectionState: Schema.optionalKey(ConnectionState),
  region: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.String),
  bandwidth: Schema.optionalKey(Schema.String),
  vlan: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  partnerName: Schema.optionalKey(Schema.String),
  loaIssueTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  lagId: Schema.optionalKey(Schema.String),
  awsDevice: Schema.optionalKey(Schema.String),
  jumboFrameCapable: Schema.optionalKey(Schema.Boolean),
  awsDeviceV2: Schema.optionalKey(Schema.String),
  awsLogicalDeviceId: Schema.optionalKey(Schema.String),
  hasLogicalRedundancy: Schema.optionalKey(HasLogicalRedundancy),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  providerName: Schema.optionalKey(Schema.String),
  macSecCapable: Schema.optionalKey(Schema.Boolean),
  portEncryptionStatus: Schema.optionalKey(Schema.String),
  encryptionMode: Schema.optionalKey(Schema.String),
  macSecKeys: Schema.optionalKey(Schema.Array(MacSecKey)),
  rateLimiterStatus: Schema.optionalKey(RateLimiterStatus),
  partnerInterconnectMacSecCapable: Schema.optionalKey(Schema.Boolean),
  prefixPoolSizeIpv4: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  prefixPoolSizeIpv6: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  prefixPoolUnallocatedCountIpv4: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  prefixPoolUnallocatedCountIpv6: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  billingMode: Schema.optionalKey(BillingMode),
}).annotate({ identifier: "Connection" });

export type NewPrivateVirtualInterface = {
  readonly virtualInterfaceName: string;
  readonly vlan: number;
  readonly asn?: number;
  readonly asnLong?: number;
  readonly mtu?: number;
  readonly authKey?: string;
  readonly amazonAddress?: string;
  readonly customerAddress?: string;
  readonly addressFamily?: AddressFamily;
  readonly virtualGatewayId?: string;
  readonly directConnectGatewayId?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly enableSiteLink?: boolean;
  readonly prefixPoolAllocatedCountIpv4?: number;
  readonly prefixPoolAllocatedCountIpv6?: number;
  readonly rateLimit?: string;
};

export const NewPrivateVirtualInterface = Schema.Struct({
  virtualInterfaceName: Schema.String,
  vlan: Schema.Number.annotate({ default: 0, format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  asn: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  asnLong: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  mtu: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  authKey: Schema.optionalKey(Schema.String),
  amazonAddress: Schema.optionalKey(Schema.String),
  customerAddress: Schema.optionalKey(Schema.String),
  addressFamily: Schema.optionalKey(AddressFamily),
  virtualGatewayId: Schema.optionalKey(Schema.String),
  directConnectGatewayId: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  enableSiteLink: Schema.optionalKey(Schema.Boolean),
  prefixPoolAllocatedCountIpv4: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  prefixPoolAllocatedCountIpv6: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  rateLimit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NewPrivateVirtualInterface" });

export type NewPublicVirtualInterface = {
  readonly virtualInterfaceName: string;
  readonly vlan: number;
  readonly asn?: number;
  readonly asnLong?: number;
  readonly authKey?: string;
  readonly amazonAddress?: string;
  readonly customerAddress?: string;
  readonly addressFamily?: AddressFamily;
  readonly routeFilterPrefixes?: globalThis.ReadonlyArray<RouteFilterPrefix>;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly rateLimit?: string;
};

export const NewPublicVirtualInterface = Schema.Struct({
  virtualInterfaceName: Schema.String,
  vlan: Schema.Number.annotate({ default: 0, format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  asn: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  asnLong: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  authKey: Schema.optionalKey(Schema.String),
  amazonAddress: Schema.optionalKey(Schema.String),
  customerAddress: Schema.optionalKey(Schema.String),
  addressFamily: Schema.optionalKey(AddressFamily),
  routeFilterPrefixes: Schema.optionalKey(Schema.Array(RouteFilterPrefix)),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  rateLimit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NewPublicVirtualInterface" });

export type ResiliencyModel =
  | "maximum-resiliency"
  | "high-resiliency"
  | "basic-resiliency";

export const ResiliencyModel = Schema.Literals([
  "maximum-resiliency",
  "high-resiliency",
  "basic-resiliency",
]).annotate({ identifier: "ResiliencyModel" });

export type ResiliencyGroupType = "Managed";

export const ResiliencyGroupType = Schema.Literal("Managed").annotate({
  identifier: "ResiliencyGroupType",
});

export type ResiliencyGroupState =
  | "pending"
  | "available"
  | "deleting"
  | "deleted";

export const ResiliencyGroupState = Schema.Literals([
  "pending",
  "available",
  "deleting",
  "deleted",
]).annotate({ identifier: "ResiliencyGroupState" });

export type ResiliencyGroup = {
  readonly resiliencyGroupId?: string;
  readonly resiliencyGroupArn?: string;
  readonly resiliencyGroupName?: string;
  readonly resiliencyGroupType?: ResiliencyGroupType;
  readonly ownerAccount?: string;
  readonly state?: ResiliencyGroupState;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const ResiliencyGroup = Schema.Struct({
  resiliencyGroupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(22).annotate({
        expected: "a string with at least 22 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(22).annotate({
          expected: "a string with at most 22 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(dxrg|DXRG)-[0-9a-zA-Z]{17}$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(dxrg|DXRG)-[0-9a-zA-Z]{17}$",
        }),
      ),
  ),
  resiliencyGroupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws|aws-cn|aws-us-gov):directconnect::[0-9]{12}:dx-resiliency-group\\/dxrg-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov):directconnect::[0-9]{12}:dx-resiliency-group\\/dxrg-[0-9a-z]{17}$",
        }),
      ),
  ),
  resiliencyGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-]+$",
        }),
      ),
  ),
  resiliencyGroupType: Schema.optionalKey(ResiliencyGroupType),
  ownerAccount: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(ResiliencyGroupState),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "ResiliencyGroup" });

export type NewTransitVirtualInterface = {
  readonly virtualInterfaceName?: string;
  readonly vlan?: number;
  readonly asn?: number;
  readonly asnLong?: number;
  readonly mtu?: number;
  readonly authKey?: string;
  readonly amazonAddress?: string;
  readonly customerAddress?: string;
  readonly addressFamily?: AddressFamily;
  readonly directConnectGatewayId?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly enableSiteLink?: boolean;
  readonly prefixPoolAllocatedCountIpv4?: number;
  readonly prefixPoolAllocatedCountIpv6?: number;
  readonly rateLimit?: string;
};

export const NewTransitVirtualInterface = Schema.Struct({
  virtualInterfaceName: Schema.optionalKey(Schema.String),
  vlan: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  asn: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  asnLong: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  mtu: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  authKey: Schema.optionalKey(Schema.String),
  amazonAddress: Schema.optionalKey(Schema.String),
  customerAddress: Schema.optionalKey(Schema.String),
  addressFamily: Schema.optionalKey(AddressFamily),
  directConnectGatewayId: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  enableSiteLink: Schema.optionalKey(Schema.Boolean),
  prefixPoolAllocatedCountIpv4: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  prefixPoolAllocatedCountIpv6: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  rateLimit: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NewTransitVirtualInterface" });

export type LoaContentType = "application/pdf";

export const LoaContentType = Schema.Literal("application/pdf").annotate({
  identifier: "LoaContentType",
});

export type Loa = {
  readonly loaContent?: string;
  readonly loaContentType?: LoaContentType;
};

export const Loa = Schema.Struct({
  loaContent: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" }),
  ),
  loaContentType: Schema.optionalKey(LoaContentType),
}).annotate({ identifier: "Loa" });

export type CustomerAgreement = {
  readonly agreementName?: string;
  readonly status?: string;
};

export const CustomerAgreement = Schema.Struct({
  agreementName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  status: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ),
}).annotate({ identifier: "CustomerAgreement" });

export type NniPartnerType = "v1" | "v2" | "nonPartner";

export const NniPartnerType = Schema.Literals([
  "v1",
  "v2",
  "nonPartner",
]).annotate({ identifier: "NniPartnerType" });

export type DirectConnectGatewayAttachmentState =
  | "attaching"
  | "attached"
  | "detaching"
  | "detached";

export const DirectConnectGatewayAttachmentState = Schema.Literals([
  "attaching",
  "attached",
  "detaching",
  "detached",
]).annotate({ identifier: "DirectConnectGatewayAttachmentState" });

export type DirectConnectGatewayAttachmentType =
  | "TransitVirtualInterface"
  | "PrivateVirtualInterface";

export const DirectConnectGatewayAttachmentType = Schema.Literals([
  "TransitVirtualInterface",
  "PrivateVirtualInterface",
]).annotate({ identifier: "DirectConnectGatewayAttachmentType" });

export type DirectConnectGatewayAttachment = {
  readonly directConnectGatewayId?: string;
  readonly virtualInterfaceId?: string;
  readonly virtualInterfaceRegion?: string;
  readonly virtualInterfaceOwnerAccount?: string;
  readonly attachmentState?: DirectConnectGatewayAttachmentState;
  readonly attachmentType?: DirectConnectGatewayAttachmentType;
  readonly stateChangeError?: string;
};

export const DirectConnectGatewayAttachment = Schema.Struct({
  directConnectGatewayId: Schema.optionalKey(Schema.String),
  virtualInterfaceId: Schema.optionalKey(Schema.String),
  virtualInterfaceRegion: Schema.optionalKey(Schema.String),
  virtualInterfaceOwnerAccount: Schema.optionalKey(Schema.String),
  attachmentState: Schema.optionalKey(DirectConnectGatewayAttachmentState),
  attachmentType: Schema.optionalKey(DirectConnectGatewayAttachmentType),
  stateChangeError: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DirectConnectGatewayAttachment" });

export type Interconnect = {
  readonly interconnectId?: string;
  readonly interconnectName?: string;
  readonly interconnectState?: InterconnectState;
  readonly region?: string;
  readonly location?: string;
  readonly bandwidth?: string;
  readonly loaIssueTime?: number;
  readonly lagId?: string;
  readonly awsDevice?: string;
  readonly jumboFrameCapable?: boolean;
  readonly awsDeviceV2?: string;
  readonly awsLogicalDeviceId?: string;
  readonly hasLogicalRedundancy?: HasLogicalRedundancy;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly providerName?: string;
  readonly macSecCapable?: boolean;
  readonly portEncryptionStatus?: string;
  readonly encryptionMode?: string;
  readonly macSecKeys?: globalThis.ReadonlyArray<MacSecKey>;
};

export const Interconnect = Schema.Struct({
  interconnectId: Schema.optionalKey(Schema.String),
  interconnectName: Schema.optionalKey(Schema.String),
  interconnectState: Schema.optionalKey(InterconnectState),
  region: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.String),
  bandwidth: Schema.optionalKey(Schema.String),
  loaIssueTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  lagId: Schema.optionalKey(Schema.String),
  awsDevice: Schema.optionalKey(Schema.String),
  jumboFrameCapable: Schema.optionalKey(Schema.Boolean),
  awsDeviceV2: Schema.optionalKey(Schema.String),
  awsLogicalDeviceId: Schema.optionalKey(Schema.String),
  hasLogicalRedundancy: Schema.optionalKey(HasLogicalRedundancy),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  providerName: Schema.optionalKey(Schema.String),
  macSecCapable: Schema.optionalKey(Schema.Boolean),
  portEncryptionStatus: Schema.optionalKey(Schema.String),
  encryptionMode: Schema.optionalKey(Schema.String),
  macSecKeys: Schema.optionalKey(Schema.Array(MacSecKey)),
}).annotate({ identifier: "Interconnect" });

export type Lag = {
  readonly connectionsBandwidth?: string;
  readonly numberOfConnections?: number;
  readonly lagId?: string;
  readonly ownerAccount?: string;
  readonly lagName?: string;
  readonly lagState?: LagState;
  readonly location?: string;
  readonly region?: string;
  readonly minimumLinks?: number;
  readonly awsDevice?: string;
  readonly awsDeviceV2?: string;
  readonly awsLogicalDeviceId?: string;
  readonly connections?: globalThis.ReadonlyArray<Connection>;
  readonly allowsHostedConnections?: boolean;
  readonly jumboFrameCapable?: boolean;
  readonly hasLogicalRedundancy?: HasLogicalRedundancy;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly providerName?: string;
  readonly macSecCapable?: boolean;
  readonly encryptionMode?: string;
  readonly macSecKeys?: globalThis.ReadonlyArray<MacSecKey>;
  readonly prefixPoolSizeIpv4?: number;
  readonly prefixPoolSizeIpv6?: number;
  readonly prefixPoolUnallocatedCountIpv4?: number;
  readonly prefixPoolUnallocatedCountIpv6?: number;
  readonly rateLimiterStatus?: RateLimiterStatus;
  readonly billingMode?: BillingMode;
};

export const Lag = Schema.Struct({
  connectionsBandwidth: Schema.optionalKey(Schema.String),
  numberOfConnections: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  lagId: Schema.optionalKey(Schema.String),
  ownerAccount: Schema.optionalKey(Schema.String),
  lagName: Schema.optionalKey(Schema.String),
  lagState: Schema.optionalKey(LagState),
  location: Schema.optionalKey(Schema.String),
  region: Schema.optionalKey(Schema.String),
  minimumLinks: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  awsDevice: Schema.optionalKey(Schema.String),
  awsDeviceV2: Schema.optionalKey(Schema.String),
  awsLogicalDeviceId: Schema.optionalKey(Schema.String),
  connections: Schema.optionalKey(Schema.Array(Connection)),
  allowsHostedConnections: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  jumboFrameCapable: Schema.optionalKey(Schema.Boolean),
  hasLogicalRedundancy: Schema.optionalKey(HasLogicalRedundancy),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  providerName: Schema.optionalKey(Schema.String),
  macSecCapable: Schema.optionalKey(Schema.Boolean),
  encryptionMode: Schema.optionalKey(Schema.String),
  macSecKeys: Schema.optionalKey(Schema.Array(MacSecKey)),
  prefixPoolSizeIpv4: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  prefixPoolSizeIpv6: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  prefixPoolUnallocatedCountIpv4: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  prefixPoolUnallocatedCountIpv6: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  rateLimiterStatus: Schema.optionalKey(RateLimiterStatus),
  billingMode: Schema.optionalKey(BillingMode),
}).annotate({ identifier: "Lag" });

export type AvailableBillingMode = {
  readonly billingMode?: BillingMode;
  readonly availablePortSpeeds?: globalThis.ReadonlyArray<string>;
  readonly includedRegions?: globalThis.ReadonlyArray<string>;
};

export const AvailableBillingMode = Schema.Struct({
  billingMode: Schema.optionalKey(BillingMode),
  availablePortSpeeds: Schema.optionalKey(Schema.Array(Schema.String)),
  includedRegions: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "AvailableBillingMode" });

export type Location = {
  readonly locationCode?: string;
  readonly locationName?: string;
  readonly region?: string;
  readonly availablePortSpeeds?: globalThis.ReadonlyArray<string>;
  readonly availableProviders?: globalThis.ReadonlyArray<string>;
  readonly availableMacSecPortSpeeds?: globalThis.ReadonlyArray<string>;
  readonly availableBillingModes?: globalThis.ReadonlyArray<AvailableBillingMode>;
};

export const Location = Schema.Struct({
  locationCode: Schema.optionalKey(Schema.String),
  locationName: Schema.optionalKey(Schema.String),
  region: Schema.optionalKey(Schema.String),
  availablePortSpeeds: Schema.optionalKey(Schema.Array(Schema.String)),
  availableProviders: Schema.optionalKey(Schema.Array(Schema.String)),
  availableMacSecPortSpeeds: Schema.optionalKey(Schema.Array(Schema.String)),
  availableBillingModes: Schema.optionalKey(Schema.Array(AvailableBillingMode)),
}).annotate({ identifier: "Location" });

export type RouterType = {
  readonly vendor?: string;
  readonly platform?: string;
  readonly software?: string;
  readonly xsltTemplateName?: string;
  readonly xsltTemplateNameForMacSec?: string;
  readonly routerTypeIdentifier?: string;
};

export const RouterType = Schema.Struct({
  vendor: Schema.optionalKey(Schema.String),
  platform: Schema.optionalKey(Schema.String),
  software: Schema.optionalKey(Schema.String),
  xsltTemplateName: Schema.optionalKey(Schema.String),
  xsltTemplateNameForMacSec: Schema.optionalKey(Schema.String),
  routerTypeIdentifier: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RouterType" });

export type ResourceTag = {
  readonly resourceArn?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const ResourceTag = Schema.Struct({
  resourceArn: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "ResourceTag" });

export type VirtualGateway = {
  readonly virtualGatewayId?: string;
  readonly virtualGatewayState?: string;
};

export const VirtualGateway = Schema.Struct({
  virtualGatewayId: Schema.optionalKey(Schema.String),
  virtualGatewayState: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "VirtualGateway" });

export type ResiliencyGroupSummary = {
  readonly resiliencyGroupId?: string;
  readonly resiliencyGroupArn?: string;
  readonly resiliencyGroupName?: string;
  readonly resiliencyGroupType?: ResiliencyGroupType;
  readonly ownerAccount?: string;
  readonly state?: ResiliencyGroupState;
};

export const ResiliencyGroupSummary = Schema.Struct({
  resiliencyGroupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(22).annotate({
        expected: "a string with at least 22 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(22).annotate({
          expected: "a string with at most 22 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(dxrg|DXRG)-[0-9a-zA-Z]{17}$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(dxrg|DXRG)-[0-9a-zA-Z]{17}$",
        }),
      ),
  ),
  resiliencyGroupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(aws|aws-cn|aws-us-gov):directconnect::[0-9]{12}:dx-resiliency-group\\/dxrg-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov):directconnect::[0-9]{12}:dx-resiliency-group\\/dxrg-[0-9a-z]{17}$",
        }),
      ),
  ),
  resiliencyGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-]+$",
        }),
      ),
  ),
  resiliencyGroupType: Schema.optionalKey(ResiliencyGroupType),
  ownerAccount: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(ResiliencyGroupState),
}).annotate({ identifier: "ResiliencyGroupSummary" });

export type RouteDirection = "accepted" | "advertised";

export const RouteDirection = Schema.Literals([
  "accepted",
  "advertised",
]).annotate({ identifier: "RouteDirection" });

export type RouteFilters = {
  readonly routeDirection?: RouteDirection;
  readonly addressFamily?: AddressFamily;
  readonly cidrs?: globalThis.ReadonlyArray<string>;
  readonly asPath?: globalThis.ReadonlyArray<number>;
  readonly communities?: globalThis.ReadonlyArray<string>;
};

export const RouteFilters = Schema.Struct({
  routeDirection: Schema.optionalKey(RouteDirection),
  addressFamily: Schema.optionalKey(AddressFamily),
  cidrs: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  asPath: Schema.optionalKey(
    Schema.Array(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  ),
  communities: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "RouteFilters" });

export type AsPathType = "seq" | "set";

export const AsPathType = Schema.Literals(["seq", "set"]).annotate({
  identifier: "AsPathType",
});

export type AsPathSegment = {
  readonly pathType?: AsPathType;
  readonly path?: globalThis.ReadonlyArray<number>;
};

export const AsPathSegment = Schema.Struct({
  pathType: Schema.optionalKey(AsPathType),
  path: Schema.optionalKey(
    Schema.Array(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  ),
}).annotate({ identifier: "AsPathSegment" });

export type Route = {
  readonly cidr?: string;
  readonly routeDirection?: RouteDirection;
  readonly addressFamily?: AddressFamily;
  readonly asPath?: globalThis.ReadonlyArray<AsPathSegment>;
  readonly communities?: globalThis.ReadonlyArray<string>;
  readonly awsLogicalDeviceId?: string;
  readonly routeInstalledAt?: number;
};

export const Route = Schema.Struct({
  cidr: Schema.optionalKey(Schema.String),
  routeDirection: Schema.optionalKey(RouteDirection),
  addressFamily: Schema.optionalKey(AddressFamily),
  asPath: Schema.optionalKey(Schema.Array(AsPathSegment)),
  communities: Schema.optionalKey(Schema.Array(Schema.String)),
  awsLogicalDeviceId: Schema.optionalKey(Schema.String),
  routeInstalledAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "Route" });

export type VirtualInterfaceTestHistory = {
  readonly testId?: string;
  readonly virtualInterfaceId?: string;
  readonly bgpPeers?: globalThis.ReadonlyArray<string>;
  readonly status?: string;
  readonly ownerAccount?: string;
  readonly testDurationInMinutes?: number;
  readonly startTime?: number;
  readonly endTime?: number;
};

export const VirtualInterfaceTestHistory = Schema.Struct({
  testId: Schema.optionalKey(Schema.String),
  virtualInterfaceId: Schema.optionalKey(Schema.String),
  bgpPeers: Schema.optionalKey(Schema.Array(Schema.String)),
  status: Schema.optionalKey(Schema.String),
  ownerAccount: Schema.optionalKey(Schema.String),
  testDurationInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  startTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  endTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "VirtualInterfaceTestHistory" });

export type AcceptDirectConnectGatewayAssociationProposalRequest = {
  readonly directConnectGatewayId: string;
  readonly proposalId: string;
  readonly associatedGatewayOwnerAccount: string;
  readonly overrideAllowedPrefixesToDirectConnectGateway?: globalThis.ReadonlyArray<RouteFilterPrefix>;
};

export const AcceptDirectConnectGatewayAssociationProposalRequest =
  Schema.Struct({
    directConnectGatewayId: Schema.String,
    proposalId: Schema.String,
    associatedGatewayOwnerAccount: Schema.String,
    overrideAllowedPrefixesToDirectConnectGateway: Schema.optionalKey(
      Schema.Array(RouteFilterPrefix),
    ),
  });

export type AcceptDirectConnectGatewayAssociationProposalResult = {
  readonly directConnectGatewayAssociation?: DirectConnectGatewayAssociation;
};

export const AcceptDirectConnectGatewayAssociationProposalResult =
  Schema.Struct({
    directConnectGatewayAssociation: Schema.optionalKey(
      DirectConnectGatewayAssociation,
    ),
  });

export type DirectConnectClientException = { readonly message?: string };

export const DirectConnectClientException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DirectConnectServerException = { readonly message?: string };

export const DirectConnectServerException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AllocateConnectionOnInterconnectRequest = {
  readonly bandwidth: string;
  readonly connectionName: string;
  readonly ownerAccount: string;
  readonly interconnectId: string;
  readonly vlan: number;
};

export const AllocateConnectionOnInterconnectRequest = Schema.Struct({
  bandwidth: Schema.String,
  connectionName: Schema.String,
  ownerAccount: Schema.String,
  interconnectId: Schema.String,
  vlan: Schema.Number.annotate({ default: 0, format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type Connection1 = {
  readonly ownerAccount?: string;
  readonly connectionId?: string;
  readonly connectionName?: string;
  readonly connectionState?: ConnectionState;
  readonly region?: string;
  readonly location?: string;
  readonly bandwidth?: string;
  readonly vlan?: number;
  readonly partnerName?: string;
  readonly loaIssueTime?: number;
  readonly lagId?: string;
  readonly awsDevice?: string;
  readonly jumboFrameCapable?: boolean;
  readonly awsDeviceV2?: string;
  readonly awsLogicalDeviceId?: string;
  readonly hasLogicalRedundancy?: HasLogicalRedundancy;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly providerName?: string;
  readonly macSecCapable?: boolean;
  readonly portEncryptionStatus?: string;
  readonly encryptionMode?: string;
  readonly macSecKeys?: globalThis.ReadonlyArray<MacSecKey>;
  readonly rateLimiterStatus?: RateLimiterStatus;
  readonly partnerInterconnectMacSecCapable?: boolean;
  readonly prefixPoolSizeIpv4?: number;
  readonly prefixPoolSizeIpv6?: number;
  readonly prefixPoolUnallocatedCountIpv4?: number;
  readonly prefixPoolUnallocatedCountIpv6?: number;
  readonly billingMode?: BillingMode;
};

export const Connection1 = Schema.Struct({
  ownerAccount: Schema.optionalKey(Schema.String),
  connectionId: Schema.optionalKey(Schema.String),
  connectionName: Schema.optionalKey(Schema.String),
  connectionState: Schema.optionalKey(ConnectionState),
  region: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.String),
  bandwidth: Schema.optionalKey(Schema.String),
  vlan: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  partnerName: Schema.optionalKey(Schema.String),
  loaIssueTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  lagId: Schema.optionalKey(Schema.String),
  awsDevice: Schema.optionalKey(Schema.String),
  jumboFrameCapable: Schema.optionalKey(Schema.Boolean),
  awsDeviceV2: Schema.optionalKey(Schema.String),
  awsLogicalDeviceId: Schema.optionalKey(Schema.String),
  hasLogicalRedundancy: Schema.optionalKey(HasLogicalRedundancy),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  providerName: Schema.optionalKey(Schema.String),
  macSecCapable: Schema.optionalKey(Schema.Boolean),
  portEncryptionStatus: Schema.optionalKey(Schema.String),
  encryptionMode: Schema.optionalKey(Schema.String),
  macSecKeys: Schema.optionalKey(Schema.Array(MacSecKey)),
  rateLimiterStatus: Schema.optionalKey(RateLimiterStatus),
  partnerInterconnectMacSecCapable: Schema.optionalKey(Schema.Boolean),
  prefixPoolSizeIpv4: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  prefixPoolSizeIpv6: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  prefixPoolUnallocatedCountIpv4: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  prefixPoolUnallocatedCountIpv6: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  billingMode: Schema.optionalKey(BillingMode),
});

export type AllocateHostedConnectionRequest = {
  readonly connectionId: string;
  readonly ownerAccount: string;
  readonly bandwidth: string;
  readonly connectionName: string;
  readonly vlan: number;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const AllocateHostedConnectionRequest = Schema.Struct({
  connectionId: Schema.String,
  ownerAccount: Schema.String,
  bandwidth: Schema.String,
  connectionName: Schema.String,
  vlan: Schema.Number.annotate({ default: 0, format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DuplicateTagKeysException = { readonly message?: string };

export const DuplicateTagKeysException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TooManyTagsException = { readonly message?: string };

export const TooManyTagsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AllocatePrivateVirtualInterfaceRequest = {
  readonly connectionId: string;
  readonly ownerAccount: string;
  readonly newPrivateVirtualInterfaceAllocation: NewPrivateVirtualInterfaceAllocation;
};

export const AllocatePrivateVirtualInterfaceRequest = Schema.Struct({
  connectionId: Schema.String,
  ownerAccount: Schema.String,
  newPrivateVirtualInterfaceAllocation: NewPrivateVirtualInterfaceAllocation,
});

export type VirtualInterface1 = {
  readonly ownerAccount?: string;
  readonly virtualInterfaceId?: string;
  readonly location?: string;
  readonly connectionId?: string;
  readonly virtualInterfaceType?: string;
  readonly virtualInterfaceName?: string;
  readonly vlan?: number;
  readonly asn?: number;
  readonly asnLong?: number;
  readonly amazonSideAsn?: number;
  readonly authKey?: string;
  readonly amazonAddress?: string;
  readonly customerAddress?: string;
  readonly addressFamily?: AddressFamily;
  readonly virtualInterfaceState?: VirtualInterfaceState;
  readonly customerRouterConfig?: string;
  readonly mtu?: number;
  readonly jumboFrameCapable?: boolean;
  readonly virtualGatewayId?: string;
  readonly directConnectGatewayId?: string;
  readonly routeFilterPrefixes?: globalThis.ReadonlyArray<RouteFilterPrefix>;
  readonly bgpPeers?: globalThis.ReadonlyArray<BGPPeer>;
  readonly region?: string;
  readonly awsDeviceV2?: string;
  readonly awsLogicalDeviceId?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly siteLinkEnabled?: boolean;
  readonly prefixPoolAllocatedCountIpv4?: number;
  readonly prefixPoolAllocatedCountIpv6?: number;
  readonly rateLimit?: string;
};

export const VirtualInterface1 = Schema.Struct({
  ownerAccount: Schema.optionalKey(Schema.String),
  virtualInterfaceId: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.String),
  connectionId: Schema.optionalKey(Schema.String),
  virtualInterfaceType: Schema.optionalKey(Schema.String),
  virtualInterfaceName: Schema.optionalKey(Schema.String),
  vlan: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  asn: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  asnLong: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  amazonSideAsn: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  authKey: Schema.optionalKey(Schema.String),
  amazonAddress: Schema.optionalKey(Schema.String),
  customerAddress: Schema.optionalKey(Schema.String),
  addressFamily: Schema.optionalKey(AddressFamily),
  virtualInterfaceState: Schema.optionalKey(VirtualInterfaceState),
  customerRouterConfig: Schema.optionalKey(Schema.String),
  mtu: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  jumboFrameCapable: Schema.optionalKey(Schema.Boolean),
  virtualGatewayId: Schema.optionalKey(Schema.String),
  directConnectGatewayId: Schema.optionalKey(Schema.String),
  routeFilterPrefixes: Schema.optionalKey(Schema.Array(RouteFilterPrefix)),
  bgpPeers: Schema.optionalKey(Schema.Array(BGPPeer)),
  region: Schema.optionalKey(Schema.String),
  awsDeviceV2: Schema.optionalKey(Schema.String),
  awsLogicalDeviceId: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  siteLinkEnabled: Schema.optionalKey(Schema.Boolean),
  prefixPoolAllocatedCountIpv4: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  prefixPoolAllocatedCountIpv6: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  rateLimit: Schema.optionalKey(Schema.String),
});

export type LimitExceededException = { readonly message?: string };

export const LimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AllocatePublicVirtualInterfaceRequest = {
  readonly connectionId: string;
  readonly ownerAccount: string;
  readonly newPublicVirtualInterfaceAllocation: NewPublicVirtualInterfaceAllocation;
};

export const AllocatePublicVirtualInterfaceRequest = Schema.Struct({
  connectionId: Schema.String,
  ownerAccount: Schema.String,
  newPublicVirtualInterfaceAllocation: NewPublicVirtualInterfaceAllocation,
});

export type AllocateTransitVirtualInterfaceRequest = {
  readonly connectionId: string;
  readonly ownerAccount: string;
  readonly newTransitVirtualInterfaceAllocation: NewTransitVirtualInterfaceAllocation;
};

export const AllocateTransitVirtualInterfaceRequest = Schema.Struct({
  connectionId: Schema.String,
  ownerAccount: Schema.String,
  newTransitVirtualInterfaceAllocation: NewTransitVirtualInterfaceAllocation,
});

export type AllocateTransitVirtualInterfaceResult = {
  readonly virtualInterface?: VirtualInterface;
};

export const AllocateTransitVirtualInterfaceResult = Schema.Struct({
  virtualInterface: Schema.optionalKey(VirtualInterface),
});

export type AssociateConnectionWithLagRequest = {
  readonly connectionId: string;
  readonly lagId: string;
};

export const AssociateConnectionWithLagRequest = Schema.Struct({
  connectionId: Schema.String,
  lagId: Schema.String,
});

export type AssociateConnectionsToResiliencyGroupRequest = {
  readonly connectionIdentifiers: globalThis.ReadonlyArray<string>;
  readonly resiliencyGroupId: string;
  readonly clientToken?: string;
};

export const AssociateConnectionsToResiliencyGroupRequest = Schema.Struct({
  connectionIdentifiers: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  resiliencyGroupId: Schema.String.check(
    Schema.isMinCodePoints(22).annotate({
      expected: "a string with at least 22 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(22).annotate({
        expected: "a string with at most 22 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(dxrg|DXRG)-[0-9a-zA-Z]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(dxrg|DXRG)-[0-9a-zA-Z]{17}$",
      }),
    ),
  clientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
});

export type AssociateConnectionsToResiliencyGroupResult = {
  readonly resiliencyGroupAssociations?: globalThis.ReadonlyArray<ResiliencyGroupAssociation>;
};

export const AssociateConnectionsToResiliencyGroupResult = Schema.Struct({
  resiliencyGroupAssociations: Schema.optionalKey(
    Schema.Array(ResiliencyGroupAssociation),
  ),
});

export type AssociateHostedConnectionRequest = {
  readonly connectionId: string;
  readonly parentConnectionId: string;
};

export const AssociateHostedConnectionRequest = Schema.Struct({
  connectionId: Schema.String,
  parentConnectionId: Schema.String,
});

export type AssociateMacSecKeyRequest = {
  readonly connectionId: string;
  readonly secretARN?: string;
  readonly ckn?: string;
  readonly cak?: string;
};

export const AssociateMacSecKeyRequest = Schema.Struct({
  connectionId: Schema.String,
  secretARN: Schema.optionalKey(Schema.String),
  ckn: Schema.optionalKey(Schema.String),
  cak: Schema.optionalKey(Schema.String),
});

export type AssociateMacSecKeyResponse = {
  readonly connectionId?: string;
  readonly macSecKeys?: globalThis.ReadonlyArray<MacSecKey>;
};

export const AssociateMacSecKeyResponse = Schema.Struct({
  connectionId: Schema.optionalKey(Schema.String),
  macSecKeys: Schema.optionalKey(Schema.Array(MacSecKey)),
});

export type AssociateVirtualInterfaceRequest = {
  readonly virtualInterfaceId: string;
  readonly connectionId: string;
};

export const AssociateVirtualInterfaceRequest = Schema.Struct({
  virtualInterfaceId: Schema.String,
  connectionId: Schema.String,
});

export type ConfirmConnectionRequest = { readonly connectionId: string };

export const ConfirmConnectionRequest = Schema.Struct({
  connectionId: Schema.String,
});

export type ConfirmConnectionResponse = {
  readonly connectionState?: ConnectionState;
};

export const ConfirmConnectionResponse = Schema.Struct({
  connectionState: Schema.optionalKey(ConnectionState),
});

export type ConfirmCustomerAgreementRequest = {
  readonly agreementName?: string;
};

export const ConfirmCustomerAgreementRequest = Schema.Struct({
  agreementName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
});

export type ConfirmCustomerAgreementResponse = { readonly status?: string };

export const ConfirmCustomerAgreementResponse = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    ),
  ),
});

export type ConfirmPrivateVirtualInterfaceRequest = {
  readonly virtualInterfaceId: string;
  readonly virtualGatewayId?: string;
  readonly directConnectGatewayId?: string;
};

export const ConfirmPrivateVirtualInterfaceRequest = Schema.Struct({
  virtualInterfaceId: Schema.String,
  virtualGatewayId: Schema.optionalKey(Schema.String),
  directConnectGatewayId: Schema.optionalKey(Schema.String),
});

export type ConfirmPrivateVirtualInterfaceResponse = {
  readonly virtualInterfaceState?: VirtualInterfaceState;
};

export const ConfirmPrivateVirtualInterfaceResponse = Schema.Struct({
  virtualInterfaceState: Schema.optionalKey(VirtualInterfaceState),
});

export type ConfirmPublicVirtualInterfaceRequest = {
  readonly virtualInterfaceId: string;
};

export const ConfirmPublicVirtualInterfaceRequest = Schema.Struct({
  virtualInterfaceId: Schema.String,
});

export type ConfirmPublicVirtualInterfaceResponse = {
  readonly virtualInterfaceState?: VirtualInterfaceState;
};

export const ConfirmPublicVirtualInterfaceResponse = Schema.Struct({
  virtualInterfaceState: Schema.optionalKey(VirtualInterfaceState),
});

export type ConfirmTransitVirtualInterfaceRequest = {
  readonly virtualInterfaceId: string;
  readonly directConnectGatewayId: string;
};

export const ConfirmTransitVirtualInterfaceRequest = Schema.Struct({
  virtualInterfaceId: Schema.String,
  directConnectGatewayId: Schema.String,
});

export type ConfirmTransitVirtualInterfaceResponse = {
  readonly virtualInterfaceState?: VirtualInterfaceState;
};

export const ConfirmTransitVirtualInterfaceResponse = Schema.Struct({
  virtualInterfaceState: Schema.optionalKey(VirtualInterfaceState),
});

export type CreateBGPPeerRequest = {
  readonly virtualInterfaceId?: string;
  readonly newBGPPeer?: NewBGPPeer;
};

export const CreateBGPPeerRequest = Schema.Struct({
  virtualInterfaceId: Schema.optionalKey(Schema.String),
  newBGPPeer: Schema.optionalKey(NewBGPPeer),
});

export type CreateBGPPeerResponse = {
  readonly virtualInterface?: VirtualInterface;
};

export const CreateBGPPeerResponse = Schema.Struct({
  virtualInterface: Schema.optionalKey(VirtualInterface),
});

export type CreateConnectionRequest = {
  readonly location: string;
  readonly bandwidth: string;
  readonly connectionName: string;
  readonly lagId?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly providerName?: string;
  readonly requestMACSec?: boolean;
  readonly billingMode?: RequestBillingMode;
};

export const CreateConnectionRequest = Schema.Struct({
  location: Schema.String,
  bandwidth: Schema.String,
  connectionName: Schema.String,
  lagId: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  providerName: Schema.optionalKey(Schema.String),
  requestMACSec: Schema.optionalKey(Schema.Boolean),
  billingMode: Schema.optionalKey(RequestBillingMode),
});

export type CreateDirectConnectGatewayRequest = {
  readonly directConnectGatewayName: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly amazonSideAsn?: number;
};

export const CreateDirectConnectGatewayRequest = Schema.Struct({
  directConnectGatewayName: Schema.String,
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  amazonSideAsn: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type CreateDirectConnectGatewayResult = {
  readonly directConnectGateway?: DirectConnectGateway;
};

export const CreateDirectConnectGatewayResult = Schema.Struct({
  directConnectGateway: Schema.optionalKey(DirectConnectGateway),
});

export type CreateDirectConnectGatewayAssociationRequest = {
  readonly directConnectGatewayId: string;
  readonly gatewayId?: string;
  readonly addAllowedPrefixesToDirectConnectGateway?: globalThis.ReadonlyArray<RouteFilterPrefix>;
  readonly virtualGatewayId?: string;
};

export const CreateDirectConnectGatewayAssociationRequest = Schema.Struct({
  directConnectGatewayId: Schema.String,
  gatewayId: Schema.optionalKey(Schema.String),
  addAllowedPrefixesToDirectConnectGateway: Schema.optionalKey(
    Schema.Array(RouteFilterPrefix),
  ),
  virtualGatewayId: Schema.optionalKey(Schema.String),
});

export type CreateDirectConnectGatewayAssociationResult = {
  readonly directConnectGatewayAssociation?: DirectConnectGatewayAssociation;
};

export const CreateDirectConnectGatewayAssociationResult = Schema.Struct({
  directConnectGatewayAssociation: Schema.optionalKey(
    DirectConnectGatewayAssociation,
  ),
});

export type CreateDirectConnectGatewayAssociationProposalRequest = {
  readonly directConnectGatewayId: string;
  readonly directConnectGatewayOwnerAccount: string;
  readonly gatewayId: string;
  readonly addAllowedPrefixesToDirectConnectGateway?: globalThis.ReadonlyArray<RouteFilterPrefix>;
  readonly removeAllowedPrefixesToDirectConnectGateway?: globalThis.ReadonlyArray<RouteFilterPrefix>;
};

export const CreateDirectConnectGatewayAssociationProposalRequest =
  Schema.Struct({
    directConnectGatewayId: Schema.String,
    directConnectGatewayOwnerAccount: Schema.String,
    gatewayId: Schema.String,
    addAllowedPrefixesToDirectConnectGateway: Schema.optionalKey(
      Schema.Array(RouteFilterPrefix),
    ),
    removeAllowedPrefixesToDirectConnectGateway: Schema.optionalKey(
      Schema.Array(RouteFilterPrefix),
    ),
  });

export type CreateDirectConnectGatewayAssociationProposalResult = {
  readonly directConnectGatewayAssociationProposal?: DirectConnectGatewayAssociationProposal;
};

export const CreateDirectConnectGatewayAssociationProposalResult =
  Schema.Struct({
    directConnectGatewayAssociationProposal: Schema.optionalKey(
      DirectConnectGatewayAssociationProposal,
    ),
  });

export type CreateInterconnectRequest = {
  readonly interconnectName: string;
  readonly bandwidth: string;
  readonly location: string;
  readonly lagId?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly providerName?: string;
  readonly requestMACSec?: boolean;
};

export const CreateInterconnectRequest = Schema.Struct({
  interconnectName: Schema.String,
  bandwidth: Schema.String,
  location: Schema.String,
  lagId: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  providerName: Schema.optionalKey(Schema.String),
  requestMACSec: Schema.optionalKey(Schema.Boolean),
});

export type Interconnect1 = {
  readonly interconnectId?: string;
  readonly interconnectName?: string;
  readonly interconnectState?: InterconnectState;
  readonly region?: string;
  readonly location?: string;
  readonly bandwidth?: string;
  readonly loaIssueTime?: number;
  readonly lagId?: string;
  readonly awsDevice?: string;
  readonly jumboFrameCapable?: boolean;
  readonly awsDeviceV2?: string;
  readonly awsLogicalDeviceId?: string;
  readonly hasLogicalRedundancy?: HasLogicalRedundancy;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly providerName?: string;
  readonly macSecCapable?: boolean;
  readonly portEncryptionStatus?: string;
  readonly encryptionMode?: string;
  readonly macSecKeys?: globalThis.ReadonlyArray<MacSecKey>;
};

export const Interconnect1 = Schema.Struct({
  interconnectId: Schema.optionalKey(Schema.String),
  interconnectName: Schema.optionalKey(Schema.String),
  interconnectState: Schema.optionalKey(InterconnectState),
  region: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.String),
  bandwidth: Schema.optionalKey(Schema.String),
  loaIssueTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  lagId: Schema.optionalKey(Schema.String),
  awsDevice: Schema.optionalKey(Schema.String),
  jumboFrameCapable: Schema.optionalKey(Schema.Boolean),
  awsDeviceV2: Schema.optionalKey(Schema.String),
  awsLogicalDeviceId: Schema.optionalKey(Schema.String),
  hasLogicalRedundancy: Schema.optionalKey(HasLogicalRedundancy),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  providerName: Schema.optionalKey(Schema.String),
  macSecCapable: Schema.optionalKey(Schema.Boolean),
  portEncryptionStatus: Schema.optionalKey(Schema.String),
  encryptionMode: Schema.optionalKey(Schema.String),
  macSecKeys: Schema.optionalKey(Schema.Array(MacSecKey)),
});

export type CreateLagRequest = {
  readonly numberOfConnections: number;
  readonly location: string;
  readonly connectionsBandwidth: string;
  readonly lagName: string;
  readonly connectionId?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly childConnectionTags?: globalThis.ReadonlyArray<Tag>;
  readonly providerName?: string;
  readonly requestMACSec?: boolean;
  readonly billingMode?: RequestBillingMode;
};

export const CreateLagRequest = Schema.Struct({
  numberOfConnections: Schema.Number.annotate({
    default: 0,
    format: "int32",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
  location: Schema.String,
  connectionsBandwidth: Schema.String,
  lagName: Schema.String,
  connectionId: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  childConnectionTags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  providerName: Schema.optionalKey(Schema.String),
  requestMACSec: Schema.optionalKey(Schema.Boolean),
  billingMode: Schema.optionalKey(RequestBillingMode),
});

export type Lag1 = {
  readonly connectionsBandwidth?: string;
  readonly numberOfConnections?: number;
  readonly lagId?: string;
  readonly ownerAccount?: string;
  readonly lagName?: string;
  readonly lagState?: LagState;
  readonly location?: string;
  readonly region?: string;
  readonly minimumLinks?: number;
  readonly awsDevice?: string;
  readonly awsDeviceV2?: string;
  readonly awsLogicalDeviceId?: string;
  readonly connections?: globalThis.ReadonlyArray<Connection>;
  readonly allowsHostedConnections?: boolean;
  readonly jumboFrameCapable?: boolean;
  readonly hasLogicalRedundancy?: HasLogicalRedundancy;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly providerName?: string;
  readonly macSecCapable?: boolean;
  readonly encryptionMode?: string;
  readonly macSecKeys?: globalThis.ReadonlyArray<MacSecKey>;
  readonly prefixPoolSizeIpv4?: number;
  readonly prefixPoolSizeIpv6?: number;
  readonly prefixPoolUnallocatedCountIpv4?: number;
  readonly prefixPoolUnallocatedCountIpv6?: number;
  readonly rateLimiterStatus?: RateLimiterStatus;
  readonly billingMode?: BillingMode;
};

export const Lag1 = Schema.Struct({
  connectionsBandwidth: Schema.optionalKey(Schema.String),
  numberOfConnections: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  lagId: Schema.optionalKey(Schema.String),
  ownerAccount: Schema.optionalKey(Schema.String),
  lagName: Schema.optionalKey(Schema.String),
  lagState: Schema.optionalKey(LagState),
  location: Schema.optionalKey(Schema.String),
  region: Schema.optionalKey(Schema.String),
  minimumLinks: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  awsDevice: Schema.optionalKey(Schema.String),
  awsDeviceV2: Schema.optionalKey(Schema.String),
  awsLogicalDeviceId: Schema.optionalKey(Schema.String),
  connections: Schema.optionalKey(Schema.Array(Connection)),
  allowsHostedConnections: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  jumboFrameCapable: Schema.optionalKey(Schema.Boolean),
  hasLogicalRedundancy: Schema.optionalKey(HasLogicalRedundancy),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  providerName: Schema.optionalKey(Schema.String),
  macSecCapable: Schema.optionalKey(Schema.Boolean),
  encryptionMode: Schema.optionalKey(Schema.String),
  macSecKeys: Schema.optionalKey(Schema.Array(MacSecKey)),
  prefixPoolSizeIpv4: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  prefixPoolSizeIpv6: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  prefixPoolUnallocatedCountIpv4: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  prefixPoolUnallocatedCountIpv6: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  rateLimiterStatus: Schema.optionalKey(RateLimiterStatus),
  billingMode: Schema.optionalKey(BillingMode),
});

export type CreatePrivateVirtualInterfaceRequest = {
  readonly connectionId: string;
  readonly newPrivateVirtualInterface: NewPrivateVirtualInterface;
};

export const CreatePrivateVirtualInterfaceRequest = Schema.Struct({
  connectionId: Schema.String,
  newPrivateVirtualInterface: NewPrivateVirtualInterface,
});

export type CreatePublicVirtualInterfaceRequest = {
  readonly connectionId: string;
  readonly newPublicVirtualInterface: NewPublicVirtualInterface;
};

export const CreatePublicVirtualInterfaceRequest = Schema.Struct({
  connectionId: Schema.String,
  newPublicVirtualInterface: NewPublicVirtualInterface,
});

export type CreateResiliencyGroupRequest = {
  readonly resiliencyGroupName: string;
  readonly intendedResiliencyModel: ResiliencyModel;
  readonly clientToken?: string;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateResiliencyGroupRequest = Schema.Struct({
  resiliencyGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-]+$",
      }),
    ),
  intendedResiliencyModel: ResiliencyModel,
  clientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type CreateResiliencyGroupResult = {
  readonly resiliencyGroup?: ResiliencyGroup;
};

export const CreateResiliencyGroupResult = Schema.Struct({
  resiliencyGroup: Schema.optionalKey(ResiliencyGroup),
});

export type CreateTransitVirtualInterfaceRequest = {
  readonly connectionId: string;
  readonly newTransitVirtualInterface: NewTransitVirtualInterface;
};

export const CreateTransitVirtualInterfaceRequest = Schema.Struct({
  connectionId: Schema.String,
  newTransitVirtualInterface: NewTransitVirtualInterface,
});

export type CreateTransitVirtualInterfaceResult = {
  readonly virtualInterface?: VirtualInterface;
};

export const CreateTransitVirtualInterfaceResult = Schema.Struct({
  virtualInterface: Schema.optionalKey(VirtualInterface),
});

export type DeleteBGPPeerRequest = {
  readonly virtualInterfaceId?: string;
  readonly asn?: number;
  readonly asnLong?: number;
  readonly customerAddress?: string;
  readonly bgpPeerId?: string;
};

export const DeleteBGPPeerRequest = Schema.Struct({
  virtualInterfaceId: Schema.optionalKey(Schema.String),
  asn: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  asnLong: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  customerAddress: Schema.optionalKey(Schema.String),
  bgpPeerId: Schema.optionalKey(Schema.String),
});

export type DeleteBGPPeerResponse = {
  readonly virtualInterface?: VirtualInterface;
};

export const DeleteBGPPeerResponse = Schema.Struct({
  virtualInterface: Schema.optionalKey(VirtualInterface),
});

export type DeleteConnectionRequest = { readonly connectionId: string };

export const DeleteConnectionRequest = Schema.Struct({
  connectionId: Schema.String,
});

export type DeleteDirectConnectGatewayRequest = {
  readonly directConnectGatewayId: string;
};

export const DeleteDirectConnectGatewayRequest = Schema.Struct({
  directConnectGatewayId: Schema.String,
});

export type DeleteDirectConnectGatewayResult = {
  readonly directConnectGateway?: DirectConnectGateway;
};

export const DeleteDirectConnectGatewayResult = Schema.Struct({
  directConnectGateway: Schema.optionalKey(DirectConnectGateway),
});

export type DeleteDirectConnectGatewayAssociationRequest = {
  readonly associationId?: string;
  readonly directConnectGatewayId?: string;
  readonly virtualGatewayId?: string;
};

export const DeleteDirectConnectGatewayAssociationRequest = Schema.Struct({
  associationId: Schema.optionalKey(Schema.String),
  directConnectGatewayId: Schema.optionalKey(Schema.String),
  virtualGatewayId: Schema.optionalKey(Schema.String),
});

export type DeleteDirectConnectGatewayAssociationResult = {
  readonly directConnectGatewayAssociation?: DirectConnectGatewayAssociation;
};

export const DeleteDirectConnectGatewayAssociationResult = Schema.Struct({
  directConnectGatewayAssociation: Schema.optionalKey(
    DirectConnectGatewayAssociation,
  ),
});

export type DeleteDirectConnectGatewayAssociationProposalRequest = {
  readonly proposalId: string;
};

export const DeleteDirectConnectGatewayAssociationProposalRequest =
  Schema.Struct({ proposalId: Schema.String });

export type DeleteDirectConnectGatewayAssociationProposalResult = {
  readonly directConnectGatewayAssociationProposal?: DirectConnectGatewayAssociationProposal;
};

export const DeleteDirectConnectGatewayAssociationProposalResult =
  Schema.Struct({
    directConnectGatewayAssociationProposal: Schema.optionalKey(
      DirectConnectGatewayAssociationProposal,
    ),
  });

export type DeleteInterconnectRequest = { readonly interconnectId: string };

export const DeleteInterconnectRequest = Schema.Struct({
  interconnectId: Schema.String,
});

export type DeleteInterconnectResponse = {
  readonly interconnectState?: InterconnectState;
};

export const DeleteInterconnectResponse = Schema.Struct({
  interconnectState: Schema.optionalKey(InterconnectState),
});

export type DeleteLagRequest = { readonly lagId: string };

export const DeleteLagRequest = Schema.Struct({ lagId: Schema.String });

export type DeleteResiliencyGroupRequest = {
  readonly resiliencyGroupId: string;
};

export const DeleteResiliencyGroupRequest = Schema.Struct({
  resiliencyGroupId: Schema.String.check(
    Schema.isMinCodePoints(22).annotate({
      expected: "a string with at least 22 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(22).annotate({
        expected: "a string with at most 22 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(dxrg|DXRG)-[0-9a-zA-Z]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(dxrg|DXRG)-[0-9a-zA-Z]{17}$",
      }),
    ),
});

export type DeleteResiliencyGroupResult = {
  readonly resiliencyGroup?: ResiliencyGroup;
};

export const DeleteResiliencyGroupResult = Schema.Struct({
  resiliencyGroup: Schema.optionalKey(ResiliencyGroup),
});

export type DeleteVirtualInterfaceRequest = {
  readonly virtualInterfaceId: string;
};

export const DeleteVirtualInterfaceRequest = Schema.Struct({
  virtualInterfaceId: Schema.String,
});

export type DeleteVirtualInterfaceResponse = {
  readonly virtualInterfaceState?: VirtualInterfaceState;
};

export const DeleteVirtualInterfaceResponse = Schema.Struct({
  virtualInterfaceState: Schema.optionalKey(VirtualInterfaceState),
});

export type DescribeConnectionLoaRequest = {
  readonly connectionId: string;
  readonly providerName?: string;
  readonly loaContentType?: LoaContentType;
};

export const DescribeConnectionLoaRequest = Schema.Struct({
  connectionId: Schema.String,
  providerName: Schema.optionalKey(Schema.String),
  loaContentType: Schema.optionalKey(LoaContentType),
});

export type DescribeConnectionLoaResponse = { readonly loa?: Loa };

export const DescribeConnectionLoaResponse = Schema.Struct({
  loa: Schema.optionalKey(Loa),
});

export type DescribeConnectionsRequest = {
  readonly connectionId?: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const DescribeConnectionsRequest = Schema.Struct({
  connectionId: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type Connections = {
  readonly connections?: globalThis.ReadonlyArray<Connection>;
  readonly nextToken?: string;
};

export const Connections = Schema.Struct({
  connections: Schema.optionalKey(Schema.Array(Connection)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type DescribeConnectionsOnInterconnectRequest = {
  readonly interconnectId: string;
};

export const DescribeConnectionsOnInterconnectRequest = Schema.Struct({
  interconnectId: Schema.String,
});

export type Unit = { readonly [x: string]: never };

export const Unit = Schema.Record(Schema.String, Schema.Never);

export type DescribeCustomerMetadataResponse = {
  readonly agreements?: globalThis.ReadonlyArray<CustomerAgreement>;
  readonly nniPartnerType?: NniPartnerType;
};

export const DescribeCustomerMetadataResponse = Schema.Struct({
  agreements: Schema.optionalKey(Schema.Array(CustomerAgreement)),
  nniPartnerType: Schema.optionalKey(NniPartnerType),
});

export type DescribeDirectConnectGatewayAssociationProposalsRequest = {
  readonly directConnectGatewayId?: string;
  readonly proposalId?: string;
  readonly associatedGatewayId?: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const DescribeDirectConnectGatewayAssociationProposalsRequest =
  Schema.Struct({
    directConnectGatewayId: Schema.optionalKey(Schema.String),
    proposalId: Schema.optionalKey(Schema.String),
    associatedGatewayId: Schema.optionalKey(Schema.String),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    nextToken: Schema.optionalKey(Schema.String),
  });

export type DescribeDirectConnectGatewayAssociationProposalsResult = {
  readonly directConnectGatewayAssociationProposals?: globalThis.ReadonlyArray<DirectConnectGatewayAssociationProposal>;
  readonly nextToken?: string;
};

export const DescribeDirectConnectGatewayAssociationProposalsResult =
  Schema.Struct({
    directConnectGatewayAssociationProposals: Schema.optionalKey(
      Schema.Array(DirectConnectGatewayAssociationProposal),
    ),
    nextToken: Schema.optionalKey(Schema.String),
  });

export type DescribeDirectConnectGatewayAssociationsRequest = {
  readonly associationId?: string;
  readonly associatedGatewayId?: string;
  readonly directConnectGatewayId?: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
  readonly virtualGatewayId?: string;
};

export const DescribeDirectConnectGatewayAssociationsRequest = Schema.Struct({
  associationId: Schema.optionalKey(Schema.String),
  associatedGatewayId: Schema.optionalKey(Schema.String),
  directConnectGatewayId: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
  virtualGatewayId: Schema.optionalKey(Schema.String),
});

export type DescribeDirectConnectGatewayAssociationsResult = {
  readonly directConnectGatewayAssociations?: globalThis.ReadonlyArray<DirectConnectGatewayAssociation>;
  readonly nextToken?: string;
};

export const DescribeDirectConnectGatewayAssociationsResult = Schema.Struct({
  directConnectGatewayAssociations: Schema.optionalKey(
    Schema.Array(DirectConnectGatewayAssociation),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type DescribeDirectConnectGatewayAttachmentsRequest = {
  readonly directConnectGatewayId?: string;
  readonly virtualInterfaceId?: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const DescribeDirectConnectGatewayAttachmentsRequest = Schema.Struct({
  directConnectGatewayId: Schema.optionalKey(Schema.String),
  virtualInterfaceId: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type DescribeDirectConnectGatewayAttachmentsResult = {
  readonly directConnectGatewayAttachments?: globalThis.ReadonlyArray<DirectConnectGatewayAttachment>;
  readonly nextToken?: string;
};

export const DescribeDirectConnectGatewayAttachmentsResult = Schema.Struct({
  directConnectGatewayAttachments: Schema.optionalKey(
    Schema.Array(DirectConnectGatewayAttachment),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type DescribeDirectConnectGatewaysRequest = {
  readonly directConnectGatewayId?: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const DescribeDirectConnectGatewaysRequest = Schema.Struct({
  directConnectGatewayId: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type DescribeDirectConnectGatewaysResult = {
  readonly directConnectGateways?: globalThis.ReadonlyArray<DirectConnectGateway>;
  readonly nextToken?: string;
};

export const DescribeDirectConnectGatewaysResult = Schema.Struct({
  directConnectGateways: Schema.optionalKey(Schema.Array(DirectConnectGateway)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type DescribeHostedConnectionsRequest = {
  readonly connectionId: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const DescribeHostedConnectionsRequest = Schema.Struct({
  connectionId: Schema.String,
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type DescribeInterconnectLoaRequest = {
  readonly interconnectId: string;
  readonly providerName?: string;
  readonly loaContentType?: LoaContentType;
};

export const DescribeInterconnectLoaRequest = Schema.Struct({
  interconnectId: Schema.String,
  providerName: Schema.optionalKey(Schema.String),
  loaContentType: Schema.optionalKey(LoaContentType),
});

export type DescribeInterconnectLoaResponse = { readonly loa?: Loa };

export const DescribeInterconnectLoaResponse = Schema.Struct({
  loa: Schema.optionalKey(Loa),
});

export type DescribeInterconnectsRequest = {
  readonly interconnectId?: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const DescribeInterconnectsRequest = Schema.Struct({
  interconnectId: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type Interconnects = {
  readonly interconnects?: globalThis.ReadonlyArray<Interconnect>;
  readonly nextToken?: string;
};

export const Interconnects = Schema.Struct({
  interconnects: Schema.optionalKey(Schema.Array(Interconnect)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type DescribeLagsRequest = {
  readonly lagId?: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const DescribeLagsRequest = Schema.Struct({
  lagId: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type Lags = {
  readonly lags?: globalThis.ReadonlyArray<Lag>;
  readonly nextToken?: string;
};

export const Lags = Schema.Struct({
  lags: Schema.optionalKey(Schema.Array(Lag)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type DescribeLoaRequest = {
  readonly connectionId: string;
  readonly providerName?: string;
  readonly loaContentType?: LoaContentType;
};

export const DescribeLoaRequest = Schema.Struct({
  connectionId: Schema.String,
  providerName: Schema.optionalKey(Schema.String),
  loaContentType: Schema.optionalKey(LoaContentType),
});

export type Loa1 = {
  readonly loaContent?: string;
  readonly loaContentType?: LoaContentType;
};

export const Loa1 = Schema.Struct({
  loaContent: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" }),
  ),
  loaContentType: Schema.optionalKey(LoaContentType),
});

export type Locations = {
  readonly locations?: globalThis.ReadonlyArray<Location>;
};

export const Locations = Schema.Struct({
  locations: Schema.optionalKey(Schema.Array(Location)),
});

export type DescribeRouterConfigurationRequest = {
  readonly virtualInterfaceId: string;
  readonly routerTypeIdentifier?: string;
};

export const DescribeRouterConfigurationRequest = Schema.Struct({
  virtualInterfaceId: Schema.String,
  routerTypeIdentifier: Schema.optionalKey(Schema.String),
});

export type DescribeRouterConfigurationResponse = {
  readonly customerRouterConfig?: string;
  readonly router?: RouterType;
  readonly virtualInterfaceId?: string;
  readonly virtualInterfaceName?: string;
};

export const DescribeRouterConfigurationResponse = Schema.Struct({
  customerRouterConfig: Schema.optionalKey(Schema.String),
  router: Schema.optionalKey(RouterType),
  virtualInterfaceId: Schema.optionalKey(Schema.String),
  virtualInterfaceName: Schema.optionalKey(Schema.String),
});

export type DescribeTagsRequest = {
  readonly resourceArns: globalThis.ReadonlyArray<string>;
};

export const DescribeTagsRequest = Schema.Struct({
  resourceArns: Schema.Array(Schema.String),
});

export type DescribeTagsResponse = {
  readonly resourceTags?: globalThis.ReadonlyArray<ResourceTag>;
};

export const DescribeTagsResponse = Schema.Struct({
  resourceTags: Schema.optionalKey(Schema.Array(ResourceTag)),
});

export type VirtualGateways = {
  readonly virtualGateways?: globalThis.ReadonlyArray<VirtualGateway>;
};

export const VirtualGateways = Schema.Struct({
  virtualGateways: Schema.optionalKey(Schema.Array(VirtualGateway)),
});

export type DescribeVirtualInterfacesRequest = {
  readonly connectionId?: string;
  readonly virtualInterfaceId?: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const DescribeVirtualInterfacesRequest = Schema.Struct({
  connectionId: Schema.optionalKey(Schema.String),
  virtualInterfaceId: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type VirtualInterfaces = {
  readonly virtualInterfaces?: globalThis.ReadonlyArray<VirtualInterface>;
  readonly nextToken?: string;
};

export const VirtualInterfaces = Schema.Struct({
  virtualInterfaces: Schema.optionalKey(Schema.Array(VirtualInterface)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type DisassociateConnectionFromLagRequest = {
  readonly connectionId: string;
  readonly lagId: string;
};

export const DisassociateConnectionFromLagRequest = Schema.Struct({
  connectionId: Schema.String,
  lagId: Schema.String,
});

export type DisassociateConnectionsFromResiliencyGroupRequest = {
  readonly connectionIdentifiers: globalThis.ReadonlyArray<string>;
  readonly resiliencyGroupId: string;
  readonly clientToken?: string;
};

export const DisassociateConnectionsFromResiliencyGroupRequest = Schema.Struct({
  connectionIdentifiers: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  resiliencyGroupId: Schema.String.check(
    Schema.isMinCodePoints(22).annotate({
      expected: "a string with at least 22 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(22).annotate({
        expected: "a string with at most 22 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(dxrg|DXRG)-[0-9a-zA-Z]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(dxrg|DXRG)-[0-9a-zA-Z]{17}$",
      }),
    ),
  clientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
});

export type DisassociateConnectionsFromResiliencyGroupResult = {
  readonly resiliencyGroupAssociations?: globalThis.ReadonlyArray<ResiliencyGroupAssociation>;
};

export const DisassociateConnectionsFromResiliencyGroupResult = Schema.Struct({
  resiliencyGroupAssociations: Schema.optionalKey(
    Schema.Array(ResiliencyGroupAssociation),
  ),
});

export type DisassociateMacSecKeyRequest = {
  readonly connectionId: string;
  readonly secretARN: string;
};

export const DisassociateMacSecKeyRequest = Schema.Struct({
  connectionId: Schema.String,
  secretARN: Schema.String,
});

export type DisassociateMacSecKeyResponse = {
  readonly connectionId?: string;
  readonly macSecKeys?: globalThis.ReadonlyArray<MacSecKey>;
};

export const DisassociateMacSecKeyResponse = Schema.Struct({
  connectionId: Schema.optionalKey(Schema.String),
  macSecKeys: Schema.optionalKey(Schema.Array(MacSecKey)),
});

export type GetResiliencyGroupRequest = { readonly resiliencyGroupId: string };

export const GetResiliencyGroupRequest = Schema.Struct({
  resiliencyGroupId: Schema.String.check(
    Schema.isMinCodePoints(22).annotate({
      expected: "a string with at least 22 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(22).annotate({
        expected: "a string with at most 22 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(dxrg|DXRG)-[0-9a-zA-Z]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(dxrg|DXRG)-[0-9a-zA-Z]{17}$",
      }),
    ),
});

export type GetResiliencyGroupResult = {
  readonly resiliencyGroup?: ResiliencyGroup;
};

export const GetResiliencyGroupResult = Schema.Struct({
  resiliencyGroup: Schema.optionalKey(ResiliencyGroup),
});

export type ListResiliencyGroupAssociationsRequest = {
  readonly resiliencyGroupId: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListResiliencyGroupAssociationsRequest = Schema.Struct({
  resiliencyGroupId: Schema.String.check(
    Schema.isMinCodePoints(22).annotate({
      expected: "a string with at least 22 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(22).annotate({
        expected: "a string with at most 22 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(dxrg|DXRG)-[0-9a-zA-Z]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(dxrg|DXRG)-[0-9a-zA-Z]{17}$",
      }),
    ),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListResiliencyGroupAssociationsResult = {
  readonly items?: globalThis.ReadonlyArray<ResiliencyGroupAssociation>;
  readonly nextToken?: string;
};

export const ListResiliencyGroupAssociationsResult = Schema.Struct({
  items: Schema.optionalKey(Schema.Array(ResiliencyGroupAssociation)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListResiliencyGroupsRequest = {
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListResiliencyGroupsRequest = Schema.Struct({
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListResiliencyGroupsResult = {
  readonly items?: globalThis.ReadonlyArray<ResiliencyGroupSummary>;
  readonly nextToken?: string;
};

export const ListResiliencyGroupsResult = Schema.Struct({
  items: Schema.optionalKey(Schema.Array(ResiliencyGroupSummary)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListVirtualInterfaceRoutesRequest = {
  readonly virtualInterfaceId?: string;
  readonly filters?: RouteFilters;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListVirtualInterfaceRoutesRequest = Schema.Struct({
  virtualInterfaceId: Schema.optionalKey(Schema.String),
  filters: Schema.optionalKey(RouteFilters),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListVirtualInterfaceRoutesResponse = {
  readonly virtualInterfaceId?: string;
  readonly routes?: globalThis.ReadonlyArray<Route>;
  readonly nextToken?: string;
};

export const ListVirtualInterfaceRoutesResponse = Schema.Struct({
  virtualInterfaceId: Schema.optionalKey(Schema.String),
  routes: Schema.optionalKey(Schema.Array(Route)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListVirtualInterfaceTestHistoryRequest = {
  readonly testId?: string;
  readonly virtualInterfaceId?: string;
  readonly bgpPeers?: globalThis.ReadonlyArray<string>;
  readonly status?: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListVirtualInterfaceTestHistoryRequest = Schema.Struct({
  testId: Schema.optionalKey(Schema.String),
  virtualInterfaceId: Schema.optionalKey(Schema.String),
  bgpPeers: Schema.optionalKey(Schema.Array(Schema.String)),
  status: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListVirtualInterfaceTestHistoryResponse = {
  readonly virtualInterfaceTestHistory?: globalThis.ReadonlyArray<VirtualInterfaceTestHistory>;
  readonly nextToken?: string;
};

export const ListVirtualInterfaceTestHistoryResponse = Schema.Struct({
  virtualInterfaceTestHistory: Schema.optionalKey(
    Schema.Array(VirtualInterfaceTestHistory),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type StartBgpFailoverTestRequest = {
  readonly virtualInterfaceId: string;
  readonly bgpPeers?: globalThis.ReadonlyArray<string>;
  readonly testDurationInMinutes?: number;
};

export const StartBgpFailoverTestRequest = Schema.Struct({
  virtualInterfaceId: Schema.String,
  bgpPeers: Schema.optionalKey(Schema.Array(Schema.String)),
  testDurationInMinutes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type StartBgpFailoverTestResponse = {
  readonly virtualInterfaceTest?: VirtualInterfaceTestHistory;
};

export const StartBgpFailoverTestResponse = Schema.Struct({
  virtualInterfaceTest: Schema.optionalKey(VirtualInterfaceTestHistory),
});

export type StopBgpFailoverTestRequest = {
  readonly virtualInterfaceId: string;
};

export const StopBgpFailoverTestRequest = Schema.Struct({
  virtualInterfaceId: Schema.String,
});

export type StopBgpFailoverTestResponse = {
  readonly virtualInterfaceTest?: VirtualInterfaceTestHistory;
};

export const StopBgpFailoverTestResponse = Schema.Struct({
  virtualInterfaceTest: Schema.optionalKey(VirtualInterfaceTestHistory),
});

export type TagResourceRequest = {
  readonly resourceArn: string;
  readonly tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceRequest = Schema.Struct({
  resourceArn: Schema.String,
  tags: Schema.Array(Tag).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type UntagResourceRequest = {
  readonly resourceArn: string;
  readonly tagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  resourceArn: Schema.String,
  tagKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  ),
});

export type UpdateConnectionRequest = {
  readonly connectionId: string;
  readonly connectionName?: string;
  readonly encryptionMode?: string;
};

export const UpdateConnectionRequest = Schema.Struct({
  connectionId: Schema.String,
  connectionName: Schema.optionalKey(Schema.String),
  encryptionMode: Schema.optionalKey(Schema.String),
});

export type UpdateConnectionsBillingModeRequest = {
  readonly connectionIds: globalThis.ReadonlyArray<string>;
  readonly billingMode: RequestBillingMode;
};

export const UpdateConnectionsBillingModeRequest = Schema.Struct({
  connectionIds: Schema.Array(Schema.String)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
  billingMode: RequestBillingMode,
});

export type UpdateConnectionsBillingModeResponse = {
  readonly billingMode?: BillingMode;
  readonly connections?: globalThis.ReadonlyArray<Connection>;
};

export const UpdateConnectionsBillingModeResponse = Schema.Struct({
  billingMode: Schema.optionalKey(BillingMode),
  connections: Schema.optionalKey(Schema.Array(Connection)),
});

export type UpdateDirectConnectGatewayRequest = {
  readonly directConnectGatewayId: string;
  readonly newDirectConnectGatewayName: string;
};

export const UpdateDirectConnectGatewayRequest = Schema.Struct({
  directConnectGatewayId: Schema.String,
  newDirectConnectGatewayName: Schema.String,
});

export type UpdateDirectConnectGatewayResponse = {
  readonly directConnectGateway?: DirectConnectGateway;
};

export const UpdateDirectConnectGatewayResponse = Schema.Struct({
  directConnectGateway: Schema.optionalKey(DirectConnectGateway),
});

export type UpdateDirectConnectGatewayAssociationRequest = {
  readonly associationId?: string;
  readonly addAllowedPrefixesToDirectConnectGateway?: globalThis.ReadonlyArray<RouteFilterPrefix>;
  readonly removeAllowedPrefixesToDirectConnectGateway?: globalThis.ReadonlyArray<RouteFilterPrefix>;
};

export const UpdateDirectConnectGatewayAssociationRequest = Schema.Struct({
  associationId: Schema.optionalKey(Schema.String),
  addAllowedPrefixesToDirectConnectGateway: Schema.optionalKey(
    Schema.Array(RouteFilterPrefix),
  ),
  removeAllowedPrefixesToDirectConnectGateway: Schema.optionalKey(
    Schema.Array(RouteFilterPrefix),
  ),
});

export type UpdateDirectConnectGatewayAssociationResult = {
  readonly directConnectGatewayAssociation?: DirectConnectGatewayAssociation;
};

export const UpdateDirectConnectGatewayAssociationResult = Schema.Struct({
  directConnectGatewayAssociation: Schema.optionalKey(
    DirectConnectGatewayAssociation,
  ),
});

export type UpdateLagRequest = {
  readonly lagId: string;
  readonly lagName?: string;
  readonly minimumLinks?: number;
  readonly encryptionMode?: string;
};

export const UpdateLagRequest = Schema.Struct({
  lagId: Schema.String,
  lagName: Schema.optionalKey(Schema.String),
  minimumLinks: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  encryptionMode: Schema.optionalKey(Schema.String),
});

export type UpdateResiliencyGroupRequest = {
  readonly resiliencyGroupId: string;
  readonly resiliencyGroupName: string;
  readonly clientToken?: string;
};

export const UpdateResiliencyGroupRequest = Schema.Struct({
  resiliencyGroupId: Schema.String.check(
    Schema.isMinCodePoints(22).annotate({
      expected: "a string with at least 22 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(22).annotate({
        expected: "a string with at most 22 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(dxrg|DXRG)-[0-9a-zA-Z]{17}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(dxrg|DXRG)-[0-9a-zA-Z]{17}$",
      }),
    ),
  resiliencyGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-]+$",
      }),
    ),
  clientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
});

export type UpdateResiliencyGroupResult = {
  readonly resiliencyGroup?: ResiliencyGroup;
};

export const UpdateResiliencyGroupResult = Schema.Struct({
  resiliencyGroup: Schema.optionalKey(ResiliencyGroup),
});

export type UpdateVirtualInterfaceAttributesRequest = {
  readonly virtualInterfaceId: string;
  readonly mtu?: number;
  readonly enableSiteLink?: boolean;
  readonly virtualInterfaceName?: string;
  readonly prefixPoolAllocatedCountIpv4?: number;
  readonly prefixPoolAllocatedCountIpv6?: number;
  readonly rateLimit?: string;
};

export const UpdateVirtualInterfaceAttributesRequest = Schema.Struct({
  virtualInterfaceId: Schema.String,
  mtu: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  enableSiteLink: Schema.optionalKey(Schema.Boolean),
  virtualInterfaceName: Schema.optionalKey(Schema.String),
  prefixPoolAllocatedCountIpv4: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  prefixPoolAllocatedCountIpv6: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  rateLimit: Schema.optionalKey(Schema.String),
});
