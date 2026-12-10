// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(dxrg|DXRG)-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):directconnect::[0-9]{12}:dx-resiliency-group\\/dxrg-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^core-network-([0-9a-f]{1,17})$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^attachment-([0-9a-f]{1,17})$", "u")),
);

export const DirectConnectClientException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
    }),
);

export type DirectConnectClientException =
  typeof DirectConnectClientException.Type;

export const DirectConnectServerException = DirectConnectClientException;

export type DirectConnectServerException =
  typeof DirectConnectServerException.Type;

export const AllocateConnectionOnInterconnectRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      bandwidth: Schema.String,
      connectionName: Schema.String,
      ownerAccount: Schema.String,
      interconnectId: Schema.String,
      vlan: Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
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
    Schema.Struct({
      connectionId: Schema.String,
      lagId: Schema.String,
    }),
  );

export type AssociateConnectionWithLagRequest =
  typeof AssociateConnectionWithLagRequest.Type;

export const AssociateHostedConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      connectionId: Schema.String,
      parentConnectionId: Schema.String,
    }),
  );

export type AssociateHostedConnectionRequest =
  typeof AssociateHostedConnectionRequest.Type;

export const AssociateMacSecKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    connectionId: Schema.String,
    secretARN: Schema.optionalKey(Schema.String),
    ckn: Schema.optionalKey(Schema.String),
    cak: Schema.optionalKey(Schema.String),
  }),
);

export type AssociateMacSecKeyRequest = typeof AssociateMacSecKeyRequest.Type;

export const AssociateVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      virtualInterfaceId: Schema.String,
      connectionId: Schema.String,
    }),
  );

export type AssociateVirtualInterfaceRequest =
  typeof AssociateVirtualInterfaceRequest.Type;

export const ConfirmConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    connectionId: Schema.String,
  }),
);

export type ConfirmConnectionRequest = typeof ConfirmConnectionRequest.Type;

export const ConfirmPrivateVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      virtualInterfaceId: Schema.String,
      virtualGatewayId: Schema.optionalKey(Schema.String),
      directConnectGatewayId: Schema.optionalKey(Schema.String),
    }),
  );

export type ConfirmPrivateVirtualInterfaceRequest =
  typeof ConfirmPrivateVirtualInterfaceRequest.Type;

export const ConfirmPublicVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      virtualInterfaceId: Schema.String,
    }),
  );

export type ConfirmPublicVirtualInterfaceRequest =
  typeof ConfirmPublicVirtualInterfaceRequest.Type;

export const ConfirmTransitVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      virtualInterfaceId: Schema.String,
      directConnectGatewayId: Schema.String,
    }),
  );

export type ConfirmTransitVirtualInterfaceRequest =
  typeof ConfirmTransitVirtualInterfaceRequest.Type;

export const DeleteBGPPeerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    virtualInterfaceId: Schema.optionalKey(Schema.String),
    asn: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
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
  }),
);

export type DeleteBGPPeerRequest = typeof DeleteBGPPeerRequest.Type;

export const DeleteConnectionRequest = ConfirmConnectionRequest;

export type DeleteConnectionRequest = typeof DeleteConnectionRequest.Type;

export const DeleteDirectConnectGatewayRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      directConnectGatewayId: Schema.String,
    }),
  );

export type DeleteDirectConnectGatewayRequest =
  typeof DeleteDirectConnectGatewayRequest.Type;

export const DeleteDirectConnectGatewayAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      associationId: Schema.optionalKey(Schema.String),
      directConnectGatewayId: Schema.optionalKey(Schema.String),
      virtualGatewayId: Schema.optionalKey(Schema.String),
    }),
  );

export type DeleteDirectConnectGatewayAssociationRequest =
  typeof DeleteDirectConnectGatewayAssociationRequest.Type;

export const DeleteDirectConnectGatewayAssociationProposalRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      proposalId: Schema.String,
    }),
  );

export type DeleteDirectConnectGatewayAssociationProposalRequest =
  typeof DeleteDirectConnectGatewayAssociationProposalRequest.Type;

export const DeleteInterconnectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    interconnectId: Schema.String,
  }),
);

export type DeleteInterconnectRequest = typeof DeleteInterconnectRequest.Type;

export const DeleteLagRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lagId: Schema.String,
  }),
);

export type DeleteLagRequest = typeof DeleteLagRequest.Type;

export const DeleteVirtualInterfaceRequest =
  ConfirmPublicVirtualInterfaceRequest;

export type DeleteVirtualInterfaceRequest =
  typeof DeleteVirtualInterfaceRequest.Type;

export const DescribeConnectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    connectionId: Schema.optionalKey(Schema.String),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeConnectionsRequest = typeof DescribeConnectionsRequest.Type;

export const DescribeConnectionsOnInterconnectRequest =
  DeleteInterconnectRequest;

export type DescribeConnectionsOnInterconnectRequest =
  typeof DescribeConnectionsOnInterconnectRequest.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.Never),
);

export type Unit = typeof Unit.Type;

export const DescribeDirectConnectGatewayAssociationProposalsRequest =
  /* @__PURE__ */ initializeSchema(() =>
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
    }),
  );

export type DescribeDirectConnectGatewayAssociationProposalsRequest =
  typeof DescribeDirectConnectGatewayAssociationProposalsRequest.Type;

export const DescribeDirectConnectGatewayAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    }),
  );

export type DescribeDirectConnectGatewayAssociationsRequest =
  typeof DescribeDirectConnectGatewayAssociationsRequest.Type;

export const DescribeDirectConnectGatewayAttachmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      directConnectGatewayId: Schema.optionalKey(Schema.String),
      virtualInterfaceId: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeDirectConnectGatewayAttachmentsRequest =
  typeof DescribeDirectConnectGatewayAttachmentsRequest.Type;

export const DescribeDirectConnectGatewaysRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      directConnectGatewayId: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeDirectConnectGatewaysRequest =
  typeof DescribeDirectConnectGatewaysRequest.Type;

export const DescribeHostedConnectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      connectionId: Schema.String,
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeHostedConnectionsRequest =
  typeof DescribeHostedConnectionsRequest.Type;

export const DescribeInterconnectsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      interconnectId: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type DescribeInterconnectsRequest =
  typeof DescribeInterconnectsRequest.Type;

export const DescribeLagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lagId: Schema.optionalKey(Schema.String),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeLagsRequest = typeof DescribeLagsRequest.Type;

export const DescribeRouterConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      virtualInterfaceId: Schema.String,
      routerTypeIdentifier: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeRouterConfigurationRequest =
  typeof DescribeRouterConfigurationRequest.Type;

export const DescribeTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArns: Schema.Array(Schema.String),
  }),
);

export type DescribeTagsRequest = typeof DescribeTagsRequest.Type;

export const DescribeVirtualInterfacesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      connectionId: Schema.optionalKey(Schema.String),
      virtualInterfaceId: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      connectionId: Schema.String,
      secretARN: Schema.String,
    }),
);

export type DisassociateMacSecKeyRequest =
  typeof DisassociateMacSecKeyRequest.Type;

export const ListResiliencyGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListResiliencyGroupsRequest =
  typeof ListResiliencyGroupsRequest.Type;

export const ListVirtualInterfaceTestHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    }),
  );

export type ListVirtualInterfaceTestHistoryRequest =
  typeof ListVirtualInterfaceTestHistoryRequest.Type;

export const StartBgpFailoverTestRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      virtualInterfaceId: Schema.String,
      bgpPeers: Schema.optionalKey(Schema.Array(Schema.String)),
      testDurationInMinutes: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }),
);

export type StartBgpFailoverTestRequest =
  typeof StartBgpFailoverTestRequest.Type;

export const StopBgpFailoverTestRequest = ConfirmPublicVirtualInterfaceRequest;

export type StopBgpFailoverTestRequest = typeof StopBgpFailoverTestRequest.Type;

export const UpdateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    connectionId: Schema.String,
    connectionName: Schema.optionalKey(Schema.String),
    encryptionMode: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateConnectionRequest = typeof UpdateConnectionRequest.Type;

export const UpdateDirectConnectGatewayRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      directConnectGatewayId: Schema.String,
      newDirectConnectGatewayName: Schema.String,
    }),
  );

export type UpdateDirectConnectGatewayRequest =
  typeof UpdateDirectConnectGatewayRequest.Type;

export const UpdateLagRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lagId: Schema.String,
    lagName: Schema.optionalKey(Schema.String),
    minimumLinks: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    encryptionMode: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateLagRequest = typeof UpdateLagRequest.Type;

export const UpdateVirtualInterfaceAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      virtualInterfaceId: Schema.String,
      mtu: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      enableSiteLink: Schema.optionalKey(Schema.Boolean),
      virtualInterfaceName: Schema.optionalKey(Schema.String),
      prefixPoolAllocatedCountIpv4: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      prefixPoolAllocatedCountIpv6: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      rateLimit: Schema.optionalKey(Schema.String),
    }),
  );

export type UpdateVirtualInterfaceAttributesRequest =
  typeof UpdateVirtualInterfaceAttributesRequest.Type;

export const RouteFilterPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cidr: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "RouteFilterPrefix" }),
);

export type RouteFilterPrefix = typeof RouteFilterPrefix.Type;

export const ConnectionState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ordering"),
    Schema.Literal("requested"),
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("down"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
    Schema.Literal("rejected"),
    Schema.Literal("unknown"),
  ]).annotate({ identifier: "ConnectionState" }),
);

export type ConnectionState = typeof ConnectionState.Type;

export const HasLogicalRedundancy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("unknown"),
    Schema.Literal("yes"),
    Schema.Literal("no"),
  ]).annotate({ identifier: "HasLogicalRedundancy" }),
);

export type HasLogicalRedundancy = typeof HasLogicalRedundancy.Type;

export const MacSecKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    secretARN: Schema.optionalKey(Schema.String),
    ckn: Schema.optionalKey(Schema.String),
    state: Schema.optionalKey(Schema.String),
    startOn: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "MacSecKey" }),
);

export type MacSecKey = typeof MacSecKey.Type;

export const RateLimiterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    maxAllowed: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    inUse: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    remaining: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    totalBandwidth: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "RateLimiterStatus" }),
);

export type RateLimiterStatus = typeof RateLimiterStatus.Type;

export const BillingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PayAsYouGo"),
    Schema.Literal("FlatRateTier1"),
    Schema.Literal("FlatRateTier2"),
    Schema.Literal("FlatRateTier3"),
    Schema.Literal("FlatRateTier4"),
    Schema.Literal("FlatRateTier5"),
    Schema.Literal("PortPairFlatRateTier1"),
    Schema.Literal("PortPairFlatRateTier2"),
    Schema.Literal("PortPairFlatRateTier3"),
    Schema.Literal("PortPairFlatRateTier4"),
    Schema.Literal("PortPairFlatRateTier5"),
  ]).annotate({ identifier: "BillingMode" }),
);

export type BillingMode = typeof BillingMode.Type;

export const AddressFamily = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ipv4"), Schema.Literal("ipv6")]).annotate({
    identifier: "AddressFamily",
  }),
);

export type AddressFamily = typeof AddressFamily.Type;

export const VirtualInterfaceState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("confirming"),
    Schema.Literal("verifying"),
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("down"),
    Schema.Literal("testing"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
    Schema.Literal("rejected"),
    Schema.Literal("unknown"),
  ]).annotate({ identifier: "VirtualInterfaceState" }),
);

export type VirtualInterfaceState = typeof VirtualInterfaceState.Type;

export const ConnectionIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "ConnectionIdentifier",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type ConnectionIdentifier = typeof ConnectionIdentifier.Type;

export const ResiliencyGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(22).annotate({
      expected: "a string with at least 22 code points",
    }),
    Schema.isMaxCodePoints(22).annotate({
      expected: "a string with at most 22 code points",
    }),
    schemaPattern.annotate({ identifier: "ResiliencyGroupId" }),
  ),
);

export type ResiliencyGroupId = typeof ResiliencyGroupId.Type;

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "IdempotencyToken",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type IdempotencyToken = typeof IdempotencyToken.Type;

export const AgreementName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "AgreementName",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type AgreementName = typeof AgreementName.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(30).annotate({
      identifier: "Status",
      expected: "a string with at most 30 code points",
    }),
  ),
);

export type Status = typeof Status.Type;

export const RequestBillingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PayAsYouGo"),
    Schema.Literal("FlatRateTier1"),
    Schema.Literal("FlatRateTier2"),
    Schema.Literal("FlatRateTier3"),
    Schema.Literal("FlatRateTier4"),
    Schema.Literal("FlatRateTier5"),
  ]).annotate({ identifier: "RequestBillingMode" }),
);

export type RequestBillingMode = typeof RequestBillingMode.Type;

export const InterconnectState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("requested"),
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("down"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
    Schema.Literal("unknown"),
  ]).annotate({ identifier: "InterconnectState" }),
);

export type InterconnectState = typeof InterconnectState.Type;

export const LagState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("requested"),
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("down"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
    Schema.Literal("unknown"),
  ]).annotate({ identifier: "LagState" }),
);

export type LagState = typeof LagState.Type;

export const ResiliencyGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_2.annotate({ identifier: "ResiliencyGroupName" }),
  ),
);

export type ResiliencyGroupName = typeof ResiliencyGroupName.Type;

export const ResiliencyModel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("maximum-resiliency"),
    Schema.Literal("high-resiliency"),
    Schema.Literal("basic-resiliency"),
  ]).annotate({ identifier: "ResiliencyModel" }),
);

export type ResiliencyModel = typeof ResiliencyModel.Type;

export const LoaContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("application/pdf").annotate({ identifier: "LoaContentType" }),
);

export type LoaContentType = typeof LoaContentType.Type;

export const NniPartnerType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("v1"),
    Schema.Literal("v2"),
    Schema.Literal("nonPartner"),
  ]).annotate({ identifier: "NniPartnerType" }),
);

export type NniPartnerType = typeof NniPartnerType.Type;

export const RouterType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    vendor: Schema.optionalKey(Schema.String),
    platform: Schema.optionalKey(Schema.String),
    software: Schema.optionalKey(Schema.String),
    xsltTemplateName: Schema.optionalKey(Schema.String),
    xsltTemplateNameForMacSec: Schema.optionalKey(Schema.String),
    routerTypeIdentifier: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "RouterType" }),
);

export type RouterType = typeof RouterType.Type;

export const VirtualGateway = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    virtualGatewayId: Schema.optionalKey(Schema.String),
    virtualGatewayState: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "VirtualGateway" }),
);

export type VirtualGateway = typeof VirtualGateway.Type;

export const VirtualInterfaceTestHistory = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
    }).annotate({ identifier: "VirtualInterfaceTestHistory" }),
);

export type VirtualInterfaceTestHistory =
  typeof VirtualInterfaceTestHistory.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_3.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const DirectConnectGatewayAssociationState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("associating"),
      Schema.Literal("associated"),
      Schema.Literal("disassociating"),
      Schema.Literal("disassociated"),
      Schema.Literal("updating"),
    ]).annotate({ identifier: "DirectConnectGatewayAssociationState" }),
  );

export type DirectConnectGatewayAssociationState =
  typeof DirectConnectGatewayAssociationState.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_3.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const BGPPeerState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("verifying"),
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
  ]).annotate({ identifier: "BGPPeerState" }),
);

export type BGPPeerState = typeof BGPPeerState.Type;

export const BGPStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("up"),
    Schema.Literal("down"),
    Schema.Literal("unknown"),
  ]).annotate({ identifier: "BGPStatus" }),
);

export type BGPStatus = typeof BGPStatus.Type;

export const ConnectionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "ConnectionArn",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type ConnectionArn = typeof ConnectionArn.Type;

export const ResiliencyGroupAssociationState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("associating"),
      Schema.Literal("associated"),
      Schema.Literal("disassociating"),
      Schema.Literal("disassociated"),
    ]).annotate({ identifier: "ResiliencyGroupAssociationState" }),
);

export type ResiliencyGroupAssociationState =
  typeof ResiliencyGroupAssociationState.Type;

export const DirectConnectGatewayState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
  ]).annotate({ identifier: "DirectConnectGatewayState" }),
);

export type DirectConnectGatewayState = typeof DirectConnectGatewayState.Type;

export const DirectConnectGatewayAssociationProposalState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("requested"),
      Schema.Literal("accepted"),
      Schema.Literal("deleted"),
    ]).annotate({ identifier: "DirectConnectGatewayAssociationProposalState" }),
  );

export type DirectConnectGatewayAssociationProposalState =
  typeof DirectConnectGatewayAssociationProposalState.Type;

export const ResiliencyGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_4.annotate({ identifier: "ResiliencyGroupArn" }),
  ),
);

export type ResiliencyGroupArn = typeof ResiliencyGroupArn.Type;

export const ResiliencyGroupType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Managed").annotate({ identifier: "ResiliencyGroupType" }),
);

export type ResiliencyGroupType = typeof ResiliencyGroupType.Type;

export const ResiliencyGroupState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("pending"),
    Schema.Literal("available"),
    Schema.Literal("deleting"),
    Schema.Literal("deleted"),
  ]).annotate({ identifier: "ResiliencyGroupState" }),
);

export type ResiliencyGroupState = typeof ResiliencyGroupState.Type;

export const DirectConnectGatewayAttachmentState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("attaching"),
      Schema.Literal("attached"),
      Schema.Literal("detaching"),
      Schema.Literal("detached"),
    ]).annotate({ identifier: "DirectConnectGatewayAttachmentState" }),
  );

export type DirectConnectGatewayAttachmentState =
  typeof DirectConnectGatewayAttachmentState.Type;

export const DirectConnectGatewayAttachmentType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("TransitVirtualInterface"),
      Schema.Literal("PrivateVirtualInterface"),
    ]).annotate({ identifier: "DirectConnectGatewayAttachmentType" }),
  );

export type DirectConnectGatewayAttachmentType =
  typeof DirectConnectGatewayAttachmentType.Type;

export const RouteDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("accepted"),
    Schema.Literal("advertised"),
  ]).annotate({ identifier: "RouteDirection" }),
);

export type RouteDirection = typeof RouteDirection.Type;

export const GatewayType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("virtualPrivateGateway"),
    Schema.Literal("transitGateway"),
  ]).annotate({ identifier: "GatewayType" }),
);

export type GatewayType = typeof GatewayType.Type;

export const CoreNetworkIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(14).annotate({
      expected: "a string with at least 14 code points",
    }),
    Schema.isMaxCodePoints(30).annotate({
      expected: "a string with at most 30 code points",
    }),
    schemaPattern_5.annotate({ identifier: "CoreNetworkIdentifier" }),
  ),
);

export type CoreNetworkIdentifier = typeof CoreNetworkIdentifier.Type;

export const CoreNetworkAttachmentId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(28).annotate({
      expected: "a string with at most 28 code points",
    }),
    schemaPattern_6.annotate({ identifier: "CoreNetworkAttachmentId" }),
  ),
);

export type CoreNetworkAttachmentId = typeof CoreNetworkAttachmentId.Type;

export const AsPathType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("seq"), Schema.Literal("set")]).annotate({
    identifier: "AsPathType",
  }),
);

export type AsPathType = typeof AsPathType.Type;

export const AcceptDirectConnectGatewayAssociationProposalRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      directConnectGatewayId: Schema.String,
      proposalId: Schema.String,
      associatedGatewayOwnerAccount: Schema.String,
      overrideAllowedPrefixesToDirectConnectGateway: Schema.optionalKey(
        Schema.Array(RouteFilterPrefix),
      ),
    }),
  );

export type AcceptDirectConnectGatewayAssociationProposalRequest =
  typeof AcceptDirectConnectGatewayAssociationProposalRequest.Type;

export const CreateDirectConnectGatewayAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      directConnectGatewayId: Schema.String,
      gatewayId: Schema.optionalKey(Schema.String),
      addAllowedPrefixesToDirectConnectGateway: Schema.optionalKey(
        Schema.Array(RouteFilterPrefix),
      ),
      virtualGatewayId: Schema.optionalKey(Schema.String),
    }),
  );

export type CreateDirectConnectGatewayAssociationRequest =
  typeof CreateDirectConnectGatewayAssociationRequest.Type;

export const CreateDirectConnectGatewayAssociationProposalRequest =
  /* @__PURE__ */ initializeSchema(() =>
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
    }),
  );

export type CreateDirectConnectGatewayAssociationProposalRequest =
  typeof CreateDirectConnectGatewayAssociationProposalRequest.Type;

export const UpdateDirectConnectGatewayAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      associationId: Schema.optionalKey(Schema.String),
      addAllowedPrefixesToDirectConnectGateway: Schema.optionalKey(
        Schema.Array(RouteFilterPrefix),
      ),
      removeAllowedPrefixesToDirectConnectGateway: Schema.optionalKey(
        Schema.Array(RouteFilterPrefix),
      ),
    }),
  );

export type UpdateDirectConnectGatewayAssociationRequest =
  typeof UpdateDirectConnectGatewayAssociationRequest.Type;

export const ConfirmConnectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    connectionState: Schema.optionalKey(ConnectionState),
  }),
);

export type ConfirmConnectionResponse = typeof ConfirmConnectionResponse.Type;

export const AssociateMacSecKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    connectionId: Schema.optionalKey(Schema.String),
    macSecKeys: Schema.optionalKey(Schema.Array(MacSecKey)),
  }),
);

export type AssociateMacSecKeyResponse = typeof AssociateMacSecKeyResponse.Type;

export const DisassociateMacSecKeyResponse = AssociateMacSecKeyResponse;

export type DisassociateMacSecKeyResponse =
  typeof DisassociateMacSecKeyResponse.Type;

export const AvailableBillingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    billingMode: Schema.optionalKey(BillingMode),
    availablePortSpeeds: Schema.optionalKey(Schema.Array(Schema.String)),
    includedRegions: Schema.optionalKey(Schema.Array(Schema.String)),
  }).annotate({ identifier: "AvailableBillingMode" }),
);

export type AvailableBillingMode = typeof AvailableBillingMode.Type;

export const NewBGPPeer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    asn: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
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
  }).annotate({ identifier: "NewBGPPeer" }),
);

export type NewBGPPeer = typeof NewBGPPeer.Type;

export const ConfirmPrivateVirtualInterfaceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      virtualInterfaceState: Schema.optionalKey(VirtualInterfaceState),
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
    Schema.Struct({
      resiliencyGroupId: ResiliencyGroupId,
    }),
);

export type DeleteResiliencyGroupRequest =
  typeof DeleteResiliencyGroupRequest.Type;

export const GetResiliencyGroupRequest = DeleteResiliencyGroupRequest;

export type GetResiliencyGroupRequest = typeof GetResiliencyGroupRequest.Type;

export const ListResiliencyGroupAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resiliencyGroupId: ResiliencyGroupId,
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListResiliencyGroupAssociationsRequest =
  typeof ListResiliencyGroupAssociationsRequest.Type;

export const AssociateConnectionsToResiliencyGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      connectionIdentifiers: Schema.Array(ConnectionIdentifier).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
      resiliencyGroupId: ResiliencyGroupId,
      clientToken: Schema.optionalKey(IdempotencyToken),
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
    Schema.Struct({
      agreementName: Schema.optionalKey(AgreementName),
    }),
);

export type ConfirmCustomerAgreementRequest =
  typeof ConfirmCustomerAgreementRequest.Type;

export const ConfirmCustomerAgreementResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      status: Schema.optionalKey(Status),
    }),
  );

export type ConfirmCustomerAgreementResponse =
  typeof ConfirmCustomerAgreementResponse.Type;

export const CustomerAgreement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    agreementName: Schema.optionalKey(AgreementName),
    status: Schema.optionalKey(Status),
  }).annotate({ identifier: "CustomerAgreement" }),
);

export type CustomerAgreement = typeof CustomerAgreement.Type;

export const UpdateConnectionsBillingModeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      connectionIds: Schema.Array(Schema.String).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
      billingMode: RequestBillingMode,
    }),
  );

export type UpdateConnectionsBillingModeRequest =
  typeof UpdateConnectionsBillingModeRequest.Type;

export const DeleteInterconnectResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    interconnectState: Schema.optionalKey(InterconnectState),
  }),
);

export type DeleteInterconnectResponse = typeof DeleteInterconnectResponse.Type;

export const UpdateResiliencyGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      resiliencyGroupId: ResiliencyGroupId,
      resiliencyGroupName: ResiliencyGroupName,
      clientToken: Schema.optionalKey(IdempotencyToken),
    }),
);

export type UpdateResiliencyGroupRequest =
  typeof UpdateResiliencyGroupRequest.Type;

export const DescribeConnectionLoaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      connectionId: Schema.String,
      providerName: Schema.optionalKey(Schema.String),
      loaContentType: Schema.optionalKey(LoaContentType),
    }),
);

export type DescribeConnectionLoaRequest =
  typeof DescribeConnectionLoaRequest.Type;

export const DescribeInterconnectLoaRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      interconnectId: Schema.String,
      providerName: Schema.optionalKey(Schema.String),
      loaContentType: Schema.optionalKey(LoaContentType),
    }),
);

export type DescribeInterconnectLoaRequest =
  typeof DescribeInterconnectLoaRequest.Type;

export const DescribeLoaRequest = DescribeConnectionLoaRequest;

export type DescribeLoaRequest = typeof DescribeLoaRequest.Type;

export const Loa1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    loaContent: Schema.optionalKey(Schema.String),
    loaContentType: Schema.optionalKey(LoaContentType),
  }),
);

export type Loa1 = typeof Loa1.Type;

export const Loa = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    loaContent: Schema.optionalKey(Schema.String),
    loaContentType: Schema.optionalKey(LoaContentType),
  }).annotate({ identifier: "Loa" }),
);

export type Loa = typeof Loa.Type;

export const DescribeRouterConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      customerRouterConfig: Schema.optionalKey(Schema.String),
      router: Schema.optionalKey(RouterType),
      virtualInterfaceId: Schema.optionalKey(Schema.String),
      virtualInterfaceName: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeRouterConfigurationResponse =
  typeof DescribeRouterConfigurationResponse.Type;

export const VirtualGateways = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    virtualGateways: Schema.optionalKey(Schema.Array(VirtualGateway)),
  }),
);

export type VirtualGateways = typeof VirtualGateways.Type;

export const ListVirtualInterfaceTestHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      virtualInterfaceTestHistory: Schema.optionalKey(
        Schema.Array(VirtualInterfaceTestHistory),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListVirtualInterfaceTestHistoryResponse =
  typeof ListVirtualInterfaceTestHistoryResponse.Type;

export const StartBgpFailoverTestResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      virtualInterfaceTest: Schema.optionalKey(VirtualInterfaceTestHistory),
    }),
);

export type StartBgpFailoverTestResponse =
  typeof StartBgpFailoverTestResponse.Type;

export const StopBgpFailoverTestResponse = StartBgpFailoverTestResponse;

export type StopBgpFailoverTestResponse =
  typeof StopBgpFailoverTestResponse.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String,
    tagKeys: Schema.Array(TagKey),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: TagKey,
    value: Schema.optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const BGPPeer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    bgpPeerId: Schema.optionalKey(Schema.String),
    asn: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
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
  }).annotate({ identifier: "BGPPeer" }),
);

export type BGPPeer = typeof BGPPeer.Type;

export const ResiliencyGroupAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resiliencyGroupId: Schema.optionalKey(ResiliencyGroupId),
    connectionArn: Schema.optionalKey(ConnectionArn),
    state: Schema.optionalKey(ResiliencyGroupAssociationState),
  }).annotate({ identifier: "ResiliencyGroupAssociation" }),
);

export type ResiliencyGroupAssociation = typeof ResiliencyGroupAssociation.Type;

export const ResiliencyGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resiliencyGroupId: Schema.optionalKey(ResiliencyGroupId),
    resiliencyGroupArn: Schema.optionalKey(ResiliencyGroupArn),
    resiliencyGroupName: Schema.optionalKey(ResiliencyGroupName),
    resiliencyGroupType: Schema.optionalKey(ResiliencyGroupType),
    ownerAccount: Schema.optionalKey(Schema.String),
    state: Schema.optionalKey(ResiliencyGroupState),
  }).annotate({ identifier: "ResiliencyGroupSummary" }),
);

export type ResiliencyGroupSummary = typeof ResiliencyGroupSummary.Type;

export const DirectConnectGatewayAttachment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      directConnectGatewayId: Schema.optionalKey(Schema.String),
      virtualInterfaceId: Schema.optionalKey(Schema.String),
      virtualInterfaceRegion: Schema.optionalKey(Schema.String),
      virtualInterfaceOwnerAccount: Schema.optionalKey(Schema.String),
      attachmentState: Schema.optionalKey(DirectConnectGatewayAttachmentState),
      attachmentType: Schema.optionalKey(DirectConnectGatewayAttachmentType),
      stateChangeError: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DirectConnectGatewayAttachment" }),
);

export type DirectConnectGatewayAttachment =
  typeof DirectConnectGatewayAttachment.Type;

export const RouteFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    routeDirection: Schema.optionalKey(RouteDirection),
    addressFamily: Schema.optionalKey(AddressFamily),
    cidrs: Schema.optionalKey(
      Schema.Array(Schema.String).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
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
  }).annotate({ identifier: "RouteFilters" }),
);

export type RouteFilters = typeof RouteFilters.Type;

export const AssociatedGateway = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(GatewayType),
    ownerAccount: Schema.optionalKey(Schema.String),
    region: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "AssociatedGateway" }),
);

export type AssociatedGateway = typeof AssociatedGateway.Type;

export const AssociatedCoreNetwork = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(CoreNetworkIdentifier),
    ownerAccount: Schema.optionalKey(Schema.String),
    attachmentId: Schema.optionalKey(CoreNetworkAttachmentId),
  }).annotate({ identifier: "AssociatedCoreNetwork" }),
);

export type AssociatedCoreNetwork = typeof AssociatedCoreNetwork.Type;

export const AsPathSegment = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    pathType: Schema.optionalKey(AsPathType),
    path: Schema.optionalKey(
      Schema.Array(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    ),
  }).annotate({ identifier: "AsPathSegment" }),
);

export type AsPathSegment = typeof AsPathSegment.Type;

export const Location = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    locationCode: Schema.optionalKey(Schema.String),
    locationName: Schema.optionalKey(Schema.String),
    region: Schema.optionalKey(Schema.String),
    availablePortSpeeds: Schema.optionalKey(Schema.Array(Schema.String)),
    availableProviders: Schema.optionalKey(Schema.Array(Schema.String)),
    availableMacSecPortSpeeds: Schema.optionalKey(Schema.Array(Schema.String)),
    availableBillingModes: Schema.optionalKey(
      Schema.Array(AvailableBillingMode),
    ),
  }).annotate({ identifier: "Location" }),
);

export type Location = typeof Location.Type;

export const CreateBGPPeerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    virtualInterfaceId: Schema.optionalKey(Schema.String),
    newBGPPeer: Schema.optionalKey(NewBGPPeer),
  }),
);

export type CreateBGPPeerRequest = typeof CreateBGPPeerRequest.Type;

export const DescribeCustomerMetadataResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      agreements: Schema.optionalKey(Schema.Array(CustomerAgreement)),
      nniPartnerType: Schema.optionalKey(NniPartnerType),
    }),
  );

export type DescribeCustomerMetadataResponse =
  typeof DescribeCustomerMetadataResponse.Type;

export const DescribeConnectionLoaResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      loa: Schema.optionalKey(Loa),
    }),
);

export type DescribeConnectionLoaResponse =
  typeof DescribeConnectionLoaResponse.Type;

export const DescribeInterconnectLoaResponse = DescribeConnectionLoaResponse;

export type DescribeInterconnectLoaResponse =
  typeof DescribeInterconnectLoaResponse.Type;

export const Connection1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ownerAccount: Schema.optionalKey(Schema.String),
    connectionId: Schema.optionalKey(Schema.String),
    connectionName: Schema.optionalKey(Schema.String),
    connectionState: Schema.optionalKey(ConnectionState),
    region: Schema.optionalKey(Schema.String),
    location: Schema.optionalKey(Schema.String),
    bandwidth: Schema.optionalKey(Schema.String),
    vlan: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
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
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolSizeIpv6: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolUnallocatedCountIpv4: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolUnallocatedCountIpv6: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    billingMode: Schema.optionalKey(BillingMode),
  }),
);

export type Connection1 = typeof Connection1.Type;

export const AllocateHostedConnectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      connectionId: Schema.String,
      ownerAccount: Schema.String,
      bandwidth: Schema.String,
      connectionName: Schema.String,
      vlan: Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
      tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
    }),
);

export type AllocateHostedConnectionRequest =
  typeof AllocateHostedConnectionRequest.Type;

export const CreateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }),
);

export type CreateConnectionRequest = typeof CreateConnectionRequest.Type;

export const CreateDirectConnectGatewayRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    }),
  );

export type CreateDirectConnectGatewayRequest =
  typeof CreateDirectConnectGatewayRequest.Type;

export const CreateInterconnectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }),
);

export type CreateInterconnectRequest = typeof CreateInterconnectRequest.Type;

export const Interconnect1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }),
);

export type Interconnect1 = typeof Interconnect1.Type;

export const CreateLagRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    numberOfConnections: Schema.Number.annotate({
      format: "int32",
      default: 0,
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
  }),
);

export type CreateLagRequest = typeof CreateLagRequest.Type;

export const CreateResiliencyGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      resiliencyGroupName: ResiliencyGroupName,
      intendedResiliencyModel: ResiliencyModel,
      clientToken: Schema.optionalKey(IdempotencyToken),
      tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
    }),
);

export type CreateResiliencyGroupRequest =
  typeof CreateResiliencyGroupRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String,
    tags: Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const NewPrivateVirtualInterfaceAllocation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      virtualInterfaceName: Schema.String,
      vlan: Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
      asn: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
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
    }).annotate({ identifier: "NewPrivateVirtualInterfaceAllocation" }),
  );

export type NewPrivateVirtualInterfaceAllocation =
  typeof NewPrivateVirtualInterfaceAllocation.Type;

export const NewPublicVirtualInterfaceAllocation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      virtualInterfaceName: Schema.String,
      vlan: Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
      asn: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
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
    }).annotate({ identifier: "NewPublicVirtualInterfaceAllocation" }),
  );

export type NewPublicVirtualInterfaceAllocation =
  typeof NewPublicVirtualInterfaceAllocation.Type;

export const NewTransitVirtualInterfaceAllocation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      virtualInterfaceName: Schema.optionalKey(Schema.String),
      vlan: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      asn: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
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
    }).annotate({ identifier: "NewTransitVirtualInterfaceAllocation" }),
  );

export type NewTransitVirtualInterfaceAllocation =
  typeof NewTransitVirtualInterfaceAllocation.Type;

export const DirectConnectGateway = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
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
  }).annotate({ identifier: "DirectConnectGateway" }),
);

export type DirectConnectGateway = typeof DirectConnectGateway.Type;

export const Connection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ownerAccount: Schema.optionalKey(Schema.String),
    connectionId: Schema.optionalKey(Schema.String),
    connectionName: Schema.optionalKey(Schema.String),
    connectionState: Schema.optionalKey(ConnectionState),
    region: Schema.optionalKey(Schema.String),
    location: Schema.optionalKey(Schema.String),
    bandwidth: Schema.optionalKey(Schema.String),
    vlan: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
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
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolSizeIpv6: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolUnallocatedCountIpv4: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolUnallocatedCountIpv6: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    billingMode: Schema.optionalKey(BillingMode),
  }).annotate({ identifier: "Connection" }),
);

export type Connection = typeof Connection.Type;

export const NewPrivateVirtualInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    virtualInterfaceName: Schema.String,
    vlan: Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    asn: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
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
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolAllocatedCountIpv6: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    rateLimit: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "NewPrivateVirtualInterface" }),
);

export type NewPrivateVirtualInterface = typeof NewPrivateVirtualInterface.Type;

export const NewPublicVirtualInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    virtualInterfaceName: Schema.String,
    vlan: Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    asn: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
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
  }).annotate({ identifier: "NewPublicVirtualInterface" }),
);

export type NewPublicVirtualInterface = typeof NewPublicVirtualInterface.Type;

export const ResiliencyGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resiliencyGroupId: Schema.optionalKey(ResiliencyGroupId),
    resiliencyGroupArn: Schema.optionalKey(ResiliencyGroupArn),
    resiliencyGroupName: Schema.optionalKey(ResiliencyGroupName),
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
  }).annotate({ identifier: "ResiliencyGroup" }),
);

export type ResiliencyGroup = typeof ResiliencyGroup.Type;

export const NewTransitVirtualInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    virtualInterfaceName: Schema.optionalKey(Schema.String),
    vlan: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    asn: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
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
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolAllocatedCountIpv6: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    rateLimit: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "NewTransitVirtualInterface" }),
);

export type NewTransitVirtualInterface = typeof NewTransitVirtualInterface.Type;

export const Interconnect = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "Interconnect" }),
);

export type Interconnect = typeof Interconnect.Type;

export const ResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  }).annotate({ identifier: "ResourceTag" }),
);

export type ResourceTag = typeof ResourceTag.Type;

export const VirtualInterface1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ownerAccount: Schema.optionalKey(Schema.String),
    virtualInterfaceId: Schema.optionalKey(Schema.String),
    location: Schema.optionalKey(Schema.String),
    connectionId: Schema.optionalKey(Schema.String),
    virtualInterfaceType: Schema.optionalKey(Schema.String),
    virtualInterfaceName: Schema.optionalKey(Schema.String),
    vlan: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    asn: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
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
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolAllocatedCountIpv6: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    rateLimit: Schema.optionalKey(Schema.String),
  }),
);

export type VirtualInterface1 = typeof VirtualInterface1.Type;

export const VirtualInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ownerAccount: Schema.optionalKey(Schema.String),
    virtualInterfaceId: Schema.optionalKey(Schema.String),
    location: Schema.optionalKey(Schema.String),
    connectionId: Schema.optionalKey(Schema.String),
    virtualInterfaceType: Schema.optionalKey(Schema.String),
    virtualInterfaceName: Schema.optionalKey(Schema.String),
    vlan: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    asn: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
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
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolAllocatedCountIpv6: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    rateLimit: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "VirtualInterface" }),
);

export type VirtualInterface = typeof VirtualInterface.Type;

export const AssociateConnectionsToResiliencyGroupResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resiliencyGroupAssociations: Schema.optionalKey(
        Schema.Array(ResiliencyGroupAssociation),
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
    Schema.Struct({
      items: Schema.optionalKey(Schema.Array(ResiliencyGroupAssociation)),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListResiliencyGroupAssociationsResult =
  typeof ListResiliencyGroupAssociationsResult.Type;

export const ListResiliencyGroupsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    items: Schema.optionalKey(Schema.Array(ResiliencyGroupSummary)),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListResiliencyGroupsResult = typeof ListResiliencyGroupsResult.Type;

export const DescribeDirectConnectGatewayAttachmentsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      directConnectGatewayAttachments: Schema.optionalKey(
        Schema.Array(DirectConnectGatewayAttachment),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeDirectConnectGatewayAttachmentsResult =
  typeof DescribeDirectConnectGatewayAttachmentsResult.Type;

export const ListVirtualInterfaceRoutesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      virtualInterfaceId: Schema.optionalKey(Schema.String),
      filters: Schema.optionalKey(RouteFilters),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListVirtualInterfaceRoutesRequest =
  typeof ListVirtualInterfaceRoutesRequest.Type;

export const DirectConnectGatewayAssociationProposal =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    }).annotate({ identifier: "DirectConnectGatewayAssociationProposal" }),
  );

export type DirectConnectGatewayAssociationProposal =
  typeof DirectConnectGatewayAssociationProposal.Type;

export const DirectConnectGatewayAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      directConnectGatewayId: Schema.optionalKey(Schema.String),
      directConnectGatewayOwnerAccount: Schema.optionalKey(Schema.String),
      associationState: Schema.optionalKey(
        DirectConnectGatewayAssociationState,
      ),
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
    }).annotate({ identifier: "DirectConnectGatewayAssociation" }),
);

export type DirectConnectGatewayAssociation =
  typeof DirectConnectGatewayAssociation.Type;

export const Route = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "Route" }),
);

export type Route = typeof Route.Type;

export const Locations = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    locations: Schema.optionalKey(Schema.Array(Location)),
  }),
);

export type Locations = typeof Locations.Type;

export const AllocatePrivateVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      connectionId: Schema.String,
      ownerAccount: Schema.String,
      newPrivateVirtualInterfaceAllocation:
        NewPrivateVirtualInterfaceAllocation,
    }),
  );

export type AllocatePrivateVirtualInterfaceRequest =
  typeof AllocatePrivateVirtualInterfaceRequest.Type;

export const AllocatePublicVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      connectionId: Schema.String,
      ownerAccount: Schema.String,
      newPublicVirtualInterfaceAllocation: NewPublicVirtualInterfaceAllocation,
    }),
  );

export type AllocatePublicVirtualInterfaceRequest =
  typeof AllocatePublicVirtualInterfaceRequest.Type;

export const AllocateTransitVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      connectionId: Schema.String,
      ownerAccount: Schema.String,
      newTransitVirtualInterfaceAllocation:
        NewTransitVirtualInterfaceAllocation,
    }),
  );

export type AllocateTransitVirtualInterfaceRequest =
  typeof AllocateTransitVirtualInterfaceRequest.Type;

export const CreateDirectConnectGatewayResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      directConnectGateway: Schema.optionalKey(DirectConnectGateway),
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
    Schema.Struct({
      directConnectGateways: Schema.optionalKey(
        Schema.Array(DirectConnectGateway),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeDirectConnectGatewaysResult =
  typeof DescribeDirectConnectGatewaysResult.Type;

export const UpdateDirectConnectGatewayResponse =
  CreateDirectConnectGatewayResult;

export type UpdateDirectConnectGatewayResponse =
  typeof UpdateDirectConnectGatewayResponse.Type;

export const Lag1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    connectionsBandwidth: Schema.optionalKey(Schema.String),
    numberOfConnections: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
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
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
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
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolSizeIpv6: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolUnallocatedCountIpv4: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolUnallocatedCountIpv6: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    rateLimiterStatus: Schema.optionalKey(RateLimiterStatus),
    billingMode: Schema.optionalKey(BillingMode),
  }),
);

export type Lag1 = typeof Lag1.Type;

export const Connections = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    connections: Schema.optionalKey(Schema.Array(Connection)),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type Connections = typeof Connections.Type;

export const UpdateConnectionsBillingModeResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      billingMode: Schema.optionalKey(BillingMode),
      connections: Schema.optionalKey(Schema.Array(Connection)),
    }),
  );

export type UpdateConnectionsBillingModeResponse =
  typeof UpdateConnectionsBillingModeResponse.Type;

export const Lag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    connectionsBandwidth: Schema.optionalKey(Schema.String),
    numberOfConnections: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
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
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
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
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolSizeIpv6: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolUnallocatedCountIpv4: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    prefixPoolUnallocatedCountIpv6: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    rateLimiterStatus: Schema.optionalKey(RateLimiterStatus),
    billingMode: Schema.optionalKey(BillingMode),
  }).annotate({ identifier: "Lag" }),
);

export type Lag = typeof Lag.Type;

export const CreatePrivateVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      connectionId: Schema.String,
      newPrivateVirtualInterface: NewPrivateVirtualInterface,
    }),
  );

export type CreatePrivateVirtualInterfaceRequest =
  typeof CreatePrivateVirtualInterfaceRequest.Type;

export const CreatePublicVirtualInterfaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      connectionId: Schema.String,
      newPublicVirtualInterface: NewPublicVirtualInterface,
    }),
  );

export type CreatePublicVirtualInterfaceRequest =
  typeof CreatePublicVirtualInterfaceRequest.Type;

export const CreateResiliencyGroupResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      resiliencyGroup: Schema.optionalKey(ResiliencyGroup),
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
    Schema.Struct({
      connectionId: Schema.String,
      newTransitVirtualInterface: NewTransitVirtualInterface,
    }),
  );

export type CreateTransitVirtualInterfaceRequest =
  typeof CreateTransitVirtualInterfaceRequest.Type;

export const Interconnects = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    interconnects: Schema.optionalKey(Schema.Array(Interconnect)),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type Interconnects = typeof Interconnects.Type;

export const DescribeTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceTags: Schema.optionalKey(Schema.Array(ResourceTag)),
  }),
);

export type DescribeTagsResponse = typeof DescribeTagsResponse.Type;

export const AllocateTransitVirtualInterfaceResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      virtualInterface: Schema.optionalKey(VirtualInterface),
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
  Schema.Struct({
    virtualInterfaces: Schema.optionalKey(Schema.Array(VirtualInterface)),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type VirtualInterfaces = typeof VirtualInterfaces.Type;

export const CreateDirectConnectGatewayAssociationProposalResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      directConnectGatewayAssociationProposal: Schema.optionalKey(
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
    Schema.Struct({
      directConnectGatewayAssociationProposals: Schema.optionalKey(
        Schema.Array(DirectConnectGatewayAssociationProposal),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeDirectConnectGatewayAssociationProposalsResult =
  typeof DescribeDirectConnectGatewayAssociationProposalsResult.Type;

export const AcceptDirectConnectGatewayAssociationProposalResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      directConnectGatewayAssociation: Schema.optionalKey(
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
    Schema.Struct({
      directConnectGatewayAssociations: Schema.optionalKey(
        Schema.Array(DirectConnectGatewayAssociation),
      ),
      nextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      virtualInterfaceId: Schema.optionalKey(Schema.String),
      routes: Schema.optionalKey(Schema.Array(Route)),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListVirtualInterfaceRoutesResponse =
  typeof ListVirtualInterfaceRoutesResponse.Type;

export const Lags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lags: Schema.optionalKey(Schema.Array(Lag)),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type Lags = typeof Lags.Type;
